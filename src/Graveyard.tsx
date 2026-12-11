import { useEffect, useMemo, useRef, useState } from 'react';
import type { LifeRow } from './supabase';
import { Avatar, fmtMoney, netWorth } from './Hud';
import { ageAt, endingOf, MAX_DEPTH, sceneAt, stateAt } from './content/engine';
import { ENDINGS } from './content/core';
import { LANE_INFO, STAGES } from './content/types';
import { PixelAvatar } from './avatar/PixelAvatar';

/** stable pseudo-random in [0,1) from a string, so every grave keeps its spot */
function rand(key: string, salt = 0) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
}

/** 12x14 pixel headstones. o = outline, s = stone, h = highlight, c = crack. */
const SHAPES: { px: string[]; text: string | null; age: string | null }[] = [
  {
    // rounded
    px: [
      '...oooooo...', '..ohhssssso.', '.ohsssssssso', '.ohsssssssso', 'ohssssssssso', 'ohssssssssso', 'ohssssssssso',
      'ohssssssssso', 'ohssssscssso', 'ohsssssscsso', 'ohssssssssso', 'ohssssssssso', 'oooooooooooo', 'oooooooooooo',
    ],
    text: '26%',
    age: '50%',
  },
  {
    // flat slab
    px: [
      '.oooooooooo.', '.ohhhhhhhso.', '.ohssssssso.', '.ohssssssso.', '.ohssssssso.', '.ohssssssso.', '.ohssssssso.',
      '.ohssssssso.', '.ohsssscsso.', '.ohssssssso.', '.ohssssssso.', '.ohssssssso.', 'oooooooooooo', 'oooooooooooo',
    ],
    text: '22%',
    age: '46%',
  },
  {
    // cross
    px: [
      '....oooo....', '....ohso....', '....ohso....', '.oooohsoooo.', '.ohhhhsssso.', '.ohssssssso.', '.oooohsoooo.',
      '....ohso....', '....ohso....', '....ohso....', '....ohso....', '....ohso....', '...oooooo...', '..oooooooo..',
    ],
    text: null, // too thin to carve: name goes on a plaque below
    age: null,
  },
];

function Tombstone({ shape, selected, mine, lane }: { shape: number; selected: boolean; mine: boolean; lane: string }) {
  const fill = selected ? '#d4d4d8' : mine ? '#a7f3d0' : '#71717a';
  const hi = selected ? '#fafafa' : mine ? '#d1fae5' : '#a1a1aa';
  const out = selected ? '#3ecf8e' : '#27272a';
  const colors: Record<string, string> = { o: out, s: fill, h: hi, c: '#3f3f46' };
  return (
    <svg viewBox="0 0 12 14" width="100%" height="100%" shapeRendering="crispEdges" className="absolute inset-0">
      {SHAPES[shape].px.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={colors[ch]} />)),
      )}
      {/* a little flower in the color of the lane they died in */}
      <rect x={11} y={11} width={1} height={1} fill={lane} />
      <rect x={11} y={12} width={1} height={1} fill="#166534" />
    </svg>
  );
}

/** pixel grass tuft */
function Tuft({ x, y, flower }: { x: number; y: number; flower: string | null }) {
  return (
    <svg viewBox="0 0 5 3" width={15} height={9} shapeRendering="crispEdges" className="absolute pointer-events-none" style={{ left: x, top: y }}>
      <rect x={0} y={1} width={1} height={2} fill="#14532d" />
      <rect x={2} y={0} width={1} height={3} fill="#166534" />
      <rect x={4} y={1} width={1} height={2} fill="#14532d" />
      {flower && <rect x={2} y={0} width={1} height={1} fill={flower} />}
    </svg>
  );
}

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

