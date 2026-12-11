import { useMemo } from 'react';
import type { LifeRow } from './supabase';
import { isLiving } from './useLives';
import { choiceLabel, MAX_DEPTH, pathKey, stateAt } from './content/engine';
import { ENDING_BY_ID } from './content/core';
import { LANE_INFO, STAGES } from './content/types';
import { PixelIconG } from './PixelIcon';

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
// Every fork spreads sideways; the middle child continues straight like a trunk.
const ROW_H = 58;
const VB_W = 470;
const PAD_L = 56; // room for age labels
const PAD_R = 30;
const TOP = 60; // room for graves + initials
const BOTTOM = 30;

interface Placed {
  node: TNode;
  depth: number;
  x: number;
  y: number;
  parent: Placed | null;
}

/** Tidy tree: leaves spread evenly across the full width, each parent sits
 *  between its children so every fork shows as a clear split. */
function layout(root: TNode) {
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
  const H = TOP + MAX_DEPTH * ROW_H + BOTTOM;
  const span = VB_W - PAD_L - PAD_R;
  for (const p of placed) {
    p.x = PAD_L + ((p.x + 0.5) / leaves) * span;
    p.y = H - BOTTOM - p.depth * ROW_H;
  }
  return { placed, W: VB_W, H, laneW: span / leaves };
}

function edgePath(a: Placed, b: Placed) {
  if (a.x === b.x) return `M${a.x},${a.y} L${b.x},${b.y}`;
  const my = (a.y + b.y) / 2;
  return `M${a.x},${a.y} C${a.x},${my} ${b.x},${my} ${b.x},${b.y}`;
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
  const { placed, H, laneW } = useMemo(() => layout(buildTree(lives, now, ghost ? myPath : null)), [lives, now, ghost, myPath]);

  const myKeys = useMemo(() => {
    const s = new Set<string>();
    if (myPath) for (let d = 0; d <= myPath.length; d++) s.add(pathKey(myPath.slice(0, d)));
    return s;
  }, [myPath]);

  const edges = placed.filter((p) => p.parent);
  edges.sort((a, b) => Number(myKeys.has(a.node.key)) - Number(myKeys.has(b.node.key)));
  const vbW = VB_W;
  const vbX = 0;
  const stub = Math.min(22, Math.max(8, laneW * 0.3));
  const GREEN = '#3ecf8e';

  return (
    <svg viewBox={`${vbX} 0 ${vbW} ${H}`} preserveAspectRatio="xMidYMax meet" className="w-full h-full select-none block">
      {STAGES.map((s, i) => {
        const y = H - BOTTOM - i * ROW_H;
        return (
          <g key={i}>
            <line x1={vbX} x2={vbX + vbW} y1={y} y2={y} stroke="#1c1c1c" strokeDasharray="2 4" />
            <text x={vbX + 6} y={y - 4} fontSize={9} fill="#3f3f46" fontFamily="var(--font-pixel)">
              {i === 0 ? 'born' : `age ${s.age}`}
            </text>
          </g>
        );
      })}
      <text x={vbX + 6} y={H - BOTTOM - MAX_DEPTH * ROW_H - 4} fontSize={9} fill="#3f3f46" fontFamily="var(--font-pixel)">
        grave
      </text>

      {/* faint stubs for options nobody has taken yet */}
      {placed.map((p) => {
        if (p.node.endingId || p.depth >= MAX_DEPTH || (p.node.children.length === 0 && p.node.count === 0)) return null;
        const taken = new Set(p.node.children.map((c) => c.path[c.path.length - 1]));
        return [0, 1, 2]
          .filter((i) => !taken.has(i))
          .map((i) => (
            <path
              key={`${p.node.key}-stub${i}`}
              d={`M${p.x},${p.y} Q${p.x},${p.y - ROW_H * 0.3} ${p.x + (i - 1) * stub},${p.y - ROW_H * 0.42}`}
              fill="none"
              stroke="#262626"
              strokeWidth={1.5}
              strokeDasharray="2 3"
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
            stroke={mine ? GREEN : dim ? '#2a2a2a' : p.node.color}
            strokeOpacity={mine ? 1 : dim ? 1 : 0.8}
            strokeWidth={(mine ? 3.5 : 2) + Math.min(6, Math.sqrt(p.node.count))}
            strokeLinecap="square"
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
        const stroke = mine ? GREEN : dim ? '#2a2a2a' : n.color;
        return (
          <g key={n.key} transform={`translate(${p.x},${p.y})`}>
            <title>{`${STAGES[Math.min(p.depth, STAGES.length - 1)].age}: ${n.label}${ending ? ` → ${ending.title}` : ''} · ${n.count} ${n.count === 1 ? 'life' : 'lives'}${n.initials.length ? `\n${n.initials.join(', ')}` : ''}`}</title>
            {p.depth === 0 ? (
              <rect x={-7} y={-7} width={14} height={14} fill={GREEN} />
            ) : ending ? (
              <PixelIconG name="grave" size={mine ? 16 : 12} color={mine ? GREEN : dim ? '#3a3a3a' : '#a1a1aa'} />
            ) : (
              <rect x={-4} y={-4} width={8} height={8} fill="#0c0c0c" stroke={stroke} strokeWidth={2.5} />
            )}
            {n.living > 0 && (
              <>
                <rect x={-8} y={-8} width={16} height={16} fill={n.color} className="pulse" />
                <rect x={-4} y={-4} width={8} height={8} fill="#fafafa" />
              </>
            )}
            {ending && n.initials.length > 0 && (
              <text
                transform="translate(3,-12) rotate(-60)"
                fontSize={9}
                fill={mine ? GREEN : dim ? '#3f3f46' : '#a1a1aa'}
                fontFamily="var(--font-pixel)"
              >
                {n.initials.slice(0, 5).join(' ')}
                {n.initials.length > 5 ? ` +${n.initials.length - 5}` : ''}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
