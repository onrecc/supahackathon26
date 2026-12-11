// TEMPORARY: neutral fallback endings so the project compiles (and ships cleanly) while lanes are written.
// Marked with `stub: true` so scripts/endings-report.mjs can flag them. Delete when all lanes are real.
import type { EndingText, Lane, LaneEndings, Ordering, Stat, Tier } from '../types';
import { LANE_INFO, LANES, ORDERINGS, STATS, TIERS } from '../types';

const STAT_WORD: Record<Stat, string> = { money: 'rich', clout: 'famous', chaos: 'chaotic' };

function fallback(lane: Lane, top: Stat, early: boolean): EndingText {
  const label = LANE_INFO[lane].label;
  const text: EndingText = early
    ? { emoji: '🚪', title: `Left the ${label} life early, ${STAT_WORD[top]}`, epitaph: 'Walked out mid-story. The sequel is still in stealth.' }
    : { emoji: '🪦', title: `A ${STAT_WORD[top]} ${label} life`, epitaph: 'Lived it all the way to the end. The biography is still being written.' };
  return Object.assign(text, { stub: true });
}

export function stubEndings(lane: Lane): LaneEndings {
  const exits: Record<string, Record<Stat, EndingText>> = {};
  for (let i = 1; i <= 4; i++) exits[`${lane}-exit${i}`] = Object.fromEntries(STATS.map((s) => [s, fallback(lane, s, true)])) as Record<Stat, EndingText>;
  const full = Object.fromEntries(
    LANES.map((m) => [m, Object.fromEntries(ORDERINGS.map((o) => [o, Object.fromEntries(TIERS.map((t) => [t, fallback(lane, o.split('-')[0] as Stat, false)]))]))]),
  ) as Record<Lane, Record<Ordering, Record<Tier, EndingText>>>;
  return { exits, full };
}
