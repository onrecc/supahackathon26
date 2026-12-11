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
  /** life seed used to render this node (first life through it) */
  seed: number;
  /** a choice nobody has made yet: drawn as a faint possible future */
  phantom?: boolean;
}

function buildTree(lives: LifeRow[], now: number, ghost: number[] | null, ghostSeed = 0): TNode {
  const nodes = new Map<string, TNode>();
  const get = (path: number[], seed: number): TNode => {
    const key = pathKey(path);
    let n = nodes.get(key);
    if (!n) {
      const st = stateAt(path, seed);
      n = {
        key,
        path,
        count: 0,
        living: 0,
        initials: [],
        endingId: st.endingId,
        children: [],
        color: st.lane ? LANE_INFO[st.lane].color : '#e4e4e7',
        label: choiceLabel(path, seed),
        seed,
      };
      nodes.set(key, n);
      if (path.length > 0) get(path.slice(0, -1), seed).children.push(n);
    }
    return n;
  };
  const root = get([], 0);
  for (const l of lives) {
    const p = l.path ?? [];
    for (let d = 0; d <= p.length; d++) get(p.slice(0, d), l.seed ?? 0).count++;
    const leaf = get(p, l.seed ?? 0);
    if (l.finished) leaf.initials.push(l.initials?.trim() || '·');
    else if (isLiving(l, now)) leaf.living++;
  }
  if (ghost) for (let d = 0; d <= ghost.length; d++) get(ghost.slice(0, d), ghostSeed);
  // stable child order by option index
  for (const n of nodes.values()) n.children.sort((a, b) => a.path[a.path.length - 1] - b.path[b.path.length - 1]);
  addPhantoms(root);
  return root;
}

/** Every choice nobody has taken becomes a faint branch to its own grave, so the
 *  tree shows the size of the possibility space, not just the lives lived so far. */
function addPhantoms(root: TNode) {
  const real: TNode[] = [];
  const walk = (n: TNode) => {
    real.push(n);
    n.children.forEach(walk);
  };
  walk(root);
  const ghosts: TNode[] = [];
  const mk = (path: number[]): TNode => ({
    key: `~${pathKey(path)}`,
    path,
    count: 0,
    living: 0,
    initials: [],
    endingId: null,
    children: [],
    color: '#1f1f1f',
    label: 'nobody has lived this yet',
    seed: 0,
    phantom: true,
  });
  for (const n of real) {
    if (n.endingId || n.path.length >= MAX_DEPTH) continue;
    const taken = new Set(n.children.map((c) => c.path[c.path.length - 1]));
    for (let i = 0; i < 3; i++) {
      if (taken.has(i)) continue;
      const g = mk([...n.path, i]);
      n.children.push(g);
      ghosts.push(g);
    }
    n.children.sort((a, b) => a.path[a.path.length - 1] - b.path[b.path.length - 1]);
  }
  // when the tree is young, fork each possible future once more
  if (ghosts.length <= 60) {
    for (const g of ghosts) {
      if (g.path.length >= MAX_DEPTH - 1) continue;
      for (let i = 0; i < 3; i++) g.children.push(mk([...g.path, i]));
    }
  }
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
      const wgt = node.phantom ? 1 : 6;
      p.x = leaf + wgt / 2;
      leaf += wgt;
    } else {
      const kids = node.children.map((c) => place(c, depth + 1, p));
      p.x = (kids[0].x + kids[kids.length - 1].x) / 2;
    }
    return p;
  };
  place(root, 0, null);
  const leaves = Math.max(1, leaf);
  // fit all stages in the panel, even when it is short (mobile while playing)
  const top = Math.min(TOP, h * 0.16);
  const rowH = Math.max(8, (h - top - BOTTOM) / MAX_DEPTH);
  const span = Math.max(100, w - PAD_L - PAD_R);
  for (const p of placed) {
    p.x = PAD_L + (p.x / leaves) * span;
    p.y = h - BOTTOM - p.depth * rowH;
  }
  return { placed, rowH, laneW: (span / leaves) * 6 };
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
  mySeed = 0,
  now,
  ghost,
  dimOthers,
}: {
  lives: LifeRow[];
  myPath: number[] | null;
  mySeed?: number;
  now: number;
  ghost?: boolean;
  dimOthers?: boolean;
}) {
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const root = useMemo(() => buildTree(lives, now, ghost ? myPath : null, mySeed), [lives, now, ghost, myPath, mySeed]);
  const { placed, rowH, laneW } = useMemo(() => layout(root, w || 600, h || 700), [root, w, h]);

  const myKeys = useMemo(() => {
    const s = new Set<string>();
    if (myPath) for (let d = 0; d <= myPath.length; d++) s.add(pathKey(myPath.slice(0, d)));
    return s;
  }, [myPath]);

  const phantoms = placed.filter((p) => p.node.phantom && p.parent);
  const realPlaced = placed.filter((p) => !p.node.phantom);
  const edges = realPlaced.filter((p) => p.parent);
  const phantomW = laneW / 6;
  edges.sort((a, b) => Number(myKeys.has(a.node.key)) - Number(myKeys.has(b.node.key)));
  const GREEN = '#3ecf8e';
  const DIM = '#262626';
  // chunky pixel sizing, scaled to the row height and lane width
  const unit = Math.max(3, Math.min(7, rowH / 11, laneW / 6));
  const node = Math.round(unit * 2.4);
  const avatar = Math.max(14, Math.min(48, Math.floor(laneW * 0.85), Math.floor(h * 0.1)));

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

          {/* possible futures: every choice nobody has made yet, running to its own grave */}
          {phantoms.map((p) => {
            const graveY = h - BOTTOM - MAX_DEPTH * rowH;
            const leaf = p.node.children.length === 0;
            return (
              <g key={p.node.key}>
                <path
                  d={edgePath(p.parent!, p) + (leaf ? ` L${p.x},${graveY}` : '')}
                  fill="none"
                  stroke="#222"
                  strokeWidth={Math.max(1.5, unit * 0.45)}
                  shapeRendering="auto"
                />
                {leaf && (
                  <g transform={`translate(${p.x},${graveY})`}>
                    <PixelIconG name="grave" size={Math.max(6, Math.min(12, phantomW * 0.8))} color="#2c2c2c" />
                  </g>
                )}
              </g>
            );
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

          {realPlaced.map((p) => {
            const n = p.node;
            const mine = myKeys.has(n.key);
            const dim = dimOthers && !mine;
            const ending = n.endingId && !n.children.some((c) => !c.phantom) ? ENDING_BY_ID[n.endingId] : null;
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
                    <PixelAvatar status={statusOf(n.path, undefined, n.seed)} lane={stateAt(n.path, n.seed).lane} seed={n.key} size={avatar} title={ending.title} />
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
