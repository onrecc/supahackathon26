import { useEffect, useMemo, useRef, useState } from 'react';
import { ensureSession, supabase, type LifeRow } from './supabase';
import { isLiving, useLives } from './useLives';
import { Tree } from './Tree';
import { Avatar, Hud, fmtMoney, netWorth } from './Hud';
import { PixelIcon } from './PixelIcon';
import { GlitchFork } from './GlitchFork';
import { ageAt, endingOf, MAX_DEPTH, pathKey, possibleLives, sceneAt, stateAt } from './content/engine';

/** Every distinct life a player could live (scene variants x choices). */
const POSSIBLE_LIVES = possibleLives().toLocaleString('en-US');
import { ENDING_BY_ID, ENDINGS } from './content/core';
import { LANE_INFO, STAGES } from './content/types';

const LS_KEY = 'fork-my-life:current';
const VOTE_URL = 'https://supabase.com/builderday/city/san-francisco/p/fork-my-life';
const SITE_URL = 'https://fork.saarikko.dev';
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const randomSeed = () => Math.floor(Math.random() * 2147483647);

function randomLife(): { path: number[]; seed: number } {
  const seed = randomSeed();
  const p: number[] = [];
  while (p.length < MAX_DEPTH && !stateAt(p, seed).endingId) p.push(Math.floor(Math.random() * 3));
  return { path: p, seed };
}

/** Scroll progress 0..1 of the (invisible) document scroll. */
function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  return p;
}

function useIsMobile() {
  const q = '(max-width: 767px)';
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return m;
}

function useNow(ms = 15000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

function Timeline({ path, seed, last }: { path: number[]; seed: number; last?: number }) {
  const start = last ? Math.max(0, path.length - last) : 0;
  return (
    <ol className="space-y-1 text-sm">
      {path.slice(start).map((c, j) => {
        const i = start + j;
        const scene = sceneAt(path.slice(0, i), undefined, seed);
        const st = stateAt(path.slice(0, i + 1), seed);
        return (
          <li key={i} className="rise flex gap-2 items-baseline">
            <span className="w-7 shrink-0 text-right font-pixel text-[10px] text-zinc-500">{STAGES[i].age}</span>
            <span className="w-2 h-2 shrink-0" style={{ background: st.lane ? LANE_INFO[st.lane].color : '#a1a1aa' }} />
            <span className={i === path.length - 1 ? 'text-white' : 'text-zinc-400'}>{scene?.options[c]?.text}</span>
          </li>
        );
      })}
    </ol>
  );
}

function ShareVote({ path, seed }: { path: number[]; seed: number }) {
  const [copied, setCopied] = useState(false);
  const ending = endingOf(path, seed);
  if (!ending) return null;
  const age = path.length < MAX_DEPTH ? ageAt(path.length) : 60;
  const text = `I died at ${age}: "${ending.title}" ${ending.emoji} what's your ending?`;
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'fork my life.', text, url: SITE_URL });
        return;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${SITE_URL}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`https://x.com/intent/post?text=${encodeURIComponent(`${text} ${SITE_URL}`)}`, '_blank');
    }
  };
  return (
    <div className="grid grid-cols-2 gap-2">
      <a href={VOTE_URL} target="_blank" rel="noopener" className="btn-pixel py-2.5 text-xs text-center">
        vote for us 🗳️
      </a>
      <button onClick={share} className="btn-ghost py-2.5">
        {copied ? 'copied!' : 'share my ending'}
      </button>
    </div>
  );
}

function EndingCard({ path, seed, others }: { path: number[]; seed: number; others?: number }) {
  const ending = endingOf(path, seed);
  if (!ending) return null;
  const early = path.length < MAX_DEPTH;
  const worth = netWorth(stateAt(path, seed).money);
  return (
    <div className="rise pixel-box p-4 text-center">
      <div className="flex justify-center mb-3">
        <Avatar lane={stateAt(path, seed).lane} depth={MAX_DEPTH} size={72} path={path} lifeSeed={seed} />
      </div>
      <div className="font-pixel text-[10px] text-zinc-500 mb-1">
        {early ? `ended at ${ageAt(path.length)}` : 'lived to the grave'} · died worth {fmtMoney(worth)}
      </div>
      <div className="font-pixel text-lg text-white">{ending.title}</div>
      <p className="text-zinc-400 mt-1 text-sm">{ending.epitaph}</p>
      {others !== undefined && (
        <p className="font-pixel text-[10px] text-[#3ecf8e] mt-3">
          {others === 0 ? 'first ever to end here' : `+${plural(others, 'other life', 'other lives')} ended here`}
        </p>
      )}
    </div>
  );
}

