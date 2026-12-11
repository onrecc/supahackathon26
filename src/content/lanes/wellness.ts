import type { Scene } from '../types';

// Recurring cast:
// - Moonbeam: your mom (born Linda). Crystal-healing realtor, MLM veteran, eventually a better influencer than you.
// - Bodhi (formerly Brad): your rival since first grade. Always one supplement, one follower, one plunge degree ahead.
// - Dr. Sven: "longevity scientist" you met at a bar. Not, technically, a doctor. Co-founder, liability, constant.

export const wellness: Scene[][] = [
  // Stage 1 — age 6: First computer
  [
    {
      prompt: 'You get your first computer. Instead of games, you open a spreadsheet to track your naps.',
      options: [
        { text: 'Optimize nap time to exactly 26 minutes', clout: 2, chaos: -1, money: 1 },
        { text: 'Bill Mom for blue-light glasses consulting', money: 2, clout: 1 },
        { text: 'Code a tiny game about a happy carrot', lane: 'founder', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Your parents serve chicken nuggets. You ask if the chickens were "pasture-raised and emotionally fulfilled".',
      options: [
        { text: 'Go on a juice-box-only cleanse', chaos: 2, clout: 1 },
        { text: 'Lead the class in morning stretches', clout: 2, money: 1 },
        { text: 'Sell "organic" mud pies at recess', money: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Your mom Linda renames herself Moonbeam and gives you a tablet loaded only with whale sounds. No games. Just whales.',
      options: [
        { text: 'Sell the whale sounds as a $0.99 sleep app', money: 2, clout: 1 },
        { text: 'Lead a whale meditation at show-and-tell', clout: 2, chaos: 1 },
        { text: 'Hum along until the whales hum back', chaos: 3, clout: -1, money: 1 },
      ],
    },
    {
      prompt: 'A kid named Brad brings a standing desk to first grade. He says you have "low energy". A rivalry is born.',
      options: [
        { text: 'Sell Brad your juice box at 400% markup', money: 3, clout: -1 },
        { text: 'Get the whole class doing desk yoga', clout: 2, chaos: 1 },
        { text: 'Buy 20% of Brad\'s lemonade stand for Goldfish', lane: 'vc', money: 1, chaos: 1, clout: 1 },
      ],
    },
  ],
  // Stage 2 — age 14: Teen hustle
  [
    {
      prompt: 'You start a YouTube channel reviewing protein shakes. You are 14 and weigh 52 kilos.',
      options: [
        { text: 'Launch your own shake: "Teen Gains"', money: 2, chaos: 1 },
        { text: 'Film a 5am morning routine for the algorithm', clout: 3, money: -1 },
        { text: 'Drink nine shakes in one take for the views', chaos: 3, clout: 1, money: -1 },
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
    {
      prompt: 'Brad is now "Bodhi". He has 30k followers for drinking raw milk on a skateboard. Moonbeam says he is "very grounded".',
      options: [
        { text: 'Sell electrolyte gummies out of your locker', money: 3, chaos: -1 },
        { text: 'Challenge Bodhi to a public plank-off', clout: 2, chaos: 1 },
        { text: 'Drink raw oat milk on a unicycle. Bigger.', chaos: 3, clout: 1, money: -1 },
      ],
    },
    {
      prompt: 'Moonbeam starts an essential-oils MLM and makes you her first downline. Your quota is 40 bottles by Friday.',
      options: [
        { text: 'Hit quota by selling to every teacher', money: 3, clout: -1 },
        { text: 'Post a viral exposé of your own mom\'s MLM', clout: 3, chaos: 1, money: -1 },
        { text: 'Build a chatbot that spams oil links for you', lane: 'ai', money: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 3 — age 18: College?
  [
    {
      prompt: 'College offers you a spot. You worry the dining hall food will ruin your carefully tuned gut microbiome.',
      options: [
        { text: 'Major in "Holistic Systems" (you invented it)', clout: 2, chaos: 1 },
        { text: 'Skip college for a silent retreat. Indefinitely.', end: 'wellness-silent-retreat', clout: 1, chaos: 1 },
        { text: 'Study CS but meditate in every lecture', money: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Your dorm smells like sage and cold brew. The RA asks you to stop chanting at 5am. You see a growth opportunity.',
      options: [
        { text: 'Start a campus breathwork club', clout: 2, chaos: 1 },
        { text: 'Build an app that rates dorm sleep quality', lane: 'ai', money: 1, clout: 1 },
        { text: 'Sell bulletproof coffee from your window', money: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Bodhi gets into Stanford on a "breathwork scholarship". Moonbeam asks, gently, why you can\'t be more like Bodhi.',
      options: [
        { text: 'Skip college. Moonbeam co-signs a smoothie truck.', money: 3, chaos: 1, clout: -1 },
        { text: 'Get in too, purely to haunt him', clout: 2, money: 1 },
        { text: 'Infiltrate his breathwork club. Hyperventilate it.', chaos: 3, clout: 1, money: -1 },
      ],
    },
    {
      prompt: 'A man called Dr. Sven offers you a gap year at his "longevity lab". It is a yurt. He is not, technically, a doctor.',
      options: [
        { text: 'Intern for him, paid in kombucha', clout: 2, chaos: 1, money: -1 },
        { text: 'Fact-check his PhD. Trade silence for equity.', money: 2, chaos: 2, clout: -1 },
        { text: 'Help him tokenize the yurt', lane: 'crypto', money: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 4 — age 22: First job
  [
    {
      prompt: 'You land a job at a meditation app. Your title is "Chief Calm Officer". The Slack has 400 unread messages.',
      options: [
        { text: 'Reply-all with a guided breathing GIF', clout: 2, chaos: 2 },
        { text: 'Push for a premium tier: "Calm Pro Max"', money: 3 },
        { text: 'Quit to join big tech for the free kombucha', lane: 'faang', money: 2 },
      ],
    },
    {
      prompt: 'You start a podcast. Episode 1 is three hours on whether butter belongs in coffee. It gets 11 downloads.',
      options: [
        { text: 'Book Dr. Sven, a "longevity scientist" from a bar', clout: 2, chaos: 1 },
        { text: 'Add supplement ads with a discount code', money: 3, clout: -1 },
        { text: 'Record every episode in a sauna for authenticity', clout: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Bodhi\'s startup sells a $90 "hydration ring". He offers you a job. Your title would be "Bodhi\'s Assistant (Vibes)".',
      options: [
        { text: 'Take it and quietly copy everything', money: 2, chaos: 1 },
        { text: 'Decline on camera. The reply video goes viral.', clout: 3, money: -1 },
        { text: 'Accept, then quit in 3 days to build a rival', lane: 'founder', chaos: 2, money: 1 },
      ],
    },
    {
      prompt: 'First job: front desk at a $400 "digital detox" retreat. Guests hide phones in their socks. Your manager hasn\'t spoken since 2019.',
      options: [
        { text: 'Confiscate phones and resell the chargers', money: 2, chaos: 1 },
        { text: 'Livestream the detox from a hidden phone', clout: 3, chaos: 1, money: -1 },
        { text: 'Take a vow of silence and never clock out', end: 'wellness-silent-retreat', clout: 1, chaos: 1 },
      ],
    },
  ],
  // Stage 5 — age 26: The big bet
  [
    {
      prompt: 'You quit your job to build "Plungr", an Uber for ice baths. Investors ask if people actually want this.',
      options: [
        { text: 'Raise a seed round on pure vibes', money: 3, chaos: 1 },
        { text: 'Bootstrap and plunge in every pitch meeting', clout: 2, chaos: 1 },
        { text: 'Pivot to "Plungr for dogs"', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'You announce a longevity protocol: 112 supplements daily, sleep in a cryo-tent, never feel joy before noon.',
      options: [
        { text: 'Publish your blood work on social media', clout: 3, chaos: 1 },
        { text: 'Sell the protocol as a $999 course', money: 3, clout: -1 },
        { text: 'Put the protocol on-chain as "ProtocolDAO"', lane: 'crypto', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Dr. Sven wants to co-found Sven Labs: $600 at-home blood tests. The device mostly just makes you bleed. He needs an answer today.',
      options: [
        { text: 'Co-found it. Raise $20M off one demo.', money: 3, chaos: 1, clout: -1 },
        { text: 'Pass and post a thread on why it\'s a scam', clout: 3, money: -1 },
        { text: 'Sign everything without reading. Sven hugs you.', chaos: 3, money: 1, clout: -1 },
      ],
    },
    {
      prompt: 'Bodhi announces the world\'s coldest plunge: -4°C. You can beat it by Friday if you skip the safety review.',
      options: [
        { text: 'Build a colder tub and sell 9,000 of them', money: 3, chaos: 1, clout: -1 },
        { text: 'Beat his record live. Skip the safety review.', end: 'wellness-cold-plunge', clout: 1, chaos: 1 },
        { text: 'Let him win. Join a fund that invests in plunges.', lane: 'vc', money: 2, clout: 1 },
      ],
    },
  ],
  // Stage 6 — age 30: Raise or crash
  [
    {
      prompt: 'Your wellness app is out of money. A VC says she loves your "energy" but wants to see "revenue".',
      options: [
        { text: 'Add a $40/mo subscription for "vibes"', money: 3, clout: -1 },
        { text: 'Join her fund as a partner instead', lane: 'vc', money: 2, clout: 1 },
        { text: 'Host a sound bath for the board. Gongs only.', clout: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Your podcast hits #1 in Health. Guests now include a guy who only eats meat and a guy who only eats sunlight.',
      options: [
        { text: 'Sign a big streaming exclusive deal', money: 3 },
        { text: 'Go on a podcast tour of other podcasts', clout: 2, chaos: 1 },
        { text: 'Launch $SHROOM, a mushroom-coffee memecoin', lane: 'crypto', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Sven Labs is out of runway. Dr. Sven pitches a pivot: "premium plasma" from 19-year-old interns. He says it\'s basically a smoothie.',
      options: [
        { text: 'Pivot to enterprise SaaS. Blood is a feature.', lane: 'founder', money: 2, clout: 1 },
        { text: 'Fire Sven publicly in a 14-part thread', clout: 3, chaos: 1, money: -2 },
        { text: 'Try the first bag yourself. For science.', end: 'wellness-young-blood', chaos: 1, clout: 1 },
      ],
    },
    {
      prompt: 'Moonbeam\'s crystal shop is going under. Bodhi has offered to buy it. He is wearing her pendant. They are, apparently, dating.',
      options: [
        { text: 'Buy the shop first. Add a $14 matcha bar.', money: 3, chaos: -1 },
        { text: 'Livestream a heartfelt rescue of Mom\'s shop', clout: 3, money: -1 },
        { text: 'Object at their engagement party. Loudly.', chaos: 3, clout: 1, money: -1 },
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
        { text: 'Sell, then start an AI coach that judges your sleep', lane: 'ai', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'You buy a ranch and turn it into a "founder recovery center". The guests mostly just want Wi-Fi.',
      options: [
        { text: 'Charge $20k a week and ban phones', money: 3 },
        { text: 'Host an ayahuasca retreat (legally, in theory)', clout: 1, chaos: 2 },
        { text: 'Lock the gate. Declare the ranch a sovereign nation.', end: 'wellness-commune', clout: 1, chaos: 1 },
      ],
    },
    {
      prompt: 'A Big Tech giant wants to acqui-hire your nap-pod startup and make you "VP of Rest". Your badge photo is taken while you sleep.',
      options: [
        { text: 'Take the deal. Rest and vest, literally.', lane: 'faang', money: 3 },
        { text: 'Refuse and tour as "the guru who said no"', clout: 3, money: -1 },
        { text: 'Counter-offer: you acquire them', chaos: 3, clout: 1, money: -2 },
      ],
    },
    {
      prompt: 'Bodhi sells his hydration ring for $2B. At the party he asks what you\'ve built. You say "a practice". He laughs into his raw milk.',
      options: [
        { text: 'Sell your "practice" to his acquirer for $40M', money: 3, clout: -1 },
        { text: 'Give a toast that roasts him for 20 minutes', clout: 3, chaos: 1, money: -1 },
        { text: 'Launch $BODHI, a coin that bets against him', lane: 'crypto', chaos: 2, money: 1 },
      ],
    },
  ],
  // Stage 8 — age 45: Midlife arc
  [
    {
      prompt: 'You claim your biological age is 24. Your knees are not on board. Your publicist wants a new stunt.',
      options: [
        { text: 'Release a documentary about your routine', clout: 3 },
        { text: 'Cold plunge for 72 hours on livestream', end: 'wellness-cold-plunge', clout: 1, chaos: 1 },
        { text: 'Admit you just need sleep. Sell a $900 pillow.', money: 3, chaos: -1 },
      ],
    },
    {
      prompt: 'Your morning routine now takes 6 hours. You finish it at noon and immediately start the evening routine.',
      options: [
        { text: 'Livestream all six hours. Daily.', clout: 3, money: -1 },
        { text: 'License it to Big Tech. Move onto their campus.', lane: 'faang', money: 3 },
        { text: 'Add microdosing "for productivity"', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Dr. Sven is back from "a facility" with a new idea: reversing aging over Bluetooth. Bodhi has already signed on.',
      options: [
        { text: 'Buy the patent, shelve it, sell the shelf', money: 3, clout: -1 },
        { text: 'Be the face of it in a shirtless campaign', clout: 3, chaos: 1, money: -1 },
        { text: 'Pair your pineal gland with his phone', chaos: 3, clout: 1, money: -1 },
      ],
    },
    {
      prompt: 'Moonbeam, 74, starts a channel called "Older Than My Kid\'s Biological Age". It has more followers than you do.',
      options: [
        { text: 'Become her manager. Take 20%.', money: 3, clout: -1 },
        { text: 'Collab: a mother-and-child cold plunge', clout: 2, chaos: 1 },
        { text: 'Start a public feud with your own mother', chaos: 3, clout: 1, money: -1 },
      ],
    },
  ],
  // Stage 9 — age 60: Legacy
  [
    {
      prompt: 'You are 60 but your bio-tracker says 41. Your legacy needs a decision before your next red-light session.',
      options: [
        { text: 'Open-source your entire protocol', clout: 3 },
        { text: 'Write a bestseller: "Never Not Thriving"', money: 3 },
        { text: 'Fund a lab to make you live to 200', chaos: 3, money: -1 },
      ],
    },
    {
      prompt: 'Your podcast hits episode 3,000. Your grandkids ask if you have ever had a dessert. You hesitate.',
      options: [
        { text: 'Eat one cookie live on air', chaos: 3, clout: 1, money: -1 },
        { text: 'Sell the show to a younger, more jacked host', money: 3 },
        { text: 'Record a final 9-hour episode on gratitude', clout: 3, chaos: -1 },
      ],
    },
    {
      prompt: 'Bodhi, 60, announces he is freezing his head. He invites you to be frozen next to him, "for the rivalry".',
      options: [
        { text: 'Buy the cryo company. Charge him rent forever.', money: 3 },
        { text: 'Outlive him out of spite. Vlog it daily.', clout: 2, chaos: 1 },
        { text: 'Upload yourself to an AI so he can never win', lane: 'ai', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Dr. Sven, 71, finally earns a real PhD. His thesis is about you. It is titled "A Cautionary Tale".',
      options: [
        { text: 'Buy the rights. Sell it as a self-help book.', money: 3 },
        { text: 'Crash his thesis defense with a rebuttal', clout: 3, chaos: 1, money: -1 },
        { text: 'Sue him, then hire him back', chaos: 2, money: 1 },
      ],
    },
  ],
];
