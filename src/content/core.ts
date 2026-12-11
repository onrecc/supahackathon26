import type { Ending, Lane, Scene, Stat } from './types';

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

/** Ending for a full life: `${lane}-${dominant stat}`, plus early-ending ids used by lane scenes. */
export const ENDINGS: Ending[] = [
  // founder
  { id: 'founder-money', emoji: '🛥️', title: 'Exited for $2B', epitaph: 'Bought a superyacht. Gets seasick. Named it "Product-Market Fit".' },
  { id: 'founder-clout', emoji: '🎤', title: 'Keynote immortal', epitaph: 'Gave 400 talks about failure. Never failed again because never built again.' },
  { id: 'founder-chaos', emoji: '🔥', title: 'Serial founder, 14 pivots', epitaph: 'Final startup: Uber for pivots. Pivoted at the funeral.' },
  // faang
  { id: 'faang-money', emoji: '💰', title: 'RSU dragon', epitaph: 'Vested forever. Died on a 4-year cliff, fully vested, never shipped.' },
  { id: 'faang-clout', emoji: '🪜', title: 'Distinguished Engineer', epitaph: 'Reached L9. Nobody knew what you did. Everyone was afraid to ask.' },
  { id: 'faang-chaos', emoji: '🌀', title: 'Survived 37 reorgs', epitaph: 'Reported to 41 managers. Your gravestone has a new skip-level.' },
  // crypto
  { id: 'crypto-money', emoji: '🌙', title: 'Actually made it', epitaph: 'Sold the top by accident. Still tells people "it was skill".' },
  { id: 'crypto-clout', emoji: '🐸', title: 'Legendary anon', epitaph: '2M followers. Nobody knows your face. Your obituary is a JPEG.' },
  { id: 'crypto-chaos', emoji: '🎰', title: 'Down 99.9%, still bullish', epitaph: 'Last words: "few understand." Correct.' },
  // ai
  { id: 'ai-money', emoji: '🤖', title: 'Sold the AGI wrapper', epitaph: 'Your startup was a system prompt. It sold for $900M. You told no one.' },
  { id: 'ai-clout', emoji: '📜', title: 'Paper got 100k citations', epitaph: 'Title: "Attention Is All You Needed". Hosted every AI podcast twice.' },
  { id: 'ai-chaos', emoji: '🧠', title: 'Uploaded yourself', epitaph: 'Consciousness now runs in the cloud. Forgot to renew the AWS bill.' },
  // vc
  { id: 'vc-money', emoji: '🦄', title: 'Returned the fund 40x', epitaph: 'One lucky check into a dog-walking app. Explained it as "thesis-driven".' },
  { id: 'vc-clout', emoji: '🧵', title: 'Thread lord', epitaph: 'Wrote 12,000 threads. Your eulogy is a thread. 1/97.' },
  { id: 'vc-chaos', emoji: '🎲', title: 'Spray and pray legend', epitaph: 'Invested in 900 startups. All 900 still "pre-revenue".' },
  // wellness
  { id: 'wellness-money', emoji: '🧴', title: 'Longevity empire', epitaph: 'Sold $300 supplements to billionaires. Lived to 104 out of spite.' },
  { id: 'wellness-clout', emoji: '🎙️', title: 'Top-10 podcast host', epitaph: 'Episode 2,000: "Is sleep a scam?" You never found out.' },
  { id: 'wellness-chaos', emoji: '🧊', title: 'Biohacked too hard', epitaph: 'Replaced blood with matcha. Doctors baffled. Vibes immaculate.' },
  // early endings
  { id: 'burnout-bali', emoji: '🌴', title: 'Burned out to Bali', epitaph: 'Now sells a $2k course on "escaping the 9-to-5". It is your only job.' },
  { id: 'acquihired-into-oblivion', emoji: '🕳️', title: 'Acqui-hired into oblivion', epitaph: 'Your product was sunset in 3 days. You were sunset in 3 years.' },
  { id: 'reorg-limbo', emoji: '📋', title: 'Lost in reorg limbo', epitaph: 'Still waiting for your new manager. Badge still works. Somehow.' },
  { id: 'rugged', emoji: '🧯', title: 'Rugged', epitaph: 'Now a barista who explains Bitcoin to every customer. Tips in USDC.' },
  { id: 'lost-seed-phrase', emoji: '🔑', title: 'Lost the seed phrase', epitaph: 'Worth $40M somewhere. Spent your life digging through a landfill in Wales.' },
  { id: 'paperclipped', emoji: '📎', title: 'Paperclipped', epitaph: 'Your agent optimized your life. You are now 4 tons of paperclips.' },
  { id: 'lp-revolt', emoji: '📉', title: 'LPs revolted', epitaph: 'Your fund now invests exclusively in your own podcast.' },
  { id: 'cold-plunge-forever', emoji: '🥶', title: 'Never left the cold plunge', epitaph: 'Cryogenically preserved by accident. Will be thawed for Series B.' },
];

export const ENDING_BY_ID: Record<string, Ending> = Object.fromEntries(ENDINGS.map((e) => [e.id, e]));

export function laneEnding(lane: Lane, stat: Stat): string {
  return `${lane}-${stat}`;
}
