import type { Scene } from '../types';

export const crypto: Scene[][] = [
  // Stage 1 — age 6: First computer
  [
    {
      prompt: 'Your first computer arrives. You ignore the games and start "mining" by drawing gold coins in MS Paint.',
      options: [
        { text: 'Sell Paint coins to classmates for lunch money', money: 1, chaos: 1 },
        { text: 'Declare yourself Chief Coin Officer of 1st grade', clout: 2 },
        { text: 'Ask the computer to make the coins think', lane: 'ai', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Grandma gives you $20 for your birthday. You feel it is "inflationary fiat" and must be put to work.',
      options: [
        { text: 'Trade it for 400 shiny Pokémon cards', money: -1, chaos: 2 },
        { text: 'Write "HODL" on the bill and hide it', money: 1, clout: 1 },
        { text: 'Lend it to your sister at 300% APY', money: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 2 — age 14: Teen hustle
  [
    {
      prompt: 'You learn what a blockchain is from a YouTube video with a red arrow thumbnail. Your life now has purpose.',
      options: [
        { text: 'Launch $HOMEWORK, a token for copying answers', money: 2, chaos: 2 },
        { text: 'Change every profile pic to laser eyes', clout: 2, chaos: 1 },
        { text: 'Mine coins on the school library PCs', money: 1, chaos: 3 },
      ],
    },
    {
      prompt: 'You run a Discord with 3,000 members. You have never met any of them. They call you "ser".',
      options: [
        { text: 'Post "gm" every morning like a sacred ritual', clout: 2 },
        { text: 'Sell "alpha" for $5 a month', money: 2, chaos: 1 },
        { text: 'Pivot the server to a startup idea', lane: 'founder', clout: 1, chaos: 1 },
      ],
    },
  ],
  // Stage 3 — age 18: College?
  [
    {
      prompt: 'College acceptance letters arrive. You ask if tuition can be paid in a memecoin with a dog on it.',
      options: [
        { text: 'Drop out. The blockchain is your university', clout: 2, chaos: 2 },
        { text: 'Major in econ to "understand the enemy"', money: 1, clout: 1 },
        { text: 'Start the campus Blockchain Club (4 members)', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Your dorm roommate keeps talking about "real jobs" and "health insurance". You sense FUD.',
      options: [
        { text: 'Buy his meal plan with your bag of altcoins', money: -1, chaos: 2 },
        { text: 'Follow him to a big tech internship fair', lane: 'faang', money: 2 },
        { text: 'Tattoo your wallet address on your forearm', clout: 2, chaos: 2 },
      ],
    },
  ],
  // Stage 4 — age 22: First job
  [
    {
      prompt: 'A DAO hires you as "Head of Vibes". Salary is paid in governance tokens. Governance is mostly arguing.',
      options: [
        { text: 'Accept and vote on everything, always', clout: 2, chaos: 1 },
        { text: 'Negotiate a salary in stablecoins', money: 2 },
        { text: 'Propose a vote to make yourself king', clout: 3, chaos: 2 },
      ],
    },
    {
      prompt: 'You write your seed phrase on a sticky note "temporarily". The note is now on your fridge, near a magnet.',
      options: [
        { text: 'Laminate it and store it in a fire safe', money: 1 },
        { text: 'Tweet a "cryptic hint" about it for content', clout: 2, chaos: 2 },
        { text: 'Toss it with the fridge cleanout. You\'ll remember', end: 'lost-seed-phrase', chaos: 3 },
      ],
    },
  ],
  // Stage 5 — age 26: The big bet
  [
    {
      prompt: 'You launch an NFT collection of 10,000 slightly different cartoon apes. Mint price: 0.08 ETH.',
      options: [
        { text: 'Promise holders a metaverse and a theme park', money: 3, chaos: 2 },
        { text: 'Donate a cut to save actual apes', clout: 2, money: 1 },
        { text: 'Make it utility: gate access to your group chat', money: 1, clout: 1 },
      ],
    },
    {
      prompt: 'A pseudonymous dev offers you 40% of a new token if you shill it. His avatar is a frog in sunglasses.',
      options: [
        { text: 'Shill it to your 80k followers. Wagmi', money: 3, chaos: 3 },
        { text: 'Audit the contract first, like a nerd', money: 1, clout: 1 },
        { text: 'Decline and start a VC fund instead', lane: 'vc', money: 2, clout: 1 },
      ],
    },
  ],
  // Stage 6 — age 30: Raise or crash
  [
    {
      prompt: 'The market dips 70% overnight. Your group chat is just skull emojis. You need a move.',
      options: [
        { text: 'Post "zoom out" and keep buying', money: -2, clout: 2 },
        { text: 'Pull all liquidity and move to a non-extradition island', end: 'rugged', money: 3, chaos: 3 },
        { text: 'Pivot your protocol to "AI on-chain"', lane: 'ai', clout: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Your token is up 4,000%. Your landlord now asks for rent in it. Your mom wants "some of the internet money".',
      options: [
        { text: 'Take profits like a responsible adult', money: 3 },
        { text: 'Buy a Lambo and livestream the delivery', clout: 3, money: -2 },
        { text: 'Leverage 100x. What could go wrong?', money: 2, chaos: 3 },
      ],
    },
  ],
  // Stage 7 — age 35: The exit
  [
    {
      prompt: 'A big exchange wants to acquire your DeFi protocol. They insist on a "real" office with chairs.',
      options: [
        { text: 'Sell and demand payment in your own token', money: 2, chaos: 2 },
        { text: 'Refuse. Decentralization is forever', clout: 2, chaos: 1 },
        { text: 'Sell, then buy a yacht named "Diamond Hands"', money: 3, clout: 1 },
      ],
    },
    {
      prompt: 'Congress invites you to testify about crypto. You own exactly one suit and it has a QR code on it.',
      options: [
        { text: 'Explain blockchain using a sandwich analogy', clout: 2, chaos: 1 },
        { text: 'Open your testimony with "gm"', clout: 3, chaos: 2 },
        { text: 'Hire a lobbyist and go quiet', money: -1, clout: 1 },
      ],
    },
  ],
  // Stage 8 — age 45: Midlife arc
  [
    {
      prompt: 'You find your old laser-eyes selfies. Your teenage kid calls crypto "a boomer thing". You feel ancient.',
      options: [
        { text: 'Relaunch your 2021 NFTs as "vintage"', money: 1, clout: 1 },
        { text: 'Retreat to a cabin to "find yourself"', lane: 'wellness', chaos: -1, clout: 1 },
        { text: 'Buy a Pacific island and call it a network state', money: -2, chaos: 3 },
      ],
    },
    {
      prompt: 'Your DAO has 12 active members and $40M in the treasury. Everyone wants to vote on lunch.',
      options: [
        { text: 'Fund an open-source public good, finally', clout: 2, money: -1 },
        { text: 'Quietly buy a vineyard with the treasury', money: 3, chaos: 2 },
        { text: 'Write a 90-page manifesto about the future', clout: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 9 — age 60: Legacy
  [
    {
      prompt: 'Your grandkids ask what you did in the Great Crypto Era. They are holding your hardware wallet as a toy.',
      options: [
        { text: 'Tell them you were early. Very early', clout: 2 },
        { text: 'Gift each grandkid a commemorative NFT', clout: 1, chaos: 1 },
        { text: 'Remember the PIN and quietly check the balance', money: 3 },
      ],
    },
    {
      prompt: 'A museum wants your original laser-eyes JPEG for an exhibit called "Internet Folly, 2009-2030".',
      options: [
        { text: 'Donate it with a dramatic speech', clout: 3 },
        { text: 'Sell it to the museum at "floor price"', money: 2, clout: 1 },
        { text: 'Mint your will on-chain as a final flex', clout: 2, chaos: 2 },
      ],
    },
  ],
];
