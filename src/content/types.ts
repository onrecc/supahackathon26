export type Lane = 'founder' | 'faang' | 'crypto' | 'ai' | 'vc' | 'wellness';
export type Stat = 'money' | 'clout' | 'chaos';

export interface Option {
  /** Button text, <= 60 chars */
  text: string;
  /** Switch the player into another lane after this choice */
  lane?: Lane;
  /** Stat deltas, each in -2..+3 */
  money?: number;
  clout?: number;
  chaos?: number;
  /**
   * Exit id from this lane's endings file (e.g. 'founder-bali'): the life ends right
   * after this choice, on the variant for the dominant stat. A secret ending id also works.
   */
  end?: string;
}

export interface Scene {
  /** Second person, present tense, <= 140 chars */
  prompt: string;
  options: [Option, Option, Option];
}

export interface EndingText {
  emoji: string;
  /** Short headline, <= 50 chars */
  title: string;
  /** Funny epitaph / what happened, <= 140 chars */
  epitaph: string;
}

export interface Ending extends EndingText {
  id: string;
  /** full = lived to the Legacy stage, early = an exit event, secret = a hidden rule */
  kind: 'full' | 'early' | 'secret';
  /** Lane the life ended in (absent for secrets) */
  lane?: Lane;
}

export const STATS: Stat[] = ['money', 'clout', 'chaos'];

/** Highest stat first, then second highest. */
export type Ordering = 'money-clout' | 'money-chaos' | 'clout-money' | 'clout-chaos' | 'chaos-money' | 'chaos-clout';
export const ORDERINGS: Ordering[] = ['money-clout', 'money-chaos', 'clout-money', 'clout-chaos', 'chaos-money', 'chaos-clout'];

/** hi = the top stat went big (you went all the way), lo = it stayed modest (you sort of did). */
export type Tier = 'hi' | 'lo';
export const TIERS: Tier[] = ['hi', 'lo'];

/**
 * Every ending that belongs to one lane.
 * - exits: 4 early-exit events. An option with `end: '<exitId>'` ends the life and
 *   resolves to the variant for the dominant stat at that moment.
 * - full: lives that reach the end in this lane, keyed by the lane you were in at
 *   age 26 (after "The big bet"), then your stat ordering, then the tier.
 *   6 lanes x 6 orderings x 2 tiers = 72 per lane.
 */
export interface LaneEndings {
  exits: Record<string, Record<Stat, EndingText>>;
  full: Record<Lane, Record<Ordering, Record<Tier, EndingText>>>;
}

export const LANES: Lane[] = ['founder', 'faang', 'crypto', 'ai', 'vc', 'wellness'];

export const LANE_INFO: Record<Lane, { label: string; color: string }> = {
  founder: { label: 'Founder', color: '#f97316' },
  faang: { label: 'Big Tech', color: '#3b82f6' },
  crypto: { label: 'Crypto', color: '#eab308' },
  ai: { label: 'AI', color: '#a855f7' },
  vc: { label: 'VC', color: '#22c55e' },
  wellness: { label: 'Wellness', color: '#ec4899' },
};

/** 10 decision stages. Stage 0 is birth (lane-less), stages 1..9 are lane scenes. */
export const STAGES: { age: number; title: string }[] = [
  { age: 0, title: 'Birth' },
  { age: 6, title: 'First computer' },
  { age: 14, title: 'Teen hustle' },
  { age: 18, title: 'College?' },
  { age: 22, title: 'First job' },
  { age: 26, title: 'The big bet' },
  { age: 30, title: 'Raise or crash' },
  { age: 35, title: 'The exit' },
  { age: 45, title: 'Midlife arc' },
  { age: 60, title: 'Legacy' },
];