function LifeStory({ life, onShowInTree, onClose }: { life: LifeRow; onShowInTree: () => void; onClose: () => void }) {
  const ending = endingOf(life.path, life.seed);
  const st = stateAt(life.path, life.seed);
  const early = life.path.length < MAX_DEPTH;
  return (
    <div className="rise pixel-box p-3 md:p-4 space-y-3">
      <div className="flex items-start gap-3">
        <Avatar lane={st.lane} depth={MAX_DEPTH} size={52} path={life.path} lifeSeed={life.seed} />
        <div className="flex-1 min-w-0">
          <div className="font-pixel text-xs text-[#3ecf8e]">here lies {life.initials?.trim() || '???'}</div>
          <div className="font-pixel text-sm md:text-base text-white leading-tight mt-0.5">{ending?.title}</div>
          <div className="font-pixel text-[10px] text-zinc-500 mt-1">
            {early ? `died at ${ageAt(life.path.length)}` : 'lived to the grave'} · worth {fmtMoney(netWorth(st.money))}
          </div>
        </div>
        <button onClick={onClose} className="tab" aria-label="Close">
          x
        </button>
      </div>
      {ending && <p className="text-sm text-zinc-300 italic">"{ending.epitaph}"</p>}
      <ol className="space-y-2 border-l-2 border-[#2e2e2e] pl-3">
        {life.path.map((c, i) => {
          const scene = sceneAt(life.path.slice(0, i), undefined, life.seed);
          const lane = stateAt(life.path.slice(0, i + 1), life.seed).lane;
          return (
            <li key={i} className="relative">
              <span className="absolute -left-[17px] top-1 w-2 h-2" style={{ background: lane ? LANE_INFO[lane].color : '#a1a1aa' }} />
              <div className="font-pixel text-[9px] text-zinc-500">age {STAGES[i].age}</div>
              <div className="text-xs text-zinc-500 leading-snug">{scene?.prompt}</div>
              <div className="text-sm text-white leading-snug">→ {scene?.options[c]?.text}</div>
            </li>
          );
        })}
      </ol>
      <button onClick={onShowInTree} className="btn-pixel w-full py-2 text-xs">
        show this life in the tree
      </button>
    </div>
  );
}

