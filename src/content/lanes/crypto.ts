import type { Scene } from '../types';

// Recurring cast:
// - Megan: your big sister. Borrows your birthday money at 6, joins the SEC at 22, subpoenas you at 30, retires at 60.
// - Brayden: the kid next door, your lifelong rival. Always one coin, one school, one podcast ahead.
// - Frog: an anon dev with a sunglasses-frog avatar who mentors you for 40 years. Doxxes at 60. It was Mom.

export const crypto: Scene[][] = [
  // Stage 1 — age 6: First computer
  [
    {
      prompt: 'Your first computer arrives. You ignore the games and start "mining" by drawing gold coins in MS Paint.',
      options: [
        { text: 'Sell Paint coins to classmates for lunch money', money: 2, chaos: 1 },
        { text: 'Declare yourself Chief Coin Officer of 1st grade', clout: 2, chaos: 1 },
        { text: 'Ask the computer to make the coins think', lane: 'ai', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Grandma gives you $20 for your birthday. You feel it is "inflationary fiat" and must be put to work.',
      options: [
        { text: 'Lend it to your sister Megan at 300% APY', money: 2, chaos: 1 },
        { text: 'Write "HODL" on the bill and show the whole class', clout: 2, money: 1 },
        { text: 'Trade it for 400 shiny Pokémon cards', money: -1, chaos: 3 },
      ],
    },
    {
      prompt: 'Your sister Megan, 9, runs a lemonade stand. You offer to "tokenize" it. Neither of you knows what that means.',
      options: [
        { text: 'Issue LemonCoin, redeemable for one cup', money: 2, chaos: 1 },
        { text: 'Sell "detox lemonade" to the yoga moms', lane: 'wellness', money: 1, clout: 1 },
        { text: 'Short the lemonade. Pour salt in the pitcher', chaos: 3, clout: -1, money: 1 },
      ],
    },
    {
      prompt: 'Brayden from next door has 47 Robux and will not stop talking about it. You have studied the Robux economy for weeks.',
      options: [
        { text: 'Corner the playground Robux market', money: 3, clout: -1 },
        { text: 'Launch a rival currency: BottleCaps', clout: 2, chaos: 1 },
        { text: 'Log into his account. Password: brayden', chaos: 3, money: 1, clout: -1 },
      ],
    },
  ],
  // Stage 2 — age 14: Teen hustle
  [
    {
      prompt: 'You learn what a blockchain is from a YouTube video with a red arrow thumbnail. Your life now has purpose.',
      options: [
        { text: 'Launch $HOMEWORK, a token for copying answers', money: 2, chaos: 1 },
        { text: 'Change every profile pic to laser eyes', clout: 3 },
        { text: 'Mine coins on the library PCs until the fire alarm', money: 1, chaos: 3, clout: -1 },
      ],
    },
    {
      prompt: 'Your Discord has 3,000 members who call you "ser". A mod named Frog, sunglasses avatar, runs it better than you do.',
      options: [
        { text: 'Post "gm" every morning like a sacred ritual', clout: 3 },
        { text: 'Sell "alpha" for $5 a month. Frog writes it', money: 2, chaos: 1 },
        { text: 'Pivot the server to a startup idea', lane: 'founder', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Brayden next door says his dad bought a pizza with Bitcoin in 2010. You do the math. It was a house. You must outdo him.',
      options: [
        { text: 'Spend your savings on a coin with a dog on it', money: 2, chaos: 2 },
        { text: 'Film a reaction video: MY NEIGHBOR ATE A HOUSE', clout: 3, money: -1 },
        { text: 'Buy two pizzas with crypto. Never eat them', chaos: 3, clout: 1, money: -1 },
      ],
    },
    {
      prompt: 'Your sister Megan, 17, catches you trading on Mom\'s laptop at 3am. She will tell unless you explain a "liquidity pool".',
      options: [
        { text: 'Pay her off in a coin called $SHUTUP', money: 1, chaos: 2 },
        { text: 'Explain it so well she joins your Discord', clout: 2, money: 1 },
        { text: 'Swear off screens. Try Mom\'s meditation app', lane: 'wellness', clout: 2, money: 1, chaos: -1 },
      ],
    },
  ],
  // Stage 3 — age 18: College?
  [
    {
      prompt: 'College acceptance letters arrive. You ask if tuition can be paid in a memecoin with a dog on it.',
      options: [
        { text: 'Drop out. The blockchain is your university', clout: 2, chaos: 2 },
        { text: 'Major in econ to "understand the enemy"', money: 2, clout: 1 },
        { text: 'Run a student angel fund out of your dorm', lane: 'vc', money: 1, clout: 1 },
      ],
    },
    {
      prompt: 'Your dorm roommate keeps talking about "real jobs" and "health insurance". You sense FUD.',
      options: [
        { text: 'Buy his meal plan with your bag of altcoins', money: -1, chaos: 3, clout: 1 },
        { text: 'Follow him to a Big Tech internship fair', lane: 'faang', money: 2, chaos: -1 },
        { text: 'Tattoo your wallet address on your forearm', clout: 2, chaos: 2 },
      ],
    },
    {
      prompt: 'Your tuition money lands: $14,000. Frog, the anon dev with the sunglasses avatar, DMs you: "ser. 50x long. trust".',
      options: [
        { text: 'Pay tuition. Boring. Correct', money: 2, clout: -1 },
        { text: 'Ask Frog to mentor you. He says "ngmi" but yes', clout: 2, chaos: 1 },
        { text: 'Put all $14,000 on a 50x long. Screenshot it', end: 'crypto-liquidated', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Brayden got into Stanford and posts about it hourly. You got into a state school and a 600-member Telegram group.',
      options: [
        { text: 'Skip college. Trade from Mom\'s basement', money: 3, chaos: 1, clout: -1 },
        { text: 'Become the state school\'s "crypto guy"', clout: 2, chaos: 1 },
        { text: 'Fake a Stanford ID to crash his parties', chaos: 3, clout: 1 },
      ],
    },
  ],
  // Stage 4 — age 22: First job
  [
    {
      prompt: 'A DAO hires you as "Head of Vibes". Salary is paid in governance tokens. Governance is mostly arguing.',
      options: [
        { text: 'Accept and vote on everything, always', clout: 2, chaos: 1 },
        { text: 'Demand your salary in stablecoins, like a narc', money: 3, clout: -1 },
        { text: 'Propose a vote to make yourself king', chaos: 3, clout: 2, money: -1 },
      ],
    },
    {
      prompt: 'You write your seed phrase on a sticky note "temporarily". The note is now on your fridge, near a magnet.',
      options: [
        { text: 'Laminate it and store it in a fire safe', money: 2 },
        { text: 'Tweet a "cryptic hint" about it for content', clout: 2, chaos: 2 },
        { text: 'Toss it with the fridge cleanout. You\'ll remember', end: 'crypto-seed-phrase', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Your sister Megan just passed the bar and joined the SEC. At Thanksgiving she asks, very casually, what your token "does".',
      options: [
        { text: 'Move your bag to an offshore exchange before pie', money: 2, chaos: 2 },
        { text: 'Insist it is "more of a community"', clout: 2, chaos: 1 },
        { text: 'Panic. Join a boring SaaS startup with equity', lane: 'founder', money: 2, clout: -1, chaos: 1 },
      ],
    },
    {
      prompt: 'Brayden now runs an AI startup and offers you a job "labeling data". Your DeFi gig pays in a token down 80% this month.',
      options: [
        { text: 'Take Brayden\'s job. Swallow your pride', lane: 'ai', money: 3, clout: -1 },
        { text: 'Quote-tweet the offer with a clown emoji', clout: 2, chaos: 2 },
        { text: 'Stake the dying token for 900% APY', money: 1, chaos: 3, clout: -1 },
      ],
    },
  ],
  // Stage 5 — age 26: The big bet
  [
    {
      prompt: 'You launch an NFT collection of 10,000 slightly different cartoon apes. Mint price: 0.08 ETH.',
      options: [
        { text: 'Sell out, then sell the IP to a sneaker brand', money: 3, clout: 1 },
        { text: 'Donate a cut to save actual apes', clout: 2, money: 1 },
        { text: 'Promise holders a metaverse and a theme park', chaos: 3, money: 1 },
      ],
    },
    {
      prompt: 'Frog, your anon mentor with the sunglasses avatar, offers you 40% of a new token if you shill it. He has never been wrong. Or right.',
      options: [
        { text: 'Shill it to your 80k followers. Wagmi', money: 2, chaos: 3 },
        { text: 'Audit the contract first, like a nerd', clout: 2, money: 1 },
        { text: 'Decline and start a crypto VC fund instead', lane: 'vc', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Brayden\'s coin just flipped yours on the charts. Your bank account says $412. Your dad emails you a Big Tech careers link.',
      options: [
        { text: 'Take the Big Tech job. Keep the laser eyes', lane: 'faang', money: 3, clout: -1 },
        { text: 'Launch $BRAYDENISAFRAUD out of spite', clout: 2, chaos: 2 },
        { text: 'Sell your car, buy the dip, sleep at Megan\'s', money: 2, chaos: 2, clout: -1 },
      ],
    },
    {
      prompt: 'You launch a stablecoin backed by "vibes and a Google Sheet". It holds $1.00 for nine whole days.',
      options: [
        { text: 'Raise $40M from a fund that didn\'t open the Sheet', money: 3, chaos: 1 },
        { text: 'Keynote a Miami crypto week from a boat', clout: 3, money: -1, chaos: 1 },
        { text: 'Fix the peg with a second, smaller stablecoin', chaos: 3, money: 1 },
      ],
    },
  ],
  // Stage 6 — age 30: Raise or crash
  [
    {
      prompt: 'The market dips 70% overnight. Your group chat is just skull emojis. You need a move.',
      options: [
        { text: 'Post "zoom out" and keep buying', clout: 3, money: -1 },
        { text: 'Drain the liquidity and fly somewhere sunny', end: 'crypto-rugged', money: 3, chaos: 2 },
        { text: 'Pivot your protocol to "AI on-chain"', lane: 'ai', clout: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Your token is up 4,000%. Your landlord now asks for rent in it. Your mom wants "some of the internet money".',
      options: [
        { text: 'Take profits like a responsible adult', money: 3 },
        { text: 'Buy a Lambo and livestream the delivery', clout: 3, money: -1, chaos: 1 },
        { text: 'Leverage 100x. What could go wrong?', end: 'crypto-liquidated', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'A letter arrives from the SEC. It is signed by your sister Megan. It ends with "love you, see you at Christmas".',
      options: [
        { text: 'Settle quietly. Keep the boat', money: 2, chaos: 1 },
        { text: 'Podcast tour: "My Sister Is The Deep State"', clout: 3, chaos: 1 },
        { text: 'Rebrand as a breathwork retreat. Unregulated', lane: 'wellness', clout: 1, money: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Bear market. Your protocol has 11 users, 9 of them bots. Big Tech offers you "Head of Blockchain", a team doomed in a year.',
      options: [
        { text: 'Take it. The free lunch is your new stablecoin', lane: 'faang', money: 3, chaos: -1 },
        { text: 'Raise a bridge round from Frog\'s anon fund', money: 1, chaos: 3 },
        { text: 'Livestream yourself coding until users come', clout: 3, money: -1 },
      ],
    },
  ],
  // Stage 7 — age 35: The exit
  [
    {
      prompt: 'A big exchange wants to acquire your DeFi protocol. They insist on a "real" office with chairs.',
      options: [
        { text: 'Sell, then buy a yacht named "Diamond Hands"', money: 3, clout: 1 },
        { text: 'Refuse. Decentralization is forever', clout: 2, chaos: 1 },
        { text: 'Sell, but demand payment in your own token', money: 1, chaos: 3 },
      ],
    },
    {
      prompt: 'Congress asks you to testify. You own one suit and it has a QR code on it. Your sister Megan is in row two, taking notes.',
      options: [
        { text: 'Explain blockchain using a sandwich analogy', clout: 2, money: 1 },
        { text: 'Open your testimony with "gm"', chaos: 3, clout: 2, money: -1 },
        { text: 'Plead the Fifth. Then quietly start a fund', lane: 'vc', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Frog, your anon mentor, gets arrested. He was holding one of your multisig keys. And, per the news, a Pokémon card.',
      options: [
        { text: 'Bail him out in exchange for the key', money: 3, clout: -1 },
        { text: 'Start #FreeFrog. Sell the hoodies', clout: 3, money: 1, chaos: -1 },
        { text: 'Drain the treasury before the feds do', end: 'crypto-rugged', money: 2, chaos: 2 },
      ],
    },
    {
      prompt: 'Your DeFi protocol turns a profit, which crypto Twitter calls "cringe". A founder friend says you\'d be great at normal SaaS.',
      options: [
        { text: 'Pivot to B2B invoicing. On-chain, quietly', lane: 'founder', money: 2, clout: 1 },
        { text: 'Airdrop everyone a token for staying', clout: 2, chaos: 2, money: -1 },
        { text: 'Buy back your own token with all the profit', money: 2, chaos: 2 },
      ],
    },
  ],
  // Stage 8 — age 45: Midlife arc
  [
    {
      prompt: 'You find your old laser-eyes selfies. Your teenage kid calls crypto "a boomer thing". You feel ancient.',
      options: [
        { text: 'Relaunch your old NFTs as "vintage"', money: 2, clout: 1 },
        { text: 'Retreat to a cabin to "find yourself"', lane: 'wellness', clout: 2, chaos: -1, money: 1 },
        { text: 'Buy a Pacific island. Declare a network state', end: 'crypto-network-state', money: -1, chaos: 3 },
      ],
    },
    {
      prompt: 'Your DAO has 12 active members and $40M in the treasury. Everyone wants to vote on lunch.',
      options: [
        { text: 'Quietly buy a vineyard with the treasury', money: 3, chaos: 1 },
        { text: 'Fund an open-source public good, finally', clout: 3, money: -1 },
        { text: 'Write a 90-page manifesto. Then a 91st', chaos: 3, clout: 1, money: -1 },
      ],
    },
    {
      prompt: 'Brayden now has an AI company, a podcast, and your old apartment. He invites you on to "reflect on crypto\'s failures".',
      options: [
        { text: 'Go on and pitch him on-chain AI agents', lane: 'ai', clout: 2, chaos: 1 },
        { text: 'Go on and read his 2021 tweets aloud', clout: 3, chaos: 1, money: -1 },
        { text: 'Decline. Buy his podcast network outright', money: 3, clout: -1 },
      ],
    },
    {
      prompt: 'A drawer yields a hardware wallet from 2013. It might hold 800 BTC. The PIN is one of your six childhood pets\' names.',
      options: [
        { text: 'Hire a cryptographer and guess very slowly', money: 3, chaos: -1 },
        { text: 'Livestream every guess to 2M viewers', clout: 3, chaos: 1 },
        { text: 'Guess all six fast. Wallet wipes itself. Shrug', chaos: 3, money: -1 },
      ],
    },
  ],
  // Stage 9 — age 60: Legacy
  [
    {
      prompt: 'Your grandkids ask what you did in the Great Crypto Era. They are holding your hardware wallet as a toy.',
      options: [
        { text: 'Remember the PIN and quietly check the balance', money: 3 },
        { text: 'Tell them you were early. Very early', clout: 3 },
        { text: 'Help them launch a memecoin about the dog', chaos: 3, clout: 1 },
      ],
    },
    {
      prompt: 'A museum wants your original laser-eyes JPEG for an exhibit called "Internet Folly, 2009-2030".',
      options: [
        { text: 'Sell it to the museum at "floor price"', money: 3 },
        { text: 'Donate it with a dramatic speech', clout: 3 },
        { text: 'Mint your will on-chain as a final flex', chaos: 3, clout: 1 },
      ],
    },
    {
      prompt: 'Your sister Megan retires from the SEC. Her farewell speech mentions you 11 times. She asks you to co-write her memoir.',
      options: [
        { text: 'Co-write it. Split the advance 50/50', money: 2, clout: 1 },
        { text: 'Write a rebuttal: "Ser, Respectfully"', clout: 3 },
        { text: 'Mint her memoir as an NFT without asking', chaos: 3, money: 1, clout: -1 },
      ],
    },
    {
      prompt: 'Frog, your anon mentor of 40 years, finally unmasks on a livestream. It was your mom. The entire time.',
      options: [
        { text: 'Co-found a retirement-home DAO with her', money: 3 },
        { text: 'Do a joint unmasking keynote in Miami', clout: 3 },
        { text: 'Demand back every "go to bed ser" DM', chaos: 3, clout: 1 },
      ],
    },
  ],
];
