import { BIRTH, ENDING_BY_ID, exitEndingId, fullEndingId } from './core';
import type { Ending, Lane, Ordering, Scene, Stat, Tier } from './types';
import { LANES, STAGES } from './types';
import { founder } from './lanes/founder';
import { faang } from './lanes/faang';
import { crypto } from './lanes/crypto';
import { ai } from './lanes/ai';
import { vc } from './lanes/vc';
import { wellness } from './lanes/wellness';

const SCENES: Record<Lane, Scene[][]> = { founder, faang, crypto, ai, vc, wellness };

export const MAX_DEPTH = STAGES.length; // 10 choices

/** The lane you hold after this many choices is your "lane at 26" (after The big bet). */
export const MID_CHOICES = 6;

/** A full life is tier 'hi' when its top stat reaches this. */
export const TIER_AT = 13;

export interface LifeState {
  lane: Lane | null;
  money: number;
  clout: number;
  chaos: number;
  /** set when the life is over */
  endingId: string | null;
  /** lane held at age 26, once reached */
  midLane: Lane | null;
  /** every lane this life has been in, in order of first visit */
  visited: Lane[];
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const pathKey = (path: number[]) => path.join('.');

/**
 * The scene shown at a given path (path = choices made so far). Deterministic
 * for a given life seed: the seed picks which written variant of each scene
 * this life sees, so every variant can appear even at ages with few paths.
 */
export function sceneAt(path: number[], state?: LifeState, seed = 0): Scene | null {
  const s = state ?? stateAt(path, seed);
  if (s.endingId) return null;
  const stage = path.length;
  if (stage === 0) return BIRTH[hash(`${seed}|birth`) % BIRTH.length];
  if (stage >= MAX_DEPTH || !s.lane) return null;
  const variants = SCENES[s.lane][stage - 1];
  return variants[hash(`${seed}|${pathKey(path)}`) % variants.length];
}

/**
 * Number of distinct lives (scene + choice sequences) a player can live,
 * counting every scene variant a seed can pick. Memoised per (lane, stage).
 */
export function possibleLives(): number {
  const memo = new Map<string, number>();
  const count = (lane: Lane, stage: number): number => {
    if (stage >= MAX_DEPTH) return 1;
    const k = `${lane}|${stage}`;
    const hit = memo.get(k);
    if (hit !== undefined) return hit;
    let n = 0;
    for (const sc of SCENES[lane][stage - 1]) for (const o of sc.options) n += o.end ? 1 : count(o.lane ?? lane, stage + 1);
    memo.set(k, n);
    return n;
  };
  let total = 0;
  for (const sc of BIRTH) for (const o of sc.options) total += o.end ? 1 : o.lane ? count(o.lane, 1) : 0;
  return total;
}

/** Stats from highest to lowest; ties keep the order money, clout, chaos. */
function rankStats(s: LifeState): Stat[] {
  const stats: [Stat, number][] = [
    ['money', s.money],
    ['clout', s.clout],
    ['chaos', s.chaos],
  ];
  stats.sort((a, b) => b[1] - a[1]);
  return stats.map((x) => x[0]);
}

const dominantStat = (s: LifeState): Stat => rankStats(s)[0];

/** Secret endings, checked in order when a life reaches the end. Ids match SECRETS in core.ts. */
const SECRET_RULES: [string, (s: LifeState, path: number[]) => boolean][] = [
  ['secret-first-option', (_, p) => p.every((c) => c === 0)],
  ['secret-middle-option', (_, p) => p.every((c) => c === 1)],
  ['secret-last-option', (_, p) => p.filter((c) => c === 2).length >= 9],
  ['secret-six-lives', (s) => s.visited.length >= LANES.length],
  ['secret-net-zero', (s) => s.money + s.clout <= 6],
  ['secret-had-it-all', (s) => s.money >= 13 && s.clout >= 13 && s.chaos <= 6],
  ['secret-entropy', (s) => s.chaos - Math.max(s.money, s.clout) >= 12],
  ['secret-deep-red', (s) => s.money <= -2],
];

function finalEnding(s: LifeState, path: number[]): string {
  for (const [id, rule] of SECRET_RULES) if (rule(s, path)) return id;
  const [first, second] = rankStats(s);
  const ordering = `${first}-${second}` as Ordering;
  const tier: Tier = s[first] >= TIER_AT ? 'hi' : 'lo';
  const lane = s.lane!;
  return fullEndingId(lane, s.midLane ?? lane, ordering, tier);
}

/** Replays a path and returns the resulting life state. */
export function stateAt(path: number[], seed = 0): LifeState {
  const s: LifeState = { lane: null, money: 0, clout: 0, chaos: 0, endingId: null, midLane: null, visited: [] };
  for (let i = 0; i < path.length; i++) {
    const scene = sceneAt(path.slice(0, i), s, seed);
    if (!scene) break;
    const opt = scene.options[path[i]];
    if (!opt) break;
    if (opt.lane) s.lane = opt.lane;
    if (s.lane && !s.visited.includes(s.lane)) s.visited.push(s.lane);
    s.money += opt.money ?? 0;
    s.clout += opt.clout ?? 0;
    s.chaos += opt.chaos ?? 0;
    if (i + 1 === MID_CHOICES) s.midLane = s.lane;
    if (opt.end) {
      const id = ENDING_BY_ID[opt.end] ? opt.end : exitEndingId(opt.end, dominantStat(s));
      if (ENDING_BY_ID[id]) {
        s.endingId = id;
        break;
      }
    }
  }
  if (!s.endingId && path.length >= MAX_DEPTH && s.lane) {
    s.endingId = finalEnding(s, path);
  }
  return s;
}

export function endingOf(path: number[], seed = 0): Ending | null {
  const id = stateAt(path, seed).endingId;
  return id ? ENDING_BY_ID[id] ?? null : null;
}

/** Age at a given depth (for early endings: age of the stage where you ended). */
export function ageAt(depth: number): number {
  if (depth >= STAGES.length) return 80;
  return STAGES[depth].age;
}

/** Short label of the choice taken to reach `path` (last element). */
export function choiceLabel(path: number[], seed = 0): string {
  if (path.length === 0) return 'Born';
  const scene = sceneAt(path.slice(0, -1), undefined, seed);
  return scene?.options[path[path.length - 1]]?.text ?? '';
}
