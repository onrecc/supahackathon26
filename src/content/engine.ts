import { BIRTH, ENDING_BY_ID, laneEnding } from './core';
import type { Ending, Lane, Scene, Stat } from './types';
import { STAGES } from './types';
import { founder } from './lanes/founder';
import { faang } from './lanes/faang';
import { crypto } from './lanes/crypto';
import { ai } from './lanes/ai';
import { vc } from './lanes/vc';
import { wellness } from './lanes/wellness';

const SCENES: Record<Lane, Scene[][]> = { founder, faang, crypto, ai, vc, wellness };

export const MAX_DEPTH = STAGES.length; // 10 choices

export interface LifeState {
  lane: Lane | null;
  money: number;
  clout: number;
  chaos: number;
  /** set when the life is over */
  endingId: string | null;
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

/** The scene shown at a given path (path = choices made so far). Deterministic. */
export function sceneAt(path: number[], state?: LifeState): Scene | null {
  const s = state ?? stateAt(path);
  if (s.endingId) return null;
  const stage = path.length;
  if (stage === 0) return BIRTH[hash('birth') % BIRTH.length];
  if (stage >= MAX_DEPTH || !s.lane) return null;
  const variants = SCENES[s.lane][stage - 1];
  return variants[hash(pathKey(path)) % variants.length];
}

function dominantStat(s: LifeState): Stat {
  const stats: [Stat, number][] = [
    ['money', s.money],
    ['clout', s.clout],
    ['chaos', s.chaos],
  ];
  stats.sort((a, b) => b[1] - a[1]);
  return stats[0][0];
}

/** Replays a path and returns the resulting life state. */
export function stateAt(path: number[]): LifeState {
  const s: LifeState = { lane: null, money: 0, clout: 0, chaos: 0, endingId: null };
  for (let i = 0; i < path.length; i++) {
    const scene = sceneAt(path.slice(0, i), s);
    if (!scene) break;
    const opt = scene.options[path[i]];
    if (!opt) break;
    if (opt.lane) s.lane = opt.lane;
    s.money += opt.money ?? 0;
    s.clout += opt.clout ?? 0;
    s.chaos += opt.chaos ?? 0;
    if (opt.end && ENDING_BY_ID[opt.end]) {
      s.endingId = opt.end;
      break;
    }
  }
  if (!s.endingId && path.length >= MAX_DEPTH && s.lane) {
    s.endingId = laneEnding(s.lane, dominantStat(s));
  }
  return s;
}

export function endingOf(path: number[]): Ending | null {
  const id = stateAt(path).endingId;
  return id ? ENDING_BY_ID[id] ?? null : null;
}

/** Age at a given depth (for early endings: age of the stage where you ended). */
export function ageAt(depth: number): number {
  if (depth >= STAGES.length) return 80;
  return STAGES[depth].age;
}

/** Short label of the choice taken to reach `path` (last element). */
export function choiceLabel(path: number[]): string {
  if (path.length === 0) return 'Born';
  const scene = sceneAt(path.slice(0, -1));
  return scene?.options[path[path.length - 1]]?.text ?? '';
}
