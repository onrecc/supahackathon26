import { useMemo } from 'react';
import { hierarchy, tree as d3tree, type HierarchyPointNode } from 'd3-hierarchy';
import { linkRadial } from 'd3-shape';
import type { LifeRow } from './supabase';
import { isLiving } from './useLives';
import { choiceLabel, MAX_DEPTH, pathKey, stateAt } from './content/engine';
import { ENDING_BY_ID } from './content/core';
import { LANE_INFO, STAGES } from './content/types';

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

const R = 420; // radius of outermost ring

function buildTree(lives: LifeRow[], now: number): TNode {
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
  // stable child order by option index
  for (const n of nodes.values()) n.children.sort((a, b) => a.path[a.path.length - 1] - b.path[b.path.length - 1]);
  return root;
}

export function Tree({ lives, myPath, now }: { lives: LifeRow[]; myPath: number[] | null; now: number }) {
  const { nodes, links } = useMemo(() => {
    const root = hierarchy(buildTree(lives, now));
    const layout = d3tree<TNode>()
      .size([2 * Math.PI, R])
      .separation((a, b) => (a.parent === b.parent ? 1 : 1.6) / Math.max(a.depth, 1));
    const laid = layout(root);
    // force radius by stage depth so rings line up
    laid.each((n) => (n.y = (n.depth / MAX_DEPTH) * R));
    return { nodes: laid.descendants(), links: laid.links() };
  }, [lives, now]);

  const myKeys = useMemo(() => {
    const s = new Set<string>();
    if (myPath) for (let d = 0; d <= myPath.length; d++) s.add(pathKey(myPath.slice(0, d)));
    return s;
  }, [myPath]);

  const radial = linkRadial<{ source: HierarchyPointNode<TNode>; target: HierarchyPointNode<TNode> }, HierarchyPointNode<TNode>>()
    .angle((d) => d.x)
    .radius((d) => d.y);

  const showInitials = nodes.filter((n) => n.data.initials.length).length <= 120;
  const pos = (n: HierarchyPointNode<TNode>) => {
    const a = n.x - Math.PI / 2;
    return [Math.cos(a) * n.y, Math.sin(a) * n.y] as const;
  };

  return (
    <svg viewBox={`${-R - 70} ${-R - 70} ${2 * R + 140} ${2 * R + 140}`} className="w-full h-full select-none">
      {/* stage rings */}
      {STAGES.map((s, i) =>
        i === 0 ? null : (
          <g key={i}>
            <circle r={(i / MAX_DEPTH) * R} fill="none" stroke="#27272a" strokeDasharray="2 6" />
            <text y={-(i / MAX_DEPTH) * R - 4} textAnchor="middle" fontSize={10} fill="#52525b">
              {s.age}
            </text>
          </g>
        ),
      )}
      <circle r={R} fill="none" stroke="#3f3f46" strokeDasharray="2 6" />
      <text y={-R - 6} textAnchor="middle" fontSize={11} fill="#71717a">
        🪦 grave
      </text>

      {/* links */}
      {links.map((l) => {
        const mine = myKeys.has(l.target.data.key);
        return (
          <path
            key={l.target.data.key}
            d={radial(l) ?? ''}
            fill="none"
            stroke={mine ? '#fafafa' : l.target.data.color}
            strokeOpacity={mine ? 1 : 0.75}
            strokeWidth={(mine ? 2 : 0.8) + Math.sqrt(l.target.data.count) * 1.6}
            strokeLinecap="round"
            className="tree-link"
          >
            <title>{`${l.target.data.label} · ${l.target.data.count} ${l.target.data.count === 1 ? 'life' : 'lives'}`}</title>
          </path>
        );
      })}

      {/* nodes */}
      {nodes.map((n) => {
        const [x, y] = pos(n);
        const ending = n.data.endingId ? ENDING_BY_ID[n.data.endingId] : null;
        const mine = myKeys.has(n.data.key);
        const angleDeg = (n.x * 180) / Math.PI - 90;
        const flip = angleDeg > 90 && angleDeg < 270;
        return (
          <g key={n.data.key} transform={`translate(${x},${y})`}>
            <title>{`${n.data.label}${ending ? ` → ${ending.title}` : ''} · ${n.data.count} ${n.data.count === 1 ? 'life' : 'lives'}${n.data.initials.length ? `\n${n.data.initials.join(', ')}` : ''}`}</title>
            {n.depth === 0 ? (
              <text textAnchor="middle" dominantBaseline="central" fontSize={28}>
                👶
              </text>
            ) : ending ? (
              <>
                <text textAnchor="middle" dominantBaseline="central" fontSize={mine ? 22 : 16}>
                  {ending.emoji}
                </text>
                {showInitials && n.data.initials.length > 0 && (
                  <text
                    transform={`rotate(${flip ? angleDeg - 180 : angleDeg})`}
                    x={flip ? -14 : 14}
                    textAnchor={flip ? 'end' : 'start'}
                    dominantBaseline="central"
                    fontSize={10}
                    fill={mine ? '#fafafa' : '#a1a1aa'}
                    fontWeight={mine ? 700 : 400}
                  >
                    {n.data.initials.slice(0, 6).join(' ')}
                    {n.data.initials.length > 6 ? ` +${n.data.initials.length - 6}` : ''}
                  </text>
                )}
              </>
            ) : (
              <circle r={mine ? 4 : 2.5} fill={mine ? '#fafafa' : n.data.color} />
            )}
            {n.data.living > 0 && (
              <>
                <circle r={7} fill={n.data.color} className="pulse" />
                <circle r={4} fill="#fafafa" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
