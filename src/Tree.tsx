import { useEffect, useMemo, useRef, useState } from 'react';
import type { LifeRow } from './supabase';
import { isLiving } from './useLives';
import { choiceLabel, MAX_DEPTH, pathKey, stateAt } from './content/engine';
import { ENDING_BY_ID } from './content/core';
import { LANE_INFO, STAGES } from './content/types';
import { PixelIconG } from './PixelIcon';
import { PixelAvatar } from './avatar/PixelAvatar';
import { statusOf } from './avatar/status';

interface TNode {
  key: string;
  path: number[];
  count: number;
  living: number;
  initials: string[];
  endingId: string | null;
  children: TNode[];
  color: string;
  label: string;
}

function buildTree(lives: LifeRow[], now: number, ghost: number[] | null): TNode {
  const nodes = new Map<string, TNode>();
  const get = (path: number[]): TNode => {
    const key = pathKey(path);
    let n = nodes.get(key);
    if (!n) {
      const st = stateAt(path);
      n = {
        key,
        path,
        count: 0,
        living: 0,
        initials: [],
        endingId: st.endingId,
        children: [],
        color: st.lane ? LANE_INFO[st.lane].color : '#e4e4e7',
        label: choiceLabel(path),
      };
      nodes.set(key, n);
      if (path.length > 0) get(path.slice(0, -1)).children.push(n);
    }
    return n;
  };
  const root = get([]);
  for (const l of lives) {
    const p = l.path ?? [];
    for (let d = 0; d <= p.length; d++) get(p.slice(0, d)).count++;
    const leaf = get(p);
    if (l.finished) leaf.initials.push(l.initials?.trim() || '·');
    else if (isLiving(l, now)) leaf.living++;
  }
  if (ghost) for (let d = 0; d <= ghost.length; d++) get(ghost.slice(0, d));
  // stable child order by option index
  for (const n of nodes.values()) n.children.sort((a, b) => a.path[a.path.length - 1] - b.path[b.path.length - 1]);
  return root;
}


// Git-graph tree growing upward: birth at the bottom, each stage one row up.
// Laid out in real pixels at the panel's size so it always fills the panel,
// with chunky pixel-art branches and avatars at the tips of finished lives.
const PAD_L = 58; // age labels
const PAD_R = 28;
const TOP = 78; // avatars + initials above the grave row
const BOTTOM = 30;

interface Placed {
  node: TNode;
  depth: number;
  x: number;
  y: number;
  parent: Placed | null;
}

function layout(root: TNode, w: number, h: number) {
  const placed: Placed[] = [];
  let leaf = 0;
  const place = (node: TNode, depth: number, parent: Placed | null): Placed => {
    const p: Placed = { node, depth, x: 0, y: 0, parent };
    placed.push(p);
    if (node.children.length === 0) {
      p.x = leaf++;
    } else {
      const kids = node.children.map((c) => place(c, depth + 1, p));
      p.x = (kids[0].x + kids[kids.length - 1].x) / 2;
    }
    return p;
  };
  place(root, 0, null);
  const leaves = Math.max(1, leaf);
  const rowH = Math.max(28, (h - TOP - BOTTOM) / MAX_DEPTH);
  const span = Math.max(100, w - PAD_L - PAD_R);
  for (const p of placed) {
    p.x = PAD_L + ((p.x + 0.5) / leaves) * span;
    p.y = h - BOTTOM - p.depth * rowH;
  }
  return { placed, rowH, laneW: span / leaves };
}

function edgePath(a: Placed, b: Placed) {
  if (a.x === b.x) return `M${a.x},${a.y} L${b.x},${b.y}`;
  const my = (a.y + b.y) / 2;
  return `M${a.x},${a.y} C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`;
}

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

