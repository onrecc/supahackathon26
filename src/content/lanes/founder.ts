import type { Scene } from '../types';

export const founder: Scene[][] = [
  // Stage 1: age 6, First computer
  [
    {
      prompt: 'You get your first computer. Instead of games, you open a spreadsheet titled "LEMONADE STAND TAM".',
      options: [
        { text: 'Pivot lemonade to a subscription model', money: 2, chaos: 1 },
        { text: 'Pitch your parents for a $5 pre-seed', money: 1, clout: 1 },
        { text: 'Ask the computer what "blockchain" means', chaos: 2 },
      ],
    },
    {
      prompt: 'Your teacher asks what you want to be. You say "CEO." She asks of what. You say "it\'s still in stealth."',
      options: [
        { text: 'Make your crayons sign NDAs', clout: 2, chaos: 1 },
        { text: 'Hire your little brother as unpaid intern', money: 1, chaos: 2 },
        { text: 'Draw a hockey-stick graph in finger paint', clout: 2 },
      ],
    },
  ],
  // Stage 2: age 14, Teen hustle
  [
    {
      prompt: 'You run a homework-answers app out of your locker. 400 users. Zero revenue. The principal wants a meeting.',
      options: [
        { text: 'Call it a "board meeting" and bring slides', clout: 2, chaos: 1 },
        { text: 'Add a paywall during finals week', money: 3, chaos: 2 },
        { text: 'Retrain it to write essays for you', lane: 'ai', chaos: 2 },
      ],
    },
    {
      prompt: 'You resell limited-edition sneakers from your bedroom. Your mom calls it a mess. You call it "inventory."',
      options: [
        { text: 'Build a bot to win every drop', money: 2, chaos: 1 },
        { text: 'Launch a "sneaker DAO" at lunch', lane: 'crypto', clout: 1, chaos: 2 },
        { text: 'Write a LinkedIn post: "What sneakers taught me"', clout: 2 },
      ],
    },
  ],
  // Stage 3: age 18, College?
  [
    {
      prompt: 'You get into a fancy university. Day one, you realize lectures are just unpaid customer discovery.',
      options: [
        { text: 'Drop out. Legends drop out.', clout: 2, chaos: 2 },
        { text: 'Stay, but only for the dorm WiFi', money: 1, chaos: 1 },
        { text: 'Take a CS degree and a Big Tech internship', lane: 'faang', money: 2 },
      ],
    },
    {
      prompt: 'Your roommate has an idea for an app. You have an idea for an app. The dorm is now two competing startups.',
      options: [
        { text: 'Merge and call it a strategic acquisition', clout: 2, money: 1 },
        { text: 'Poach his users with free pizza', money: -1, clout: 2 },
        { text: 'Move into the hacker house instead', chaos: 3 },
      ],
    },
  ],
  // Stage 4: age 22, First job
  [
    {
      prompt: 'You get into the Accelerator. Demo Day is in 12 weeks. Your product is currently a Figma file and a vibe.',
      options: [
        { text: 'Pivot weekly until something sticks', chaos: 3 },
        { text: 'Sleep under your desk, ship daily', money: 1, clout: 2 },
        { text: 'Just add "AI" to the name', clout: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Your startup has 3 employees, a ping-pong table, and a mission statement longer than your codebase.',
      options: [
        { text: 'Rename yourself "Chief Visionary Officer"', clout: 2, chaos: 1 },
        { text: 'Raise a friends-and-family round', money: 2, chaos: 1 },
        { text: 'Actually talk to a customer, for once', money: 2, clout: -1 },
      ],
    },
  ],
  // Stage 5: age 26, The big bet
  [
    {
      prompt: 'Your app is "Uber for X." You still haven\'t decided what X is. Investors say that\'s "optionality."',
      options: [
        { text: 'X is dogs. Commit to dogs.', money: 2, clout: 1 },
        { text: 'X is everything. Become a super-app.', clout: 2, chaos: 3 },
        { text: 'Rebrand it as a wellness platform', lane: 'wellness', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'A competitor launches the exact same product. Their landing page even copied your typo.',
      options: [
        { text: 'Subtweet them into oblivion', clout: 2, chaos: 2 },
        { text: 'Out-ship them with a 3-day hackathon', money: 2, clout: 1 },
        { text: 'Cut prices to zero and pray', money: -2, chaos: 3 },
      ],
    },
  ],
  // Stage 6: age 30, Raise or crash
  [
    {
      prompt: 'Your Series A pitch is tomorrow. Your runway is 3 weeks. Your co-founder just discovered pottery.',
      options: [
        { text: 'Pitch solo with twice the confidence', money: 3, chaos: 1 },
        { text: 'Present the "path to profitability" slide', money: 2, clout: -1 },
        { text: 'Run the company from a Bali beach hut', end: 'burnout-bali', chaos: 3 },
      ],
    },
    {
      prompt: 'Burn rate: fire emoji. Revenue: vibes. A VC offers a term sheet with a 3x liquidation preference.',
      options: [
        { text: 'Sign it. Money is money.', money: 3, chaos: 2 },
        { text: 'Bootstrap with grit and instant noodles', money: -1, clout: 2 },
        { text: 'Switch sides and become an investor', lane: 'vc', money: 1, clout: 1 },
      ],
    },
  ],
  // Stage 7: age 35, The exit
  [
    {
      prompt: 'Big Tech wants to acquire you. The offer is great. The fine print says your product gets "sunset" Monday.',
      options: [
        { text: 'Sell, then join them for the free snacks', end: 'acquihired-into-oblivion', money: 3 },
        { text: 'Hold out for a better offer', money: 1, chaos: 2 },
        { text: 'IPO instead, ring that bell', money: 2, clout: 3 },
      ],
    },
    {
      prompt: 'Your startup finally exits. Your shares are worth exactly enough to buy one very nice e-bike.',
      options: [
        { text: 'Write a 47-tweet thread on "lessons"', clout: 3 },
        { text: 'Immediately start startup #2', money: 1, chaos: 2 },
        { text: 'Join Big Tech as "Director of Innovation"', money: 2, clout: 1 },
      ],
    },
  ],
  // Stage 8: age 45, Midlife arc
  [
    {
      prompt: 'You\'re a "serial founder" now. Your fourth startup is a smart water bottle that judges you.',
      options: [
        { text: 'Raise $50M on the founder premium', money: 3, chaos: 1 },
        { text: 'Launch a founder podcast nobody asked for', clout: 2, chaos: 1 },
        { text: 'Quit it all for breathwork retreats', lane: 'wellness', clout: 1, chaos: -1 },
      ],
    },
    {
      prompt: 'Your 20-something employees call you "boomer." You are not a boomer. You still say "synergy" unironically.',
      options: [
        { text: 'Learn their slang, use it in all-hands', clout: -1, chaos: 2 },
        { text: 'Buy a vintage sports car, as one does', money: -2, clout: 2 },
        { text: 'Mentor them, charge equity for it', money: 2, clout: 1 },
      ],
    },
  ],
  // Stage 9: age 60, Legacy
  [
    {
      prompt: 'A university offers to name a building after you. A startup offers to name a feature after you.',
      options: [
        { text: 'Take the building. Brick is forever.', clout: 3, money: -2 },
        { text: 'Take the feature. Software is eternal-ish.', clout: 2, chaos: 1 },
        { text: 'Found one last startup "for the culture"', money: 1, chaos: 3 },
      ],
    },
    {
      prompt: 'You write your memoir. Your editor says "Disrupt Yourself: Volume 3" might be too many volumes.',
      options: [
        { text: 'Publish it as a 400-tweet thread', clout: 3, chaos: 1 },
        { text: 'Turn it into a $2,000 masterclass', money: 3 },
        { text: 'Retire to a vineyard and pivot to wine', money: -1, chaos: -1 },
      ],
    },
  ],
];