export function Graveyard({
  lives,
  myLifeId,
  selectedId,
  onSelect,
  onShowInTree,
}: {
  lives: LifeRow[];
  myLifeId: string | null;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onShowInTree: (life: LifeRow) => void;
}) {
  const dead = useMemo(
    () =>
      lives
        .filter((l) => l.finished && endingOf(l.path, l.seed))
        .sort((a, b) => (a.id === myLifeId ? -1 : b.id === myLifeId ? 1 : b.updated_at.localeCompare(a.updated_at))),
    [lives, myLifeId],
  );
  const found = useMemo(() => new Set(dead.map((l) => endingOf(l.path, l.seed)!.id)).size, [dead]);
  const selected = dead.find((l) => l.id === selectedId) ?? null;
  const [hoverId, setHoverId] = useState<string | null>(null);

  // staggered, jittered rows: reads as a churchyard, not a spreadsheet
  const [fieldRef, w] = useWidth<HTMLDivElement>();
  const ROW = 78;
  const cols = Math.max(3, Math.floor((w || 320) / 84));
  const colW = (w || 320) / (cols + 0.5);
  const placed = dead.map((l, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    return {
      l,
      x: (col + 0.5 + (row % 2 ? 0.5 : 0)) * colW + (rand(l.id, 1) - 0.5) * colW * 0.45,
      y: 24 + row * ROW + (rand(l.id, 2) - 0.5) * 22,
      rot: (rand(l.id, 3) - 0.5) * 10,
      scale: 0.86 + rand(l.id, 4) * 0.24,
      shape: Math.floor(rand(l.id, 5) * SHAPES.length),
    };
  });
  const rows = Math.max(1, Math.ceil(dead.length / cols));
  const fieldH = 24 + rows * ROW + 40;
  const tufts = useMemo(() => {
    const n = Math.round(((w || 320) * fieldH) / 2600);
    const flowers = ['#3ecf8e', '#f472b6', '#fbbf24', '#a78bfa', null, null, null];
    return Array.from({ length: n }, (_, i) => ({
      x: rand(`t${i}`, 7) * ((w || 320) - 15),
      y: rand(`t${i}`, 8) * (fieldH - 9),
      flower: flowers[Math.floor(rand(`t${i}`, 9) * flowers.length)],
    }));
  }, [w, fieldH]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-baseline justify-between px-4 pt-12 md:pt-14 pb-2 shrink-0">
        <h2 className="font-pixel text-sm">graveyard</h2>
        <span className="font-pixel text-[10px] text-zinc-500">
          {dead.length} graves · {found}/{ENDINGS.length} endings found
        </span>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll px-4 pb-4 bg-[linear-gradient(180deg,#0c0c0c_0%,#0b120d_100%)]">
        {dead.length === 0 && <p className="text-sm text-zinc-500">Nobody has died yet.</p>}
        <div ref={fieldRef} className="relative" style={{ height: fieldH }}>
          {/* moon */}
          <svg viewBox="0 0 7 7" width={28} height={28} shapeRendering="crispEdges" className="absolute right-1 -top-1 opacity-60 pointer-events-none">
            <path d="M2 0h3v1h1v1h1v3h-1v1h-1v1h-3v-1h-1v-1h-1v-3h1v-1h1z" fill="#e4e4e7" />
            <rect x={4} y={2} width={1} height={1} fill="#a1a1aa" />
            <rect x={2} y={4} width={1} height={1} fill="#a1a1aa" />
          </svg>
          {tufts.map((t, i) => (
            <Tuft key={i} {...t} />
          ))}
          {placed.map(({ l, x, y, rot, scale, shape }) => {
            const st = stateAt(l.path, l.seed);
            const isSel = l.id === selectedId;
            const dim = selectedId && !isSel;
            const sh = SHAPES[shape];
            return (
              <button
                key={l.id}
                onClick={() => onSelect(isSel ? null : l.id)}
                onMouseEnter={() => setHoverId(l.id)}
                onMouseLeave={() => setHoverId((h) => (h === l.id ? null : h))}
                title={endingOf(l.path, l.seed)?.title}
                className={`absolute flex flex-col items-center transition duration-200 ${dim ? 'opacity-25 grayscale' : ''}`}
                style={{
                  left: x - 24,
                  top: y,
                  zIndex: isSel ? 999 : Math.round(y),
                  transform: `rotate(${rot}deg) scale(${scale}) translateY(${isSel ? -4 : 0}px)`,
                  transformOrigin: '50% 100%',
                }}
              >
                {/* the ghost of this life rises out of the grave */}
                {(isSel || hoverId === l.id) && st.endingId && (
                  <div className="grave-ghost absolute left-1/2 bottom-full pointer-events-none">
                    <PixelAvatar status="ghost" lane={st.lane} seed={l.path.join('')} ending={st.endingId} size={32} title={endingOf(l.path, l.seed)?.title} />
                  </div>
                )}
                <div className="relative w-12 h-14">
                  <Tombstone shape={shape} selected={isSel} mine={l.id === myLifeId} lane={st.lane ? LANE_INFO[st.lane].color : '#a1a1aa'} />
                  {sh.text && (
                    <div className="absolute inset-x-0 text-center font-pixel text-[10px] leading-none text-zinc-900" style={{ top: sh.text }}>
                      {l.initials?.trim() || '???'}
                    </div>
                  )}
                  {sh.age && (
                    <div className="absolute inset-x-0 text-center font-pixel text-[7px] leading-none text-zinc-800" style={{ top: sh.age }}>
                      {ageAt(l.path.length)}
                    </div>
                  )}
                </div>
                {/* dirt mound */}
                <div className="w-14 h-1.5 bg-[#1c1917] border-t-2 border-[#166534]" />
                {!sh.text && (
                  <div className={`mt-0.5 px-1 font-pixel text-[8px] leading-tight ${isSel ? 'bg-[#3ecf8e] text-black' : 'bg-zinc-800 text-zinc-300'}`}>
                    {l.initials?.trim() || '???'}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {selected && (
        <div className="shrink-0 max-h-[60%] overflow-y-auto thin-scroll px-4 pb-4 pt-1 border-t-2 border-[#2e2e2e] bg-[#0c0c0c]">
          <LifeStory life={selected} onShowInTree={() => onShowInTree(selected)} onClose={() => onSelect(null)} />
        </div>
      )}
    </div>
  );
}