export function Tree({
  lives,
  myPath,
  now,
  ghost,
  dimOthers,
}: {
  lives: LifeRow[];
  myPath: number[] | null;
  now: number;
  ghost?: boolean;
  dimOthers?: boolean;
}) {
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const root = useMemo(() => buildTree(lives, now, ghost ? myPath : null), [lives, now, ghost, myPath]);
  const { placed, rowH, laneW } = useMemo(() => layout(root, w || 600, h || 700), [root, w, h]);

  const myKeys = useMemo(() => {
    const s = new Set<string>();
    if (myPath) for (let d = 0; d <= myPath.length; d++) s.add(pathKey(myPath.slice(0, d)));
    return s;
  }, [myPath]);

  const edges = placed.filter((p) => p.parent);
  edges.sort((a, b) => Number(myKeys.has(a.node.key)) - Number(myKeys.has(b.node.key)));
  const GREEN = '#3ecf8e';
  const DIM = '#262626';
  // chunky pixel sizing, scaled to the row height and lane width
  const unit = Math.max(3, Math.min(7, rowH / 11, laneW / 6));
  const node = Math.round(unit * 2.4);
  const stubLen = rowH * 0.5;
  const stubDx = Math.min(laneW * 0.38, 46);
  const avatar = Math.max(20, Math.min(48, Math.floor(laneW * 0.85)));

  return (
    <div ref={ref} className="w-full h-full">
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="select-none block" shapeRendering="crispEdges">
          {STAGES.map((s, i) => {
            const y = h - BOTTOM - i * rowH;
            return (
              <g key={i}>
                <line x1={0} x2={w} y1={y} y2={y} stroke="#1a1a1a" strokeWidth={2} strokeDasharray="2 6" />
                <text x={10} y={y - 6} fontSize={10} fill="#4a4a4a" fontFamily="var(--font-pixel)">
                  {i === 0 ? 'born' : `age ${s.age}`}
                </text>
              </g>
            );
          })}
          <text x={10} y={h - BOTTOM - MAX_DEPTH * rowH - 6} fontSize={10} fill="#4a4a4a" fontFamily="var(--font-pixel)">
            grave
          </text>

          {/* choices nobody has taken yet */}
          {placed.map((p) => {
            if (p.node.endingId || p.depth >= MAX_DEPTH) return null;
            const taken = new Set(p.node.children.map((c) => c.path[c.path.length - 1]));
            return [0, 1, 2]
              .filter((i) => !taken.has(i))
              .map((i) => (
                <path
                  key={`${p.node.key}-stub${i}`}
                  d={`M${p.x},${p.y} Q${p.x},${p.y - stubLen * 0.6} ${p.x + (i - 1) * stubDx},${p.y - stubLen}`}
                  fill="none"
                  stroke="#2b2b2b"
                  strokeWidth={Math.max(2, unit * 0.6)}
                  strokeDasharray={`${unit} ${unit * 1.2}`}
                  shapeRendering="auto"
                />
              ));
          })}

          {edges.map((p) => {
            const mine = myKeys.has(p.node.key);
            const dim = dimOthers && !mine;
            return (
              <path
                key={p.node.key}
                d={edgePath(p.parent!, p)}
                fill="none"
                stroke={mine ? GREEN : dim ? DIM : p.node.color}
                strokeOpacity={mine || dim ? 1 : 0.85}
                strokeWidth={(mine ? unit * 1.6 : unit) + Math.min(unit, Math.sqrt(p.node.count) - 1)}
                strokeLinecap="square"
                shapeRendering="auto"
                className="tree-link"
              >
                <title>{`${p.node.label} · ${p.node.count} ${p.node.count === 1 ? 'life' : 'lives'}`}</title>
              </path>
            );
          })}

          {placed.map((p) => {
            const n = p.node;
            const mine = myKeys.has(n.key);
            const dim = dimOthers && !mine;
            const ending = n.endingId ? ENDING_BY_ID[n.endingId] : null;
            const stroke = mine ? GREEN : dim ? '#333' : n.color;
            const sz = mine ? node + 4 : node;
            return (
              <g key={n.key} transform={`translate(${p.x},${p.y})`}>
                <title>{`${STAGES[Math.min(p.depth, STAGES.length - 1)].age}: ${n.label}${ending ? ` → ${ending.title}` : ''} · ${n.count} ${n.count === 1 ? 'life' : 'lives'}${n.initials.length ? `\n${n.initials.join(', ')}` : ''}`}</title>
                {p.depth === 0 ? (
                  <rect x={-node} y={-node} width={node * 2} height={node * 2} fill={GREEN} />
                ) : ending ? (
                  <PixelIconG name="grave" size={sz + 6} color={mine ? GREEN : dim ? '#3a3a3a' : '#a1a1aa'} />
                ) : (
                  <rect x={-sz / 2} y={-sz / 2} width={sz} height={sz} fill="#0c0c0c" stroke={stroke} strokeWidth={Math.max(2, unit * 0.7)} />
                )}
                {n.living > 0 && (
                  <>
                    <rect x={-node} y={-node} width={node * 2} height={node * 2} fill={n.color} className="pulse" />
                    <rect x={-node / 2} y={-node / 2} width={node} height={node} fill="#fafafa" />
                  </>
                )}
                {ending && laneW >= 18 && (
                  <foreignObject x={-avatar / 2} y={-avatar - node} width={avatar} height={avatar} opacity={dim ? 0.35 : 1}>
                    <PixelAvatar status={statusOf(n.path)} lane={stateAt(n.path).lane} seed={n.key} size={avatar} title={ending.title} />
                  </foreignObject>
                )}
                {ending && n.initials.length > 0 && (
                  <text
                    y={-avatar - node - 6}
                    textAnchor="middle"
                    fontSize={Math.max(8, Math.min(11, laneW / 5))}
                    fill={mine ? GREEN : dim ? '#4a4a4a' : '#d4d4d8'}
                    fontFamily="var(--font-pixel)"
                  >
                    {n.initials.slice(0, 2).join(' ')}
                    {n.initials.length > 2 ? ` +${n.initials.length - 2}` : ''}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
