import { MAX_DEPTH, stateAt, type LifeState } from '../content/engine';
import { ENDING_BY_ID } from '../content/core';
import type { Lane, Stat } from '../content/types';

/**
 * How a life is going, derived from its stats. Stats grow roughly +1 per
 * choice, so they are normalised by depth (choices made) before comparing.
 */
export type Status =
  | 'newborn'
  | 'kid'
  | 'teen'
  | 'midlife-crisis'
  | 'silver-fox'
  | 'whale'
  | 'degen'
  | 'visionary'
  | 'pivoting'
  | 'rest-and-vest'
  | 'reorged'
  | 'galaxy-brain'
  | 'cyborg'
  | 'kingmaker'
  | 'thread-lord'
  | 'zen'
  | 'biohacker'
  | 'exited'
  | 'wizard'
  | 'anon'
  | 'gpu-baron'
  | 'spray-and-pray'
  | 'supplement-mogul'
  | 'grinding'
  | 'loaded'
  | 'famous'
  | 'thriving'
  | 'unhinged'
  | 'burnt-out'
  | 'struggling'
  | 'broke'
  | 'nomad'
  | 'retired'
  | 'npc'
  | 'touched-grass'
  | 'plot-twist'
  | 'jackpot'
  | 'viral'
  | 'meltdown'
  | 'rug-pulled'
  | 'cancelled'
  | 'pharaoh'
  | 'zombie'
  | 'skeleton'
  | 'ghost'
  | 'ascended'
  | 'mythic';

export const STATUSES: Status[] = [
  'newborn',
  'kid',
  'teen',
  'grinding',
  'loaded',
  'famous',
  'thriving',
  'unhinged',
  'burnt-out',
  'struggling',
  'broke',
  'midlife-crisis',
  'silver-fox',
  'whale',
  'degen',
  'visionary',
  'pivoting',
  'rest-and-vest',
  'reorged',
  'galaxy-brain',
  'cyborg',
  'kingmaker',
  'thread-lord',
  'zen',
  'biohacker',
  'exited',
  'wizard',
  'anon',
  'gpu-baron',
  'spray-and-pray',
  'supplement-mogul',
  'nomad',
  'retired',
  'npc',
  'touched-grass',
  'plot-twist',
  'jackpot',
  'viral',
  'meltdown',
  'rug-pulled',
  'cancelled',
  'ascended',
  'mythic',
  'pharaoh',
  'zombie',
  'skeleton',
  'ghost',
];

