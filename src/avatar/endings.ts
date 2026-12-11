import { MAX_DEPTH, TIER_AT, type LifeState } from '../content/engine';
import { LANE_INFO, LANES, ORDERINGS, STATS, TIERS, type Lane, type Ordering, type Stat, type Tier } from '../content/types';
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
  HEAD,
  CROWN,
  MONEYBAG,
  HEART,
  HOOD,
  DRAW,
  CLOUD,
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

const FRAME_W = 32;
const OUT_C = '#1b1424';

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

// ---------------------------------------------------------------- early exits

type Scene = (x: Ctx) => void;

/** A standing character for exit scenes (young-ish, seed hair). */
function person(g: Grid, f: number, look: Look, ox = 10, oy = 10): Ctx {
  return { g, f, look, ox, oy, dy: BOB[f] };
}

/** The stat you left with: an effect plus a corner badge, so each exit has 3 looks. */
function exitStat(g: Grid, f: number, stat: Stat) {
  if (stat === 'money') {
    const spots: [number, number][] = [[3, 6], [27, 4], [5, 20], [26, 18], [15, 2]];
    const [sx, sy] = spots[f];
    sparkle(g, sx, sy, false, C.gold);
    g.art(['.yy.', 'yYYy', 'yYYy', '.yy.'], 27, 27, { y: C.gold, Y: C.goldD });
  } else if (stat === 'clout') {
    if (f === 1 || f === 3) sparkle(g, f === 1 ? 4 : 27, f === 1 ? 4 : 6, true, C.white);
    g.art(['..k..', '.kkk.', 'kkkkk', '.k.k.'], 26, 27, { k: '#f9a8d4' });
  } else {
    if (f % 2 === 0) g.art(['.y', 'y.', 'yy', '.y'], 2 + (f % 4), 3, { y: '#fde047' });
    g.set(26 - (f % 2), 3 - (f % 3) + 4, 'rgba(212,212,216,0.6)');
    g.art(['..y', '.y.', 'yyy', '.y.', 'y..'], 28, 26, { y: C.orange });
  }
}

