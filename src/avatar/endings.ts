import { LANE_INFO, type Lane, type Ordering, type Stat, type Tier } from '../content/types';
import {
  bake,
  blush,
  BOB,
  C,
  darken,
  drawBody,
  eyes,
  Grid,
  lookFor,
  mix,
  mouths,
  pal,
  sparkle,
  at,
  type Ctx,
  type Look,
} from './sprites';

/**
 * One pixel portrait per ending (512 in all), composed from what the ending is:
 *
 * - full lives (lane.midLane.ordering.tier, 432): an old-age portrait on a
 *   pedestal. Final lane = outfit + signature prop, lane at 26 = a floating
 *   memento, top stat = expression + effects, second stat = an accent,
 *   tier = gold pedestal with laurels (hi) or a stone one (lo).
 * - early exits (exit-stat, 72): a scene per exit, with a stat overlay.
 * - secrets (8): one-off portraits.
 */

type Draw = (g: Grid, f: number) => void;

// ---------------------------------------------------------------- parts

/** A memento from the lane you were in at 26, tinted in that lane's colour. */
const MEMENTO: Record<Lane, string[]> = {
  founder: ['..w..', '.wlw.', '.wbw.', '.www.', 'r.o.r'],
  faang: ['.lll.', 'lwlwl', 'lllll', 'lwlwl', 'lllll'],
  crypto: ['.lll.', 'lLlLl', 'llLll', 'lLlLl', '.lll.'],
  ai: ['g.g.g', '.LLL.', 'gLlLg', '.LLL.', 'g.g.g'],
  vc: ['..L..', '.lll.', 'llwll', 'lllll', '.lll.'],
  wellness: ['..l..', '.lll.', 'lLlLl', '.LLL.', '.....'],
};

function memento(g: Grid, f: number, mid: Lane) {
  const col = LANE_INFO[mid].color;
  const y = 3 + [0, -1, -1, 0, 0][f];
  // soft glow tile behind so it reads as a keepsake
  g.rect(0, y - 1, 7, 7, 'rgba(255,255,255,0.06)');
  g.art(MEMENTO[mid], 1, y, { l: col, L: darken(col, 0.35), w: C.white, b: '#38bdf8', r: C.orange, o: C.gold, g: '#a1a1aa' });
}

/** Signature prop for the lane you ended in. */
function laneProp(x: Ctx, lane: Lane) {
  const col = LANE_INFO[lane].color;
  switch (lane) {
    case 'founder': // hoodie strings + laptop under the arm
      at(x, 4, 11, C.white), at(x, 4, 12, C.white), at(x, 7, 11, C.white), at(x, 7, 12, C.white);
      x.g.rect(x.ox + 11, x.oy + x.dy + 11, 2, 5, '#9ca3af');
      x.g.set(x.ox + 12, x.oy + x.dy + 13, col);
      break;
    case 'faang': // lanyard + badge
      at(x, 3, 10, C.red), at(x, 4, 11, C.red), at(x, 8, 10, C.red), at(x, 7, 11, C.red);
      x.g.art(['ww', 'wb', 'ww'], x.ox + 5, x.oy + x.dy + 12, { w: C.white, b: col });
      break;
    case 'crypto': // gold chain with a coin pendant
      for (const [px, py] of [[3, 10], [8, 10], [4, 11], [7, 11]]) at(x, px, py, C.gold);
      x.g.art(['yy', 'YY'], x.ox + 5, x.oy + x.dy + 12, { y: C.gold, Y: C.goldD });
      break;
    case 'ai': {
      // little robot buddy hovering at the shoulder
      const by = x.oy + 9 + [0, -1, -1, 0, 0][x.f];
      x.g.art(['..a..', 'mmmmm', 'memem', 'mmmmm'], x.ox + 13, by, {
        a: x.f % 2 ? C.red : '#fca5a5',
        m: '#cbd5e1',
        e: x.f === 4 ? '#cbd5e1' : '#0ea5e9',
      });
      break;
    }
    case 'vc': // fleece vest
      for (let r = 11; r <= 14; r++) for (const i of [3, 4, 7, 8]) at(x, i, r, '#6b7280');
      at(x, 5, 12, '#d1d5db'), at(x, 6, 13, '#d1d5db');
      break;
    case 'wellness': // headband + rolled yoga mat
      for (let i = 1; i <= 10; i++) at(x, i, 2, col);
      x.g.rect(x.ox + 12, x.oy + x.dy + 9, 2, 8, mix(col, '#ffffff', 0.3));
      x.g.rect(x.ox + 12, x.oy + x.dy + 9, 2, 1, darken(col, 0.3));
      break;
  }
}