export const STATUS_INFO: Record<Status, { label: string; blurb: string; color: string }> = {
  newborn: { label: 'Fresh spawn', blurb: 'Zero years old. Infinite potential. Zero runway.', color: '#f9a8d4' },
  kid: { label: 'Gifted kid', blurb: 'Propeller hat, lemonade stand, already pitching investors at recess.', color: '#86efac' },
  teen: { label: 'Teen hustler', blurb: 'Headphones on, reselling sneakers, ignoring everyone over 20.', color: '#c4b5fd' },
  grinding: { label: 'Grinding', blurb: 'Heads down, shipping. Loading bar never quite fills.', color: '#93c5fd' },
  loaded: { label: 'Loaded', blurb: 'Money printer goes brrr. Sunglasses stay on indoors.', color: '#facc15' },
  famous: { label: 'Main character', blurb: 'Everyone knows your name. Nobody knows your product.', color: '#f472b6' },
  thriving: { label: 'Thriving', blurb: 'Rich, famous and somehow still likable. Wear the crown.', color: '#fbbf24' },
  unhinged: { label: 'Unhinged', blurb: 'Chaos is your love language. Things are on fire. Good.', color: '#fb923c' },
  'burnt-out': { label: 'Burnt out', blurb: 'Running on cold brew and spite. Battery at 3%.', color: '#a1a1aa' },
  struggling: { label: 'Struggling', blurb: 'A small personal rain cloud follows you to standup.', color: '#60a5fa' },
  broke: { label: 'Broke', blurb: 'Wallet so empty a moth moved in.', color: '#a8a29e' },
  'midlife-crisis': { label: 'Midlife crisis', blurb: 'New leather jacket, new guitar, new pronunciation of "synergy".', color: '#f87171' },
  'silver-fox': { label: 'Silver fox', blurb: 'Quarter-zip, natural wine, angel checks. Aging like a term sheet.', color: '#e4e4e7' },
  whale: { label: 'Crypto whale', blurb: 'Laser eyes, diamond hands, one tweet moves the market.', color: '#eab308' },
  degen: { label: 'Degen', blurb: '100x leverage, HODL headband, chart only goes one direction.', color: '#ef4444' },
  visionary: { label: 'Visionary', blurb: 'Black turtleneck, one more thing, every idea is a lightbulb moment.', color: '#fde047' },
  pivoting: { label: 'Pivoting', blurb: 'Fourteenth pivot this quarter. The arrows never stop spinning.', color: '#fb923c' },
  'rest-and-vest': { label: 'Rest & vest', blurb: 'Asleep in the nap pod. RSUs vesting at a steady 12 per minute.', color: '#60a5fa' },
  reorged: { label: 'Reorged', blurb: 'New manager every Monday. The org chart reshuffles while you watch.', color: '#93c5fd' },
  'galaxy-brain': { label: 'Galaxy brain', blurb: 'Your takes have their own gravity. Brain visibly outgrowing skull.', color: '#e879f9' },
  cyborg: { label: 'Cyborg', blurb: 'Merged with the model. Occasionally glitches mid-sentence.', color: '#22d3ee' },
  kingmaker: { label: 'Kingmaker', blurb: 'Fleece vest, bag of money, "we led the round". You did not lead the round.', color: '#4ade80' },
  'thread-lord': { label: 'Thread lord', blurb: 'Podcast at 9, thread at 10, 1/97 by lunch. Engagement is a lifestyle.', color: '#86efac' },
  zen: { label: 'Enlightened', blurb: 'Levitating slightly above the hustle. Sells the breathing app.', color: '#f9a8d4' },
  biohacker: { label: 'Biohacker', blurb: 'Ice bath at 4am, blue-light glasses, 47 supplements, one smart ring.', color: '#67e8f9' },
  exited: { label: 'Exited', blurb: 'Sold the company, bought a boat, named it Product-Market Fit.', color: '#38bdf8' },
  wizard: { label: 'Principal wizard', blurb: 'L9. Nobody knows what you do. Everyone is afraid to ask.', color: '#a5b4fc' },
  anon: { label: 'Legendary anon', blurb: '2M followers, zero face reveals. Says gm. Moves markets.', color: '#facc15' },
  'gpu-baron': { label: 'GPU baron', blurb: 'Hoards compute like a dragon. The fans never stop. Neither does the power bill.', color: '#a3e635' },
  'spray-and-pray': { label: 'Spray & pray', blurb: '900 checks, 900 pre-revenue startups. Term sheets fly like confetti.', color: '#bbf7d0' },
  'supplement-mogul': { label: 'Supplement mogul', blurb: '$300 a bottle, mostly vibes. Use code LONGEVITY at checkout.', color: '#f0abfc' },
  mythic: { label: 'Mythic', blurb: 'Found a secret ending. Nobody will believe you. The cape is real though.', color: '#c084fc' },
  nomad: { label: 'Career nomad', blurb: 'Three industries, two visas, one backpack. "Exploring what\'s next."', color: '#fdba74' },
  retired: { label: 'Retired', blurb: 'Rocking chair, chamomile, still has opinions about microservices.', color: '#d6d3d1' },
  npc: { label: 'NPC', blurb: 'Perfectly balanced, perfectly average. Has one line of dialogue.', color: '#9ca3af' },
  'touched-grass': { label: 'Touched grass', blurb: 'Logged off. Found a field. Doing great, actually.', color: '#4ade80' },
  'plot-twist': { label: 'Plot twist', blurb: 'Walked through a door marked "new career". Did not read the sign.', color: '#c4b5fd' },
  jackpot: { label: 'Jackpot', blurb: 'That last move printed. It is raining money and you are not sharing.', color: '#fde047' },
  viral: { label: 'Went viral', blurb: 'One post, ten million views. Phone has not stopped buzzing since.', color: '#fb7185' },
  meltdown: { label: 'Meltdown', blurb: 'Was calm. Then that happened. Hair currently on fire.', color: '#f97316' },
  'rug-pulled': { label: 'Rug pulled', blurb: 'That last move cost you. The floor was a rug the whole time.', color: '#f87171' },
  cancelled: { label: 'Cancelled', blurb: 'One bad take. The timeline has tomatoes and it is using them.', color: '#f43f5e' },
  pharaoh: { label: 'Pharaoh', blurb: 'Died obscenely rich. Buried with the yacht, the RSUs and a crypto wallet.', color: '#fbbf24' },
  zombie: { label: 'Undead', blurb: 'Died in chaos, kept shipping anyway. Still replies to Slack.', color: '#86efac' },
  skeleton: { label: 'Bare bones', blurb: 'Ended early with nothing in the bank. Still rattling about the pivot that almost worked.', color: '#e7e5e4' },
  ghost: { label: 'Ghost', blurb: 'Life over. Still haunting LinkedIn.', color: '#e0e7ff' },
  ascended: { label: 'Ascended', blurb: 'Lived the whole thing and earned a halo for it.', color: '#fde68a' },
};

