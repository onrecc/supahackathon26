import type { Lane } from '../content/types';
import { LANE_INFO } from '../content/types';
import type { Status } from './status';

/**
 * Procedural pixel-art avatars. Every status is a 32x32 character with a
 * 5-frame idle loop, built from small ASCII layers (body, face, props, FX)
 * and baked once into a horizontal sprite sheet (160x32) per
 * status + lane + seed. The seed picks skin tone and hair colour so other
 * players' avatars look different.
 */

export const FRAME = 32;
export const FRAMES = 5;

export type Px = string | null;
export type Pal = Record<string, Px>;

export class Grid {
  g: Px[][] = Array.from({ length: FRAME }, () => Array<Px>(FRAME).fill(null));
  set(x: number, y: number, c: Px) {
    if (x >= 0 && y >= 0 && x < FRAME && y < FRAME) this.g[y][x] = c;
  }
  rect(x: number, y: number, w: number, h: number, c: Px) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
  }
  /** Paint ASCII art. '.' is transparent; every other char is looked up in pal. */
  art(rows: string[], x: number, y: number, pal: Pal) {
    rows.forEach((r, j) =>
      [...r].forEach((ch, i) => {
        if (ch === '.') return;
        if (!(ch in pal)) throw new Error(`pixel avatar: no colour for "${ch}"`);
        this.set(x + i, y + j, pal[ch]);
      }),
    );
  }
}

// ---------------------------------------------------------------- colours

export const OUT = '#1b1424';
export const C = {
  white: '#f8fafc',
  eye: '#1b1424',
  blush: '#f9a8b8',
  mouth: '#8b2942',
  gold: '#facc15',
  goldD: '#ca8a04',
  red: '#ef4444',
  orange: '#f97316',
  blue: '#7dd3fc',
  blueD: '#38bdf8',
  green: '#4ade80',
  greenD: '#15803d',
  pink: '#f472b6',
  pinkD: '#db2777',
  grey: '#d4d4d8',
  cloud: '#a1a1aa',
  cloudD: '#71717a',
  smoke: 'rgba(212,212,216,0.65)',
  shadow: 'rgba(0,0,0,0.35)',
  pants: '#2f3554',
  pantsD: '#232842',
  shoe: '#16131c',
  brown: '#92603a',
};

export const SKINS: [string, string][] = [
  ['#f6d1ae', '#e2a982'],
  ['#e8b48a', '#c98d64'],
  ['#c58a5f', '#a26c45'],
  ['#8f5d3b', '#70462b'],
  ['#ffe0c2', '#efbf98'],
];
export const HAIRS: [string, string][] = [
  ['#2a1d17', '#170f0b'],
  ['#6b4226', '#4a2c18'],
  ['#e2b34a', '#b8892c'],
  ['#b5482d', '#8a321e'],
  ['#3b3f58', '#262a3d'],
  ['#2f8f9d', '#1f6670'],
  ['#d04a8a', '#9e3366'],
];

export function hex(c: string) {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function mix(a: string, b: string, t: number) {
  const A = hex(a);
  const B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
export const darken = (c: string, t = 0.25) => mix(c, '#000000', t);

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// ---------------------------------------------------------------- art

/** Base character, 12 wide. Rows 0-9 head, 10-15 torso, 16-18 legs. */
export const HEAD = [
  '...oooooo...',
  '..ohhhhhho..',
  '.ohhhhhhhHo.',
  '.ohhsssshHo.',
  '.osssssssso.',
  '.osssssssso.',
  '.osssssssSo.',
  '.osssssssSo.',
  '..osssssSo..',
  '...oooooo...',
];
export const TORSO = [
  '..occsscco..',
  '.occcccccCo.',
  'occcccccccCo',
  'ocoCcccccoCo',
  'osocccccCoso',
  '.oopppppPoo.',
];
export const LEGS = ['..oppooPpo..', '..offooffo..', '..oooooooo..'];

export const BABY = [
  '.....oo.....',
  '....ohho....',
  '..oooooooo..',
  '.osssssssso.',
  '.osssssssSo.',
  '.osssssssSo.',
  '.osssssssSo.',
  '.osssssssSo.',
  '..osssssSo..',
  '...oooooo...',
  '..owwwwwWo..',
  '.owwwwwwwWo.',
  'osowwwwwWoso',
  '.oowwwwwWoo.',
  '..ossoosso..',
  '..oooooooo..',
];

export const GHOST_BODY = [
  '...oooooo...',
  '..owwwwwwo..',
  '.owwwwwwwWo.',
  '.owwwwwwwWo.',
  '.owwwwwwwWo.',
  '.owwwwwwwWo.',
  'oowwwwwwwWoo',
  'owowwwwwwWoW',
  '.owwwwwwwWo.',
  '.owwwwwwwWo.',
  '.owwwwwwwWo.',
];
export const GHOST_HEM = [
  ['.owwowwowWo.', '..oo.oo.oo..'],
  ['.oowwowwoWo.', '...oo.oo.oo.'],
  ['.owowwowwWo.', '..o.oo.oo.o.'],
];

export const CROWN = ['y..yy..y', 'yy.yy.yy', 'yyyyyyyy', 'YYrYYbYY'];
export const HALO = ['.yyyy.', 'y....y', '.yyyy.'];
export const WING = ['...oo', '..owo', '.owwo', 'owwwo', 'owwo.', '.oo..'];
export const HEART = ['k.k', 'kkk', '.k.'];
export const CLOUD = ['...zzzz.....', '.zzzzzzzzz..', 'zzzzzzzzzzzz', '.ZZZZZZZZZZ.'];
export const BATTERY = ['ooooooo.', 'or....oo', 'or....oo', 'ooooooo.'];
export const FLAMES = [
  ['.n..', '.nn.', 'nyn.', 'nyyn', 'nyyn', '.nn.'],
  ['..n.', '.nn.', '.nyn', 'nyyn', 'nyyn', '.nn.'],
  ['....', '.n..', 'nnn.', 'nyyn', 'nyyn', '.nn.'],
];
export const NOTE = ['.nn', '.n.', 'nn.', 'nn.'];
export const BRAIN = [
  '...bbbbbb...',
  '.bbBbbbBbbb.',
  'bbbbbBbbbBbb',
  'bBbbbbBbbbbb',
  'bbbBbbbbbBbb',
];
export const MONEYBAG = ['..tt..', '.oTTo.', 'oaaaao', 'aagGaa', 'aaGgaa', 'oaaaao', '.oooo.'];
export const LOTUS = ['.oppppppppppo.', 'opppPppppPpppo', '.oooooooooooo.'];
export const WIZ_HAT = [
  '......hH....',
  '.....hhH....',
  '.....hhhH...',
  '....hhyhH...',
  '....hhhhhH..',
  '...hyhhhhH..',
  '..hhhhhhyhH.',
  'bbbbbbbbbbbb',
];
export const HOOD = [
  '...cccccc...',
  '..cccccccc..',
  '.ccCddddCcc.',
  '.cCddddddCc.',
  '.cdddddddCc.',
  '.cdddddddCc.',
  '.cdddddddCc.',
  '.cCdddddCCc.',
  '..cCddddCc..',
  '...cccccc...',
];
export const GM = ['ggg.mmmmm', 'g.g.m.m.m', 'ggg.m.m.m', '..g......', 'ggg......'];
export const BILL = ['ggggg', 'gGwGg', 'ggggg'];

export const mirror = (rows: string[]) => rows.map((r) => [...r].reverse().join(''));

// ---------------------------------------------------------------- frame state

export interface Look {
  skin: [string, string];
  hair: [string, string];
  shirt: string;
}

export interface Ctx {
  g: Grid;
  f: number; // frame 0..4
  look: Look;
  ox: number; // character origin (top-left of HEAD art)
  oy: number;
  dy: number; // upper-body bob
}

export const BOB = [0, 0, 1, 1, 0];
export const FLOAT = [0, -1, -2, -1, 0];

export function pal(look: Look, over: Pal = {}): Pal {
  return {
    o: OUT,
    s: look.skin[0],
    S: look.skin[1],
    h: look.hair[0],
    H: look.hair[1],
    c: look.shirt,
    C: darken(look.shirt),
    p: C.pants,
    P: C.pantsD,
    f: C.shoe,
    w: C.white,
    ...over,
  };
}

/** Set a pixel relative to the character's head origin (moves with the bob). */
export function at(x: Ctx, px: number, py: number, c: Px) {
  x.g.set(x.ox + px, x.oy + x.dy + py, c);
}

export function shadow(x: Ctx, width = 8, y = 29) {
  const left = x.ox + 6 - Math.floor(width / 2);
  x.g.rect(left, y, width, 1, C.shadow);
}

export function drawBody(x: Ctx, p: Pal, legsDy = 0) {
  x.g.art(LEGS, x.ox, x.oy + 16 + legsDy, p);
  x.g.art(TORSO, x.ox, x.oy + 10 + x.dy, p);
  x.g.art(HEAD, x.ox, x.oy + x.dy, p);
}

// ---------------------------------------------------------------- faces

export const eyes = {
  normal(x: Ctx, dx = 0) {
    if (x.f === 4) {
      at(x, 2 + dx, 5, C.eye), at(x, 3 + dx, 5, C.eye), at(x, 7 + dx, 5, C.eye), at(x, 8 + dx, 5, C.eye);
      return;
    }
    for (const ex of [3, 8]) at(x, ex + dx, 4, C.eye), at(x, ex + dx, 5, C.eye);
  },
  happy(x: Ctx) {
    for (const ex of [3, 8]) at(x, ex - 1, 5, C.eye), at(x, ex, 4, C.eye), at(x, ex + 1, 5, C.eye);
  },
  sad(x: Ctx) {
    at(x, 3, 5, C.eye), at(x, 4, 4, C.eye), at(x, 8, 5, C.eye), at(x, 7, 4, C.eye);
  },
  focused(x: Ctx) {
    for (const ex of [3, 8]) {
      at(x, ex - 1, 4, x.look.hair[1]), at(x, ex, 4, x.look.hair[1]), at(x, ex + 1, 4, x.look.hair[1]);
      at(x, ex, 5, x.f === 4 ? x.look.skin[1] : C.eye);
    }
  },
  tired(x: Ctx) {
    for (const ex of [3, 8]) {
      at(x, ex - 1, 4, x.look.skin[1]), at(x, ex, 4, x.look.skin[1]), at(x, ex + 1, 4, x.look.skin[1]);
      at(x, ex, 5, C.eye);
      at(x, ex, 6, '#8b7aa8');
    }
  },
  spiral(x: Ctx) {
    const ring: [number, number][] = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]];
    for (const ex of [2, 7]) {
      ring.forEach(([rx, ry], i) => {
        const gap = (i - x.f * 2 + 16) % 8;
        at(x, ex + rx, 4 + ry, gap < 2 ? C.white : C.eye);
      });
      at(x, ex + 1, 5, C.white);
    }
  },
  shades(x: Ctx) {
    for (let i = 1; i <= 10; i++) at(x, i, 4, OUT);
    for (const ex of [2, 7]) for (let i = 0; i < 3; i++) at(x, ex + i, 5, '#0b0b12');
    const glint = [3, 3, 8, 8, -1][x.f];
    if (glint > 0) at(x, glint, 5, C.white);
  },
};