function Graveyard({ lives, myLifeId }: { lives: LifeRow[]; myLifeId: string | null }) {
  const groups = useMemo(() => {
    const m = new Map<string, LifeRow[]>();
    for (const l of lives) {
      if (!l.finished) continue;
      const id = endingOf(l.path, l.seed)?.id; // recompute from path so content changes stay consistent
      if (id) m.set(id, [...(m.get(id) ?? []), l]);
    }
    return [...m.entries()].sort((a, b) => b[1].length - a[1].length);
  }, [lives]);
  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="font-pixel text-sm">graveyard</h2>
        <span className="font-pixel text-[10px] text-zinc-500">
          {groups.length}/{ENDINGS.length} endings found
        </span>
      </div>
      {groups.length === 0 && <p className="text-sm text-zinc-500">Nobody has died yet.</p>}
      <ul className="space-y-2">
        {groups.map(([id, ls]) => {
          const e = ENDING_BY_ID[id];
          if (!e) return null;
          return (
            <li key={id} className="rise pixel-box p-2.5">
              <div className="flex items-center gap-2">
                <Avatar lane={stateAt(ls[0].path, ls[0].seed).lane} depth={MAX_DEPTH} size={40} path={ls[0].path} lifeSeed={ls[0].seed} />
                <span className="text-sm flex-1">{e.title}</span>
                <span className="font-pixel text-[10px] text-zinc-400">×{ls.length}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {ls.slice(-40).map((l) => (
                  <span
                    key={l.id}
                    className={`font-pixel text-[9px] px-1.5 py-0.5 ${l.id === myLifeId ? 'bg-[#3ecf8e] text-black' : 'bg-zinc-800 text-zinc-300'}`}
                  >
                    {l.initials?.trim() || '???'}
                  </span>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type Reveal = { atPath: number[]; picked: number; pct: number[] } | null;

export default function App() {
  const { lives: livesMap, patchLocal } = useLives();
  const lives = useMemo(() => [...livesMap.values()], [livesMap]);
  const now = useNow();
  const progress = useScrollProgress();
  const [demoPaths] = useState(() => [randomLife(), randomLife(), randomLife(), randomLife()]);

  const [lifeId, setLifeId] = useState<string | null>(() => localStorage.getItem(LS_KEY));
  const myLife = lifeId ? livesMap.get(lifeId) ?? null : null;
  const [busy, setBusy] = useState(false);
  const [reveal, setReveal] = useState<Reveal>(null);
  const [initials, setInitials] = useState('');
  const [tab, setTab] = useState<'tree' | 'graves'>('tree');
  const [error, setError] = useState<string | null>(null);
  const revealTimer = useRef<number | null>(null);
  const isMobile = useIsMobile();
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [myLife?.path.length, myLife?.finished, reveal === null]);
  const panelRef = useRef<HTMLElement>(null);

  const path = myLife?.path ?? [];
  const mySeed = myLife?.seed ?? 0;
  const playing = !!myLife;
  const finished = !!myLife?.finished;

  const living = lives.filter((l) => isLiving(l, now)).length;
  const dead = lives.filter((l) => l.finished).length;

  // landing: cycle the tree highlight through real lives (random previews if none yet)
  const [clock, setClock] = useState(0);
  useEffect(() => {
    if (playing) return;
    const t0 = performance.now();
    const t = setInterval(() => setClock(performance.now() - t0), 80);
    return () => clearInterval(t);
  }, [playing]);
  const pool = useMemo(() => {
    const seen = new Set<string>();
    const real: { path: number[]; seed: number; initials: string | null }[] = [];
    for (const l of [...lives].reverse()) {
      if (!l.finished) continue;
      const k = pathKey(l.path);
      if (seen.has(k)) continue;
      seen.add(k);
      real.push({ path: l.path, seed: l.seed, initials: l.initials });
      if (real.length >= 24) break;
    }
    return real.length ? real : demoPaths.map((d) => ({ ...d, initials: null }));
  }, [lives, demoPaths]);
  const phase = clock / 3600 + progress * 6;
  const focus = pool[Math.floor(phase) % pool.length];
  const frac = phase - Math.floor(phase);
  const focusShown = Math.min(focus.path.length, Math.floor((frac / 0.7) * focus.path.length) + 1);

  async function startLife() {
    setBusy(true);
    setError(null);
    try {
      await ensureSession();
      const { data, error } = await supabase.from('lives').insert({ path: [] }).select().single();
      if (error) throw error;
      patchLocal(data as LifeRow);
      setLifeId(data.id);
      localStorage.setItem(LS_KEY, data.id);
      setInitials('');
      setTab('tree');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function choose(i: number) {
    if (!myLife || busy || reveal) return;
    const newPath = [...path, i];
    const st = stateAt(newPath, mySeed);
    const done = !!st.endingId;

    const counts = [0, 0, 0];
    const key = pathKey(path);
    for (const l of lives) {
      if (l.id === myLife.id) continue;
      if (l.path.length > path.length && pathKey(l.path.slice(0, path.length)) === key) counts[l.path[path.length]]++;
    }
    counts[i]++;
    const total = counts.reduce((a, b) => a + b, 0);
    setReveal({ atPath: path, picked: i, pct: counts.map((c) => Math.round((c / total) * 100)) });

    patchLocal({ ...myLife, path: newPath, ending_id: st.endingId, finished: done, updated_at: new Date().toISOString() });
    if (revealTimer.current) clearTimeout(revealTimer.current);
    revealTimer.current = window.setTimeout(() => setReveal(null), 1300);
    const { error } = await supabase
      .from('lives')
      .update({ path: newPath, ending_id: st.endingId, finished: done })
      .eq('id', myLife.id);
    if (error) setError(error.message);
  }

  async function saveInitials() {
    if (!myLife) return;
    const v = initials.trim().toUpperCase().slice(0, 4);
    if (!v) return;
    patchLocal({ ...myLife, initials: v });
    const { error } = await supabase.from('lives').update({ initials: v }).eq('id', myLife.id);
    if (error) setError(error.message);
  }

  const myEndingId = myLife?.finished ? endingOf(myLife.path, myLife.seed)?.id : undefined;
  const othersWithMyEnding = myEndingId
    ? lives.filter((l) => l.finished && l.id !== myLife!.id && endingOf(l.path, l.seed)?.id === myEndingId).length
    : 0;

  const scenePath = reveal ? reveal.atPath : path;
  const scene = playing && (!finished || reveal) ? sceneAt(scenePath, undefined, mySeed) : null;
  const treePath = playing ? path : focus.path.slice(0, focusShown);
  const focusDone = focusShown >= focus.path.length;
  const focusEnding = focusDone ? endingOf(focus.path, focus.seed) : null;

  return (
    <>
      <div className="stage flex flex-col md:grid md:grid-cols-[3fr_2fr]">
        {/* left 60%: live git tree */}
        <section className={`relative ${playing ? 'h-[28dvh]' : 'h-[55dvh]'} md:h-auto min-h-0 shrink-0 transition-[height] duration-300 border-b-2 md:border-b-0 md:border-r-2 border-[#2e2e2e] bg-[#0c0c0c]`}>
          {playing && (
            <div className="absolute top-3 left-3 z-10 flex gap-1">
              <button onClick={() => setTab('tree')} className={`tab ${tab === 'tree' ? 'tab-on' : ''}`}>
                live tree
              </button>
              <button onClick={() => setTab('graves')} className={`tab ${tab === 'graves' ? 'tab-on' : ''}`}>
                graveyard
              </button>
            </div>
          )}
          {tab === 'tree' || !playing ? (
            <div className="absolute inset-0 p-3">
              <Tree lives={lives} myPath={treePath} mySeed={playing ? mySeed : focus.seed} ghost={!playing} dimOthers={!playing} now={now} />
            </div>
          ) : (
            <div className="absolute inset-0 overflow-y-auto thin-scroll p-5 pt-14">
              <Graveyard lives={lives} myLifeId={lifeId} />
            </div>
          )}
          {!playing && (
            <div key={pathKey(focus.path)} className="rise absolute bottom-3 right-3 flex items-center gap-2.5 pixel-box px-2.5 py-2">
              <Avatar lane={stateAt(focus.path.slice(0, focusShown), focus.seed).lane} depth={focusShown} size={40} path={focus.path.slice(0, focusShown)} lifeSeed={focus.seed} seed={`${focus.seed}`} />
              <div className="font-pixel text-[10px] leading-tight">
                <div className="text-[#3ecf8e]">{focus.initials?.trim() || (lives.length ? '???' : 'a random life')}</div>
                <div className="text-zinc-400">
                  {focusEnding ? focusEnding.title : `age ${STAGES[Math.min(focusShown, STAGES.length - 1)].age}`}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* right half */}
        <section ref={panelRef} className={`flex-1 min-h-0 ${playing ? 'overflow-y-auto thin-scroll' : 'overflow-hidden'}`}>
          <div className={`max-w-md mx-auto px-4 md:px-6 ${playing ? 'py-3' : 'py-6'} md:py-8 space-y-3 md:space-y-4 min-h-full flex flex-col ${playing ? 'justify-start' : 'justify-center'} md:justify-center`}>
            {!playing && (
              <div className="space-y-6">
                <div>
                  <h1 className="font-pixel text-5xl md:text-7xl leading-[0.95] text-white">
                    <GlitchFork /> my <span className="text-[#3ecf8e]">life.</span>
                  </h1>
                  <p className="mt-4 text-zinc-400 md:text-lg">Choices from crib to grave.</p>
                  <p className="mt-2 font-pixel text-xs md:text-sm text-[#3ecf8e]">{POSSIBLE_LIVES} possible lives</p>
                </div>
                <button onClick={startLife} disabled={busy} className="btn-pixel w-full py-3.5 text-sm">
                  {busy ? 'being born…' : 'start playing'}
                </button>
                <div className="flex gap-4 font-pixel text-[10px] text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <PixelIcon name="live" size={10} color="#3ecf8e" className="animate-pulse" />
                    {living} living now
                  </span>
                  <span className="flex items-center gap-1.5">
                    <PixelIcon name="grave" size={10} color="#71717a" />
                    {plural(dead, 'grave', 'graves')}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <PixelIcon name="fork" size={10} color="#71717a" />
                    {ENDINGS.length} endings
                  </span>
                </div>
                <a
                  href={VOTE_URL}
                  target="_blank"
                  rel="noopener"
                  className="inline-block font-pixel text-[10px] text-zinc-500 hover:text-[#3ecf8e] underline underline-offset-4"
                >
                  like it? vote for us at supabase builder day 🗳️
                </a>
              </div>
            )}
            {playing && scene && (
              <div key={pathKey(scenePath)} className="rise space-y-3">
                <Hud state={stateAt(reveal ? [...scenePath, reveal.picked] : scenePath, mySeed)} depth={scenePath.length} compact={isMobile} />
                <div className="flex items-center font-pixel text-[10px] text-zinc-500">
                  <span>
                    age {STAGES[scenePath.length].age} · {STAGES[scenePath.length].title}
                  </span>
                  <span className="ml-auto">
                    {scenePath.length + 1}/{MAX_DEPTH}
                  </span>
                </div>
                <p className="text-base md:text-lg leading-snug text-white">{scene.prompt}</p>
                <div className="grid gap-2">
                  {scene.options.map((o, i) => {
                    const r = reveal;
                    const picked = r?.picked === i;
                    return (
                      <button
                        key={i}
                        onClick={() => choose(i)}
                        disabled={!!r}
                        className={`option relative overflow-hidden text-left px-3 py-2.5 ${picked ? 'option-picked' : ''} ${r && !picked ? 'opacity-50' : ''}`}
                      >
                        {r && (
                          <span
                            className="absolute inset-y-0 left-0 bg-[#3ecf8e]/15 transition-all duration-700"
                            style={{ width: `${r.pct[i]}%` }}
                          />
                        )}
                        <span className="relative flex justify-between gap-2">
                          <span>{o.text}</span>
                          {r && <span className="font-pixel text-xs text-[#3ecf8e]">{r.pct[i]}%</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {reveal && <p className="font-pixel text-[10px] text-zinc-500">% of everyone at this fork</p>}
              </div>
            )}

            {playing && finished && !reveal && (
              <div className="space-y-3">
                <EndingCard path={path} seed={mySeed} others={othersWithMyEnding} />
                <ShareVote path={path} seed={mySeed} />
                {myLife?.initials ? (
                  <p className="text-center font-pixel text-xs text-zinc-400">
                    your grave reads <span className="text-[#3ecf8e]">{myLife.initials}</span>
                  </p>
                ) : (
                  <form
                    className="flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      saveInitials();
                    }}
                  >
                    <input
                      value={initials}
                      onChange={(e) => setInitials(e.target.value.toUpperCase().slice(0, 4))}
                      placeholder="your initials"
                      maxLength={4}
                      className="flex-1 min-w-0 bg-[#0a0a0a] border-2 border-[#2e2e2e] px-3 py-2 font-pixel text-base md:text-sm uppercase outline-none focus:border-[#3ecf8e]"
                    />
                    <button className="btn-pixel px-4">carve it</button>
                  </form>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={startLife} disabled={busy} className="btn-ghost py-2">
                    fork a new life
                  </button>
                  <button onClick={() => setTab('graves')} className="btn-ghost py-2">
                    see the graveyard
                  </button>
                </div>
              </div>
            )}

            {playing && path.length > 0 && (
              <div>
                <div className="font-pixel text-[10px] text-zinc-500 mb-1">your life</div>
                <Timeline path={path} seed={mySeed} />
              </div>
            )}
            {error && <p className="text-xs text-red-400">{error}</p>}
          </div>
        </section>
      </div>
      <div className="scroll-spacer" aria-hidden />
    </>
  );
}
