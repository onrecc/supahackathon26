import type { Scene } from '../types';

export const vc: Scene[][] = [
  // Stage 1: age 6, First computer
  [
    {
      prompt: 'You get your first computer. You don\'t play games. You lend classmates your mouse for 20% of their snacks.',
      options: [
        { text: 'Charge 2% management fee on crayons', money: 2, clout: 1 },
        { text: 'Take 20% carry on their Pokemon cards', money: 3, chaos: 1 },
        { text: 'Just play the dinosaur game like a normie', chaos: -1, clout: -1 },
      ],
    },
    {
      prompt: 'Two kids at recess are building a sandcastle. You offer them a juice box for 10% of the castle.',
      options: [
        { text: 'Demand a board seat on the castle', clout: 2, chaos: 1 },
        { text: 'Fund the rival castle too, just in case', money: 2, chaos: 1 },
        { text: 'Build your own castle instead', lane: 'founder', clout: 1, chaos: 1 },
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
        { text: 'Put your allowance into a dog-themed coin', lane: 'crypto', money: 1, chaos: 3 },
      ],
    },
    {
      prompt: 'You post your first "hot take" online. It\'s about lemonade stand unit economics. It gets 3 likes.',
      options: [
        { text: 'Reply-guy every founder until they notice', clout: 2, chaos: 1 },
        { text: 'Start a thread: "Why I\'m bearish on recess"', clout: 2, chaos: 2 },
        { text: 'Invest your birthday money in a classmate', money: 2 },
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
        { text: 'Join the AI research lab for the vibes', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'You skip college to "learn from the market." The market says you need a podcast.',
      options: [
        { text: 'Launch "Seed Thoughts" with two listeners', clout: 2, chaos: 1 },
        { text: 'Intern at a fund, fetch oat-milk lattes', money: 1, clout: 1 },
        { text: 'Cold-DM 500 founders asking for allocation', clout: 1, chaos: 3 },
      ],
    },
  ],
  // Stage 4: age 22, First job
  [
    {
      prompt: 'You land an analyst job at a top fund. Your job: build spreadsheets that justify decisions already made.',
      options: [
        { text: 'Invent a framework, name it after yourself', clout: 3 },
        { text: 'Source a deal in a hot tub at a conference', money: 2, chaos: 2 },
        { text: 'Quit to join Big Tech for the stock', lane: 'faang', money: 2 },
      ],
    },
    {
      prompt: 'Your first board meeting. Everyone uses "flywheel" as a verb. You nod, take notes, and understand nothing.',
      options: [
        { text: 'Ask "but how does it scale?" every 5 min', clout: 2, chaos: 1 },
        { text: 'Tweet a picture of your vest', clout: 2 },
        { text: 'Quietly buy secondary shares', money: 3, chaos: 1 },
      ],
    },
  ],
  // Stage 5: age 26, The big bet
  [
    {
      prompt: 'You raise your own micro-fund. Your LPs are your dentist, your uncle, and a guy you met at a juice bar.',
      options: [
        { text: 'Go all in on one charismatic founder', money: 3, chaos: 2 },
        { text: 'Spray and pray across 80 startups', money: 1, chaos: 2 },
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
  ],
  // Stage 6: age 30, Raise or crash
  [
    {
      prompt: 'The market crashes. Your portfolio is 40 companies and 39 "strategic pivots." The LPs want a call.',
      options: [
        { text: 'Mark everything up anyway', money: 2, chaos: 3 },
        { text: 'Tell founders to "cut burn" via a thread', clout: 2, chaos: 1 },
        { text: 'Retreat to a silent meditation ranch', lane: 'wellness', chaos: -2, clout: 1 },
      ],
    },
    {
      prompt: 'Fund II is oversubscribed. You have more money than ideas. A guy pitches "the Uber of laundry, but crypto."',
      options: [
        { text: 'Wire $20M before he finishes the sentence', end: 'lp-revolt', money: -2, chaos: 3 },
        { text: 'Hire a "Head of Platform" to do vibes', clout: 2, money: -1 },
        { text: 'Go ape into tokens as an "early thesis"', money: 2, chaos: 2 },
      ],
    },
  ],
  // Stage 7: age 35, The exit
  [
    {
      prompt: 'Your best portfolio company IPOs. You did nothing except send one email. You take full credit.',
      options: [
        { text: 'Post "proud to have backed them since day 1"', clout: 3 },
        { text: 'Sell at the open, buy a ranch', money: 3, chaos: 1 },
        { text: 'Raise Fund III, 10x bigger', money: 2, chaos: 2 },
      ],
    },
    {
      prompt: 'Your portfolio gets acquired by Big Tech. The press calls it "a win." Your returns call it "a tie."',
      options: [
        { text: 'Write a 3,000-word essay on why it\'s a win', clout: 2, chaos: 1 },
        { text: 'Take a board seat at the acquirer', money: 2, clout: 1 },
        { text: 'Retire at 35, become a full-time poster', clout: 2, chaos: 2 },
      ],
    },
  ],
  // Stage 8: age 45, Midlife arc
  [
    {
      prompt: 'You are now a "thought leader." You have 400k followers and thoughts on cities, nutrition, and the Roman Empire.',
      options: [
        { text: 'Launch a podcast with 4-hour episodes', clout: 3, chaos: 1 },
        { text: 'Start a city from scratch in the desert', money: -2, chaos: 3 },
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
  ],
  // Stage 9: age 60, Legacy
  [
    {
      prompt: 'Your grandkid asks what you did for a living. You explain "carry." They ask if you carried anything heavy.',
      options: [
        { text: 'Teach them the power law at bedtime', clout: 2, chaos: 1 },
        { text: 'Give them a SAFE note for their birthday', money: 1, clout: 2 },
        { text: 'Admit it was mostly vibes and lunches', clout: -1, chaos: -1 },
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
  ],
];