export const mouths = {
  smile(x: Ctx) {
    at(x, 4, 6, C.eye), at(x, 5, 7, C.eye), at(x, 6, 7, C.eye), at(x, 7, 6, C.eye);
  },
  smirk(x: Ctx) {
    at(x, 5, 7, C.eye), at(x, 6, 7, C.eye), at(x, 7, 6, C.eye);
  },
  grin(x: Ctx) {
    for (let i = 4; i <= 7; i++) at(x, i, 6, C.mouth);
    at(x, 5, 6, C.white), at(x, 6, 6, C.white);
    at(x, 5, 7, C.mouth), at(x, 6, 7, C.mouth);
  },
  manic(x: Ctx) {
    at(x, 3, 6, C.eye), at(x, 8, 6, C.eye);
    for (let i = 4; i <= 7; i++) at(x, i, 7, (i + x.f) % 2 ? C.white : C.eye);
  },
  flat(x: Ctx) {
    at(x, 5, 7, C.eye), at(x, 6, 7, C.eye);
  },
  frown(x: Ctx) {
    at(x, 4, 7, C.eye), at(x, 5, 6, C.eye), at(x, 6, 6, C.eye), at(x, 7, 7, C.eye);
  },
};

export function blush(x: Ctx) {
  at(x, 2, 6, C.blush), at(x, 9, 6, C.blush);
}

export function sparkle(g: Grid, cx: number, cy: number, big: boolean, c = C.white) {
  g.set(cx, cy, c);
  g.set(cx - 1, cy, c), g.set(cx + 1, cy, c), g.set(cx, cy - 1, c), g.set(cx, cy + 1, c);
  if (big) g.set(cx - 2, cy, c), g.set(cx + 2, cy, c), g.set(cx, cy - 2, c), g.set(cx, cy + 2, c);
}

// ---------------------------------------------------------------- statuses

export type Draw = (x: Ctx) => void;

