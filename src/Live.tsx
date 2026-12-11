import { useEffect, useMemo, useRef, useState } from 'react';
import qrcode from 'qrcode-generator';
import type { LifeRow } from './supabase';
import { isLiving, useLives } from './useLives';
import { Tree } from './Tree';
import { Avatar, fmtMoney, netWorth } from './Hud';
import { PixelIcon } from './PixelIcon';
import { GlitchFork } from './GlitchFork';
import { ageAt, endingOf, MAX_DEPTH, sceneAt, stateAt } from './content/engine';
import { LANE_INFO, STAGES } from './content/types';

const JOIN_URL = 'https://fork.saarikko.dev';

/** Pixel QR code as crisp SVG squares. */
function Qr({ text, size }: { text: string; size: number }) {
  const cells = useMemo(() => {
    const q = qrcode(0, 'M');
    q.addData(text);
    q.make();
    const n = q.getModuleCount();
    const out: [number, number][] = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) out.push([x, y]);
    return { n, out };
  }, [text]);
  const pad = 2;
  const v = cells.n + pad * 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${v} ${v}`} shapeRendering="crispEdges" className="block">
      <rect width={v} height={v} fill="#fafafa" />
      {cells.out.map(([x, y]) => (
        <rect key={`${x}.${y}`} x={x + pad} y={y + pad} width={1} height={1} fill="#0a0a0a" />
      ))}
    </svg>
  );
}

type Ev = { id: number; life: LifeRow; kind: 'born' | 'chose' | 'died' | 'carved'; text: string; color: string };

/** Projector view: everyone plays on their phones, the room watches the tree grow. */
export function Live() {
  const { lives: map, loaded } = useLives();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 3000);
    return () => clearInterval(t);
  }, []);
  // press R to start a fresh tree from this moment, A to show all lives again
  // press R to start a fresh tree from this moment (a snapshot of every life's
  // progress, so it doesn't depend on this laptop's clock), A to show all again
  const mapRef = useRef(map);
  mapRef.current = map;
  const snapshot = () => new Map([...mapRef.current.values()].map((l) => [l.id, l.path.length]));
  const [baseline, setBaseline] = useState<Map<string, number> | null>(null);
  const wantFresh = useRef(new URLSearchParams(location.search).has('fresh'));
  useEffect(() => {
    if (loaded && wantFresh.current) {
      wantFresh.current = false;
      setBaseline(snapshot());
      setEvents([]);
    }
  }, [loaded]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      // only the projector view resets: no data is deleted
      if (e.key === 'r') {
        setBaseline(snapshot());
        setEvents([]);
      }
      if (e.key === 'a') setBaseline(null);
      if (e.key === 'f') document.documentElement.requestFullscreen?.();
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);
  const lives = useMemo(
    () => [...map.values()].filter((l) => !baseline || !baseline.has(l.id) || l.path.length > baseline.get(l.id)!),
    [map, baseline],
  );

  // turn realtime changes into a feed of events
  const prev = useRef<Map<string, LifeRow> | null>(null);
  const [events, setEvents] = useState<Ev[]>([]);
  const nextId = useRef(0);
  useEffect(() => {
    if (!loaded) return;
    const before = prev.current;
    prev.current = map;
    if (!before) return;
    const fresh: Ev[] = [];
    for (const l of map.values()) {
      const o = before.get(l.id);
      const who = l.initials?.trim() || 'someone';
      const st = stateAt(l.path, l.seed);
      const color = st.lane ? LANE_INFO[st.lane].color : '#3ecf8e';
      if (!o) fresh.push({ id: nextId.current++, life: l, kind: 'born', text: `${who} was born`, color });
      else if (l.path.length > o.path.length) {
        const i = l.path.length - 1;
        const opt = sceneAt(l.path.slice(0, i), undefined, l.seed)?.options[l.path[i]]?.text;
        if (opt) fresh.push({ id: nextId.current++, life: l, kind: 'chose', text: `${who} at ${STAGES[i].age}: ${opt}`, color });
        if (l.finished) {
          const e = endingOf(l.path, l.seed);
          const age = l.path.length < MAX_DEPTH ? ageAt(l.path.length) : 60;
          if (e) fresh.push({ id: nextId.current++, life: l, kind: 'died', text: `☠ ${who} died at ${age}: ${e.title} ${e.emoji}`, color });
        }
      } else if (l.initials && !o.initials) fresh.push({ id: nextId.current++, life: l, kind: 'carved', text: `🪦 ${l.initials} carved their grave`, color });
    }
    if (fresh.length) setEvents((ev) => [...fresh.reverse(), ...ev].slice(0, 14));
  }, [map, loaded]);

  const latest = events[0]?.life;
  const lastDeath = events.find((e) => e.kind === 'died')?.life;
  const living = lives.filter((l) => isLiving(l, now)).length;
  const dead = lives.filter((l) => l.finished).length;

  const topEndings = useMemo(() => {
    const c = new Map<string, { n: number; title: string; emoji: string }>();
    for (const l of lives) {
      if (!l.finished) continue;
      const e = endingOf(l.path, l.seed);
      if (!e) continue;
      const cur = c.get(e.id) ?? { n: 0, title: e.title, emoji: e.emoji };
      cur.n++;
      c.set(e.id, cur);
    }
    return [...c.values()].sort((a, b) => b.n - a.n).slice(0, 4);
  }, [lives]);

  const richest = useMemo(
    () =>
      lives
        .filter((l) => l.finished)
        .map((l) => ({ l, worth: netWorth(stateAt(l.path, l.seed).money) }))
        .sort((a, b) => b.worth - a.worth)
        .slice(0, 5),
    [lives],
  );

  return (
    <div className="stage grid grid-cols-[1fr_minmax(340px,30vw)] bg-[#0c0c0c]">
      <section className="relative min-h-0 border-r-2 border-[#2e2e2e] p-4">
        <Tree lives={lives} myPath={latest?.path ?? null} mySeed={latest?.seed ?? 0} now={now} />
        <div className="absolute top-4 left-4 flex gap-4 font-pixel text-sm text-zinc-400">
          <span className="flex items-center gap-2">
            <PixelIcon name="live" size={14} color="#3ecf8e" className="animate-pulse" />
            {living} playing now
          </span>
          <span className="flex items-center gap-2">
            <PixelIcon name="grave" size={14} color="#71717a" />
            {dead} graves
          </span>
          <span className="flex items-center gap-2">
            <PixelIcon name="fork" size={14} color="#71717a" />
            {lives.length} lives{baseline ? ' this session' : ''}
          </span>
        </div>
      </section>
      <section className="min-h-0 flex flex-col gap-4 p-5 overflow-hidden">
        <h1 className="font-pixel text-4xl xl:text-5xl leading-[0.95] text-white">
          <GlitchFork /> my <span className="text-[#3ecf8e]">life.</span>
        </h1>
        <div className="flex flex-col gap-3">
          <div className="pixel-box p-2 self-start">
            <Qr text={JOIN_URL} size={Math.min(220, Math.round(window.innerHeight * 0.24))} />
          </div>
          <div className="font-pixel leading-snug">
            <div className="text-sm text-zinc-300">scan &amp; play</div>
            <div className="text-[#3ecf8e] mt-1 text-lg whitespace-nowrap">fork.saarikko.dev</div>
            <div className="text-zinc-500 text-[10px] mt-1">watch your life grow on the big tree</div>
          </div>
        </div>
        {lastDeath && (
          <div key={lastDeath.id + lastDeath.updated_at} className="rise pixel-box p-3 flex items-center gap-3">
            <Avatar lane={stateAt(lastDeath.path, lastDeath.seed).lane} depth={MAX_DEPTH} size={64} path={lastDeath.path} lifeSeed={lastDeath.seed} />
            <div className="min-w-0">
              <div className="font-pixel text-[10px] text-zinc-500">latest death · {lastDeath.initials?.trim() || '???'}</div>
              <div className="font-pixel text-white">{endingOf(lastDeath.path, lastDeath.seed)?.title}</div>
              <div className="text-xs text-zinc-400 line-clamp-2">{endingOf(lastDeath.path, lastDeath.seed)?.epitaph}</div>
            </div>
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-hidden">
          <div className="font-pixel text-[10px] text-zinc-500 mb-2">live feed</div>
          <ol className="space-y-1.5">
            {events.length === 0 && <li className="text-sm text-zinc-500">waiting for the first fork…</li>}
            {events.map((e) => (
              <li key={e.id} className="rise flex gap-2 items-baseline text-sm">
                <span className="w-2 h-2 shrink-0" style={{ background: e.color }} />
                <span className={e.kind === 'died' ? 'text-white' : 'text-zinc-400'}>{e.text}</span>
              </li>
            ))}
          </ol>
        </div>
        {richest.length > 0 && (
          <div>
            <div className="font-pixel text-[10px] text-zinc-500 mb-1">richest lives 💰</div>
            <ol className="space-y-1">
              {richest.map(({ l, worth }, i) => (
                <li key={l.id} className="flex items-center gap-2 text-sm">
                  <span className="font-pixel text-[10px] text-zinc-500 w-3">{i + 1}</span>
                  <Avatar lane={stateAt(l.path, l.seed).lane} depth={MAX_DEPTH} size={28} path={l.path} lifeSeed={l.seed} />
                  <span className="font-pixel text-xs text-white w-10 shrink-0">{l.initials?.trim() || '???'}</span>
                  <span className="truncate text-zinc-400">{endingOf(l.path, l.seed)?.title}</span>
                  <span className="font-pixel text-[#3ecf8e] ml-auto shrink-0">{fmtMoney(worth)}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        {topEndings.length > 0 && (
          <div>
            <div className="font-pixel text-[10px] text-zinc-500 mb-1">most common deaths</div>
            {topEndings.map((t) => (
              <div key={t.title} className="flex justify-between text-sm text-zinc-300">
                <span className="truncate">
                  {t.emoji} {t.title}
                </span>
                <span className="font-pixel text-[#3ecf8e] ml-2">{t.n}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