/** Top stat: the face and the main effect. */
function topStat(x: Ctx, stat: Stat) {
  const g = x.g;
  if (stat === 'money') {
    eyes.shades(x);
    mouths.smirk(x);
    for (let k = 0; k < 3; k++) {
      const a = ((x.f + k * (5 / 3)) / 5) * Math.PI * 2;
      const cx = Math.round(x.ox + 5.5 + Math.cos(a) * 11);
      const cy = Math.round(x.oy + 9 + Math.sin(a) * 4);
      g.rect(cx, cy, 2, 2, C.gold), g.set(cx, cy, '#fef08a');
    }
  } else if (stat === 'clout') {
    eyes.happy(x);
    mouths.grin(x);
    blush(x);
    const spots: [number, number][] = [[-4, 0], [14, 2], [-3, 10], [15, 9], [5, -4]];
    for (let k = 0; k < 2; k++) {
      const [sx, sy] = spots[(x.f + k * 2) % 5];
      sparkle(g, x.ox + sx, x.oy + sy, k === 0, k ? '#f9a8d4' : C.white);
    }
  } else {
    eyes.spiral(x);
    mouths.manic(x);
    // lightning bolts flicker on either side
    const bolt = ['.y', 'y.', 'yy', '.y', 'y.'];
    if (x.f % 2 === 0) g.art(bolt, x.ox - 4, x.oy + 3, { y: '#fde047' });
    else g.art(bolt, x.ox + 14, x.oy + 5, { y: '#fde047' });
  }
}

/** Second stat: an accent around the pedestal. */
function secondStat(g: Grid, f: number, stat: Stat, plinthY: number) {
  if (stat === 'money') {
    for (let i = 8; i < 24; i += 2) g.set(i + (f % 2), plinthY, C.gold);
  } else if (stat === 'clout') {
    // spotlight from above
    for (let y = 0; y < plinthY; y++) {
      const half = 2 + Math.floor(y / 3);
      g.rect(16 - half, y, half * 2, 1, f % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.08)');
    }
  } else {
    // crack in the pedestal + a wisp of smoke
    for (const [cx, cy] of [[13, 1], [14, 2], [13, 3]]) g.set(cx, plinthY + cy, '#18181b');
    g.set(21, plinthY - 2 - (f % 3), 'rgba(212,212,216,0.6)');
  }
}

function pedestal(g: Grid, tier: Tier, y: number) {
  const [top, body, bot] = tier === 'hi' ? ['#fde68a', '#eab308', '#a16207'] : ['#a1a1aa', '#71717a', '#52525b'];
  g.rect(7, y, 18, 1, top);
  g.rect(8, y + 1, 16, 3, body);
  g.rect(7, y + 4, 18, 1, bot);
}

function laurel(x: Ctx) {
  const leaf = '#4ade80';
  const leafD = '#15803d';
  for (const [px, py] of [[0, 3], [0, 1], [1, 0], [2, -1], [11, 3], [11, 1], [10, 0], [9, -1]]) at(x, px, py, py % 2 ? leaf : leafD);
}

// ---------------------------------------------------------------- full lives

const ORDER_STATS = (o: Ordering) => o.split('-') as [Stat, Stat];

function drawFull(lane: Lane, mid: Lane, ordering: Ordering, tier: Tier, seed: string): Draw {
  const [top, second] = ORDER_STATS(ordering);
  return (g, f) => {
    const base = lookFor(lane, seed);
    const look: Look = { ...base, hair: ['#e5e7eb', '#9ca3af'] };
    const plinthY = 27;
    secondStat(g, f, second, plinthY);
    memento(g, f, mid);
    pedestal(g, tier, plinthY);
    const x: Ctx = { g, f, look, ox: 10, oy: 8, dy: BOB[f] };
    drawBody(x, pal(look));
    laneProp(x, lane);
    topStat(x, top);
    if (tier === 'hi') {
      laurel(x);
      if (f === 2) sparkle(g, 23, plinthY + 2, false, '#fef9c3');
    }
  };
}

// ---------------------------------------------------------------- public

const FALLBACK: Draw = (g, f) => {
  const x: Ctx = { g, f, look: lookFor(null, ''), ox: 10, oy: 10, dy: BOB[f] };
  drawBody(x, pal(x.look));
  eyes.normal(x);
  mouths.flat(x);
};

/** The drawing for an ending id; unknown ids get a plain portrait. */
export function endingDraw(id: string, seed: string): Draw {
  const full = id.split('.');
  if (full.length === 4) return drawFull(full[0] as Lane, full[1] as Lane, full[2] as Ordering, full[3] as Tier, seed);
  return FALLBACK;
}

/** Sprite sheet (5 frames) of the portrait for an ending. */
export function endingSheet(id: string, seed: string): string {
  return bake(`ending|${id}|${seed}`, endingDraw(id, seed));
}

