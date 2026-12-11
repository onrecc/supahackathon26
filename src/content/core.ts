import type { Ending, EndingText, Lane, LaneEndings, Ordering, Scene, Stat, Tier } from './types';
import { LANES, ORDERINGS, STATS, TIERS } from './types';
import { founderEndings } from './endings/founder';
import { faangEndings } from './endings/faang';
import { cryptoEndings } from './endings/crypto';
import { aiEndings } from './endings/ai';
import { vcEndings } from './endings/vc';
import { wellnessEndings } from './endings/wellness';

/** Stage 0: birth. Picks your starting lane. */
export const BIRTH: Scene[] = [
  {
    prompt: 'You are born in Palo Alto. Your first word is "synergy". The nurse asks what you want to be.',
    options: [
      { text: 'Point at the iPad. Swipe right.', lane: 'founder', chaos: 1, clout: 1 },
      { text: 'Stare at the free snacks in the lobby', lane: 'faang', money: 1 },
      { text: 'Scream until someone says "gm"', lane: 'crypto', chaos: 2 },
    ],
  },
  {
    prompt: 'You are born in a WeWork. Your parents are both PMs. They A/B test your name.',
    options: [
      { text: 'Optimize for vibes. Become a cold-plunge baby.', lane: 'wellness', clout: 1 },
      { text: 'Ask the hospital Wi-Fi to write you a poem', lane: 'ai', chaos: 1 },
      { text: 'Offer your pacifier a term sheet', lane: 'vc', money: 1, clout: 1 },
    ],
  },
];

export const LANE_ENDINGS: Record<Lane, LaneEndings> = {
  founder: founderEndings,
  faang: faangEndings,
  crypto: cryptoEndings,
  ai: aiEndings,
  vc: vcEndings,
  wellness: wellnessEndings,
};

/** Full-life ending id: final lane, lane at 26, stat ordering, tier. */
export const fullEndingId = (lane: Lane, midLane: Lane, ordering: Ordering, tier: Tier) =>
  `${lane}.${midLane}.${ordering}.${tier}`;

/** Early-exit ending id: the exit plus the dominant stat when you left. */
export const exitEndingId = (exit: string, stat: Stat) => `${exit}-${stat}`;

/**
 * Secret endings: hidden rules checked when a life reaches the end, before the lane
 * endings. The rules live in engine.ts (SECRET_RULES), in the same order as here.
 */
export const SECRETS: (EndingText & { id: string })[] = [
  { id: 'secret-first-option', emoji: '1️⃣', title: 'Took the first offer. Every time.', epitaph: 'Never scrolled past the first option in 60 years. Terms and conditions: accepted.' },
  { id: 'secret-middle-option', emoji: '⚖️', title: 'Middle child of destiny', epitaph: 'Picked the middle option ten times in a row. Life responded by being exactly fine.' },
  { id: 'secret-last-option', emoji: '🔚', title: 'Always read to the end', epitaph: 'Picked the last option nine times out of ten. The tenth was a misclick. Contrarian to the tombstone.' },
  { id: 'secret-six-lives', emoji: '🎴', title: 'Lived six lives in one', epitaph: 'Founder, employee, degen, researcher, investor, guru. Your LinkedIn needed a second page.' },
  { id: 'secret-net-zero', emoji: '0️⃣', title: 'Net zero', epitaph: 'Sixty years of hustle. Barely a dollar, barely a follower. The universe balanced its books on you.' },
  { id: 'secret-had-it-all', emoji: '👑', title: 'Actually had it all', epitaph: 'Rich, famous, and calm. Scientists studied your brain. It was just naps.' },
  { id: 'secret-entropy', emoji: '🌪️', title: 'Agent of pure entropy', epitaph: 'Every choice made things weirder. Physicists now measure disorder in units named after you.' },
  { id: 'secret-deep-red', emoji: '🩸', title: 'Died owing everyone money', epitaph: 'Sixty years in tech, net negative. The estate sale was mostly unpaid invoices and one signed vest.' },
];

function build(): Ending[] {
  const out: Ending[] = [];
  for (const lane of LANES) {
    const le = LANE_ENDINGS[lane];
    for (const [exit, byStat] of Object.entries(le.exits)) {
      for (const st of STATS) out.push({ ...byStat[st], id: exitEndingId(exit, st), kind: 'early', lane });
    }
    for (const mid of LANES) {
      for (const o of ORDERINGS) {
        for (const t of TIERS) out.push({ ...le.full[mid][o][t], id: fullEndingId(lane, mid, o, t), kind: 'full', lane });
      }
    }
  }
  for (const s of SECRETS) out.push({ ...s, kind: 'secret' });
  return out;
}

export const ENDINGS: Ending[] = build();

export const ENDING_BY_ID: Record<string, Ending> = Object.fromEntries(ENDINGS.map((e) => [e.id, e]));