export const DRAW: Record<Status, Draw> = {
  newborn(x) {
    const p = pal(x.look, { w: mix(x.look.shirt, '#ffffff', 0.65), W: mix(x.look.shirt, '#ffffff', 0.35) });
    const rock = [0, 1, 1, 0, 0][x.f];
    shadow(x, 8);
    x.oy = 14;
    x.dy = rock;
    x.g.art(BABY, x.ox, x.oy + x.dy, p);
    const b = { ...x, oy: x.oy + 3 };
    if (x.f === 4) at(b, 3, 3, C.eye), at(b, 8, 3, C.eye);
    else for (const ex of [3, 8]) at(b, ex, 2, C.eye), at(b, ex, 3, C.eye);
    at(b, 2, 4, C.blush), at(b, 9, 4, C.blush);
    for (let i = 4; i <= 7; i++) at(b, i, 5, C.pink);
    at(b, 5, 6, C.pinkD), at(b, 6, 6, C.pinkD);
    // floating heart
    if (x.f < 4) x.g.art(HEART, 24, 12 - x.f * 2, { k: x.f === 3 ? C.blush : C.pink });
  },

  kid(x) {
    // little hop, propeller spins
    const hop = [0, -1, -2, -1, 0][x.f];
    x.dy = hop;
    shadow(x, [8, 7, 6, 7, 8][x.f]);
    drawBody(x, pal(x.look), hop);
    eyes.happy(x);
    mouths.grin(x);
    blush(x);
    // backpack straps
    for (let r = 10; r <= 13; r++) at(x, 3, r, C.brown), at(x, 8, r, C.brown);
    // beanie in four colours
    const seg = [C.red, C.gold, C.blueD, C.green];
    const cap = (cx: number, r: number) => seg[Math.min(3, Math.floor(((cx - 1) / 10) * 4))];
    for (let i = 3; i <= 8; i++) at(x, i, 0, cap(i, 0));
    for (let i = 2; i <= 9; i++) at(x, i, 1, cap(i, 1));
    for (let i = 1; i <= 10; i++) at(x, i, 2, cap(i, 2));
    at(x, 5, -1, OUT), at(x, 6, -1, OUT);
    const w = [6, 4, 2, 4, 6][x.f];
    for (let i = 0; i < w; i++) at(x, 6 - w / 2 + i, -2, i < w / 2 ? C.red : C.blueD);
  },

  teen(x) {
    // nodding to the beat
    x.dy = [0, 1, 0, 1, 0][x.f];
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.normal(x);
    mouths.smirk(x);
    // hoodie strings
    at(x, 4, 11, C.white), at(x, 4, 12, C.white), at(x, 7, 11, C.white), at(x, 7, 12, C.white);
    // headphones: band over the head, cups over the ears
    for (let i = 2; i <= 9; i++) at(x, i, -1, '#3f3f46');
    at(x, 1, 0, '#3f3f46'), at(x, 10, 0, '#3f3f46'), at(x, 0, 1, '#3f3f46'), at(x, 11, 1, '#3f3f46');
    for (const cx of [-1, 10]) {
      for (let r = 3; r <= 6; r++) at(x, cx, r, '#27272a'), at(x, cx + 1, r, '#27272a');
      at(x, cx + (cx < 0 ? 0 : 1), 4, x.look.shirt), at(x, cx + (cx < 0 ? 0 : 1), 5, x.look.shirt);
    }
    for (const r of [2]) at(x, -1, r, '#3f3f46'), at(x, 12, r, '#3f3f46');
    // notes drift up and away
    for (const [ph, nx] of [[0, 14], [2.5, 16]] as const) {
      const t = Math.floor((x.f + ph) % 5);
      if (t < 4) x.g.art(NOTE, x.ox + nx + (t > 1 ? 1 : 0), x.oy + 4 - t * 2, { n: t === 3 ? '#a78bfa' : '#c4b5fd' });
    }
  },

  grinding(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.focused(x);
    mouths.flat(x);
    // laptop held in front of torso, lid facing out, sticker in lane colour
    x.g.rect(x.ox + 1, x.oy + x.dy + 12, 10, 4, '#9ca3af');
    x.g.rect(x.ox + 1, x.oy + x.dy + 15, 10, 1, '#6b7280');
    x.g.rect(x.ox + 5, x.oy + x.dy + 13, 2, 1, x.look.shirt);
    if (x.f % 2 === 0) x.g.set(x.ox + 9, x.oy + x.dy + 13, C.green);
    // sweat drop
    if (x.f < 4) x.g.art(['q', 'Q'], x.ox + 11, x.oy + x.dy + 2 + x.f, { q: C.blue, Q: C.blueD });
    // loading bar that never finishes
    x.g.art(['oooooooooo', 'o........o', 'oooooooooo'], x.ox + 1, x.oy - 5, { o: C.grey });
    x.g.rect(x.ox + 2, x.oy - 4, Math.min(8, 2 + x.f * 2), 1, x.look.shirt);
  },

  loaded(x) {
    shadow(x);
    // floating bill behind
    const bf = [0, -1, -1, 0, 1][x.f];
    x.g.art(BILL, x.ox - 6, x.oy + 7 + bf, { g: C.green, G: C.greenD, w: '#bbf7d0' });
    drawBody(x, pal(x.look));
    eyes.shades(x);
    mouths.smirk(x);
    // gold chain
    for (const [px, py] of [[3, 10], [8, 10], [4, 11], [7, 11], [5, 12], [6, 12]]) at(x, px, py, C.gold);
    at(x, 5, 13, C.goldD), at(x, 6, 13, C.goldD);
    // spinning coin
    const w = [4, 2, 1, 2, 4][x.f];
    const cx = x.ox + 16 - Math.floor(w / 2);
    const cy = x.oy + 3 + [0, -1, -1, 0, 0][x.f];
    x.g.rect(cx, cy, w, 4, C.gold);
    x.g.rect(cx, cy + 3, w, 1, C.goldD);
    if (w === 4) x.g.rect(cx + 1, cy + 1, 2, 1, C.goldD), x.g.set(cx, cy, '#fef08a');
  },

  famous(x) {
    shadow(x);
    // hearts drifting up on the left
    for (const [phase, hx] of [[0, x.ox - 5], [2, x.ox - 2]] as const) {
      const t = (x.f + phase) % 5;
      x.g.art(HEART, hx, x.oy + 10 - t * 2, { k: t === 4 ? C.blush : C.pink });
    }
    drawBody(x, pal(x.look));
    if (x.f === 2 || x.f === 3) {
      at(x, 3, 4, C.eye), at(x, 3, 5, C.eye);
      at(x, 7, 5, C.eye), at(x, 8, 5, C.eye), at(x, 9, 5, C.eye);
    } else eyes.normal(x);
    mouths.smile(x);
    blush(x);
    // phone raised in the right hand
    x.g.art(['oo', 'qq', 'qq', 'oo'], x.ox + 11, x.oy + x.dy + 10, { o: '#27272a', q: C.blue });
    if (x.f === 1) sparkle(x.g, x.ox + 12, x.oy + x.dy + 8, true);
    if (x.f === 2) sparkle(x.g, x.ox + 12, x.oy + x.dy + 8, false, '#fef9c3');
  },

  thriving(x) {
    // confetti falling behind the character, wraps every 5 frames
    const bits: [number, number, string][] = [
      [3, 0, C.pink], [8, 4, C.gold], [24, 2, C.blue], [27, 6, C.green], [6, 8, C.orange], [21, 9, C.pink], [13, 1, C.green], [18, 5, C.gold],
    ];
    for (const [bx, by, c] of bits) {
      const y = (by + x.f * 2) % 10;
      x.g.set(bx, y + 1, c);
      x.g.set(bx + ((y >> 1) % 2), y + 2, c);
    }
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.happy(x);
    mouths.grin(x);
    blush(x);
    x.g.art(CROWN, x.ox + 2, x.oy + x.dy - 3, { y: C.gold, Y: C.goldD, r: C.red, b: C.blueD });
    const tw = [[0, -4], [7, -4], [3, -5], [-1, -1], [10, -2]][x.f];
    sparkle(x.g, x.ox + 2 + tw[0], x.oy + x.dy + tw[1], x.f % 2 === 0);
  },

  unhinged(x) {
    shadow(x, 10);
    const order = [0, 1, 2, 1, 0];
    const fp = { n: C.orange, y: C.gold };
    x.g.art(FLAMES[order[x.f]], x.ox - 4, x.oy + 13, fp);
    x.g.art(mirror(FLAMES[order[(x.f + 2) % 5]]), x.ox + 12, x.oy + 13, fp);
    drawBody(x, pal(x.look));
    // wild hair spikes
    const spikes =
      x.f % 2 === 0
        ? [[1, 0], [0, -1], [4, -1], [4, -2], [7, -1], [8, -2], [10, 1], [11, 0]]
        : [[1, 0], [1, -1], [4, -1], [3, -2], [7, -1], [7, -2], [10, 1], [11, 1]];
    for (const [sx, sy] of spikes) at(x, sx, sy, x.look.hair[0]);
    eyes.spiral(x);
    mouths.manic(x);
    // little "!?" pop
    if (x.f >= 2) {
      x.g.rect(x.ox + 13, x.oy - 4 + x.dy, 1, 3, C.gold);
      x.g.set(x.ox + 13, x.oy + x.dy, C.gold);
    }
  },

  'burnt-out'(x) {
    const look = { ...x.look, shirt: mix(x.look.shirt, '#6b7280', 0.65), skin: [mix(x.look.skin[0], '#a1a1aa', 0.25), mix(x.look.skin[1], '#a1a1aa', 0.25)] as [string, string] };
    const y = { ...x, look, dy: [1, 1, 2, 2, 1][x.f] };
    shadow(y);
    drawBody(y, pal(look));
    eyes.tired(y);
    mouths.flat(y);
    at(y, 4, 7, C.eye);
    // coffee in hand
    x.g.art(['www', 'wbw', 'ww.'], x.ox + 11, x.oy + y.dy + 13, { w: C.white, b: C.brown });
    // battery at 3%, blinking
    x.g.art(BATTERY, x.ox + 2, x.oy - 6, { o: C.grey, r: x.f < 3 ? C.red : null });
    // smoke wisps rising from the head
    for (const ph of [0, 2.5]) {
      const t = (x.f + ph) % 5;
      const sx = x.ox + 10 + (t > 2 ? 1 : 0);
      const sy = x.oy + y.dy - 1 - Math.round(t * 1.2);
      x.g.set(sx, sy, C.smoke);
      if (t < 3) x.g.set(sx + 1, sy, C.smoke);
    }
  },

  'midlife-crisis'(x) {
    shadow(x, 10);
    // leather jacket over a lane-coloured tee
    const look = { ...x.look, shirt: '#27272a' };
    drawBody(x, pal(look, { C: '#18181b' }));
    for (const r of [10, 11, 12]) at(x, 5, r, x.look.shirt), at(x, 6, r, x.look.shirt);
    // receding hairline + earring
    for (let i = 4; i <= 7; i++) at(x, i, 1, x.look.skin[0]), at(x, i, 2, x.look.skin[0]);
    at(x, 1, 6, C.gold);
    eyes.normal(x);
    mouths.grin(x);
    // guitar: red body across the hips, neck up to the right
    const gp = { r: C.red, R: '#991b1b', n: C.brown, w: C.white, o: OUT };
    x.g.art(['.rr..', 'rrrr.', 'rwwrn', 'rrrr.', '.RR..'], x.ox + 2, x.oy + x.dy + 11, gp);
    for (let i = 0; i < 5; i++) at(x, 7 + i, 12 - i, C.brown);
    at(x, 12, 6, OUT), at(x, 13, 6, OUT), at(x, 12, 7, OUT);
    // strum: hand bounces, sound waves
    at(x, 4, 12 + (x.f % 2), x.look.skin[0]);
    if (x.f % 2 === 0) {
      x.g.set(x.ox - 2, x.oy + x.dy + 11, C.gold), x.g.set(x.ox - 3, x.oy + x.dy + 10, C.gold);
      x.g.set(x.ox - 2, x.oy + x.dy + 15, C.gold), x.g.set(x.ox - 3, x.oy + x.dy + 16, C.gold);
    } else x.g.set(x.ox - 3, x.oy + x.dy + 13, C.gold), x.g.set(x.ox - 4, x.oy + x.dy + 13, C.gold);
  },

  'silver-fox'(x) {
    shadow(x);
    const look: Look = { ...x.look, hair: ['#d4d4d8', '#a1a1aa'] };
    drawBody(x, pal(look));
    // quarter-zip collar
    at(x, 4, 10, '#e5e7eb'), at(x, 7, 10, '#e5e7eb'), at(x, 5, 10, darken(x.look.shirt)), at(x, 6, 10, darken(x.look.shirt));
    at(x, 5, 11, '#e5e7eb'), at(x, 6, 11, darken(x.look.shirt));
    eyes.normal(x);
    if (x.f === 2 || x.f === 3) at(x, 7, 3, look.hair[1]), at(x, 8, 2, look.hair[1]);
    mouths.smirk(x);
    // wine glass with sloshing wine
    const gx = x.ox + 12;
    const gy = x.oy + x.dy + 9;
    const glass = 'rgba(226,232,240,0.8)';
    x.g.set(gx, gy, glass), x.g.set(gx + 3, gy, glass);
    x.g.rect(gx, gy + 1, 4, 2, '#9f1239');
    x.g.set(gx + (x.f < 2 ? 0 : x.f < 4 ? 3 : 0), gy, '#be123c');
    x.g.set(gx + 1, gy + 3, glass), x.g.set(gx + 2, gy + 3, glass);
    x.g.set(gx + 1, gy + 4, glass), x.g.set(gx + 1, gy + 5, x.look.skin[0]);
    x.g.rect(gx, gy + 6, 3, 1, glass);
  },

  whale(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    mouths.smirk(x);
    // laser eyes: beams flicker in width and brightness
    const core = x.f % 2 ? '#ff4d4d' : '#ff1f1f';
    const glow = x.f % 2 ? 'rgba(252,165,165,0.8)' : 'rgba(252,165,165,0.5)';
    const reach = [10, 12, 11, 12, 10][x.f];
    for (const [ex, dir] of [[3, -1], [8, 1]] as const) {
      at(x, ex, 4, '#fff1f2'), at(x, ex, 5, core);
      for (let i = 1; i <= reach; i++) {
        at(x, ex + dir * i, 4, i % 3 === x.f % 3 ? glow : core);
        if (i > 2) at(x, ex + dir * i, 5, glow);
      }
    }
    // diamond in hand
    const dp = { d: '#67e8f9', D: '#0891b2', w: C.white };
    x.g.art(['.ddd.', 'dDdDd', '.dDd.', '..d..'], x.ox + 10, x.oy + x.dy + 11, dp);
    const shine = [[11, 11], [12, 11], [13, 11], [12, 12], [-1, -1]][x.f];
    if (shine[0] > 0) x.g.set(x.ox + shine[0], x.oy + x.dy + shine[1], C.white);
  },

  degen(x) {
    // candle chart on the left: two green candles, then a red one that keeps falling
    const base = x.oy + 2;
    const candle = (cx: number, top: number, h: number, c: string) => {
      x.g.rect(cx, top, 2, h, c);
      x.g.set(cx, top - 1, c), x.g.set(cx + 1, top + h, c);
    };
    candle(1, base + 6, 3, C.green);
    candle(4, base + 3, 4, C.green);
    candle(7, base + 3, 3 + x.f * 2, C.red);
    x.g.rect(0, base + 15, 10, 1, '#52525b');
    shadow(x);
    drawBody(x, pal(x.look));
    // wide panicked eyes, wobbly mouth
    for (const ex of [3, 8]) at(x, ex, 4, C.white), at(x, ex, 5, C.eye);
    for (let i = 4; i <= 7; i++) at(x, i, 7 - ((i + x.f) % 2), C.eye);
    // HODL headband
    for (let i = 1; i <= 10; i++) at(x, i, 3, C.red);
    at(x, 11, 3, C.red), at(x, 12, 4 + (x.f % 2), C.red);
    // panic sweat on both sides
    const t = x.f % 3;
    at(x, -1, 5 + t, C.blue), at(x, 12, 6 + t, C.blue);
  },

  visionary(x) {
    shadow(x);
    const look = { ...x.look, shirt: '#18181b' };
    drawBody(x, pal(look, { C: '#0b0b0f' }));
    // turtleneck rolls up to the chin
    for (let i = 3; i <= 8; i++) at(x, i, 9, '#27272a');
    // round glasses
    for (const ex of [2, 7]) {
      at(x, ex, 4, '#a1a1aa'), at(x, ex + 2, 4, '#a1a1aa'), at(x, ex, 5, '#a1a1aa'), at(x, ex + 2, 5, '#a1a1aa');
      at(x, ex + 1, 4, C.eye), at(x, ex + 1, 5, x.f === 4 ? x.look.skin[0] : C.eye);
    }
    at(x, 5, 4, '#a1a1aa'), at(x, 6, 4, '#a1a1aa');
    mouths.smile(x);
    // raised arm holding a lightbulb
    at(x, 11, 10, '#18181b'), at(x, 12, 9, '#18181b'), at(x, 13, 8, x.look.skin[0]);
    const bx = x.ox + 11;
    const by = x.oy + x.dy + 1;
    const lit = x.f !== 4;
    x.g.art(['.yyy.', 'yywyy', 'yyyyy', '.yyy.', '.ggg.', '..g..'], bx, by, {
      y: lit ? '#fde047' : '#a16207',
      w: lit ? C.white : '#ca8a04',
      g: '#a1a1aa',
    });
    if (lit) {
      const r = x.f % 2 ? 3 : 4;
      for (const [rx, ry] of [[-r + 1, -r + 1], [r + 3, -r + 1], [2, -r], [-r, 2], [r + 4, 2]]) x.g.set(bx + rx, by + ry, '#fef08a');
    }
  },

  pivoting(x) {
    // two arrows orbiting the head; drawn before the body so they pass behind it
    const orbit = (a: number) => [x.ox + 5.5 + Math.cos(a) * 9, x.oy + 4 + Math.sin(a) * 6] as const;
    const arrows = (front: boolean) => {
      for (const off of [0, Math.PI]) {
        const a = (x.f / 5) * Math.PI * 2 + off;
        if (Math.sin(a) > 0 !== front) continue;
        for (let k = 3; k >= 0; k--) {
          const [px, py] = orbit(a - k * 0.25);
          x.g.set(Math.round(px), Math.round(py), k === 0 ? C.white : x.look.shirt);
        }
        const [hx, hy] = orbit(a + 0.12);
        x.g.set(Math.round(hx), Math.round(hy), C.white);
      }
    };
    arrows(false);
    shadow(x);
    drawBody(x, pal(x.look));
    for (const ex of [2, 7]) {
      at(x, ex, 4, C.eye), at(x, ex + 2, 4, C.eye), at(x, ex + 1, 5, C.eye), at(x, ex, 6, C.eye), at(x, ex + 2, 6, C.eye);
    }
    for (let i = 4; i <= 7; i++) at(x, i, 7 - ((i + x.f) % 2), C.eye);
    arrows(true);
    // a sticky note blowing past
    const nx = x.ox + [14, 15, 16, 15, 14][x.f];
    x.g.art(['yyy', 'ykk', 'yyy'], nx, x.oy + 13 + [0, -1, 0, 1, 0][x.f], { y: '#fde047', k: '#a16207' });
  },

  'rest-and-vest'(x) {
    shadow(x, 16);
    const bag = darken(x.look.shirt, 0.35);
    const bagHi = mix(bag, '#ffffff', 0.15);
    // beanbag behind
    for (let r = 0; r < 14; r++) {
      const half = Math.round(9.5 * Math.sqrt(Math.max(0, 1 - ((r - 8) / 9) ** 2)));
      x.g.rect(x.ox + 6 - half, x.oy + 5 + r, half * 2, 1, r < 4 ? bagHi : bag);
    }
    // slumped in: no legs, sunk 3px, slow breathing
    const sit = { ...x, oy: x.oy + 3, dy: [0, 0, 1, 1, 1][x.f] };
    const p = pal(x.look);
    x.g.art(TORSO, sit.ox, sit.oy + 10 + sit.dy, p);
    x.g.art(HEAD, sit.ox, sit.oy + sit.dy, p);
    // front lip of the bag hides the hips
    x.g.rect(x.ox - 2, x.oy + 16, 16, 3, bag);
    x.g.rect(x.ox, x.oy + 16, 12, 1, bagHi);
    // asleep: closed eyes, drool bubble grows and pops
    for (const ex of [3, 8]) at(sit, ex - 1, 5, C.eye), at(sit, ex, 5, C.eye);
    at(sit, 6, 7, C.eye);
    const bub = [1, 2, 3, 0, 0][x.f];
    if (bub) x.g.rect(sit.ox + 7, sit.oy + sit.dy + 7 - bub + 1, bub, bub, 'rgba(186,230,253,0.85)');
    if (x.f === 3) x.g.set(sit.ox + 8, sit.oy + sit.dy + 5, C.white), x.g.set(sit.ox + 10, sit.oy + sit.dy + 6, C.white);
    // Zzz floating up
    for (const [ph, zx] of [[0, 13], [2.5, 16]] as const) {
      const t = Math.floor((x.f + ph) % 5);
      if (t > 3) continue;
      x.g.art(['zzz', '.z.', 'zzz'], x.ox + zx + (t % 2), x.oy + 3 - t * 2, { z: t === 3 ? '#64748b' : '#cbd5e1' });
    }
  },

  reorged(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    // confused: one eye squints, one brow up, mouth off to the side
    at(x, 3, 4, C.eye), at(x, 3, 5, C.eye), at(x, 7, 5, C.eye), at(x, 8, 5, C.eye);
    at(x, 7, 3, x.look.hair[1]), at(x, 8, 2, x.look.hair[1]);
    at(x, 6, 7, C.eye), at(x, 7, 7, C.eye);
    // lanyard + swinging badge
    at(x, 3, 10, C.red), at(x, 4, 11, C.red), at(x, 8, 10, C.red), at(x, 7, 11, C.red);
    const sw = [0, 1, 0, -1, 0][x.f];
    x.g.art(['ww', 'wb', 'ww'], x.ox + 5 + sw, x.oy + x.dy + 12, { w: C.white, b: x.look.shirt });
    // org chart reshuffling overhead
    const cols = [C.red, C.gold, C.green, C.blueD];
    const order = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [1, 0, 2], [0, 2, 1]][x.f];
    const top = x.oy - 8;
    const line = '#71717a';
    x.g.rect(x.ox + 5, top, 3, 2, cols[order[0]]);
    x.g.set(x.ox + 6, top + 2, line);
    x.g.rect(x.ox + 2, top + 3, 9, 1, line);
    x.g.set(x.ox + 2, top + 4, line), x.g.set(x.ox + 10, top + 4, line);
    x.g.rect(x.ox + 1, top + 5, 3, 2, cols[order[1]]);
    x.g.rect(x.ox + 9, top + 5, 3, 2, cols[order[2]]);
    if (x.f === 2) x.g.rect(x.ox + 5, top, 3, 2, cols[3]);
    // floating question mark
    if (x.f >= 1 && x.f <= 3) x.g.art(['qq.', '..q', '.q.', '...', '.q.'], x.ox + 13, x.oy + x.dy, { q: C.white });
  },

  'galaxy-brain'(x) {
    // stars orbit behind
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + (x.f / 5) * (Math.PI / 3);
      const sx = Math.round(x.ox + 5.5 + Math.cos(a) * 12);
      const sy = Math.round(x.oy + 2 + Math.sin(a) * 5);
      x.g.set(sx, sy, k % 2 ? '#f5d0fe' : C.white);
    }
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.happy(x);
    mouths.smirk(x);
    // brain bulging out of the top of the head, glow pulses
    const glow = [0.0, 0.15, 0.3, 0.15, 0.0][x.f];
    const b = mix('#f0abfc', '#ffffff', glow);
    x.g.art(BRAIN, x.ox, x.oy + x.dy - 4, { b, B: '#c026d3' });
    for (let i = 1; i <= 10; i++) at(x, i, 1, i % 2 ? b : '#c026d3');
    if (x.f === 2) {
      for (const [rx, ry] of [[-2, -4], [13, -4], [5, -7], [-1, -7], [12, -7]]) at(x, rx, ry, '#f5d0fe');
    }
  },

  cyborg(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    mouths.flat(x);
    // visor with a scanning light
    for (let i = 1; i <= 10; i++) at(x, i, 4, '#0f172a'), at(x, i, 5, '#0f172a');
    const scan = [2, 4, 6, 8, 6][x.f];
    at(x, scan, 4, '#67e8f9'), at(x, scan + 1, 4, '#22d3ee'), at(x, scan, 5, '#0891b2');
    // antenna with blinking tip
    at(x, 9, -1, '#71717a'), at(x, 9, -2, '#71717a'), at(x, 9, -3, x.f % 2 ? '#7f1d1d' : C.red);
    // robot arm on the right
    for (let r = 12; r <= 14; r++) at(x, 10, r, '#94a3b8'), at(x, 11, r, '#64748b');
    at(x, 12, 15, '#94a3b8'), at(x, 10, 15, '#94a3b8');
    at(x, 10, 13, '#22d3ee');
    // glitch frame: rows tear sideways in cyan and magenta
    if (x.f === 3) {
      const y0 = x.oy + x.dy + 3;
      for (const [dy, shift, tint] of [[0, 2, '#22d3ee'], [1, 2, '#22d3ee'], [6, -2, '#e879f9'], [9, 1, null]] as const) {
        const row = x.g.g[y0 + dy];
        if (!row) continue;
        const moved = row.map((_, i) => row[(i - shift + FRAME) % FRAME]);
        x.g.g[y0 + dy] = moved.map((c) => (c && tint && c !== OUT ? tint : c));
      }
    }
  },

  kingmaker(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    // fleece vest over the shirt: body panels grey, sleeves stay lane colour
    const vest = '#6b7280';
    for (let r = 11; r <= 14; r++) for (let i = 3; i <= 8; i++) if (i !== 5 && i !== 6) at(x, i, r, r === 11 && (i === 4 || i === 7) ? '#4b5563' : vest);
    at(x, 5, 12, '#d1d5db'), at(x, 6, 13, '#d1d5db');
    eyes.normal(x);
    mouths.smile(x);
    // money bag hops in the left hand, a coin pops out
    const hop = [0, -1, -2, -1, 0][x.f];
    x.g.art(MONEYBAG, x.ox - 5, x.oy + x.dy + 10 + hop, { t: '#a16207', T: '#ca8a04', a: '#d6b37a', g: C.greenD, G: '#166534', o: '#7c5a2a' });
    if (x.f >= 1 && x.f <= 3) {
      const cy = x.oy + 7 - (x.f - 1) * 2;
      x.g.rect(x.ox - 3 + (x.f - 1), cy, 2, 2, C.gold);
      x.g.set(x.ox - 3 + (x.f - 1), cy, '#fef08a');
    }
  },

  'thread-lord'(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.normal(x);
    // talking: mouth opens and closes
    if (x.f % 2) at(x, 5, 7, C.mouth), at(x, 6, 7, C.mouth), at(x, 5, 6, C.eye), at(x, 6, 6, C.eye);
    else mouths.smile(x);
    // podcast mic on a boom in front of the face
    const m = { k: '#3f3f46', g: '#a1a1aa', G: '#71717a' };
    x.g.art(['.gg.', 'gGGg', 'gGGg', '.gg.', '..k.', '..k.'], x.ox + 9, x.oy + 7, m);
    x.g.rect(x.ox + 11, x.oy + 13, 5, 1, '#3f3f46');
    x.g.rect(x.ox + 15, x.oy + 13, 1, 15, '#3f3f46');
    x.g.rect(x.ox + 13, x.oy + 28, 5, 1, '#3f3f46');
    // speech bubble: typing dots, then a like
    const bx = x.ox - 9;
    const by = x.oy - 6;
    x.g.art(['.wwwwwww.', 'wwwwwwwww', 'wwwwwwwww', 'wwwwwwwww', '.wwwwwww.', '......ww.', '.......w.'], bx, by, { w: C.white });
    if (x.f < 3) for (let k = 0; k <= x.f; k++) x.g.set(bx + 2 + k * 2, by + 2, '#71717a');
    else x.g.art(['k.k', 'kkk', '.k.'], bx + 3, by + 1, { k: C.pinkD });
  },

  zen(x) {
    const fl = FLOAT[x.f];
    shadow(x, [8, 7, 6, 7, 8][x.f]);
    const z = { ...x, oy: x.oy + 3 + fl, dy: 0 };
    // aura ring pulses behind
    const rx = [9, 10, 11, 10, 9][x.f];
    const ry = rx + 1;
    const aura = mix(x.look.shirt, '#ffffff', 0.4);
    for (let a = 0; a < 64; a++) {
      const t = (a / 64) * Math.PI * 2;
      x.g.set(Math.round(z.ox + 5.5 + Math.cos(t) * rx), Math.round(z.oy + 8 + Math.sin(t) * ry), a % 4 === x.f % 4 ? C.white : aura);
    }
    const p = pal(x.look);
    x.g.art(TORSO, z.ox, z.oy + 10, p);
    x.g.art(LOTUS, z.ox - 1, z.oy + 15, p);
    x.g.art(HEAD, z.ox, z.oy, p);
    // hands resting on knees, eyes closed, serene
    at(z, -1, 15, x.look.skin[0]), at(z, 12, 15, x.look.skin[0]);
    for (const ex of [3, 8]) at(z, ex - 1, 5, C.eye), at(z, ex, 5, C.eye);
    mouths.smirk(z);
    at(z, 4, 7, C.eye);
    blush(z);
    // a moment of clarity
    if (x.f === 2) sparkle(x.g, z.ox + 5, z.oy - 3, false, '#fde68a');
  },

  biohacker(x) {
    // shivering: jitter sideways
    const jit = [0, 1, 0, -1, 0][x.f];
    const b = { ...x, ox: x.ox + jit, oy: x.oy + 1, dy: 0 };
    const cold: Look = { ...x.look, skin: [mix(x.look.skin[0], '#93c5fd', 0.35), mix(x.look.skin[1], '#60a5fa', 0.35)] };
    const p = pal(cold);
    x.g.art(TORSO, b.ox, b.oy + 10, p);
    x.g.art(HEAD, b.ox, b.oy, p);
    // orange blue-light glasses, chattering teeth
    for (let i = 2; i <= 9; i++) at(b, i, 4, i === 5 || i === 6 ? OUT : '#fb923c');
    for (const ex of [3, 8]) at(b, ex, 5, C.eye);
    for (let i = 4; i <= 7; i++) at(b, i, 7, (i + x.f) % 2 ? C.white : C.eye);
    // breath fog
    if (x.f >= 2) x.g.rect(b.ox + 12, b.oy + 6 - (x.f - 2), 2 + (x.f - 2), 1, 'rgba(226,232,240,0.6)');
    // ice bath tub with floating cubes over the lower body
    const tx = x.ox - 3;
    const ty = x.oy + 14;
    x.g.rect(x.ox - 4, ty + 8, 20, 1, C.shadow);
    x.g.rect(tx, ty, 18, 8, '#cbd5e1');
    x.g.rect(tx + 1, ty, 16, 1, '#7dd3fc');
    x.g.rect(tx + 1, ty + 1, 16, 6, '#38bdf8');
    x.g.rect(tx, ty + 7, 18, 1, '#64748b');
    for (const [cx, ph] of [[2, 0], [7, 2], [12, 1]]) {
      const bob = (x.f + ph) % 2;
      x.g.rect(tx + cx, ty - 1 + bob, 3, 2, '#e0f2fe');
      x.g.set(tx + cx, ty - 1 + bob, C.white);
    }
    // smart ring glows on the tub edge hand
    x.g.set(tx + 15, ty - 1, cold.skin[0]), x.g.set(tx + 16, ty - 1, cold.skin[0]);
    x.g.set(tx + 15, ty, x.f % 2 ? '#22d3ee' : '#a5f3fc');
  },

  exited(x) {
    const bob = [0, 0, 1, 1, 0][x.f];
    const y = { ...x, oy: x.oy - 1 + bob, dy: 0 };
    const p = pal(x.look);
    x.g.art(TORSO, y.ox, y.oy + 10, p);
    x.g.art(HEAD, y.ox, y.oy, p);
    // captain's hat
    for (let i = 2; i <= 9; i++) at(y, i, 0, C.white), at(y, i, 1, C.white);
    for (let i = 1; i <= 10; i++) at(y, i, 2, '#1e293b');
    at(y, 5, 1, C.gold), at(y, 6, 1, C.gold);
    eyes.shades(y);
    mouths.smile(y);
    // little yacht hull
    const hx = x.ox - 4;
    const hy = y.oy + 15;
    x.g.art(
      ['ssssssssssssssssssss', 'oHHHHHHHHHHHHHHHHHHo', '.oHHHHwwHHHHwwHHHHo.', '..oHHHHHHHHHHHHHHo..', '...oooooooooooooo...'],
      hx,
      hy,
      { s: '#e2e8f0', H: C.white, w: x.look.shirt, o: '#475569' },
    );
    // flag
    x.g.rect(hx + 18, hy - 7, 1, 7, '#475569');
    x.g.art(x.f % 2 ? ['ff.', 'fff'] : ['fff', 'ff.'], hx + 19, hy - 7, { f: x.look.shirt });
    // waves scroll under the boat
    for (let i = 0; i < FRAME; i++) {
      const crest = (i + x.f * 2) % 6;
      x.g.set(i, 29, crest < 2 ? '#7dd3fc' : '#0ea5e9');
      x.g.set(i, 30, '#0369a1');
      if (crest === 0) x.g.set(i, 28, '#bae6fd');
    }
  },

  wizard(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.happy(x);
    mouths.smirk(x);
    // long white beard
    for (let r = 7; r <= 11; r++) for (let i = 3 + Math.max(0, r - 9); i <= 8 - Math.max(0, r - 9); i++) at(x, i, r, r === 7 && (i === 5 || i === 6) ? C.eye : '#e5e7eb');
    // pointy hat, tip sways
    const hat = darken(x.look.shirt, 0.15);
    const hp = { h: hat, H: darken(hat, 0.3), y: C.gold, b: darken(hat, 0.45) };
    const rows = WIZ_HAT.map((r, i) => (i < 3 && x.f >= 2 && x.f <= 3 ? '.' + r.slice(0, -1) : r));
    x.g.art(rows, x.ox, x.oy + x.dy - 6, hp);
    // staff with a glowing orb
    const sx = x.ox + 12;
    x.g.rect(sx, x.oy + 4, 1, 25, C.brown);
    const orb = ['#a5b4fc', '#c7d2fe', C.white, '#c7d2fe', '#a5b4fc'][x.f];
    x.g.rect(sx - 1, x.oy + 1, 3, 3, orb);
    x.g.set(sx, x.oy + 2, C.white);
    at(x, 11, 13, x.look.skin[0]);
    // floating code runes </>
    const ry = x.oy - 2 - [0, 1, 2, 1, 0][x.f];
    const rc = '#818cf8';
    x.g.set(x.ox - 5, ry + 1, rc), x.g.set(x.ox - 4, ry, rc), x.g.set(x.ox - 4, ry + 2, rc);
    x.g.set(x.ox - 3, ry + 2, rc), x.g.set(x.ox - 2, ry + 1, rc), x.g.set(x.ox - 1, ry, rc);
    x.g.set(x.ox, ry, rc), x.g.set(x.ox + 1, ry + 1, rc), x.g.set(x.ox, ry + 2, rc);
  },

  anon(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    // hood up, face lost in shadow, only the eyes glow
    const hood = darken(x.look.shirt, 0.2);
    x.g.art(HOOD, x.ox, x.oy + x.dy, { c: hood, C: darken(hood, 0.3), d: '#0b0b12' });
    const glow = x.f === 4 ? '#365314' : x.f % 2 ? '#a3e635' : '#d9f99d';
    at(x, 3, 5, glow), at(x, 4, 5, glow), at(x, 7, 5, glow), at(x, 8, 5, glow);
    // gm, drifting
    const gy = x.oy - 6 + [0, -1, -1, 0, 0][x.f];
    x.g.art(GM, x.ox - 8, gy, { g: C.gold, m: C.gold });
    if (x.f === 2) sparkle(x.g, x.ox + 3, gy + 1, false, '#fef08a');
  },

  'gpu-baron'(x) {
    // stack of three GPUs on the left, fans spinning
    const fans = [
      ['.k.', 'kkk', '.k.'],
      ['k.k', '.k.', 'k.k'],
    ];
    for (let n = 0; n < 3; n++) {
      const gy = x.oy + 6 + n * 7;
      x.g.rect(0, gy, 10, 6, '#27272a');
      x.g.rect(0, gy, 10, 1, '#3f3f46');
      x.g.rect(0, gy + 5, 10, 1, n === 0 ? C.green : '#16a34a');
      for (const fx of [1, 6]) {
        x.g.rect(fx, gy + 1, 3, 3, '#52525b');
        x.g.art(fans[(x.f + n + (fx > 3 ? 1 : 0)) % 2], fx, gy + 1, { k: '#a1a1aa' });
      }
    }
    // heat shimmer above the stack
    for (let i = 0; i < 3; i++) {
      const hx = 2 + i * 3 + ((x.f + i) % 2);
      x.g.set(hx, x.oy + 4 - ((x.f + i) % 3), 'rgba(253,186,116,0.7)');
    }
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.happy(x);
    mouths.grin(x);
    // arm resting on the stack
    at(x, -1, 12, x.look.shirt), at(x, -2, 12, x.look.skin[0]);
    // green glow on the face from the LEDs
    at(x, 2, 6, 'rgba(74,222,128,0.6)');
  },

  'spray-and-pray'(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.happy(x);
    mouths.grin(x);
    // throwing arm up
    at(x, 11, 10, x.look.shirt), at(x, 12, 9, x.look.shirt), at(x, 13, 8, x.look.skin[0]);
    // paper-plane term sheets flying out of the hand in every direction
    const hx = x.ox + 13;
    const hy = x.oy + 7;
    const dirs: [number, number, number][] = [[1, -0.6, 0], [-0.9, -1, 1], [0.3, -1.2, 2], [-1.3, -0.2, 3], [1.2, 0.5, 4]];
    for (const [dx, dy, ph] of dirs) {
      const t = (x.f + ph) % 5;
      const d = 2 + t * 2.5;
      const px = Math.round(hx + dx * d);
      const py = Math.round(hy + dy * d);
      const right = dx > 0;
      x.g.art(right ? ['ww.', 'wgw'] : ['.ww', 'wgw'], px - 1, py, { w: t === 4 ? '#d4d4d8' : C.white, g: C.green });
    }
  },

  'supplement-mogul'(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.normal(x);
    mouths.grin(x);
    blush(x);
    // infomercial headset mic
    at(x, 1, 5, '#3f3f46'), at(x, 1, 6, '#3f3f46'), at(x, 2, 7, '#3f3f46'), at(x, 3, 7, '#52525b');
    // giant pill bottle, shaken
    const shake = [0, -1, 0, 1, 0][x.f];
    const bx = x.ox + 12;
    const by = x.oy + x.dy + 6 + shake;
    x.g.art(['.ccc.', 'wwwww', 'wllLw', 'wlLlw', 'wllLw', 'wwwww', '.www.'], bx, by, {
      c: '#e5e7eb',
      w: C.white,
      l: x.look.shirt,
      L: darken(x.look.shirt),
    });
    at(x, 11, 12, x.look.skin[0]);
    // capsules hop out of the top
    for (const [ph, dx] of [[0, -1], [2, 2], [3, 4]] as const) {
      const t = (x.f + ph) % 5;
      const arc = [0, -3, -4, -3, 0][t];
      const px = bx + 2 + dx * (t / 4) * 2;
      const py = by - 1 + arc;
      x.g.set(Math.round(px), py, t % 2 ? C.pink : C.white);
      x.g.set(Math.round(px) + 1, py, '#a855f7');
    }
  },

  struggling(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    eyes.sad(x);
    mouths.frown(x);
    if (x.f >= 2) at(x, 2, 5 + (x.f - 2), C.blue);
    // personal rain cloud
    const cy = x.oy - 10;
    x.g.art(CLOUD, x.ox, cy, { z: C.cloud, Z: C.cloudD });
    for (const [dx, ph] of [[2, 0], [5, 3], [8, 1], [10, 4]]) {
      const t = (x.f + ph) % 5;
      x.g.rect(x.ox + dx, cy + 4 + t, 1, 2, C.blueD);
    }
  },

  broke(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    // patch + pockets turned out
    at(x, 3, 12, C.brown), at(x, 4, 12, C.brown), at(x, 3, 13, C.brown), at(x, 4, 13, '#c08457');
    x.g.rect(x.ox + 2, x.oy + 15, 1, 2, '#e7e5e4');
    x.g.rect(x.ox + 9, x.oy + 15, 1, 2, '#e7e5e4');
    // eyes follow the moth
    eyes.normal(x, 1);
    mouths.flat(x);
    at(x, 7, 7, C.eye);
    const path = [[13, 1], [14, -1], [12, -3], [9, -3], [11, 0]][x.f];
    const mx = x.ox + path[0];
    const my = x.oy + path[1];
    const wing = '#e7e5e4';
    const body = '#a8a29e';
    if (x.f % 2 === 0) x.g.art(['w.w', '.b.'], mx, my, { w: wing, b: body });
    else x.g.art(['.b.', 'w.w'], mx, my, { w: wing, b: body });
  },

  mythic(x) {
    const fl = FLOAT[x.f];
    shadow(x, [8, 7, 6, 7, 8][x.f]);
    const y = { ...x, oy: x.oy - 1 + fl, dy: 0 };
    // rainbow trail
    const rainbow = [C.red, C.orange, C.gold, C.green, C.blueD, '#a855f7'];
    rainbow.forEach((c, i) => {
      for (let k = 0; k < 8; k++) if ((k + x.f) % 4 !== 0) x.g.set(y.ox - 2 - k, y.oy + 9 + i, c);
    });
    // cape flaps behind
    const flap = [0, 1, 2, 1, 0][x.f];
    x.g.art(['rrrrrrrrrrrrrr', '.rrrrrrrrrrrrr.'.slice(0, 14), 'rrrrrrrrrrrrrr', 'Rrrrrrrrrrrrrr', '.RrrrrrrrrrrR.', '..RRR..RRRR...'], y.ox - 1 - flap, y.oy + 10, { r: '#dc2626', R: '#991b1b' });
    // outfit cycles through the rainbow
    const hue = rainbow[x.f % rainbow.length];
    drawBody(y, pal({ ...x.look, shirt: hue }));
    // star eyes, big grin
    for (const ex of [3, 8]) {
      at(y, ex, 4, C.gold), at(y, ex - 1, 5, C.gold), at(y, ex, 5, C.white), at(y, ex + 1, 5, C.gold), at(y, ex, 6, C.gold);
    }
    mouths.grin(y);
    sparkle(x.g, y.ox + [-3, 14, 5, -2, 13][x.f], y.oy + [0, 2, -4, 6, -2][x.f], x.f % 2 === 0, '#f5d0fe');
  },

  nomad(x) {
    shadow(x);
    // huge backpack behind, bedroll on top
    const bp = { b: '#a16207', B: '#78350f', r: '#16a34a', R: '#166534' };
    x.g.art(['.rrrrrrrrrrrr.', 'rRrRrRrRrRrRrR', '.rrrrrrrrrrrr.'], x.ox - 1, x.oy + x.dy + 6, bp);
    x.g.rect(x.ox - 1, x.oy + x.dy + 9, 14, 8, bp.b);
    x.g.rect(x.ox - 1, x.oy + x.dy + 13, 14, 1, bp.B);
    // walk cycle: legs alternate
    const p = pal(x.look);
    x.g.art(TORSO, x.ox, x.oy + 10 + x.dy, p);
    const step = [0, 1, 0, -1, 0][x.f];
    x.g.art(['..oppo', '..offo', '..oooo'], x.ox + step, x.oy + 16, p);
    x.g.art(['oppo..', 'offo..', 'oooo..'], x.ox + 6 - step, x.oy + 16, p);
    x.g.art(HEAD, x.ox, x.oy + x.dy, p);
    // bucket hat
    for (let i = 2; i <= 9; i++) at(x, i, 0, '#d6b37a'), at(x, i, 1, '#d6b37a');
    for (let i = 0; i <= 11; i++) at(x, i, 2, '#a68a5b');
    eyes.normal(x);
    mouths.smile(x);
    // straps + map flapping in hand
    at(x, 3, 10, bp.B), at(x, 3, 11, bp.B), at(x, 8, 10, bp.B), at(x, 8, 11, bp.B);
    const mp = { m: '#fef3c7', l: '#60a5fa', g: C.green, r: C.red };
    x.g.art(x.f % 2 ? ['mmmm', 'mlgm', 'mgrm'] : ['mmmm.', 'mlgmm', 'mgrm.'], x.ox + 12, x.oy + x.dy + 11, mp);
  },

  retired(x) {
    shadow(x, 14);
    x = { ...x, oy: x.oy - 3 };
    const rock = [0, 1, 1, 0, -1][x.f];
    const wood = '#92400e';
    const woodD = '#78350f';
    // rocking chair: back, seat, rocker
    x.g.rect(x.ox + 1 - rock, x.oy + 1, 10, 2, wood);
    for (const cx of [1, 10]) x.g.rect(x.ox + cx - rock, x.oy + 1, 1, 18, woodD);
    for (const cx of [4, 7]) x.g.rect(x.ox + cx - rock, x.oy + 3, 1, 8, wood);
    const ch = { ...x, oy: x.oy + 4, dy: 0, ox: x.ox - Math.round(rock / 2) };
    const cardigan = '#a16207';
    const p = pal({ ...x.look, hair: ['#e5e7eb', '#9ca3af'], shirt: cardigan });
    x.g.art(TORSO, ch.ox, ch.oy + 10, p);
    x.g.art(HEAD, ch.ox, ch.oy, p);
    // seat + rocker curve
    x.g.rect(x.ox - 1, x.oy + 19, 14, 2, wood);
    for (let i = -2; i <= 13; i++) x.g.set(x.ox + i, x.oy + 23 + (i < 0 || i > 11 ? -1 : 0) + (i === -2 || i === 13 ? -1 : 0) + (rock > 0 && i > 8 ? -1 : 0) + (rock < 0 && i < 3 ? -1 : 0), woodD);
    x.g.rect(x.ox + 1, x.oy + 21, 2, 2, woodD), x.g.rect(x.ox + 9, x.oy + 21, 2, 2, woodD);
    // reading glasses, content smile
    for (const ex of [2, 7]) at(ch, ex, 5, '#a1a1aa'), at(ch, ex + 1, 5, C.eye), at(ch, ex + 2, 5, '#a1a1aa');
    mouths.smile(ch);
    at(ch, 4, 11, '#fde68a'), at(ch, 4, 13, '#fde68a');
    // tea with steam
    x.g.art(['www', 'wtw', '.w.'], ch.ox + 12, ch.oy + 12, { w: C.white, t: C.brown });
    const st = x.f % 3;
    x.g.set(ch.ox + 13, ch.oy + 10 - st, 'rgba(226,232,240,0.6)');
    if (st < 2) x.g.set(ch.ox + 12 + st, ch.oy + 8 - st, 'rgba(226,232,240,0.4)');
  },

  npc(x) {
    shadow(x);
    const grey = (c: string) => mix(c, '#9ca3af', 0.7);
    const look: Look = { skin: [grey(x.look.skin[0]), grey(x.look.skin[1])], hair: [grey(x.look.hair[0]), grey(x.look.hair[1])], shirt: grey(x.look.shirt) };
    drawBody(x, pal(look, { p: '#6b7280', P: '#4b5563' }));
    // blank stare
    if (x.f !== 4) at(x, 3, 5, C.eye), at(x, 8, 5, C.eye);
    for (let i = 4; i <= 7; i++) at(x, i, 7, '#52525b');
    // quest marker bobbing overhead
    const qy = x.oy - 7 + [0, -1, -1, 0, 0][x.f];
    x.g.art(['yy', 'yy', 'yy', 'yy', '..', 'yy'], x.ox + 5, qy, { y: C.gold });
    if (x.f === 1) x.g.set(x.ox + 5, qy, '#fef9c3');
  },

  'touched-grass'(x) {
    // sitting in the grass, slow breathing
    const sit = { ...x, oy: x.oy + 3, dy: [0, 0, 0, 1, 1][x.f] };
    const p = pal(x.look);
    x.g.art(TORSO, sit.ox, sit.oy + 10 + sit.dy, p);
    x.g.art(HEAD, sit.ox, sit.oy + sit.dy, p);
    eyes.happy(sit);
    mouths.smile(sit);
    blush(sit);
    // flower in hand
    at(sit, 11, 11, C.green), at(sit, 11, 12, C.green);
    at(sit, 11, 10, C.gold), at(sit, 10, 10, C.pink), at(sit, 12, 10, C.pink), at(sit, 11, 9, C.pink);
    // swaying grass covers the legs
    const g1 = '#22c55e';
    const g2 = '#15803d';
    x.g.rect(0, x.oy + 18, FRAME, 4, g2);
    for (let i = 0; i < FRAME; i += 2) {
      const sway = (i + x.f) % 4 < 2 ? 0 : 1;
      const h = 2 + ((i * 7) % 3);
      for (let k = 0; k < h; k++) x.g.set(i + (k === h - 1 ? sway : 0), x.oy + 18 - k, k % 2 ? g1 : g2);
    }
    // butterfly
    const bp = [[-6, 2], [-4, 0], [-2, 1], [-4, 3], [-6, 4]][x.f];
    const bx = x.ox + bp[0];
    const by = x.oy + bp[1];
    if (x.f % 2) x.g.art(['k.k', '.d.'], bx, by, { k: '#f9a8d4', d: OUT });
    else x.g.art(['kdk', 'k.k'], bx, by, { k: '#f472b6', d: OUT });
  },

  'plot-twist'(x) {
    // a swirling portal behind; the character steps out of it
    const cx = x.ox + 5.5;
    const cy = x.oy + 12;
    const cols = ['#7c3aed', '#a855f7', '#c084fc', '#e9d5ff'];
    for (let k = 0; k < 220; k++) {
      const t = k / 220;
      const a = t * Math.PI * 5 + x.f * (Math.PI / 2.5);
      const r = 1 + t * 10;
      x.g.set(Math.round(cx + Math.cos(a) * r * 0.8), Math.round(cy + Math.sin(a) * r), cols[Math.floor(t * 4) % 4]);
    }
    shadow(x);
    const step = [0, 1, 2, 1, 0][x.f];
    const y = { ...x, ox: x.ox + step };
    drawBody(y, pal(x.look));
    // surprised face
    for (const ex of [3, 8]) at(y, ex, 4, C.eye), at(y, ex, 5, C.eye), at(y, ex, 3, y.look.hair[1]);
    at(y, 5, 7, C.eye), at(y, 6, 7, C.eye), at(y, 5, 6, C.mouth), at(y, 6, 6, C.mouth);
    // little exclamation
    if (x.f >= 1) x.g.rect(y.ox + 13, x.oy - 3, 1, 3, C.white), x.g.set(y.ox + 13, x.oy + 1, C.white);
  },

  jackpot(x) {
    // coins raining, wrapping every 5 frames
    const coins: [number, number][] = [[2, 0], [7, 9], [12, 4], [19, 12], [24, 2], [28, 8], [15, 14], [4, 16]];
    for (const [cx, cy] of coins) {
      const y = (cy + x.f * 3) % 15;
      x.g.rect(cx, y, 2, 2, C.gold);
      x.g.set(cx, y, '#fef08a');
      x.g.set(cx + 1, y + 1, C.goldD);
    }
    shadow(x);
    drawBody(x, pal(x.look));
    // dollar eyes and a huge grin
    for (const ex of [3, 8]) at(x, ex, 4, C.gold), at(x, ex, 5, C.goldD), at(x, ex - 1, 4, '#fef08a');
    mouths.grin(x);
    blush(x);
    // coins piling at the feet
    x.g.art(['..yy...yy..', '.yyYyyyYyy.', 'yYyyYyYyyYy'], x.ox + 1 - 6, x.oy + 17, { y: C.gold, Y: C.goldD });
    x.g.art(['.yy.', 'yYyy'], x.ox + 13, x.oy + 18, { y: C.gold, Y: C.goldD });
  },

  viral(x) {
    // trending chart drawing itself up and to the right
    const pts: [number, number][] = [[0, 14], [2, 13], [3, 14], [5, 11], [6, 12], [8, 7], [9, 4], [10, 1]];
    const shown = 3 + x.f;
    for (let i = 0; i < Math.min(shown, pts.length); i++) {
      const [px, py] = pts[i];
      x.g.set(px, x.oy + py, '#fb7185');
      x.g.set(px, x.oy + py + 1, 'rgba(251,113,133,0.35)');
    }
    if (shown >= pts.length) x.g.art(['.r.', 'rrr'], 9, x.oy - 1, { r: '#fb7185' });
    shadow(x);
    drawBody(x, pal(x.look));
    // shocked-happy face
    for (const ex of [3, 8]) at(x, ex, 3, x.look.hair[1]), at(x, ex, 4, C.eye), at(x, ex, 5, C.eye);
    at(x, 5, 6, C.mouth), at(x, 6, 6, C.mouth), at(x, 5, 7, C.mouth), at(x, 6, 7, C.mouth);
    blush(x);
    // buzzing phone with a pulsing notification badge
    const buzz = x.f % 2 ? 1 : 0;
    x.g.art(['oo', 'qq', 'qq', 'oo'], x.ox + 11 + buzz, x.oy + x.dy + 10, { o: '#27272a', q: C.blue });
    const r = [1, 2, 3, 2, 1][x.f];
    x.g.rect(x.ox + 13 + buzz, x.oy + x.dy + 9 - r, r + 1, r + 1, C.red);
    x.g.set(x.ox + 13 + buzz + Math.floor(r / 2), x.oy + x.dy + 9 - r + Math.floor(r / 2), C.white);
    if (buzz) x.g.set(x.ox + 10, x.oy + x.dy + 10, C.white), x.g.set(x.ox + 14, x.oy + x.dy + 13, C.white);
  },

  meltdown(x) {
    shadow(x);
    // panic jitter
    const j = [0, 1, -1, 1, 0][x.f];
    const y = { ...x, ox: x.ox + j };
    drawBody(y, pal(x.look));
    // screaming face
    for (const ex of [3, 8]) at(y, ex, 4, C.white), at(y, ex, 5, C.eye);
    for (let r = 6; r <= 8; r++) at(y, 5, r, C.mouth), at(y, 6, r, C.mouth);
    at(y, 5, 6, C.eye), at(y, 6, 6, C.eye);
    // hair on fire: flickering flames across the top of the head
    const order = [0, 1, 2, 1, 0];
    const fp = { n: C.orange, y: C.gold };
    x.g.art(FLAMES[order[x.f]], y.ox, x.oy + x.dy - 5, fp);
    x.g.art(mirror(FLAMES[order[(x.f + 1) % 5]]), y.ox + 4, x.oy + x.dy - 6, fp);
    x.g.art(FLAMES[order[(x.f + 3) % 5]], y.ox + 8, x.oy + x.dy - 5, fp);
    // arms flailing up
    const up = x.f % 2;
    at(y, -1, 9 + up, x.look.shirt), at(y, -2, 8 + up, x.look.skin[0]);
    at(y, 12, 10 - up, x.look.shirt), at(y, 13, 9 - up, x.look.skin[0]);
    // smoke
    x.g.set(y.ox + 3, x.oy - 7 - (x.f % 3), C.smoke), x.g.set(y.ox + 9, x.oy - 8 - ((x.f + 1) % 3), C.smoke);
  },

  'rug-pulled'(x) {
    // the rug slides out to the right; they hang in the air, cartoon-style
    const slide = [0, 3, 7, 11, 15][x.f];
    const rx = x.ox - 2 + slide;
    x.g.rect(rx, x.oy + 19, 16, 2, '#b91c1c');
    for (let i = 0; i < 16; i += 3) x.g.set(rx + i + 1, x.oy + 19, C.gold), x.g.set(rx + i, x.oy + 20, '#7f1d1d');
    x.g.set(rx - 1, x.oy + 19, '#fde68a'), x.g.set(rx - 1, x.oy + 20, '#fde68a'), x.g.set(rx + 16, x.oy + 19, '#fde68a');
    x.g.rect(0, x.oy + 21, FRAME, 1, '#3f3f46');
    const air = [0, -2, -3, -3, -2][x.f];
    x.dy = air;
    drawBody(x, pal(x.look), air);
    // horror face, a tear flies off
    for (const ex of [3, 8]) at(x, ex, 4, C.white), at(x, ex, 5, C.eye);
    mouths.frown(x);
    at(x, 5, 8, C.eye), at(x, 6, 8, C.eye);
    if (x.f >= 2) at(x, 0 - (x.f - 2), 5 - (x.f - 2), C.blue);
    // speed lines under the rug
    if (x.f >= 1 && x.f <= 3) for (const ly of [19, 20]) x.g.rect(rx - 4, x.oy + ly, 2, 1, 'rgba(228,228,231,0.6)');
  },

  cancelled(x) {
    shadow(x);
    drawBody(x, pal(x.look));
    // wincing: eyes squeezed shut, wobbly frown
    for (const ex of [3, 8]) at(x, ex - 1, 4, C.eye), at(x, ex, 5, C.eye), at(x, ex + 1, 4, C.eye);
    mouths.frown(x);
    // splats that already landed
    const red = '#dc2626';
    const pulp = '#f87171';
    at(x, 2, 2, red), at(x, 3, 2, pulp), at(x, 2, 3, red), at(x, 1, 1, pulp);
    at(x, 7, 12, red), at(x, 8, 12, pulp), at(x, 8, 13, red), at(x, 6, 11, pulp);
    // tomatoes incoming from both sides, the last one hits
    const lx = [-10, -7, -4, -1, 1][x.f];
    const rx = [22, 20, 17, 15, 12][x.f];
    if (x.f < 4) {
      x.g.rect(x.ox + lx, x.oy + 3 + (x.f > 1 ? 1 : 0), 2, 2, red), x.g.set(x.ox + lx, x.oy + 2 + (x.f > 1 ? 1 : 0), C.green);
      x.g.rect(x.ox + rx, x.oy + 9, 2, 2, red), x.g.set(x.ox + rx + 1, x.oy + 8, C.green);
    } else {
      // splat!
      for (const [sx, sy] of [[1, 5], [0, 4], [2, 6], [0, 6], [2, 4], [-1, 5], [3, 5]]) at(x, sx, sy, sx === 1 && sy === 5 ? red : pulp);
    }
    // thumbs-down icon
    x.g.art(['.dd.', 'dddd', 'dddd', '.d..'], x.ox + 13, x.oy - 5 + [0, 0, 1, 1, 0][x.f], { d: '#fb7185' });
  },

  pharaoh(x) {
    // treasure glints around
    const glints = [[-6, 20], [16, 18], [-4, 6], [15, 4], [-7, 12]];
    for (let k = 0; k < 2; k++) {
      const [gx, gy] = glints[(x.f + k * 2) % 5];
      sparkle(x.g, x.ox + gx, x.oy + gy, false, k ? '#fef08a' : C.gold);
    }
    shadow(x);
    const p = pal({ ...x.look, shirt: '#f5f5f4' }, { C: '#d6d3d1' });
    drawBody(x, p);
    // eyeliner eyes, calm
    for (const ex of [3, 8]) at(x, ex - 1, 4, C.eye), at(x, ex, 4, C.eye), at(x, ex, 5, C.eye), at(x, ex + 1, 4, C.eye);
    mouths.flat(x);
    // nemes headdress: striped top band and side lappets
    const g1 = C.gold;
    const g2 = '#1d4ed8';
    for (let r = -1; r <= 2; r++) for (let i = 1 - (r > 0 ? 1 : 0); i <= 10 + (r > 0 ? 1 : 0); i++) at(x, i, r, r % 2 ? g2 : g1);
    for (let r = 3; r <= 11; r++) for (const i of [-1, 0, 11, 12]) at(x, i, r, r % 2 ? g2 : g1);
    at(x, 5, -2, '#16a34a'), at(x, 6, -2, C.gold), at(x, 5, -1, '#16a34a');
    // broad collar
    for (let i = 2; i <= 9; i++) at(x, i, 10, i % 2 ? g1 : g2), at(x, i, 11, i % 2 ? g2 : g1);
    // crook across the chest
    for (let k = 0; k < 5; k++) at(x, 3 + k, 15 - k, k % 2 ? g2 : g1);
    at(x, 8, 10, g1), at(x, 9, 9, g1), at(x, 10, 10, g1);
  },

  zombie(x) {
    // shamble: lean side to side
    const lean = [0, 1, 1, 0, -1][x.f];
    const z = { ...x, ox: x.ox + lean };
    shadow(x);
    const look: Look = { ...x.look, skin: ['#9bbf8a', '#6f8f60'], shirt: mix(x.look.shirt, '#52525b', 0.45) };
    const p = pal(look);
    x.g.art(LEGS, x.ox, x.oy + 16, p);
    x.g.art(TORSO, z.ox, z.oy + 10 + z.dy, p);
    x.g.art(HEAD, z.ox, z.oy + z.dy, p);
    // torn shirt edge
    at(z, 3, 15, look.skin[0]), at(z, 6, 14, look.skin[0]), at(z, 8, 15, look.skin[1]);
    // arms out front
    for (const r of [11, 13]) {
      for (let i = 11; i <= 13; i++) at(z, i, r, look.shirt);
      at(z, 14, r, look.skin[0]), at(z, 15, r, look.skin[0]);
    }
    // mismatched eyes, stitched mouth
    at(z, 3, 4, C.white), at(z, 3, 5, C.eye), at(z, 2, 4, C.white);
    at(z, 8, 5, C.eye);
    for (let i = 4; i <= 7; i++) at(z, i, 7, C.eye);
    at(z, 5, 6, C.eye), at(z, 7, 8, C.eye);
    // a fly keeps them company
    const fp = [[-3, -2], [-1, -4], [2, -3], [0, -1], [-2, -1]][x.f];
    x.g.set(z.ox + fp[0], z.oy + fp[1], '#18181b');
    x.g.set(z.ox + fp[0] + (x.f % 2 ? 1 : -1), z.oy + fp[1] - 1, 'rgba(226,232,240,0.7)');
  },

  skeleton(x) {
    shadow(x);
    const bone = '#e7e5e4';
    const boneD = '#a8a29e';
    const dark = '#1c1917';
    const p = pal(x.look, { s: bone, S: boneD, h: bone, H: boneD, c: dark, C: dark, p: dark, P: dark, f: bone });
    // skull rattles a pixel sideways while the jaw chatters
    const rattle = [0, 1, 0, -1, 0][x.f];
    x.g.art(LEGS, x.ox, x.oy + 16, p);
    x.g.art(TORSO, x.ox, x.oy + 10 + x.dy, p);
    x.g.art(HEAD, x.ox + rattle, x.oy + x.dy, p);
    const sk = { ...x, ox: x.ox + rattle };
    for (const ex of [2, 7]) at(sk, ex, 4, dark), at(sk, ex + 1, 4, dark), at(sk, ex, 5, dark), at(sk, ex + 1, 5, dark);
    at(sk, 5, 6, dark), at(sk, 6, 6, dark);
    const open = x.f % 2;
    for (let i = 3; i <= 8; i++) at(sk, i, 7 + open, i % 2 ? dark : bone);
    if (open) for (let i = 3; i <= 8; i++) at(sk, i, 7, dark);
    // ribs and spine
    for (const r of [11, 13]) for (let i = 3; i <= 8; i++) at(x, i, r, bone);
    for (let r = 10; r <= 15; r++) at(x, 5, r, bone), at(x, 6, r, r % 2 ? boneD : bone);
    // bony arms and hands
    for (let r = 12; r <= 14; r++) at(x, 1, r, bone), at(x, 10, r, bone);
    at(x, 1, 11, dark), at(x, 10, 11, dark);
    // legs: thin bones
    x.g.rect(x.ox + 3, x.oy + 16, 2, 2, dark), x.g.rect(x.ox + 7, x.oy + 16, 2, 2, dark);
    x.g.rect(x.ox + 4, x.oy + 16, 1, 2, bone), x.g.rect(x.ox + 7, x.oy + 16, 1, 2, bone);
  },

  ghost(x) {
    const fl = FLOAT[x.f];
    shadow(x, [8, 7, 6, 7, 8][x.f]);
    const p = { o: '#4c4a6b', w: '#eef0ff', W: '#c6c9ea' };
    const top = x.oy + 3 + fl;
    x.g.art(GHOST_BODY, x.ox, top, p);
    x.g.art(GHOST_HEM[[0, 1, 2, 1, 0][x.f]], x.ox, top + GHOST_BODY.length, p);
    const gx = { ...x, oy: top, dy: 0 };
    for (const ex of [3, 7]) {
      at(gx, ex, 3, '#2a2540'), at(gx, ex + 1, 3, '#2a2540'), at(gx, ex, 4, '#2a2540'), at(gx, ex + 1, 4, '#2a2540');
      if (x.f !== 4) at(gx, ex, 3, C.white);
      else at(gx, ex, 3, '#2a2540');
    }
    at(gx, 5, 6, '#2a2540'), at(gx, 6, 6, '#2a2540'), at(gx, 5, 7, '#2a2540'), at(gx, 6, 7, '#2a2540');
    at(gx, 2, 5, C.blush), at(gx, 9, 5, C.blush);
    // lane-coloured bowtie so ghosts keep their identity
    at(gx, 5, 9, x.look.shirt), at(gx, 6, 9, x.look.shirt), at(gx, 4, 9, darken(x.look.shirt)), at(gx, 7, 9, darken(x.look.shirt));
  },

  ascended(x) {
    const fl = FLOAT[x.f];
    shadow(x, [8, 7, 6, 7, 8][x.f]);
    const y = { ...x, oy: x.oy - 1 + fl, dy: 0 };
    // wings flap behind the body
    const wy = y.oy + 9 + [0, -1, -2, -1, 0][x.f];
    const wp = { o: '#a5b4fc', w: C.white };
    x.g.art(WING, y.ox - 4, wy, wp);
    x.g.art(mirror(WING), y.ox + 11, wy, wp);
    drawBody(y, pal(x.look));
    eyes.happy(y);
    mouths.smile(y);
    blush(y);
    x.g.art(HALO, y.ox + 3, y.oy - 4 + [0, 0, -1, -1, 0][x.f], { y: C.gold });
    if (x.f === 1 || x.f === 3) sparkle(x.g, y.ox + (x.f === 1 ? -2 : 14), y.oy + 2, false, '#fef9c3');
  },
};