/** Lane-specific looks, used when the life's top stat is running hot in that lane. */
const FLAVOR: Partial<Record<Lane, Partial<Record<Stat, Status>>>> = {
  founder: { money: 'exited', clout: 'visionary', chaos: 'pivoting' },
  faang: { money: 'rest-and-vest', clout: 'wizard', chaos: 'reorged' },
  crypto: { money: 'whale', clout: 'anon', chaos: 'degen' },
  ai: { money: 'gpu-baron', clout: 'galaxy-brain', chaos: 'cyborg' },
  vc: { money: 'kingmaker', clout: 'thread-lord', chaos: 'spray-and-pray' },
  wellness: { money: 'supplement-mogul', clout: 'zen', chaos: 'biohacker' },
};

/** Status of a life at `path`. Rules are checked top to bottom; first match wins. */
export function statusOf(path: number[], state?: LifeState, seed = 0): Status {
  state ??= stateAt(path, seed);
  const d = path.length;
  if (d === 0) return 'newborn';
  if (state.endingId) {
    // early death or a modest full life -> ghost; a big full life -> halo
    const dm = state.money / d;
    const dc = state.clout / d;
    const dx = state.chaos / d;
    if (ENDING_BY_ID[state.endingId]?.kind === 'secret') return 'mythic';
    if (d >= MAX_DEPTH && dm + dc >= 2.1) return 'ascended';
    if (dm >= 1.1 && dm >= dc && dm >= dx) return 'pharaoh';
    if (dx >= 1.1 && dx >= dm && dx >= dc) return 'zombie';
    if (d < MAX_DEPTH && dm + dc < 1.8) return 'skeleton';
    return 'ghost';
  }
  if (d === 1) return 'kid';
  if (d === 2) return 'teen';
  // momentum: react to the choice that was just made
  const prev = stateAt(path.slice(0, -1), seed);
  if (d >= 3 && prev.lane && state.lane && state.lane !== prev.lane && prev.visited.length === 1) return 'plot-twist';
  if (d >= 3 && state.money - prev.money >= 3 && prev.money / (d - 1) < 0.7) return 'jackpot';
  if (d >= 3 && state.clout - prev.clout >= 3 && prev.clout / (d - 1) < 0.7) return 'viral';
  if (d >= 3 && state.chaos - prev.chaos >= 3 && prev.chaos / (d - 1) < 0.8) return 'meltdown';
  if (d >= 3 && state.money - prev.money <= -2) return 'rug-pulled';
  if (d >= 3 && state.clout < prev.clout && prev.clout / (d - 1) >= 1.2) return 'cancelled';
  const m = state.money / d;
  const c = state.clout / d;
  const x = state.chaos / d;
  if (m + c >= 2.2 && m >= 0.8 && c >= 0.8) return 'thriving';
  if (x >= 1.3 && m + c < 1.2) return 'burnt-out';
  if (d >= 8 && x >= 1.25) return 'midlife-crisis';
  if (d >= 8 && m + c >= 2) return 'silver-fox';
  if (d >= 9 && x < 0.9) return 'retired';
  if (state.visited.length >= 4) return 'nomad';
  if (d >= 3 && x < 0.5 && c < 0.7) return 'touched-grass';
  const all = [m, c, x];
  if (d >= 4 && Math.max(...all) - Math.min(...all) <= 0.25 && Math.max(...all) <= 1.05) return 'npc';
  // lane flavour when the top stat is running hot and clearly leads
  const rates: Record<Stat, number> = { money: m, clout: c, chaos: x };
  const [top, second] = (Object.keys(rates) as Stat[]).sort((a, b) => rates[b] - rates[a]);
  const flavor = state.lane ? FLAVOR[state.lane]?.[top] : undefined;
  if (flavor && rates[top] >= 1.2 && rates[top] - rates[second] >= 0.2) return flavor;
  if (x >= 1.2) return 'unhinged';
  if (state.money < 0) return 'broke';
  if (m >= 1) return 'loaded';
  if (c >= 1.1) return 'famous';
  if (m + c < 1.2) return 'struggling';
  return 'grinding';
}
