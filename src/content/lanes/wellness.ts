import type { Scene } from '../types';

export const wellness: Scene[][] = [
  // Stage 1 — age 6: First computer
  [
    {
      prompt: 'You get your first computer. Instead of games, you open a spreadsheet to track your naps.',
      options: [
        { text: 'Optimize nap time to 26 minutes exactly', clout: 1, chaos: -1 },
        { text: 'Demand blue-light glasses for screen time', clout: 2 },
        { text: 'Code a tiny game about a happy carrot', lane: 'founder', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Your parents serve chicken nuggets. You ask if the chickens were "pasture-raised and emotionally fulfilled".',
      options: [
        { text: 'Go on a juice-box-only cleanse', chaos: 2, clout: 1 },
        { text: 'Lead the class in morning stretches', clout: 2 },
        { text: 'Sell "organic" mud pies at recess', money: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 2 — age 14: Teen hustle
  [
    {
      prompt: 'You start a YouTube channel reviewing protein shakes. You are 14 and weigh 52 kilos.',
      options: [
        { text: 'Launch your own shake: "Teen Gains"', money: 2, chaos: 1 },
        { text: 'Film a 5am morning routine for the algorithm', clout: 2 },
        { text: 'Start a lifting crew with matching hoodies', clout: 1, money: -1 },
      ],
    },
    {
      prompt: 'You discover ice baths. Your parents discover their freezer is full of you-shaped ice trays.',
      options: [
        { text: 'Charge friends $5 for "cold exposure sessions"', money: 2, chaos: 1 },
        { text: 'Write a 40-tweet thread on dopamine', clout: 2, chaos: 1 },
        { text: 'Trade ice for crypto with a guy on Discord', lane: 'crypto', money: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 3 — age 18: College?
  [
    {
      prompt: 'College offers you a spot. You worry the dining hall food will ruin your carefully tuned gut microbiome.',
      options: [
        { text: 'Major in "Holistic Systems" (you invented it)', clout: 2, chaos: 1 },
        { text: 'Skip college for a 6-month silent retreat', chaos: 2, clout: 1 },
        { text: 'Study CS but meditate in every lecture', money: 1, clout: 1 },
      ],
    },
    {
      prompt: 'Your dorm smells like sage and cold brew. The RA asks you to stop chanting at 5am. You see a growth opportunity.',
      options: [
        { text: 'Start a campus breathwork club', clout: 2 },
        { text: 'Build an app that rates dorm sleep quality', lane: 'ai', money: 1, clout: 1 },
        { text: 'Sell bulletproof coffee from your window', money: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 4 — age 22: First job
  [
    {
      prompt: 'You land a job at a meditation app. Your title is "Chief Calm Officer". The Slack has 400 unread messages.',
      options: [
        { text: 'Mute everything and breathe', clout: 1, chaos: -1 },
        { text: 'Push for a premium tier: "Calm Pro Max"', money: 3 },
        { text: 'Quit to join big tech for the free kombucha', lane: 'faang', money: 2 },
      ],
    },
    {
      prompt: 'You start a podcast. Episode 1 is three hours on whether butter belongs in coffee. It gets 11 downloads.',
      options: [
        { text: 'Book a "longevity scientist" you met at a bar', clout: 2, chaos: 1 },
        { text: 'Add supplement ads with a discount code', money: 2 },
        { text: 'Record every episode in a sauna for authenticity', clout: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 5 — age 26: The big bet
  [
    {
      prompt: 'You quit your job to build "Plungr", an Uber for ice baths. Investors ask if people actually want this.',
      options: [
        { text: 'Raise a seed round on pure vibes', money: 3, chaos: 2 },
        { text: 'Bootstrap and plunge in every pitch meeting', clout: 2, chaos: 1 },
        { text: 'Pivot to "Plungr for dogs"', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'You announce a longevity protocol: 112 supplements daily, sleep in a cryo-tent, never feel joy before noon.',
      options: [
        { text: 'Publish your blood work on social media', clout: 3, chaos: 1 },
        { text: 'Sell the protocol as a $999 course', money: 3, clout: -1 },
        { text: 'Hire a full-time chef for your 6 broccoli meals', money: -2, clout: 1 },
      ],
    },
  ],
  // Stage 6 — age 30: Raise or crash
  [
    {
      prompt: 'Your wellness app is out of money. A VC says she loves your "energy" but wants to see "revenue".',
      options: [
        { text: 'Add a $40/mo subscription for "vibes"', money: 2, clout: -1 },
        { text: 'Join her fund as a partner instead', lane: 'vc', money: 2, clout: 1 },
        { text: 'Host a sound bath for the board', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'Your podcast hits #1 in Health. Guests now include a guy who only eats meat and a guy who only eats sunlight.',
      options: [
        { text: 'Sign a big streaming exclusive deal', money: 3, clout: 1 },
        { text: 'Launch a line of branded mushroom coffee', money: 2, chaos: 1 },
        { text: 'Go on a podcast tour of other podcasts', clout: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 7 — age 35: The exit
  [
    {
      prompt: 'A giant fitness company wants to buy your meditation app. Their CEO says "mindfulness" with air quotes.',
      options: [
        { text: 'Sell and immediately take a 6-month sabbatical', money: 3, chaos: -1 },
        { text: 'Hold out for a better deal while breathing slowly', money: 1, clout: 2 },
        { text: 'Sell, then start an AI coach that judges your sleep', lane: 'ai', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'You buy a ranch and turn it into a "founder recovery center". The guests mostly just want Wi-Fi.',
      options: [
        { text: 'Charge $20k a week and ban phones', money: 3, chaos: 1 },
        { text: 'Host an ayahuasca retreat (legally, in theory)', clout: 2, chaos: 3 },
        { text: 'Install the world\'s coldest plunge pool', clout: 2, money: -1 },
      ],
    },
  ],
  // Stage 8 — age 45: Midlife arc
  [
    {
      prompt: 'You claim your biological age is 24. Your knees are not on board. Your publicist wants a new stunt.',
      options: [
        { text: 'Release a documentary about your routine', clout: 3 },
        { text: 'Cold plunge for 72 hours on livestream', end: 'cold-plunge-forever', clout: 3, chaos: 3 },
        { text: 'Admit you just need more sleep', chaos: -2, clout: -1 },
      ],
    },
    {
      prompt: 'Your morning routine now takes 6 hours. You finish it at noon and immediately start the evening routine.',
      options: [
        { text: 'Cut it to 5 hours and 55 minutes', chaos: -1, clout: 1 },
        { text: 'License it to a tech giant as an employee perk', money: 3, clout: 1 },
        { text: 'Add microdosing "for productivity"', chaos: 2, clout: 1 },
      ],
    },
  ],
  // Stage 9 — age 60: Legacy
  [
    {
      prompt: 'You are 60 but your bio-tracker says 41. Your legacy needs a decision before your next red-light session.',
      options: [
        { text: 'Open-source your entire protocol', clout: 3 },
        { text: 'Write a bestselling book: "Never Not Thriving"', money: 3, clout: 1 },
        { text: 'Fund a lab to make you live to 200', money: -2, chaos: 2 },
      ],
    },
    {
      prompt: 'Your podcast hits episode 3,000. Your grandkids ask if you have ever had a dessert. You hesitate.',
      options: [
        { text: 'Eat one cookie live on air', clout: 2, chaos: 1 },
        { text: 'Hand the mic to a younger, more jacked host', clout: 1, money: 2 },
        { text: 'Record a final 9-hour episode on gratitude', clout: 2, chaos: -1 },
      ],
    },
  ],
];