// ---------------------------------------------------------------- baking

export function lookFor(lane: Lane | null, seed: string): Look {
  const h = hashSeed(seed || 'you');
  return {
    skin: SKINS[h % SKINS.length],
    hair: HAIRS[(h >>> 8) % HAIRS.length],
    shirt: lane ? LANE_INFO[lane].color : '#9ca3af',
  };
}

export function frameGrid(status: Status, lane: Lane | null, seed: string, f: number): Px[][] {
  const g = new Grid();
  DRAW[status]({ g, f, look: lookFor(lane, seed), ox: 10, oy: 10, dy: BOB[f] });
  return g.g;
}

export const cache = new Map<string, string>();

/** Bake any 5-frame drawing into a cached 160x32 PNG sprite sheet (data URL). */
export function bake(key: string, draw: (g: Grid, f: number) => void): string {
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = document.createElement('canvas');
  canvas.width = FRAME * FRAMES;
  canvas.height = FRAME;
  const ctx = canvas.getContext('2d')!;
  for (let f = 0; f < FRAMES; f++) {
    const g = new Grid();
    draw(g, f);
    for (let y = 0; y < FRAME; y++)
      for (let x = 0; x < FRAME; x++) {
        const c = g.g[y][x];
        if (!c) continue;
        ctx.fillStyle = c;
        ctx.fillRect(f * FRAME + x, y, 1, 1);
      }
  }
  const url = canvas.toDataURL('image/png');
  cache.set(key, url);
  return url;
}

/** Sprite sheet for a status (5 frames, left to right). */
export function spriteSheet(status: Status, lane: Lane | null, seed: string): string {
  return bake(`${status}|${lane}|${seed}`, (g, f) => DRAW[status]({ g, f, look: lookFor(lane, seed), ox: 10, oy: 10, dy: BOB[f] }));
}
