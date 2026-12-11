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
  /** Early ending id: life ends right after this choice */
  end?: string;
}

export interface Scene {
  /** Second person, present tense, <= 140 chars */
  prompt: string;
  options: [Option, Option, Option];
}

export interface Ending {
  id: string;
  emoji: string;
  /** Short headline, <= 50 chars */
  title: string;
  /** Funny epitaph / what happened, <= 140 chars */
  epitaph: string;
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
