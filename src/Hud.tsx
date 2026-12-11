import { useEffect, useRef, useState } from 'react';
import { MID_CHOICES, stateAt, type LifeState } from './content/engine';
import { ENDING_BY_ID } from './content/core';
import { LANE_INFO, STAGES, type Lane } from './content/types';
import { PixelAvatar } from './avatar/PixelAvatar';
import { statusOf, type Status } from './avatar/status';
import { midwayOf, midwayTitle } from './avatar/endings';

/** Money stat -> fake net worth. 0 = $50k, 10 ≈ $5M, 20 ≈ $600M, 30 ≈ $66B. */
export function netWorth(money: number): number {
  return Math.round(50_000 * Math.pow(1.6, money));
}

export function fmtMoney(v: number): string {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(v >= 1e10 ? 0 : 1)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1)}M`;
  if (v >= 1e3) return `$${Math.round(v / 1e3)}k`;
  return `$${v}`;
}

/**
 * Animated pixel avatar of a life (see src/avatar). Pass `path` so the avatar
 * reflects how that life is going; without it, falls back to lane + age.
 */
export function Avatar({ lane, depth, size = 56, path, seed, lifeSeed = 0 }: { lane: Lane | null; depth: number; size?: number; path?: number[]; seed?: string; lifeSeed?: number }) {
  const status: Status = path ? statusOf(path, undefined, lifeSeed) : depth === 0 ? 'newborn' : 'grinding';
  const life = path ? stateAt(path, lifeSeed) : null;
  const endingId = life?.endingId ?? null;
  // at 26 (the big bet) show the midway portrait for where this life is heading
  const midway = life && path && !endingId && path.length === MID_CHOICES ? midwayOf(life, path.length) : null;
  const inner = size - 8 >= 32 ? Math.floor((size - 8) / 32) * 32 : size - 8;
  return (
    <div
      className="pixel-frame shrink-0 grid place-items-center bg-black"
      style={{ width: size, height: size, borderColor: lane ? LANE_INFO[lane].color : '#3ecf8e' }}
    >
      <PixelAvatar status={status} lane={lane} seed={seed ?? (path ? path.join('') : '')} size={inner} ending={endingId ?? midway} title={endingId ? ENDING_BY_ID[endingId]?.title : midway ? midwayTitle(midway) : undefined} />
    </div>
  );
}

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  const filled = Math.max(0, Math.min(10, Math.round(value / 1.5)));
  return (
    <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider">
      <span className="w-10 text-zinc-500">{label}</span>
      <div className="flex gap-[2px]">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="w-2 h-2.5" style={{ background: i < filled ? color : '#27272a' }} />
        ))}
      </div>
    </div>
  );
}

/** Animated number that counts toward the target. */
function useCountUp(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 700);
      const e = 1 - Math.pow(1 - k, 3);
      setV(Math.round(a + (target - a) * e));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export function Hud({ state, depth, compact }: { state: LifeState; depth: number; compact?: boolean }) {
  const worth = netWorth(state.money);
  const shown = useCountUp(worth);
  const prev = useRef(worth);
  const [delta, setDelta] = useState<number | null>(null);
  useEffect(() => {
    if (prev.current !== worth) {
      setDelta(worth - prev.current);
      prev.current = worth;
      const t = setTimeout(() => setDelta(null), 1200);
      return () => clearTimeout(t);
    }
  }, [worth]);
  const lane = state.lane;
  return (
    <div className="pixel-box flex items-center gap-3 p-2.5">
      <Avatar lane={lane} depth={depth} size={compact ? 44 : 56} />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-pixel text-lg text-[#3ecf8e] tabular-nums">{fmtMoney(shown)}</span>
          {delta !== null && (
            <span key={worth} className={`rise text-xs font-pixel ${delta > 0 ? 'text-[#3ecf8e]' : 'text-red-400'}`}>
              {delta > 0 ? '+' : '-'}
              {fmtMoney(Math.abs(delta))}
            </span>
          )}
          <span className="ml-auto text-[10px] uppercase tracking-wider text-zinc-500">
            {lane ? LANE_INFO[lane].label : 'Newborn'} · age {STAGES[Math.min(depth, STAGES.length - 1)].age}
          </span>
        </div>
        {!compact && (
          <div className="mt-1 space-y-0.5">
            <Bar label="clout" value={state.clout} color="#fafafa" />
            <Bar label="chaos" value={state.chaos} color="#f97316" />
          </div>
        )}
      </div>
    </div>
  );
}