const EXIT_SCENES: Record<string, Scene> = {
  // ---- founder
  'founder-stealth'(x) {
    const look = { ...x.look, shirt: '#18181b' };
    drawBody(x, pal(look, { C: '#0b0b12' }));
    x.g.art(HOOD, x.ox, x.oy + x.dy, { c: '#27272a', C: '#18181b', d: '#0b0b12' });
    eyes.shades(x);
    // finger to lips: shh
    at(x, 5, 7, x.look.skin[0]), at(x, 5, 8, x.look.skin[0]), at(x, 5, 9, x.look.skin[1]);
    const dots = x.f % 4;
    for (let k = 0; k < Math.min(3, dots); k++) x.g.set(x.ox + 13 + k * 2, x.oy + 2, '#52525b');
  },
  'founder-bali'(x) {
    // sand + sea
    x.g.rect(0, 26, FRAME_W, 6, '#fcd34d');
    for (let i = 0; i < FRAME_W; i++) x.g.set(i, 25, (i + x.f * 2) % 6 < 2 ? '#7dd3fc' : '#38bdf8');
    // palm tree swaying
    const sway = [0, 1, 1, 0, -1][x.f];
    for (let y = 8; y < 26; y++) x.g.set(3 + Math.round((26 - y) / 8), y, y % 3 ? '#92400e' : '#78350f');
    x.g.art(['.gg..gg.', 'gggggggg', 'g..gg..g', '...gg...'], 1 + sway, 5, { g: '#22c55e' });
    x.g.rect(5 + sway, 8, 2, 2, '#713f12');
    drawBody(x, pal(x.look));
    eyes.shades(x);
    mouths.smile(x);
    // coconut with an umbrella
    x.g.art(['.p.', 'ppp', '.b.', 'bbb', 'bbb'], x.ox + 12, x.oy + x.dy + 9, { p: C.pink, b: '#a16207' });
  },
  'founder-acquihired'(x) {
    // in a shipping box, only the head pokes out
    const hx = { ...x, oy: x.oy + 5 };
    x.g.art(HEAD, x.ox, hx.oy + x.dy, pal(x.look));
    eyes.normal(hx);
    mouths.flat(hx);
    const bx = x.ox - 3;
    const by = x.oy + 13;
    x.g.rect(bx, by, 18, 7, '#b45309');
    x.g.rect(bx, by, 18, 1, '#d97706');
    x.g.rect(bx + 7, by, 4, 7, '#fbbf24');
    x.g.art(['r.r.r', '.r.r.'], bx + 1, by + 3, { r: C.red });
    // conveyor carries it off
    x.g.rect(0, by + 7, FRAME_W, 1, '#71717a');
    for (let i = 0; i < FRAME_W; i += 4) x.g.rect(i + (x.f % 4), by + 8, 2, 2, '#52525b');
  },
  'founder-indicted'(x) {
    drawBody(x, pal(x.look, { c: '#e5e7eb', C: '#9ca3af' }));
    for (const r of [11, 13, 15]) for (let i = 1; i <= 10; i++) at(x, i, r, '#1f2937');
    eyes.sad(x);
    mouths.frown(x);
    // ball and chain
    for (let i = 0; i < 4; i++) x.g.set(x.ox + 9 + i, x.oy + 18 + (i % 2), '#a1a1aa');
    x.g.rect(x.ox + 13, x.oy + 17, 3, 3, '#3f3f46');
    // cell bars in front
    for (let i = 1; i < FRAME_W; i += 4) x.g.rect(i, 4, 1, 25, '#71717a');
    x.g.rect(0, 4, FRAME_W, 1, '#52525b');
  },

  // ---- big tech
  'faang-van-life'(x) {
    // road + dashes
    x.g.rect(0, 29, FRAME_W, 3, '#3f3f46');
    for (let i = 0; i < FRAME_W; i += 6) x.g.rect((i - x.f * 2 + FRAME_W) % FRAME_W, 30, 3, 1, '#facc15');
    const bob = x.f % 2;
    const vx = 3;
    const vy = 12 + bob;
    const body = mix(x.look.shirt, '#ffffff', 0.25);
    // surfboard on the roof
    x.g.rect(vx + 2, vy - 2, 20, 2, '#fde68a');
    x.g.rect(vx + 4, vy - 2, 16, 1, '#f59e0b');
    // van body + window with the driver
    x.g.rect(vx, vy, 25, 13, body);
    x.g.rect(vx, vy + 9, 25, 4, darken(body, 0.2));
    x.g.rect(vx + 2, vy + 2, 7, 5, '#bae6fd');
    x.g.rect(vx + 18, vy + 2, 6, 5, '#bae6fd');
    const d = { ...x, ox: vx + 1, oy: vy + 1, dy: 0 };
    x.g.rect(d.ox + 2, d.oy + 2, 5, 4, x.look.skin[0]);
    x.g.rect(d.ox + 2, d.oy + 1, 5, 1, x.look.hair[0]);
    x.g.set(d.ox + 3, d.oy + 3, C.eye), x.g.set(d.ox + 5, d.oy + 3, C.eye);
    // peace sign decal + wheels with turning spokes
    x.g.art(['.w.', 'www', 'w.w'], vx + 12, vy + 3, { w: C.white });
    for (const wx of [vx + 4, vx + 19]) {
      x.g.rect(wx, vy + 12, 4, 4, '#18181b');
      x.g.set(wx + 1 + (x.f % 2), vy + 13 + ((x.f >> 1) % 2), '#a1a1aa');
    }
  },
  'faang-badge-revoked'(x) {
    drawBody(x, pal(x.look));
    eyes.sad(x);
    mouths.frown(x);
    // carrying the desk box: plant, mug, monitor stand
    const bx = x.ox;
    const by = x.oy + x.dy + 14;
    x.g.art(['.gg.......', 'gggg.ww...', '.bb..wb.mm', '.bb..ww.mm'], bx + 1, by - 4, { g: C.green, b: C.brown, w: C.white, m: '#52525b' });
    x.g.rect(bx, by, 12, 5, '#b45309');
    x.g.rect(bx, by, 12, 1, '#d97706');
    // badge with a big red X floats away
    const fy = x.oy - 4 - [0, 1, 2, 3, 4][x.f];
    x.g.art(['wwww', 'wbbw', 'wwww'], x.ox + 14, fy, { w: C.white, b: x.look.shirt });
    x.g.art(['r..r', '.rr.', 'r..r'], x.ox + 14, fy, { r: C.red });
  },
  'faang-reorg-limbo'(x) {
    // floating in grey limbo clouds, org chart reshuffling above
    const fl = [0, -1, -2, -1, 0][x.f];
    const y = { ...x, oy: x.oy - 1 + fl };
    DRAW.reorged(y);
    x.g.art(CLOUD, x.ox - 4, 25, { z: '#52525b', Z: '#3f3f46' });
    x.g.art(CLOUD, x.ox + 8, 27, { z: '#52525b', Z: '#3f3f46' });
    // hourglass: still waiting
    x.g.art(['yyy', '.s.', '.y.', 'sss'], 2, 10, { y: '#a1a1aa', s: x.f < 3 ? C.gold : '#fde68a' });
  },
  'faang-rest-and-vest'(x) {
    DRAW['rest-and-vest'](x);
    // RSU certificates drifting down
    for (const [cx, ph] of [[2, 0], [26, 2]] as const) {
      const t = (x.f + ph) % 5;
      x.g.art(['ggg', 'gyg'], cx + (t % 2), 4 + t * 3, { g: '#bbf7d0', y: C.gold });
    }
  },

  // ---- crypto
  'crypto-liquidated'(x) {
    // red liquidation chart diving behind
    const pts = [3, 4, 6, 5, 9, 12, 16, 22];
    pts.forEach((py, i) => x.g.rect(i * 3 + 1, py, 3, 1, i < 4 ? '#f87171' : C.red));
    drawBody(x, pal(x.look));
    for (const ex of [3, 8]) at(x, ex, 4, C.white), at(x, ex, 5, C.eye);
    mouths.frown(x);
    // smashed piggy bank, last coin rolling away
    x.g.art(['.kkkk.', 'kkkkkkk', 'kk.kkkk', '.k..k..'], 2, 23, { k: '#f9a8d4' });
    x.g.set(4, 24, '#18181b'), x.g.set(5, 25, '#18181b');
    x.g.rect(10 + x.f * 2, 26, 2, 2, C.gold);
  },
  'crypto-seed-phrase'(x) {
    // landfill mounds
    x.g.art(
      ['......aa.........bb.............', '...aaaaaa.....bbbbbb.....cc.....', '.aaaaaaaaaa.bbbbbbbbbbb.cccccc..', 'aaaaaaaaaaaaaaabbbbbbbbbbbbccccc'],
      0,
      26,
      { a: '#57534e', b: '#44403c', c: '#78716c' },
    );
    x.g.rect(0, 30, FRAME_W, 2, '#3f3f46');
    drawBody(x, pal(x.look));
    eyes.focused(x);
    mouths.flat(x);
    // digging: the shovel goes up and down
    const up = [0, 2, 3, 2, 0][x.f];
    for (let i = 0; i < 9; i++) x.g.set(x.ox + 12 + Math.floor(i / 3), x.oy + 8 + i - up, C.brown);
    x.g.rect(x.ox + 14, x.oy + 17 - up, 3, 3, '#a1a1aa');
    // flies + a scrap of paper with words that are almost the seed phrase
    x.g.set(4 + x.f, 20 - (x.f % 2), '#18181b'), x.g.set(24 - x.f, 19 + (x.f % 2), '#18181b');
    x.g.art(['wwww', 'w..w', 'wwww'], 3, 14, { w: '#e7e5e4' });
  },
  'crypto-rugged'(x) {
    DRAW['rug-pulled'](x);
  },
  'crypto-network-state'(x) {
    // sea around a tiny island nation
    for (let i = 0; i < FRAME_W; i++) {
      x.g.set(i, 28, (i + x.f * 2) % 6 < 2 ? '#7dd3fc' : '#0ea5e9');
      x.g.rect(i, 29, 1, 3, '#0369a1');
    }
    x.g.art(['....yyyyyyyyyyyy....', '..yyyyyyyyyyyyyyyy..', 'yyyyyyyyyyyyyyyyyyyy'], 6, 26, { y: '#fcd34d' });
    // flag of the new nation
    x.g.rect(25, 9, 1, 17, '#a1a1aa');
    x.g.art(x.f % 2 ? ['ccc.', 'cwcc', 'ccc.'] : ['cccc', 'cwc.', 'cccc'], 26, 9, { c: x.look.shirt, w: C.white });
    const y = { ...x, oy: x.oy - 2 };
    drawBody(y, pal(x.look));
    eyes.happy(y);
    mouths.grin(y);
    // presidential sash
    for (let k = 0; k < 5; k++) at(y, 3 + k, 10 + k, C.gold);
  },

  // ---- ai
  'ai-bunker'(x) {
    // surface above, earth around, a lit concrete room below
    x.g.rect(0, 0, FRAME_W, 2, '#22c55e');
    x.g.rect(0, 2, FRAME_W, 5, '#78350f');
    x.g.rect(13, 2, 6, 5, '#52525b');
    x.g.rect(14, 1, 4, 1, '#a1a1aa');
    x.g.rect(0, 7, FRAME_W, 25, '#44403c');
    x.g.rect(2, 9, 28, 21, '#57534e');
    // shelf of canned food
    x.g.rect(22, 14, 7, 1, '#a8a29e');
    for (let i = 0; i < 3; i++) x.g.rect(22 + i * 2, 12, 1, 2, [C.red, C.green, C.gold][i]);
    x.g.rect(22, 20, 7, 1, '#a8a29e');
    for (let i = 0; i < 3; i++) x.g.rect(22 + i * 2, 18, 1, 2, [C.blueD, C.red, C.green][i]);
    const y = { ...x, ox: 6, oy: 10 };
    drawBody(y, pal(x.look));
    eyes.focused(y);
    mouths.flat(y);
    // headlamp sweeps
    at(y, 5, 1, C.white);
    const beam = [0, 1, 2, 1, 0][x.f];
    for (let k = 1; k <= 5; k++) x.g.set(y.ox + 6 + k, y.oy + 1 - Math.floor((k * beam) / 3), 'rgba(254,249,195,0.5)');
  },
  'ai-eloped'(x) {
    const y = { ...x, ox: 4 };
    drawBody(y, pal(x.look));
    eyes.happy(y);
    mouths.smile(y);
    blush(y);
    // robot spouse with a heart on its screen
    const rx = 18;
    const ry = 12 + BOB[x.f];
    x.g.rect(rx + 4, ry - 3, 1, 2, '#a1a1aa');
    x.g.set(rx + 4, ry - 4, x.f % 2 ? C.pink : '#f9a8d4');
    x.g.rect(rx, ry - 1, 9, 7, '#cbd5e1');
    x.g.rect(rx + 1, ry, 7, 5, '#0f172a');
    x.g.art(['k.k', 'kkk', '.k.'], rx + 3, ry + 1, { k: C.pink });
    x.g.rect(rx + 1, ry + 6, 7, 7, '#94a3b8');
    x.g.rect(rx + 2, ry + 13, 2, 3, '#64748b'), x.g.rect(rx + 5, ry + 13, 2, 3, '#64748b');
    // holding hands
    x.g.rect(y.ox + 12, y.oy + y.dy + 14, rx - (y.ox + 12), 1, x.look.skin[0]);
    // veil and hearts
    for (let i = 2; i <= 9; i++) at(y, i, -1, 'rgba(255,255,255,0.7)');
    const t = x.f;
    x.g.art(['k.k', 'kkk', '.k.'], 14, 8 - t, { k: t > 3 ? C.blush : C.pink });
  },
  'ai-paperclipped'(x) {
    // the optimiser is converting the room (and you) into paperclips
    const clip = ['sss.', 's..s', 's.ss', 's..s', 'ssss'];
    const pile = 3 + x.f * 2;
    for (let k = 0; k < pile; k++) {
      const px = (k * 7 + 2) % 28;
      const py = 26 - ((k * 3) % 8);
      x.g.art(clip, px, py, { s: k % 2 ? '#d4d4d8' : '#a1a1aa' });
    }
    const metal: Look = { ...x.look, skin: ['#d4d4d8', '#a1a1aa'], hair: ['#a1a1aa', '#71717a'], shirt: '#9ca3af' };
    const y = { ...x, oy: x.oy - 1 };
    drawBody(y, pal(x.look));
    // the lower half has already turned to steel
    drawBody({ ...y, look: metal }, pal(metal));
    const p = pal(x.look);
    y.g.art(['...oooooo...', '..ohhhhhho..', '.ohhhhhhhHo.', '.ohhsssshHo.', '.ossssssssо.'.replace('о', 'o')], y.ox, y.oy + y.dy, p);
    eyes.normal(y);
    mouths.frown(y);
    // big clip being formed in the corner
    x.g.art(['.sssss.', 's.....s', 's.sss.s', 's.s.s.s', 's.s...s', 's.sssss'], 23, 2, { s: x.f % 2 ? C.white : '#d4d4d8' });
  },
  'ai-uploaded'(x) {
    // cloud to upload into
    x.g.art(CLOUD, 10, 1, { z: '#e0e7ff', Z: '#a5b4fc' });
    const y = { ...x, oy: x.oy + 2 };
    drawBody(y, pal(x.look));
    eyes.happy(y);
    mouths.smile(y);
    // the top of the body dissolves into pixels that stream upward
    const gone = 2 + x.f;
    for (let r = 0; r < gone; r++) for (let i = 0; i < 12; i++) if ((i + r) % 2 === 0) at(y, i, r, null);
    for (let k = 0; k < 10; k++) {
      const px = y.ox + ((k * 5) % 12);
      const py = y.oy - 1 - ((k * 3 + x.f * 2) % 8);
      x.g.set(px, py, k % 3 ? '#a5b4fc' : x.look.shirt);
    }
    // progress bar
    x.g.rect(3, 29, 26, 2, '#27272a');
    x.g.rect(3, 29, 5 + x.f * 5, 2, '#818cf8');
  },

  // ---- wellness
  'wellness-silent-retreat'(x) {
    // meditating on a mountain top, mouth taped shut
    x.g.art(
      ['..........mmmmmmmmmmmm..........', '......mmmmmmmmmmmmmmmmmmmm......', '..mmmmmmmmmmmmmmmmmmmmmmmmmmmm..', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm'],
      0,
      28,
      { m: '#57534e' },
    );
    const y = { ...x, oy: x.oy + 2, dy: [0, 0, -1, -1, 0][x.f] };
    DRAW.zen(y);
    y.g.rect(y.ox + 3, y.oy + y.dy + 8, 6, 1, '#e7e5e4');
    // a sign: no talking
    x.g.art(['wwwww', 'w.r.w', 'wrrrw', 'w.r.w', 'wwwww'], 25, 6, { w: C.white, r: C.red });
    x.g.rect(27, 11, 1, 6, C.brown);
  },
  'wellness-cold-plunge'(x) {
    // frozen solid inside an ice cube in the tub
    x.g.rect(2, 25, 28, 7, '#64748b');
    x.g.rect(3, 25, 26, 2, '#7dd3fc');
    // the ice block sits behind; its edges and glints go in front
    x.g.rect(x.ox - 2, x.oy - 2, 16, 21, '#bae6fd');
    const y = { ...x, dy: 0 };
    const blue: Look = { ...x.look, skin: ['#bfdbfe', '#93c5fd'] };
    drawBody({ ...y, look: blue }, pal(blue));
    eyes.normal({ ...y, look: blue });
    mouths.flat({ ...y, look: blue });
    x.g.rect(x.ox - 2, x.oy - 2, 16, 1, '#e0f2fe');
    x.g.rect(x.ox - 2, x.oy - 2, 1, 21, '#e0f2fe');
    x.g.rect(x.ox + 13, x.oy - 2, 1, 21, '#7dd3fc');
    for (let k = 0; k < 3; k++) x.g.set(x.ox - 1 + x.f * 3 + k, x.oy + x.f + 2 - k, C.white);
    // snowflakes
    for (let k = 0; k < 4; k++) x.g.set((k * 9 + 3) % 32, (k * 5 + x.f * 2) % 22, C.white);
  },
  'wellness-commune'(x) {
    // fire in the middle, two members, you leading the drum circle
    const fl = x.f % 2;
    x.g.art(fl ? ['.r.', 'ryr', 'yyy'] : ['r..', 'ryr', 'yyy'], 15, 24, { r: C.orange, y: '#fde047' });
    x.g.rect(13, 27, 7, 1, C.brown);
    for (const [mx, col] of [[1, '#a3e635'], [25, '#f0abfc']] as const) {
      x.g.rect(mx + 1, 19, 4, 4, '#e7c39f');
      x.g.rect(mx, 18, 6, 2, '#78350f');
      x.g.rect(mx, 23, 6, 5, col);
      x.g.set(mx + 2, 21, C.eye);
    }
    const y = { ...x, oy: x.oy - 2 };
    drawBody(y, pal(x.look));
    eyes.happy(y);
    mouths.grin(y);
    // flower crown
    for (let i = 1; i <= 10; i += 3) at(y, i, 0, [C.pink, C.gold, '#a78bfa', C.pink][(i - 1) / 3]);
    // drum
    x.g.rect(x.ox + 3, y.oy + y.dy + 14, 6, 3, '#b45309');
    x.g.rect(x.ox + 3, y.oy + y.dy + 13 + (x.f % 2), 6, 1, '#fde68a');
  },
  'wellness-young-blood'(x) {
    // IV bag of young blood, you looking suspiciously young
    const young: Look = { ...x.look, hair: [x.look.hair[0], x.look.hair[1]] };
    drawBody(x, pal(young));
    eyes.happy(x);
    mouths.smirk(x);
    sparkle(x.g, x.ox + 12, x.oy + 2, x.f % 2 === 0, C.white);
    x.g.rect(25, 3, 1, 4, '#a1a1aa');
    x.g.rect(23, 7, 5, 7, '#fecaca');
    x.g.rect(23, 9 + (x.f % 3), 5, 5 - (x.f % 3), C.red);
    // the tube winds down to the arm
    for (let i = 0; i < 8; i++) x.g.set(25 - Math.floor(i / 3), 14 + i, '#dc2626');
    // birthday candle: counting backwards
    x.g.art(['.y.', '.w.', '.w.', 'ccc'], 2, 20, { y: x.f % 2 ? C.orange : '#fde047', w: C.white, c: C.pink });
  },
  // ---- vc
  'vc-subpoena'(x) {
    drawBody(x, pal(x.look));
    for (let r = 11; r <= 14; r++) for (const i of [3, 4, 7, 8]) at(x, i, r, '#6b7280');
    eyes.sad(x);
    mouths.flat(x);
    // sweat drop
    at(x, 10, 3 + (x.f % 3), '#7dd3fc');
    // papers raining down
    for (let k = 0; k < 4; k++) {
      const px = (k * 8 + 1) % 30;
      const py = (k * 7 + x.f * 3) % 26;
      x.g.art(['www', 'wkw', 'www'], px, py, { w: C.white, k: '#71717a' });
    }
    // gavel slams
    const up = x.f % 2;
    x.g.rect(24, 22 - up * 2, 6, 3, C.brown);
    x.g.rect(26, 25 - up * 2, 2, 4, '#78350f');
  },
  'vc-lp-revolt'(x) {
    // angry LPs with pitchforks behind
    for (const [lx, h] of [[0, 0], [24, 1]] as const) {
      const ly = 14 + ((x.f + h) % 2);
      x.g.rect(lx + 2, ly, 4, 4, '#d6b08c');
      x.g.set(lx + 3, ly + 1, C.eye), x.g.set(lx + 5, ly + 1, C.eye);
      x.g.rect(lx + 3, ly + 3, 2, 1, C.red);
      x.g.rect(lx + 1, ly + 4, 6, 8, '#4b5563');
      x.g.rect(lx + 7, ly - 6, 1, 18, C.brown);
      x.g.art(['s.s.s', 'sssss'], lx + 5, ly - 8, { s: '#a1a1aa' });
    }
    drawBody(x, pal(x.look));
    for (let r = 11; r <= 14; r++) for (const i of [3, 4, 7, 8]) at(x, i, r, '#6b7280');
    for (const ex of [3, 8]) at(x, ex, 4, C.white), at(x, ex, 5, C.eye);
    mouths.frown(x);
    // the torch flickers
    x.g.art(x.f % 2 ? ['.r', 'ry', 'y.'] : ['r.', 'ry', '.y'], 26, 2, { r: C.orange, y: '#fde047' });
  },
  'vc-family-office'(x) {
    DRAW.kingmaker(x);
    // a framed family portrait on the wall
    x.g.rect(1, 2, 8, 7, C.gold);
    x.g.rect(2, 3, 6, 5, '#1e293b');
    x.g.rect(3, 5, 1, 2, '#e7c39f'), x.g.rect(5, 4, 1, 3, '#e7c39f'), x.g.rect(6, 6, 1, 1, '#e7c39f');
  },
  'vc-desert-city'(x) {
    // sand dunes, a half-built city skyline
    x.g.rect(0, 27, FRAME_W, 5, '#fbbf24');
    x.g.art(['....dddd..........dddddd.......', '..dddddddd.....ddddddddddd.....'], 0, 25, { d: '#f59e0b' });
    for (const [bx, h] of [[22, 10], [26, 14], [29, 7]] as const) {
      x.g.rect(bx, 25 - h, 3, h, '#94a3b8');
      for (let r = 25 - h + 1; r < 25; r += 2) x.g.set(bx + 1, r, '#fef08a');
    }
    // crane on top of the tallest tower
    x.g.rect(27, 7, 1, 4, C.gold), x.g.rect(24, 7, 7, 1, C.gold);
    x.g.set(24, 8 + (x.f % 3), '#a1a1aa');
    const y = { ...x, ox: 6 };
    drawBody(y, pal(x.look));
    eyes.shades(y);
    mouths.grin(y);
    // blueprint roll
    x.g.rect(y.ox + 11, y.oy + y.dy + 12, 5, 2, '#60a5fa');
    // heat shimmer sun
    x.g.art(['.yy.', 'yyyy', 'yyyy', '.yy.'], 2, 1, { y: x.f % 2 ? '#fde047' : '#facc15' });
  },
};

function drawExit(exit: string, stat: Stat, lane: Lane | null, seed: string): Draw {
  return (g, f) => {
    const x = person(g, f, lookFor(lane, seed));
    const scene = EXIT_SCENES[exit];
    if (scene) scene(x);
    else {
      drawBody(x, pal(x.look));
      eyes.normal(x);
      mouths.flat(x);
    }
    exitStat(g, f, stat);
  };
}

// ---------------------------------------------------------------- secrets

const SECRET_SCENES: Record<string, Scene> = {
  'secret-first-option'(x) {
    // three choice buttons; the first is ticked every time
    for (let k = 0; k < 3; k++) {
      const by = 4 + k * 7;
      x.g.rect(1, by, 6, 5, k === 0 ? C.green : '#3f3f46');
      x.g.rect(2, by + 1, 4, 3, k === 0 ? C.greenD : '#27272a');
    }
    if (x.f !== 4) x.g.art(['....w', '...w.', 'w.w..', '.w...'], 2, 5, { w: C.white });
    const y = { ...x, ox: 12 };
    drawBody(y, pal(x.look));
    eyes.happy(y);
    mouths.smile(y);
    // pointing at the first option
    for (let i = 1; i <= 4; i++) x.g.set(y.ox - i, y.oy + y.dy + 12, x.look.skin[0]);
    // big gold 1
    x.g.art(['.yy', 'yyy', '.yy', '.yy', 'yyyy'], 26, 2, { y: C.gold });
  },
  'secret-middle-option'(x) {
    // balance scales held perfectly level above the head
    const sw = [0, 1, 0, -1, 0][x.f];
    x.g.rect(15, 1, 2, 7, '#a1a1aa');
    x.g.rect(5, 2 + sw, 22, 1, '#d4d4d8');
    for (const [px, d] of [[5, sw], [22, -sw]] as const) {
      x.g.rect(px + 1, 3 + d, 1, 3, '#a1a1aa');
      x.g.rect(px - 1, 6 + d, 5, 1, C.gold);
    }
    const y = { ...x, oy: 11, dy: 0 };
    drawBody(y, pal(x.look));
    eyes.normal(y);
    mouths.flat(y);
    // a perfectly centered = sign on the shirt
    x.g.rect(y.ox + 4, y.oy + 12, 4, 1, C.white);
    x.g.rect(y.ox + 4, y.oy + 14, 4, 1, C.white);
  },
  'secret-last-option'(x) {
    // reading an endless scroll right down to the bottom
    const y = { ...x, oy: x.oy - 3 };
    drawBody(y, pal(x.look));
    // reading glasses, eyes darting down the page
    for (const gx of [2, 7]) {
      x.g.rect(y.ox + gx, y.oy + y.dy + 4, 3, 3, '#e5e7eb');
      x.g.set(y.ox + gx + 1, y.oy + y.dy + 5 + (x.f > 2 ? 1 : 0), C.eye);
    }
    mouths.smirk(y);
    const sx = y.ox - 1;
    const sy = y.oy + 12;
    x.g.rect(sx, sy, 14, 1, '#d6b08c');
    x.g.rect(sx + 1, sy + 1, 12, 32 - sy - 1, '#fef3c7');
    for (let r = sy + 2; r < 31; r += 2) x.g.rect(sx + 2, r, 6 + ((r * 3) % 4), 1, '#a8a29e');
    // the final line is highlighted
    x.g.rect(sx + 2, 30, 8, 1, x.f % 2 ? C.pink : '#fbcfe8');
  },
  'secret-six-lives'(x) {
    // six ghostly past selves orbit, one per lane
    LANES.forEach((ln, k) => {
      const a = ((x.f / 5 + k / 6) * Math.PI * 2);
      const cx = Math.round(14 + Math.cos(a) * 13);
      const cy = Math.round(13 + Math.sin(a) * 10);
      const col = LANE_INFO[ln].color;
      x.g.rect(cx, cy, 3, 3, col);
      x.g.set(cx + 1, cy - 1, mix(col, '#ffffff', 0.4));
    });
    drawBody(x, pal(x.look));
    // patchwork shirt in all six lane colours
    LANES.forEach((ln, k) => at(x, 2 + (k % 3) * 3, 12 + Math.floor(k / 3) * 2, LANE_INFO[ln].color));
    LANES.forEach((ln, k) => at(x, 3 + (k % 3) * 3, 12 + Math.floor(k / 3) * 2, LANE_INFO[ln].color));
    eyes.happy(x);
    mouths.grin(x);
  },
  'secret-net-zero'(x) {
    // all grey, a big zero hanging like a halo
    const grey: Look = { skin: ['#d4d4d8', '#a1a1aa'], hair: ['#71717a', '#52525b'], shirt: '#a1a1aa' };
    const y = { ...x, look: grey };
    drawBody(y, pal(grey));
    eyes.normal(y);
    mouths.flat(y);
    const hy = x.oy - 8 + [0, -1, -1, 0, 0][x.f];
    x.g.art(['.zzzz.', 'zz..zz', 'z...zz', 'z..z.z', 'zz.zzz', '.zzzz.'], x.ox + 3, hy, { z: '#e4e4e7' });
    // balance readout: $0.00
    x.g.art(['.y.yyy.yyy', 'yyyy.y.y.y', '.y.y.y.y.y', 'yyy.yyy.yyy'.slice(0, 10)], 1, 27, { y: '#a1a1aa' });
  },
  'secret-had-it-all'(x) {
    // napping on a pile of gold, crown askew, hearts and coins drifting
    x.g.art(
      ['.......yyyyyyy.........', '...yyyyyyYyyyyyyyy.....', '.yyyyYyyyyyyyyYyyyyyy..', 'yyyyyyyyyyyyyyyyyyyyyyyy'],
      4,
      26,
      { y: C.gold, Y: '#fef08a' },
    );
    x.g.rect(0, 30, FRAME_W, 2, C.goldD);
    const y = { ...x, oy: x.oy + 1, dy: 0 };
    drawBody(y, pal(x.look));
    // asleep: closed eyes, small smile
    for (const ex of [2, 7]) at(y, ex, 5, C.eye), at(y, ex + 1, 5, C.eye);
    mouths.smile(y);
    blush(y);
    x.g.art(CROWN, y.ox + 3, y.oy - 3, { y: C.gold, Y: C.goldD, r: C.red, b: C.blueD });
    x.g.art(MONEYBAG, 1, 18, { t: C.brown, o: OUT_C, T: darken(C.brown), a: '#a3a380', g: C.gold, G: C.goldD });
    // Zz drifts up
    const zy = 8 - x.f;
    x.g.art(['zzz', '.z.', 'zzz'], 24, zy, { z: C.white });
    x.g.art(HEART, 26, 14 - (x.f % 3), { k: C.pink });
  },
  'secret-entropy'(x) {
    // a tornado of scattered pixels; you spin in the middle
    const cols = [C.red, C.gold, C.green, C.blueD, C.pink, '#a78bfa'];
    for (let k = 0; k < 22; k++) {
      const a = ((k / 22) * 4 + x.f / 5) * Math.PI * 2;
      const r = 3 + (k % 11);
      x.g.set(Math.round(16 + Math.cos(a) * r), Math.round(28 - k), cols[k % cols.length]);
    }
    const y = { ...x, dy: BOB[x.f] };
    drawBody(y, pal(x.look));
    eyes.spiral(y);
    mouths.manic(y);
    // the head flips each frame: you can't tell which way you're facing
    if (x.f % 2) for (let r = 0; r < 10; r++) {
      const row: (string | null)[] = [];
      for (let i = 0; i < 12; i++) row.push(x.g.g[y.oy + y.dy + r]?.[y.ox + i] ?? null);
      row.reverse().forEach((c, i) => c !== undefined && x.g.set(y.ox + i, y.oy + y.dy + r, c));
    }
  },
  'secret-deep-red': (x) => {
    // everything tinted red, IOUs piled high, empty pockets
    for (let k = 0; k < 6; k++) {
      const px = (k * 11 + 2) % 28;
      const py = 18 + ((k * 5) % 10);
      x.g.art(['wwww', 'wrrw', 'wwww'], px, py, { w: '#fecaca', r: C.red });
    }
    const red: Look = { ...x.look, shirt: '#7f1d1d' };
    drawBody(x, pal(red));
    eyes.sad(x);
    mouths.frown(x);
    // pockets turned out
    at(x, 0, 15, C.white), at(x, 11, 15, C.white);
    // the debt counter ticks up
    x.g.art(['r.r', '.r.', 'r.r'], 2, 3, { r: C.red });
    for (let k = 0; k <= x.f; k++) x.g.rect(6 + k * 3, 3, 2, 3, k % 2 ? '#b91c1c' : C.red);
    x.g.rect(0, 0, FRAME_W, 1, '#7f1d1d');
  },
};

function drawSecret(id: string, seed: string): Draw {
  return (g, f) => {
    const x = person(g, f, lookFor(null, seed));
    x.look = { ...x.look, shirt: '#a78bfa' };
    SECRET_SCENES[id](x);
    // every secret gets a purple shimmer in the corner
    if (f === 1 || f === 3) sparkle(g, f === 1 ? 29 : 28, f === 1 ? 29 : 27, true, '#c4b5fd');
  };
}

// ---------------------------------------------------------------- midway

/**
 * Midway portraits: the turning point at 26, when the engine locks in your
 * lane at 26 (half of every full ending's id). Lane at 26 x leading stats x
 * whether the top stat is on pace for the high tier: 6 x 6 x 2 = 72.
 */
export const midwayId = (lane: Lane, ordering: Ordering, tier: Tier) => `mid.${lane}.${ordering}.${tier}`;

export const MIDWAY_IDS: string[] = LANES.flatMap((l) => ORDERINGS.flatMap((o) => TIERS.map((t) => midwayId(l, o, t))));

/** Midway id for a life in progress, once it has a lane at 26. */
export function midwayOf(s: LifeState, depth: number): string | null {
  if (!s.midLane || s.endingId || depth <= 0) return null;
  const ranked = [...STATS].sort((a, b) => s[b] - s[a]);
  const ordering = `${ranked[0]}-${ranked[1]}` as Ordering;
  const pace = (s[ranked[0]] * MAX_DEPTH) / depth;
  return midwayId(s.midLane, ordering, pace >= TIER_AT ? 'hi' : 'lo');
}

/** Hover label for a midway portrait. */
export function midwayTitle(id: string): string {
  const [, lane, ordering, tier] = id.split('.');
  const [top, second] = ordering.split('-');
  const who = LANE_INFO[lane as Lane]?.label ?? lane;
  return `Age 26, the big bet: ${who}, ${top} first, ${second} second, ${tier === 'hi' ? 'on track for greatness' : 'still finding the gear'}`;
}

function signpost(g: Grid, f: number, lane: Lane) {
  // a fork in the road: two arrows, one in your lane colour
  const col = LANE_INFO[lane].color;
  g.rect(4, 8, 1, 19, C.brown);
  const wob = f === 2 ? 1 : 0;
  g.art(['oooo.', 'llllo', 'oooo.'], 3, 9 + wob, { o: darken(col, 0.3), l: col });
  g.art(['.ooo', 'oggg', '.ooo'], 1, 13, { o: '#52525b', g: '#a1a1aa' });
  // "26" on the post
  g.art(['ww.ww', '.w.w.', 'w..ww', 'ww.ww'], 1, 18, { w: C.white });
}

function paceChart(g: Grid, f: number, tier: Tier) {
  g.rect(24, 1, 8, 7, '#18181b');
  const pts = tier === 'hi' ? [5, 4, 4, 2, 1, 0] : [3, 2, 4, 3, 5, 4];
  const shown = 2 + Math.min(4, f);
  for (let i = 0; i < shown; i++) g.set(25 + i, 2 + pts[i], tier === 'hi' ? C.green : C.red);
  if (tier === 'hi' && f >= 3) g.set(31, 1, '#bbf7d0');
}

function drawMidway(lane: Lane, ordering: Ordering, tier: Tier, seed: string): Draw {
  const [top, second] = ORDER_STATS(ordering);
  return (g, f) => {
    const look = lookFor(lane, seed);
    const groundY = 27;
    // the road forks under your feet
    g.rect(0, groundY, FRAME_W, 5, '#3f3f46');
    for (let i = 0; i < FRAME_W; i += 5) g.rect(i, groundY + 2, 2, 1, '#71717a');
    secondStat(g, f, second, groundY);
    signpost(g, f, lane);
    paceChart(g, f, tier);
    const x: Ctx = { g, f, look, ox: 11, oy: 9, dy: BOB[f] };
    drawBody(x, pal(look));
    laneProp(x, lane);
    topStat(x, top);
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
  if (SECRET_SCENES[id]) return drawSecret(id, seed);
  const mid = id.match(/^mid\.([a-z]+)\.([a-z]+-[a-z]+)\.(hi|lo)$/);
  if (mid) return drawMidway(mid[1] as Lane, mid[2] as Ordering, mid[3] as Tier, seed);
  const full = id.split('.');
  if (full.length === 4) return drawFull(full[0] as Lane, full[1] as Lane, full[2] as Ordering, full[3] as Tier, seed);
  const m = id.match(/^(.*)-(money|clout|chaos)$/);
  if (m) {
    const lane = (m[1].split('-')[0] as Lane) in LANE_INFO ? (m[1].split('-')[0] as Lane) : null;
    return drawExit(m[1], m[2] as Stat, lane, seed);
  }
  return FALLBACK;
}

/** Sprite sheet (5 frames) of the portrait for an ending. */
export function endingSheet(id: string, seed: string): string {
  return bake(`ending|${id}|${seed}`, endingDraw(id, seed));
}

