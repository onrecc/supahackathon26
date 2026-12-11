import { useEffect, useState } from 'react';

// Every few seconds "Fork" flickers into "F*ck" for a split second, like a
// broken censor filter. Both words sit in the same grid cell so the heading
// never shifts. Screen readers always get "Fork".

// [word shown, how long it stays] for one flicker burst.
// A tiny flicker-in, then "F*ck" holds for a third of a second.
const BURST: Array<[boolean, number]> = [
  [true, 50], [false, 40], [true, 333], [false, 0],
];
const FIRST_DELAY = [6500, 9000];
const NEXT_DELAY = [5000, 11000];

const rand = ([a, b]: number[]) => a + Math.random() * (b - a);

export function GlitchFork() {
  const [swear, setSwear] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    let cancelled = false;

    const burst = (i: number) => {
      if (cancelled) return;
      if (reduce) {
        // No flicker: one calm swap.
        setSwear(true);
        timer = window.setTimeout(() => { setSwear(false); schedule(NEXT_DELAY); }, 333);
        return;
      }
      const [on, ms] = BURST[i];
      setSwear(on);
      if (i === BURST.length - 1) schedule(NEXT_DELAY);
      else timer = window.setTimeout(() => burst(i + 1), ms);
    };
    const schedule = (range: number[]) => {
      timer = window.setTimeout(() => {
        // Don't waste the joke on a hidden tab.
        if (document.hidden) schedule(NEXT_DELAY);
        else burst(0);
      }, rand(range));
    };

    schedule(FIRST_DELAY);
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);

  return (
    <span className="glitch-fork" aria-label="Fork" data-swear={swear || undefined}>
      <span aria-hidden="true" className="glitch-fork-word">Fork</span>
      <span aria-hidden="true" className="glitch-fork-word glitch-fork-swear">F*ck</span>
    </span>
  );
}
