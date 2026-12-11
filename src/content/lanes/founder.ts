import type { Scene } from '../types';

// Recurring cast:
// - Dev: your childhood best friend and long-suffering technical co-founder (later: pottery).
// - Tristan: your rival since the lemonade stand. Copies everything, including your typos.
// - Mom: your first investor ($5 for 2% of the lemonade stand). Never lets you forget it.

export const founder: Scene[][] = [
  // Stage 1: age 6, First computer
  [
    {
      prompt: 'You get your first computer. Instead of games, you open a spreadsheet titled "LEMONADE STAND TAM".',
      options: [
        { text: 'Pivot lemonade to a subscription model', money: 2, chaos: 1 },
        { text: 'Pitch Mom: $5 pre-seed for 2% of the stand', clout: 2, money: 1 },
        { text: 'Ask the computer what "blockchain" means', lane: 'crypto', chaos: 2, money: 1 },
      ],
    },
    {
      prompt: 'Your teacher asks what you want to be. You say "CEO." She asks of what. You say "it\'s still in stealth."',
      options: [
        { text: 'Make your crayons sign NDAs', clout: 2, chaos: 1 },
        { text: 'Hire your little brother as unpaid intern', money: 2, chaos: 1 },
        { text: 'Finger-paint a hockey-stick graph on the wall', chaos: 3, clout: -1 },
      ],
    },
    {
      prompt: 'Dev, the kid next door, can make a cat dance in Scratch. You can\'t code, but you know the words "technical co-founder."',
      options: [
        { text: 'Offer Dev 10% and a juice box', money: 2, clout: 1 },
        { text: 'Announce the partnership at show-and-tell', clout: 2, chaos: 1 },
        { text: 'Ask the class tablet to code it for you', lane: 'ai', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Tristan from the next desk opens a lemonade stand across the street. Same recipe. Same typo on the sign: "LEMONAID".',
      options: [
        { text: 'Sell him your stand for his rarest trading cards', money: 3, clout: -1 },
        { text: 'Tell the whole class his lemonade is "legacy"', clout: 2, chaos: 1 },
        { text: 'Undercut him: free lemonade, forever', chaos: 3, money: -1 },
      ],
    },
  ],
  // Stage 2: age 14, Teen hustle
  [
    {
      prompt: 'You run a homework-answers app out of your locker. 400 users. Zero revenue. The principal wants a meeting.',
      options: [
        { text: 'Call it a "board meeting" and bring slides', clout: 2, chaos: 1 },
        { text: 'Add a paywall during finals week', money: 3, chaos: 1 },
        { text: 'Retrain it to write everyone\'s essays', lane: 'ai', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'You resell limited-edition sneakers from your bedroom. Your mom calls it a mess. You call it "inventory."',
      options: [
        { text: 'Build a bot to win every drop', money: 2, chaos: 1 },
        { text: 'Launch a "sneaker DAO" at lunch', lane: 'crypto', clout: 1, chaos: 2 },
        { text: 'Write a LinkedIn post: "What sneakers taught me"', clout: 3 },
      ],
    },
    {
      prompt: 'Mom, your first investor ($5, lemonade era), demands a quarterly update. You are grounded until you send one.',
      options: [
        { text: 'Pitch her a bridge round against your allowance', money: 3, clout: -1 },
        { text: 'Send a deck with a "Mom-market fit" slide', clout: 2, money: 1 },
        { text: 'Reply "we\'re pre-revenue, post-chores"', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'At your first hackathon, Dev builds a working app. Tristan wins with a slide deck. The judges never opened the app.',
      options: [
        { text: 'Sell Dev\'s app to the local pizzeria', money: 2, chaos: 1 },
        { text: 'Learn the real lesson: make better slides', clout: 3, money: -1 },
        { text: 'Accuse Tristan of fraud in the group chat', chaos: 3, clout: -1 },
      ],
    },
  ],
  // Stage 3: age 18, College?
  [
    {
      prompt: 'You get into a fancy university. Day one, you realize lectures are just unpaid customer discovery.',
      options: [
        { text: 'Drop out. Legends drop out.', chaos: 2, clout: 2 },
        { text: 'Stay, but resell the dorm WiFi', money: 2, chaos: 1 },
        { text: 'Take a CS degree and a Big Tech internship', lane: 'faang', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Your new roommate is Tristan, your rival since the lemonade wars. He has an app idea. So do you. The dorm is now two startups.',
      options: [
        { text: 'Merge and call it a strategic acquisition', money: 2, clout: 1 },
        { text: 'Poach his users with free pizza', clout: 3, money: -1 },
        { text: 'Move into the hacker house instead', chaos: 3 },
      ],
    },
    {
      prompt: 'Dev gets a full scholarship. You get a gap year you call a "pre-seed sabbatical." He asks if he should go.',
      options: [
        { text: 'Let him go, but make him sign a 4-year vest', money: 2, chaos: 1 },
        { text: 'Tell him to drop out and build with you', chaos: 2, clout: 1 },
        { text: 'Go together, run the campus VC club', lane: 'vc', clout: 2, money: 1 },
      ],
    },
    {
      prompt: 'A billionaire\'s fellowship pays $100k to skip college. The form asks: "What do you believe that no one else does?"',
      options: [
        { text: '"That college is a scam." Take the $100k.', money: 3, chaos: 1 },
        { text: '"That I\'m the next big thing." Go viral.', clout: 2, chaos: 1 },
        { text: '"I can\'t say. We\'re in stealth."', end: 'founder-stealth', clout: 1, chaos: 1 },
      ],
    },
  ],
  // Stage 4: age 22, First job
  [
    {
      prompt: 'You get into the Accelerator. Demo Day is in 12 weeks. Your product is currently a Figma file and a vibe.',
      options: [
        { text: 'Pivot weekly until something sticks', chaos: 3 },
        { text: 'Sleep under your desk, ship daily', money: 2, clout: 1 },
        { text: 'Just add "AI" to the name', clout: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Your startup has 3 employees, a ping-pong table, and a mission statement longer than your codebase.',
      options: [
        { text: 'Rename yourself "Chief Visionary Officer"', clout: 2, chaos: 1 },
        { text: 'Raise a friends-and-family round (Mom, again)', money: 3, clout: -1 },
        { text: 'Rebrand the ping-pong table as a wellness program', lane: 'wellness', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Big Tech offers you $210k to "work on Search." Dev already took his offer. Your startup has $340 in the bank.',
      options: [
        { text: 'Take it. Call it "a tour of duty."', lane: 'faang', money: 3, chaos: -1 },
        { text: 'Decline in a viral LinkedIn post', clout: 3, money: -1 },
        { text: 'Go into stealth mode. Indefinitely.', end: 'founder-stealth', chaos: 1, money: 1 },
      ],
    },
    {
      prompt: 'Tristan just raised $4M for the exact app you pitched him at a party. A tech blog calls him "a visionary."',
      options: [
        { text: 'Raise $5M out of spite for the same app', money: 3, chaos: 1 },
        { text: 'Publish a Medium essay: "Ideas are worthless"', clout: 2, chaos: 1 },
        { text: 'Invest in him. If you can\'t beat him, own him.', lane: 'vc', money: 2, clout: 1 },
      ],
    },
  ],
  // Stage 5: age 26, The big bet
  [
    {
      prompt: 'Your app is "Uber for X." You still haven\'t decided what X is. Investors say that\'s "optionality."',
      options: [
        { text: 'X is dogs. Commit to dogs.', money: 2, clout: 1 },
        { text: 'X is everything. Become a super-app.', chaos: 3, clout: 1 },
        { text: 'Rebrand it as a wellness platform', lane: 'wellness', clout: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Tristan launches the exact same product. His landing page even copied your typo.',
      options: [
        { text: 'Subtweet him into oblivion', clout: 2, chaos: 2 },
        { text: 'Out-ship him with a 3-day hackathon', money: 2, clout: 1 },
        { text: 'Cut prices to zero and pray', chaos: 3, money: -1 },
      ],
    },
    {
      prompt: 'Dev, your co-founder, wants to rewrite everything in Rust. It will take 9 months. Your runway is 6.',
      options: [
        { text: 'Freeze the code, sell the roadmap to enterprises', money: 3, clout: -1 },
        { text: 'Announce the rewrite as a "major launch"', clout: 2, chaos: 1 },
        { text: 'Pivot to AI while he\'s not looking', lane: 'ai', chaos: 2, money: 1 },
      ],
    },
    {
      prompt: 'Mom offers to remortgage the house to fund your seed round. Dad points out the garage is "already a startup."',
      options: [
        { text: 'Take the house money. All in.', money: 3, chaos: 2 },
        { text: 'Decline nobly, then talk about it on a podcast', clout: 3, money: -1 },
        { text: 'Move into the garage. Ship from the garage.', chaos: 2, clout: 1 },
      ],
    },
  ],
  // Stage 6: age 30, Raise or crash
  [
    {
      prompt: 'Your Series A pitch is tomorrow. Runway: 3 weeks. Dev, your co-founder, just discovered pottery.',
      options: [
        { text: 'Pitch solo with twice the confidence', money: 2, clout: 1 },
        { text: 'Fake the demo. Dev\'s mug is "the hardware."', end: 'founder-indicted', chaos: 2, money: 1 },
        { text: 'Join Dev. Pivot to $400 artisanal mugs.', lane: 'wellness', clout: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Burn rate: fire emoji. Revenue: vibes. A VC offers a term sheet with a 3x liquidation preference.',
      options: [
        { text: 'Sign it. Money is money.', money: 3, chaos: 1 },
        { text: 'Bootstrap with grit and instant noodles', clout: 3, money: -1 },
        { text: 'Switch sides. Become the VC.', lane: 'vc', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Tristan\'s startup just imploded. His engineers, his office, and his monogrammed fleece vests are all available.',
      options: [
        { text: 'Hire his whole team at a discount', money: 2, chaos: 1 },
        { text: 'Post a gracious thread. Be insufferably classy.', clout: 3, money: -1 },
        { text: 'Buy his office, rename each room after his bugs', chaos: 3, clout: 1 },
      ],
    },
    {
      prompt: 'The market crashes. Your $400M valuation is now "a conversation." Your board suggests "creative options."',
      options: [
        { text: 'Cut 40% of staff via a Loom from your car', money: 3, clout: -1 },
        { text: 'Pivot to blockchain. Again. Somehow.', lane: 'crypto', chaos: 2, money: 1 },
        { text: 'Run the company from a Bali beach hut', end: 'founder-bali', chaos: 2, clout: 1 },
      ],
    },
  ],
  // Stage 7: age 35, The exit
  [
    {
      prompt: 'Big Tech wants to acquire you. The offer is great. The fine print says your product gets "sunset" Monday.',
      options: [
        { text: 'Sell, then join them for the free snacks', end: 'founder-acquihired', money: 2 },
        { text: 'Hold out for a better offer', chaos: 3, money: 1 },
        { text: 'IPO instead, ring that bell', clout: 3, money: 1 },
      ],
    },
    {
      prompt: 'Your startup finally exits. Your shares are worth exactly enough to buy one very nice e-bike.',
      options: [
        { text: 'Write a 47-tweet thread on "lessons"', clout: 3 },
        { text: 'Immediately start startup #2', chaos: 3, money: -1 },
        { text: 'Join Big Tech as "Director of Innovation"', lane: 'faang', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'An AI lab wants to buy you for your training data. Your data is 40,000 dog photos and a Slack channel called #vibes.',
      options: [
        { text: 'Sell. Your dogs are now a foundation model.', money: 3 },
        { text: 'Join the lab as "Head of Dog Alignment"', lane: 'ai', clout: 2, money: 1 },
        { text: 'Counter-offer: you buy them', chaos: 3, clout: 1 },
      ],
    },
    {
      prompt: 'The IPO roadshow starts tomorrow. Mom, your first investor, wants her 2% stake in cash, in an envelope, tonight.',
      options: [
        { text: 'Offer her shares instead. Lock-up: 180 days.', money: 3, chaos: -1 },
        { text: 'Pay her in cash, plus 30 years of interest', clout: 3, money: -1 },
        { text: 'Hand her the mic on the investor call', chaos: 3, clout: 1 },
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
        { text: 'Quit it all for breathwork retreats', lane: 'wellness', clout: 2, chaos: -1 },
      ],
    },
    {
      prompt: 'Your 20-something employees call you "boomer." You are not a boomer. You still say "synergy" unironically.',
      options: [
        { text: 'Learn their slang, use it in all-hands', chaos: 3, clout: -1 },
        { text: 'Buy a vintage sports car, as one does', clout: 3, money: -2 },
        { text: 'Mentor them for equity. You\'re an angel now.', lane: 'vc', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Tristan is back. New startup, same typo. Your old investors are taking his calls, not yours.',
      options: [
        { text: 'Invest in him anonymously. Hedge your nemesis.', money: 3, clout: -1 },
        { text: 'Leak his deck. Annotate the typos in red.', chaos: 3, clout: 1 },
        { text: 'Challenge him to a livestreamed cage match', clout: 3, chaos: 1 },
      ],
    },
    {
      prompt: 'Dev sends a photo from his pottery studio in Ubud. He looks 10 years younger. You haven\'t slept since the Series C.',
      options: [
        { text: 'Buy his studio. Make it a portfolio company.', money: 2, chaos: 1 },
        { text: 'Post it: "So proud of my co-founder"', clout: 3, money: -1 },
        { text: 'Fly to Bali. "Run things remotely."', end: 'founder-bali', chaos: 2, clout: 1 },
      ],
    },
  ],
  // Stage 9: age 60, Legacy
  [
    {
      prompt: 'A university offers to name a building after you. A startup offers to name a feature after you.',
      options: [
        { text: 'Take the building. Brick is forever.', clout: 3, money: -1 },
        { text: 'Sell the naming rights to both. Twice.', money: 3, clout: -1 },
        { text: 'Found one last startup "for the culture"', chaos: 3, money: 1 },
      ],
    },
    {
      prompt: 'You write your memoir. Your editor says "Disrupt Yourself: Volume 3" might be too many volumes.',
      options: [
        { text: 'Publish it as a 400-tweet thread', clout: 3, chaos: 1 },
        { text: 'Turn it into a $2,000 masterclass', money: 3 },
        { text: 'Retire to a vineyard. Pivot it to wine-as-a-service.', chaos: 3, money: -1 },
      ],
    },
    {
      prompt: 'You and Tristan, both 60, are keynoting the same conference. Same slot. Same slides. Same typo.',
      options: [
        { text: 'Bury the hatchet on stage. Standing ovation.', clout: 3 },
        { text: 'Sell him your slot for a small fortune', money: 3, clout: -1 },
        { text: 'Buy the conference. Cancel his slot.', chaos: 3, money: -1 },
      ],
    },
    {
      prompt: 'Mom turns 88. Her 2% from the lemonade round is worth $40M. She wants to start a company. She needs a "Dev."',
      options: [
        { text: 'Buy back her 2% at a "family discount"', money: 3, clout: -1 },
        { text: 'Lead her pre-seed. $5, for old times\' sake.', clout: 3 },
        { text: 'Be her technical co-founder. Learn to code.', chaos: 3, clout: 1 },
      ],
    },
  ],
];
