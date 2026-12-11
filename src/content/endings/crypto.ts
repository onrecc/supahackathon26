import type { LaneEndings } from '../types';

export const cryptoEndings: LaneEndings = {
  exits: {
    'crypto-liquidated': {
      money: { emoji: '📉', title: 'Liquidated, but Grandma had a savings bond', epitaph: 'Tuition gone in one red candle. Grandma covered it with a bond from 1998. You now do her taxes, forever.' },
      clout: { emoji: '📸', title: 'Your -100% screenshot went viral', epitaph: 'Liquidated in four minutes. The screenshot got 4M views. Launched a merch line. Got margin called on the merch.' },
      chaos: { emoji: '🧇', title: 'Explains candles at a waffle house', epitaph: 'Lost the tuition to a 50x long. Now a waffle cook who reads charts in the batter. Every waffle is a red candle.' },
    },
    'crypto-seed-phrase': {
      money: { emoji: '🔑', title: 'Lost $40M, kept a modest $2M', epitaph: 'The fortune went out with the fridge magnets. Still had a backup wallet. Calls it "only two" at every dinner party.' },
      clout: { emoji: '🗑️', title: 'Famous for digging through a landfill', epitaph: 'Spent your life searching a landfill for a sticky note. Netflix made a docuseries. You still did not find it.' },
      chaos: { emoji: '🚛', title: 'Garbage baron of three counties', epitaph: 'Bought the landfill to search it. Then the next one. Now owns all the trash in the region. Still no seed phrase.' },
    },
    'crypto-rugged': {
      money: { emoji: '🏝️', title: 'Rugged and retired somewhere sunny', epitaph: 'Pulled $90M of liquidity. Bought a villa in a country with no extradition treaty. Can never visit Ohio. Never wanted to.' },
      clout: { emoji: '🎥', title: 'Rugged live on stream, called it art', epitaph: 'Drained the pool live to 40k viewers. Called it "a social experiment". Now sells a course on it. Course also rugs.' },
      chaos: { emoji: '🧯', title: 'Rugged into the wrong wallet', epitaph: 'Drained the treasury to a typo address. Now a barista who explains Bitcoin to every customer. Tips in USDC.' },
    },
    'crypto-network-state': {
      money: { emoji: '🏛️', title: 'Founded a nation, mostly a tax shelter', epitaph: 'Island of 300 citizens, 290 of them lawyers. GDP is entirely your tax savings. Megan is still looking into it.' },
      clout: { emoji: '🗳️', title: 'President of a 40-acre country', epitaph: 'Declared independence in a thread. The UN replied "who?". Put your face on the coin anyway. Coin is also 40 acres.' },
      chaos: { emoji: '🦀', title: 'Your island was a sandbar', epitaph: 'Bought a Pacific island sight unseen. At high tide it is a sandbar. Population: you and a crab with voting rights.' },
    },
  },
  full: {
    crypto: {
      'money-clout': {
        hi: { emoji: '🌙', title: 'Sold the top by accident', epitaph: 'Hit sell instead of buy at the exact peak. Billionaire by typo. Still tells people "it was skill".' },
        lo: { emoji: '🪙', title: 'Retired on one lucky coin', epitaph: 'One early coin paid off the condo. Reminded the group chat daily for 30 years. Brayden muted you in 2041.' },
      },
      'money-chaos': {
        hi: { emoji: '🛥️', title: 'Died rich on a yacht named Diamond Hands', epitaph: 'Survived 6 crashes, 4 hacks and 2 exchange collapses. Died at sea, no Wi-Fi. First day off the charts in 50 years.' },
        lo: { emoji: '🎢', title: 'Matched an index fund, with extra steps', epitaph: 'Up 10,000%, down 99%, up again. Net after 40 years: what Grandma\'s index fund made. She never let it go.' },
      },
      'clout-money': {
        hi: { emoji: '🐸', title: 'Legendary anon with a paid newsletter', epitaph: '2M followers. Nobody knows your face. $40 a month for "alpha". Your obituary is a JPEG with laser eyes.' },
        lo: { emoji: '📣', title: 'Said gm for 12,000 days straight', epitaph: '47k followers, all named ser. Paid in tokens that unlock in 2090. Scheduled posts kept the streak alive a week after you.' },
      },
      'clout-chaos': {
        hi: { emoji: '🔥', title: 'Subpoenaed by your sister every Christmas', epitaph: 'Three hearings, two documentaries, one Halloween costume of you. Megan brought the subpoenas with the pie.' },
        lo: { emoji: '🤡', title: 'Livestreamed your own Lambo repossession', epitaph: 'Streamed the delivery. Streamed the tow truck. The second one did better numbers. Called it "content".' },
      },
      'chaos-money': {
        hi: { emoji: '🎰', title: 'Down 99.9%, still a millionaire', epitaph: 'Lost 99.9% of a fortune so big the 0.1% bought a mansion. Last words: "few understand." Correct.' },
        lo: { emoji: '🍜', title: 'Left your heirs 41 tokens', epitaph: 'Rent in USDC, dinner in hope. Left the grandkids 41 tokens. Three still trade. One is worth a sandwich.' },
      },
      'chaos-clout': {
        hi: { emoji: '🌋', title: '$GRANDPA broke three exchanges', epitaph: 'Launched a memecoin at 58. Took down three exchanges and a Senate inbox. Brayden called to congratulate you, through his teeth.' },
        lo: { emoji: '💀', title: 'Rugged by your own Discord mod', epitaph: 'Ran a Discord for 40 years. A mod named trustworthy_dave drained it. Your final post: "ser???"' },
      },
    },
    founder: {
      'money-clout': {
        hi: { emoji: '🚀', title: 'Put the SaaS on-chain and got rich anyway', epitaph: 'Tokenized a B2B invoicing startup. Nobody understood it. Customers paid in dollars, investors in hype. Both cleared.' },
        lo: { emoji: '🧾', title: 'The token with actual revenue', epitaph: 'Ex-founder. Your coin made real money, which crypto found suspicious. Modest exit. Only man who read his own whitepaper.' },
      },
      'money-chaos': {
        hi: { emoji: '🪂', title: 'Pivoted into every bull run', epitaph: 'Started a company, pivoted to crypto 14 times. Each pivot hit a pump by luck. The board stopped attending. You got rich.' },
        lo: { emoji: '🪴', title: 'Your cap table became a liquidity pool', epitaph: 'Swapped equity for tokens so staff could sell any time. They did. All at once. You kept the office plants.' },
      },
      'clout-money': {
        hi: { emoji: '🎤', title: 'Paid $80k a talk to say "we\'re early"', epitaph: 'Ex-founder, now a "builder". Keynoted every crypto conference twice. Said "we\'re early" for 30 years. Still early.' },
        lo: { emoji: '📰', title: 'Your token outlived your startup', epitaph: 'The company folded at 31. Its token kept trading on vibes for 30 more years. You are its unpaid mascot.' },
      },
      'clout-chaos': {
        hi: { emoji: '🧨', title: 'Burned $60M of VC money on a token launch', epitaph: 'Founder gone degen. The postmortem thread got 9M views and is still pinned. Your old investors still have it bookmarked.' },
        lo: { emoji: '🦷', title: 'Pitched Web3 at a dentist convention', epitaph: 'Ran out of VCs, then crypto conferences, then any conferences. Final pitch was to dentists. Two invested. Both regret it.' },
      },
      'chaos-money': {
        hi: { emoji: '🍀', title: 'Startup died, found 300 BTC in the closet', epitaph: 'Company shut down. The office cleanout turned up a 2014 laptop with 300 BTC on it. You call it "product-market fit".' },
        lo: { emoji: '🧃', title: 'Paid payroll in $RUNWAY', epitaph: 'Out of cash, paid staff in a token named after the problem. It mooned for a day. The labor board called it "creative".' },
      },
      'chaos-clout': {
        hi: { emoji: '🎪', title: 'Startup, token, co-living cult, in order', epitaph: 'Founded a company, then a coin, then a co-living space with chanting. Three documentaries. Three different directors.' },
        lo: { emoji: '🫠', title: 'Renamed "Series A" to "token sale"', epitaph: 'Same deck, new font. The SEC noticed. Megan noticed. Your mom noticed hardest. Mom was also an investor.' },
      },
    },
    faang: {
      'money-clout': {
        hi: { emoji: '🏦', title: 'Turned Big Tech RSUs into a crypto empire', epitaph: 'Sold every RSU at the peak, bought the dip with all of it. Ex-coworkers call it luck. You call it a sabbatical.' },
        lo: { emoji: '🥗', title: 'Traded the free lunch for a staking yield', epitaph: 'Quit Big Tech for crypto. Earned your old salary exactly, minus the snacks. Wrote a 4,000-word Medium post about it.' },
      },
      'money-chaos': {
        hi: { emoji: '🧮', title: 'Performance-reviewed memecoins, got rich', epitaph: 'Ex-L7. Ran calibration on 300 dog coins, rated three "exceeds expectations". All three did. The rest got PIPed.' },
        lo: { emoji: '🎟️', title: 'Rolled the 401(k) into a frog coin', epitaph: 'Took the Big Tech 401(k) and bought a coin with a frog logo. It halved four times. Still technically retired.' },
      },
      'clout-money': {
        hi: { emoji: '🧑‍💼', title: 'Chief evangelist, ex-Big Tech, ask me how', epitaph: 'Left Big Tech to evangelize a blockchain. Wrote 1,200 posts. Every one starts "When I was at Big Tech...".' },
        lo: { emoji: '📊', title: 'Brought sprint planning to a DAO', epitaph: 'Tried to run a DAO on two-week sprints. They voted to abolish Tuesdays. Briefly famous on LinkedIn for it.' },
      },
      'clout-chaos': {
        hi: { emoji: '🗣️', title: 'Minted your old company\'s layoff list', epitaph: 'Sold your ex-employer\'s layoff spreadsheet as an NFT. 400k views, 3 lawsuits, an honorary degree from a DAO.' },
        lo: { emoji: '🪪', title: 'Crypto influencer, still wearing the badge', epitaph: 'Quit Big Tech to go full degen. Peak followers: 3,100. The company lanyard never came off. Not even in the coffin.' },
      },
      'chaos-money': {
        hi: { emoji: '🎲', title: 'Put the severance into $REORG, it 400x\'d', epitaph: 'Laid off in reorg nine. Bought a coin named after it. It mooned. Your old manager now DMs you for alpha.' },
        lo: { emoji: '🖥️', title: 'Mined on the team\'s cloud budget', epitaph: 'Ran a mining rig on your old team\'s cloud account. Made $12k. Cost them $4M. Nobody noticed for three quarters.' },
      },
      'chaos-clout': {
        hi: { emoji: '📢', title: 'Reply-all shilled a coin to 200k coworkers', epitaph: 'Sent "gm" and a contract address to the whole company. It pumped. Security walked you out. HR still holds a bag.' },
        lo: { emoji: '🪦', title: 'Laid off by Big Tech and a DAO in one week', epitaph: 'Cut in a reorg on Monday, voted out of the DAO on Friday. Two severance packages. One in tokens. Both gone by Sunday.' },
      },
    },
    ai: {
      'money-clout': {
        hi: { emoji: '🤖', title: 'Your trading bot became a whale', epitaph: 'Gave an AI agent $1,000 and the prompt "vibes". It is now the third-largest wallet on-chain. It pays your allowance.' },
        lo: { emoji: '🧬', title: 'Tokenized a model nobody could run', epitaph: 'Ex-AI researcher. Put the weights on-chain and sold 4%. Bought a decent condo near the data center. Loud, but paid off.' },
      },
      'money-chaos': {
        hi: { emoji: '⛏️', title: 'Pointed 4,000 GPUs at a coin', epitaph: 'Your AI lab shut down. You kept the GPUs and mined instead. Made a fortune. Accidentally heated three towns.' },
        lo: { emoji: '🧠', title: 'Your model predicted memecoins for 11 minutes', epitaph: 'Trained it on every chart since 2009. It was perfect for 11 minutes. You made $80k. Then it learned fear.' },
      },
      'clout-money': {
        hi: { emoji: '📜', title: 'Wrote the "AI x crypto" whitepaper', epitaph: 'Every pitch deck for 20 years cited your 12 pages. You never built it. Paid in citations, speaking fees and some ETH.' },
        lo: { emoji: '🎙️', title: 'Podcast where two bots argue about yield', epitaph: 'Ex-researcher. Your two AIs debate DeFi weekly. 30k subscribers. The bots get all the fan mail. One got a book deal.' },
      },
      'clout-chaos': {
        hi: { emoji: '🦾', title: 'Your AI agent testified instead of you', epitaph: 'Left an agent running over a weekend. It launched a coin, got 1M holders, and answered Congress better than you would have.' },
        lo: { emoji: '🍕', title: 'Claimed your chatbot ran the DAO', epitaph: 'Told investors the bot handled governance. It voted for pizza, every time. Mildly viral. Then audited. Still pizza.' },
      },
      'chaos-money': {
        hi: { emoji: '💽', title: 'Sold "AGI v1" as a single NFT', epitaph: 'It went for $41M. It was a JPEG of a loading spinner. The buyer is still waiting for it to finish.' },
        lo: { emoji: '🔌', title: 'Your bot traded away the rent, then back', epitaph: 'The AI bought 400 memecoins at 3am. Two mooned. Rent got paid. Your spouse left. The bot got a promotion.' },
      },
      'chaos-clout': {
        hi: { emoji: '🌐', title: 'Uploaded your mind to the blockchain', epitaph: 'Consciousness minted on-chain. Gas per thought: $14. You now think twice a year, both times about gas fees.' },
        lo: { emoji: '🙃', title: 'Rugged by a chatbot you trained', epitaph: 'Your own AI agent drained the treasury and posted "gm". You were proud of it. Legally, you were also liable.' },
      },
    },
    vc: {
      'money-clout': {
        hi: { emoji: '🦄', title: 'Steward of a billion-dollar DAO treasury', epitaph: 'Ex-VC. Same job, more Discord. Carry paid in governance tokens, which mostly govern you. Brayden pitched you twice. Passed.' },
        lo: { emoji: '🧑‍🌾', title: 'Sprayed and prayed into 400 tokens', epitaph: 'Three survived. The fund returned 1.1x. LPs threw a polite party with cheap wine and pointed questions.' },
      },
      'money-chaos': {
        hi: { emoji: '🐋', title: 'Funded tokens, then traded against them', epitaph: 'Legal in 7 countries and rich in all of them. Every term sheet had a clause titled "exit liquidity (you)".' },
        lo: { emoji: '🐕', title: 'Fund III was mostly dog coins', epitaph: 'Raised Fund III from dentists. Put it in coins with dogs on them. Returned 0.6x and a lot of dog pictures.' },
      },
      'clout-money': {
        hi: { emoji: '🎩', title: 'Tweeted "it\'s so back" for 30 years', epitaph: 'Right twice a decade. A 20% hit rate, which in venture is a legend. They named a conference stage after you.' },
        lo: { emoji: '🗒️', title: 'Ran a Substack called Not Financial Advice', epitaph: 'Ex-VC. 18k subscribers. Every post was financial advice. Sole sponsor: a hardware wallet company. Paid in wallets.' },
      },
      'clout-chaos': {
        hi: { emoji: '📸', title: 'The yacht photo with the indicted founder', epitaph: 'Led the round in the hottest exchange of the cycle. That photo of you two is still the top search result. "Barely knew him."' },
        lo: { emoji: '🥂', title: 'Moderated "Are We Early?" for 30 years', epitaph: 'Same Miami panel every year. It got smaller. The last one was you, a podcast mic and the hotel AV guy.' },
      },
      'chaos-money': {
        hi: { emoji: '🎯', title: 'Wrote 400 checks off DMs, one hit 10,000x', epitaph: '399 went to zero. One dog coin returned the fund 40 times. Your LP letter called it "conviction". It was a typo.' },
        lo: { emoji: '🧷', title: 'Diligence was a vibe check', epitaph: 'Only question asked: can the founder say "ser" right? Fund returned 1.2x. Lost two LPs and one marriage.' },
      },
      'chaos-clout': {
        hi: { emoji: '🚨', title: 'Your whole portfolio got indicted at once', epitaph: 'Every portfolio company subpoenaed the same week. Megan led the case. Thanksgiving was tense, but it trended.' },
        lo: { emoji: '💼', title: 'Bought the memecoin that mocked your fund', epitaph: 'Someone made a joke token about you. You aped in to "own the narrative". It rugged. Your logo now means "scam".' },
      },
    },
    wellness: {
      'money-clout': {
        hi: { emoji: '🍄', title: '$SHROOM made you a billionaire', epitaph: 'Ex-wellness guru. Launched a mushroom coin staked on vibes. 4M holders. Retreats accept it. You accept nothing else.' },
        lo: { emoji: '🫁', title: 'Sold each inhale as an NFT', epitaph: 'Every token was a 4-second breath. Sold 900 of them. The exhale was a separate mint. Respectable little business.' },
      },
      'money-chaos': {
        hi: { emoji: '🧊', title: 'Ice baths with 20% APY, somehow solvent', epitaph: 'Promised yield on cold plunges. Somehow paid it every month. Nobody knows how. Least of all your accountant.' },
        lo: { emoji: '🫖', title: 'Your tea token crashed, the tea held up', epitaph: 'Took retreat tuition in $CHAI. The coin fell 90%. The tea stayed good. Sold the retreat at a modest loss and a strong aura.' },
      },
      'clout-money': {
        hi: { emoji: '🕉️', title: 'Guru of mindful HODLing', epitaph: 'Taught 2M people to breathe through drawdowns. The course cost $999. Your own portfolio? Breathing through it.' },
        lo: { emoji: '🔔', title: 'Sound baths for liquidated traders', epitaph: 'A retreat for the margin-called. Full every bear market, empty every bull. Steady, honest, slightly smug work.' },
      },
      'clout-chaos': {
        hi: { emoji: '🧿', title: 'Your vision board became a blockchain', epitaph: 'Blocks confirmed by "intention". 600k followers. Zero transactions ever processed. Just very good energy.' },
        lo: { emoji: '🌕', title: 'Traded only on full moons', epitaph: 'Half your followers got rich. Half got wrecked. Both halves called it "cosmic". Neither half asked for a refund.' },
      },
      'chaos-money': {
        hi: { emoji: '🪷', title: 'Meditation app became a tax-exempt religion', epitaph: 'The app had a token. The token got a following. Tithes in ETH, somehow tax-exempt. You still do not believe in it.' },
        lo: { emoji: '🥤', title: 'Rugged your own juice cleanse', epitaph: 'Tokenized a 7-day cleanse. Pulled the liquidity on day 4. Everyone felt lighter. Especially their wallets.' },
      },
      'chaos-clout': {
        hi: { emoji: '🌀', title: '40 coins named after feelings, one weekend', epitaph: 'Microdosed and launched them all. $GRIEF hit a billion. The retreat is now both a crime scene and a podcast.' },
        lo: { emoji: '🫧', title: 'Tried to stake your aura', epitaph: 'Built a protocol to tokenize vibes. Bad vibes got the airdrop. The good vibes left for a different retreat.' },
      },
    },
  },
};
