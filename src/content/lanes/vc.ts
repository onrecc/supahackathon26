import type { Scene } from '../types';

// Recurring cast:
// - Thad: your lifelong rival. Always one fund bigger, one yacht longer.
// - Dex: the kid from the sandcastle. Serial founder, 19 startups, you keep funding him.
// - Uncle Marty: your first LP. Invested his boat fund. Has a napkin contract for 10% of you.

export const vc: Scene[][] = [
  // Stage 1: age 6, First computer
  [
    {
      prompt: 'You get your first computer. You don\'t play games. You lend classmates your mouse for 20% of their snacks.',
      options: [
        { text: 'Charge a 2% management fee on crayons', money: 3 },
        { text: 'Present your "snack thesis" at show-and-tell', clout: 2, chaos: 1 },
        { text: 'Take 20% carry on their Pokemon cards', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Dex from recess is building a sandcastle. You offer him a juice box for 10% of the castle.',
      options: [
        { text: 'Demand a board seat on the castle', clout: 2, chaos: 1 },
        { text: 'Fund the rival castle too, just in case', money: 2, chaos: 1 },
        { text: 'Keep the juice box, build your own castle', lane: 'founder', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Uncle Marty gives you $20 for your birthday. You ask him about the hurdle rate. He doesn\'t know. Neither do you.',
      options: [
        { text: 'Lend it back to him at 8% interest', money: 3, clout: -1 },
        { text: 'Tell your class you "manage outside capital"', clout: 3 },
        { text: 'Spend it on a tablet that talks back', lane: 'ai', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Thad, the new kid, raises a $40 lemonade fund from his grandma. Your fund is $3 from the couch cushions.',
      options: [
        { text: 'Charge Thad rent for the sidewalk', money: 3 },
        { text: 'Co-invest with Thad, take all the credit', clout: 2, money: 1 },
        { text: 'Give your lemonade away free to crush him', chaos: 3, money: -1 },
      ],
    },
  ],
  // Stage 2: age 14, Teen hustle
  [
    {
      prompt: 'You start a newsletter called "Middle School Alpha" ranking every lunch table by growth potential.',
      options: [
        { text: 'Go paid: $1 per issue', money: 2, clout: 1 },
        { text: 'Predict the next cool kid. Be right.', clout: 3 },
        { text: 'Put your allowance into a dog-themed coin', lane: 'crypto', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'You post your first "hot take" online. It\'s about lemonade stand unit economics. It gets 3 likes.',
      options: [
        { text: 'Reply-guy every founder until they notice', clout: 2, chaos: 1 },
        { text: 'Start a thread: "Why I\'m bearish on recess"', chaos: 2, clout: 1 },
        { text: 'Invest your birthday money in a classmate', money: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Dex pitches you a homework-copying app at lunch. His deck is a napkin. His traction is the entire math class.',
      options: [
        { text: 'Lead his round: $40 and a Capri Sun', money: 2, chaos: 1 },
        { text: 'Demand pro-rata on his tater tots forever', clout: 2, money: 1 },
        { text: 'Report him, then fund his clone', chaos: 3, clout: -1 },
      ],
    },
    {
      prompt: 'Uncle Marty asks you to manage his boat fund. $5,000. He wants "whatever the internet kids are doing."',
      options: [
        { text: 'Index fund it, bill him 2% a year', money: 3 },
        { text: 'Livestream every trade to your 40 followers', clout: 2, chaos: 1 },
        { text: 'Spend it on his "longevity stack" instead', lane: 'wellness', clout: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 3: age 18, College?
  [
    {
      prompt: 'You go to college purely for the network. You attend zero classes but 14 "founder mixers."',
      options: [
        { text: 'Start a student VC fund with zero dollars', clout: 3, chaos: 1 },
        { text: 'Get a finance degree, wear a fleece vest', money: 2, clout: 1 },
        { text: 'Join the AI lab purely to network with GPUs', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'You skip college to "learn from the market." The market says you need a podcast.',
      options: [
        { text: 'Launch "Seed Thoughts" with two listeners', clout: 2, chaos: 1 },
        { text: 'Intern at Thad\'s dad\'s fund, fetch oat lattes', money: 2, clout: 1 },
        { text: 'Cold-DM 500 founders asking for allocation', chaos: 3 },
      ],
    },
    {
      prompt: 'Your roommate Thad already runs a fund. It\'s his dad\'s fund. He offers you a job "carrying his laptop."',
      options: [
        { text: 'Take it. Laptops carry equity, probably.', money: 2, clout: 1 },
        { text: 'Start a rival fund across the hall', clout: 2, chaos: 2 },
        { text: 'Take the Big Tech internship. Free sushi.', lane: 'faang', money: 2 },
      ],
    },
    {
      prompt: 'Uncle Marty pays your tuition. In return he wants 10% of "whatever you become." You both sign a bar napkin.',
      options: [
        { text: 'Major in economics, minor in golf', money: 2, clout: 1 },
        { text: 'Read 4,000 pitch decks. Become insufferable.', clout: 2, chaos: 1 },
        { text: 'Spend the tuition on a founder retreat in Tulum', chaos: 3, money: -1 },
      ],
    },
  ],
  // Stage 4: age 22, First job
  [
    {
      prompt: 'You land an analyst job at a top fund. Your job: build spreadsheets that justify decisions already made.',
      options: [
        { text: 'Invent a framework, name it after yourself', clout: 3 },
        { text: 'Source a deal in a hot tub at a conference', chaos: 2, money: 1 },
        { text: 'Quit to join Big Tech for the stock', lane: 'faang', money: 2 },
      ],
    },
    {
      prompt: 'Your first board meeting. Everyone uses "flywheel" as a verb. You nod, take notes, and understand nothing.',
      options: [
        { text: 'Ask "but how does it scale?" every 5 min', clout: 2, chaos: 1 },
        { text: 'Tweet the confidential board deck by accident', chaos: 3, clout: 1, money: -1 },
        { text: 'Quietly buy secondary shares off the CTO', money: 3, chaos: 1 },
      ],
    },
    {
      prompt: 'Dex is back with startup #4: Tinder for landlords. He needs $250k by Friday. You have $3k and a corporate card.',
      options: [
        { text: 'Wire it from the corporate card. Ask later.', end: 'vc-subpoena', money: 1, chaos: 1 },
        { text: 'Pass, but tweet that you "love the space"', clout: 2, money: 1 },
        { text: 'Join Dex as co-founder and "CFO"', lane: 'founder', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Thad makes partner at 22. His LinkedIn post gets 40k likes. Yours, about becoming "senior analyst," gets 6.',
      options: [
        { text: 'Poach his best deal with a nicer term sheet', money: 3, clout: -1 },
        { text: 'Post a 47-slide carousel about "patience"', clout: 3 },
        { text: 'Reply-all to the firm: "Thad\'s deal is a fraud"', chaos: 3, clout: -1, money: 1 },
      ],
    },
  ],
  // Stage 5: age 26, The big bet
  [
    {
      prompt: 'You raise your own micro-fund. Your LPs are your dentist, Uncle Marty, and a guy you met at a juice bar.',
      options: [
        { text: 'Go all in on one charismatic founder', money: 3, chaos: 1 },
        { text: 'Spray and pray across 80 startups', chaos: 3 },
        { text: 'Write a manifesto about "building"', clout: 3 },
      ],
    },
    {
      prompt: 'A founder pitches you on a startup that makes startups. You don\'t get it. FOMO says invest anyway.',
      options: [
        { text: 'Lead the round on vibes alone', money: 2, chaos: 2 },
        { text: 'Pass, then tweet "we passed" when it dies', clout: 2 },
        { text: 'Pivot your thesis to "AI everything"', lane: 'ai', money: 1, clout: 1 },
      ],
    },
    {
      prompt: 'Thad closes a $400M fund. Yours is $4M. He offers to "absorb" you as a venture partner with no vote.',
      options: [
        { text: 'Take the job. Steal his Rolodex.', money: 2, clout: 1 },
        { text: 'Raise a "rebel fund" and subtweet him daily', clout: 2, chaos: 1 },
        { text: 'Launch a token fund. Thad can\'t follow you.', lane: 'crypto', chaos: 2, money: 1 },
      ],
    },
    {
      prompt: 'Uncle Marty wants his $5k back. Also a fund update. Also to know why your fund owns a kombucha brand.',
      options: [
        { text: 'Mark the kombucha up 10x on paper', money: 3, chaos: 1 },
        { text: 'Send him a 40-page quarterly letter', clout: 3 },
        { text: 'Drink the kombucha. Become the kombucha.', lane: 'wellness', clout: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 6: age 30, Raise or crash
  [
    {
      prompt: 'The market crashes. Your portfolio is 40 companies and 39 "strategic pivots." Uncle Marty wants a call.',
      options: [
        { text: 'Mark everything up anyway', money: 2, chaos: 2 },
        { text: 'Tell founders to "cut burn" via a thread', clout: 2, chaos: 1 },
        { text: 'Retreat to a silent meditation ranch', lane: 'wellness', clout: 2, chaos: -1 },
      ],
    },
    {
      prompt: 'Fund II is oversubscribed. You have more money than ideas. A guy pitches "the Uber of laundry, but crypto."',
      options: [
        { text: 'Wire $20M before he finishes the sentence', end: 'vc-lp-revolt', money: 1, chaos: 1 },
        { text: 'Hire a "Head of Platform" to do vibes', clout: 3, money: -1 },
        { text: 'Go ape into tokens as an "early thesis"', lane: 'crypto', money: 2, chaos: 2 },
      ],
    },
    {
      prompt: 'Dex\'s startup #7, a dating app for dogs, takes off. Everyone wants in. You own 0.4%, bought with a juice box.',
      options: [
        { text: 'Buy more at any price', money: 3, chaos: 1 },
        { text: 'Podcast tour as "the first believer"', clout: 3 },
        { text: 'Quit VC, join Dex as Chief Dog Officer', lane: 'founder', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Thad\'s fund announces an "AI-native" pivot. Your LPs forward you the press release with no comment.',
      options: [
        { text: 'Quietly buy Thad\'s LP stakes at a discount', money: 3 },
        { text: 'Hire an AI agent as General Partner', lane: 'ai', chaos: 3, clout: 1 },
        { text: 'Take a "Head of Corp Dev" badge at Big Tech', lane: 'faang', clout: 2, money: 1 },
      ],
    },
  ],
  // Stage 7: age 35, The exit
  [
    {
      prompt: 'Your best portfolio company IPOs. You did nothing except send one email. You take full credit.',
      options: [
        { text: 'Post "proud to have backed them since day 1"', clout: 3 },
        { text: 'Sell at the open, buy a ranch, log off', end: 'vc-family-office', money: 3 },
        { text: 'Raise Fund III, 10x bigger', chaos: 2, money: 1 },
      ],
    },
    {
      prompt: 'Your portfolio gets acquired by Big Tech. The press calls it "a win." Your returns call it "a tie."',
      options: [
        { text: 'Write a 3,000-word essay on why it\'s a win', clout: 2, chaos: 1 },
        { text: 'Take a board seat at the acquirer', money: 2, clout: 1 },
        { text: 'Retire at 35, become a full-time poster', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Your LPs started a group chat called "Where\'s The Money." Uncle Marty is the admin. You are not in it.',
      options: [
        { text: 'Host a "transparency dinner." Expense it.', clout: 2, money: 1 },
        { text: 'Ask them to re-up for Fund IV anyway', end: 'vc-lp-revolt', chaos: 2, money: 1 },
        { text: 'Pivot to longevity, where nobody asks', lane: 'wellness', clout: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Thad sells his firm to a sovereign fund for $2B. He sends a photo from his yacht. The yacht has a yacht.',
      options: [
        { text: 'Sell your firm to the same fund for less', money: 3 },
        { text: 'Start a "VC hot takes" newsletter to cope', clout: 2, chaos: 1 },
        { text: 'Buy a smaller yacht and ram his', chaos: 3, money: -1, clout: 1 },
      ],
    },
  ],
  // Stage 8: age 45, Midlife arc
  [
    {
      prompt: 'You are now a "thought leader." You have 400k followers and thoughts on cities, nutrition, and the Roman Empire.',
      options: [
        { text: 'Launch a podcast with 4-hour episodes', clout: 3, chaos: 1 },
        { text: 'Start a city from scratch in the desert', end: 'vc-desert-city', chaos: 2, money: -1 },
        { text: 'Found a startup to prove you still can', lane: 'founder', clout: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Your fund\'s returns are... fine. Your hair is less fine. A biohacker offers a "longevity protocol."',
      options: [
        { text: 'Invest in it AND take it', money: 1, chaos: 2 },
        { text: 'Raise a "generalist" Fund V anyway', money: 2, clout: 1 },
        { text: 'Become a cold-plunge evangelist', clout: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'An SEC investigator wants to discuss Fund III\'s "creative" marks. She has a binder. The binder has tabs.',
      options: [
        { text: 'Settle for less than one year of carry', money: 2, clout: -1 },
        { text: 'Explain "vibes-based valuation" under oath', end: 'vc-subpoena', clout: 1, chaos: 1 },
        { text: 'Move offshore and launch a DAO', lane: 'crypto', chaos: 3 },
      ],
    },
    {
      prompt: 'Dex, now 45, pitches startup #19: an AI that pitches VCs. It pitches you better than Dex ever has.',
      options: [
        { text: 'Back the AI, ghost Dex', lane: 'ai', money: 2, chaos: 1 },
        { text: 'Back Dex one last time, for the juice box', clout: 2, chaos: 1 },
        { text: 'Have the AI pitch your own LPs for Fund VI', money: 3 },
      ],
    },
  ],
  // Stage 9: age 60, Legacy
  [
    {
      prompt: 'Your grandkid asks what you did for a living. You explain "carry." They ask if you carried anything heavy.',
      options: [
        { text: 'Teach them the power law at bedtime', clout: 2, chaos: 1 },
        { text: 'Give them a SAFE note for their birthday', money: 2, clout: 1 },
        { text: 'Admit it was mostly vibes and lunches', chaos: 2, clout: -1 },
      ],
    },
    {
      prompt: 'You are inducted into the VC Hall of Fame, which you founded. Time to give the keynote.',
      options: [
        { text: 'Read your best tweets aloud for an hour', clout: 3, chaos: 1 },
        { text: 'Announce one final mega-fund', money: 3, chaos: 1 },
        { text: 'Donate it all to a "founder wellness" trust', money: -2, clout: 3 },
      ],
    },
    {
      prompt: 'Uncle Marty turns 95 and finally claims his 10% of you. He still has the napkin. He had it laminated.',
      options: [
        { text: 'Pay him in Fund VII LP units', money: 2, chaos: 1 },
        { text: 'Name a fund after him: Marty Capital I', clout: 3 },
        { text: 'Challenge the napkin in court', chaos: 3, money: -1 },
      ],
    },
    {
      prompt: 'You and Thad, both 60, share a panel called "Is VC Dead?" You both say no. You are both lying.',
      options: [
        { text: 'Buy the conference mid-panel', money: 3 },
        { text: 'Announce your retirement for the applause', clout: 3 },
        { text: 'Push Thad off the stage. Gently.', chaos: 3, clout: 1, money: -1 },
      ],
    },
  ],
];
