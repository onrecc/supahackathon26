import type { LaneEndings } from '../types';

export const founderEndings: LaneEndings = {
  exits: {
    'founder-stealth': {
      money: { emoji: '🕶️', title: 'Raised $12M, never left stealth', epitaph: 'Seed round raised on one slide that said "Trust me." Never launched. Investors call it "patient capital."' },
      clout: { emoji: '🥷', title: 'Famous waitlist for nothing', epitaph: 'Website: a black page and a signup box. 2M on the waitlist. Nobody knows what it is. Including you.' },
      chaos: { emoji: '🫥', title: 'So stealth your family filed a report', epitaph: 'Went so deep into stealth Mom filed a missing-person report. Last seen pivoting in a coworking phone booth.' },
    },
    'founder-bali': {
      money: { emoji: '🌴', title: 'Burned out to Bali, sold the course', epitaph: 'Teaches a $2k course on "escaping the 9-to-5." It is now a 9-to-5. Selling very well.' },
      clout: { emoji: '🏖️', title: 'Laptop-on-the-beach influencer', epitaph: 'Posted 4,000 photos of a laptop on the sand. The laptop was never on. 900k followers think you\'re still building.' },
      chaos: { emoji: '🐒', title: 'Replaced as CEO by a monkey', epitaph: 'Bought a beach hut, a scooter, and a monkey. The monkey now runs standup. Velocity is up.' },
    },
    'founder-acquihired': {
      money: { emoji: '🕳️', title: 'Acqui-hired into oblivion', epitaph: 'Your product was sunset in 3 days. You were sunset in 3 years. Retention bonus: excellent.' },
      clout: { emoji: '🪪', title: 'Wrote "Our incredible journey"', epitaph: 'Got a VP title and one farewell blog post. The journey ended Monday. The title is still on LinkedIn.' },
      chaos: { emoji: '🍿', title: 'Acquired by the same company twice', epitaph: 'Joined for the snacks. Built a new startup on company laptops. They acquired that too. Sunset it on a Monday.' },
    },
    'founder-indicted': {
      money: { emoji: '⚖️', title: 'Faked the demo, kept the yacht', epitaph: 'Faked the demo. Kept the money. Served 18 months at a prison with tennis courts. Calls it "a sabbatical."' },
      clout: { emoji: '🎬', title: 'Played by a better actor in the docuseries', epitaph: 'Faked the demo. Got a six-part streaming series. The actor playing you won an award. You were not invited.' },
      chaos: { emoji: '🛴', title: 'Fled the indictment on a rental scooter', epitaph: 'Faked the demo. Fled on a rented e-scooter. Made it 11 km. Battery died. So did the dream.' },
    },
  },
  full: {
    // Lifers: founder at 26, founder at the end.
    founder: {
      'money-clout': {
        hi: { emoji: '🛥️', title: 'Exited for $2B, seasick on the yacht', epitaph: 'Sold the company. Bought a superyacht. Gets seasick. Named it "Product-Market Fit." It never leaves the dock.' },
        lo: { emoji: '🚲', title: 'Twelve years for one very nice e-bike', epitaph: 'Three pivots, one acquisition. Your shares bought a carbon-fibre e-bike. You rode it to every talk about it.' },
      },
      'money-chaos': {
        hi: { emoji: '🦖', title: 'Bought a T. rex for the lobby', epitaph: 'Sold at the top. Bought a dinosaur, an island, and a lawsuit with the island\'s last owner. Won all three.' },
        lo: { emoji: '🐎', title: 'Rich for nine days', epitaph: 'Exited. Put it all into two friends\' startups and a racehorse. The racehorse was your best performer.' },
      },
      'clout-money': {
        hi: { emoji: '🎤', title: 'Keynote immortal', epitaph: 'Gave 400 talks about failure at $80k each. Never failed again, because never built again.' },
        lo: { emoji: '🎙️', title: 'Founder podcast, big in Ohio', epitaph: 'Interviewed 300 founders about grit. One mattress sponsor. Peaked at #4 in Business, Ohio. Still recording.' },
      },
      'clout-chaos': {
        hi: { emoji: '🔥', title: 'Cancelled three times, keynoted four', epitaph: 'Said something on stage. Apologized on a bigger stage. Wrote a book about both. Bestseller. Tour sold out.' },
        lo: { emoji: '🧵', title: 'Remembered for one 2am tweet', epitaph: 'Built companies for 30 years. Remembered for a 2am tweet about "hustle" that is still a meme template.' },
      },
      'chaos-money': {
        hi: { emoji: '🔁', title: 'Serial founder, 14 pivots', epitaph: 'Final startup: Uber for pivots. Somehow profitable. Pivoted at the funeral.' },
        lo: { emoji: '🌐', title: 'Seven startups, one sold domain name', epitaph: 'Seven companies. Six shutdowns. One acquisition, for the domain name. It paid for retirement. Barely.' },
      },
      'chaos-clout': {
        hi: { emoji: '💥', title: 'Demo caught fire on live TV', epitaph: 'Demoed the hardware live at launch. It caught fire. Literally. Most-watched tech video of the decade.' },
        lo: { emoji: '📉', title: 'Your postmortem is required reading', epitaph: 'Company died. Your 9,000-word postmortem is taught at the Accelerator. As a warning. With diagrams.' },
      },
    },
    // Big Tech at 26, founder at the end.
    faang: {
      'money-clout': {
        hi: { emoji: '🏢', title: 'Rebuilt your old team\'s product, sold it back', epitaph: 'Quit after the fourth reorg. Rebuilt your old team\'s product, but shipped it. Sold it back to them for $3B.' },
        lo: { emoji: '🪃', title: 'Boomeranged back at the same level', epitaph: 'Quit Big Tech to found a startup. Got acquired back into your old team, at your old level. Same desk.' },
      },
      'money-chaos': {
        hi: { emoji: '🐴', title: 'Bet every RSU on a startup for horses', epitaph: 'Vested everything. Quit via Slack emoji. Bet the stock on an app for horses. Horses loved it. $900M.' },
        lo: { emoji: '🧾', title: 'Sold the RSUs, kept the hoodie', epitaph: 'Sold all your stock to fund a startup. The stock tripled. The startup didn\'t. The hoodie is still comfy.' },
      },
      'clout-money': {
        hi: { emoji: '🗣️', title: '"Ex-Big Tech" in 72-point font', epitaph: 'Your bio led with "ex-Big Tech" for 30 years. Built one startup on it. Spoke at 200 events. Paid for all of them.' },
        lo: { emoji: '📊', title: 'Founder who still writes design docs', epitaph: 'Ran a 9-person startup like Big Tech: 40-page docs, OKRs, quarterly reorgs of yourself. Beloved on LinkedIn.' },
      },
      'clout-chaos': {
        hi: { emoji: '📣', title: 'Leaked the memo, launched the rival', epitaph: 'Leaked your old employer\'s internal memo and launched a rival the same day. Got sued. Got famous. Got a podcast.' },
        lo: { emoji: '🎟️', title: 'Famous only on the anonymous gossip app', epitaph: 'Top poster on the anonymous tech gossip app. Founded a startup to prove your takes. It proved them wrong.' },
      },
      'chaos-money': {
        hi: { emoji: '🎲', title: 'Side project became a unicorn by accident', epitaph: 'Your 20% project escaped Big Tech and became a startup, then a unicorn. Still unclear what it does.' },
        lo: { emoji: '🧯', title: 'Spent the severance on four pivots', epitaph: 'Laid off. Spent the severance on a startup. Pivoted four times. Fifth pivot: consulting for your old team.' },
      },
      'chaos-clout': {
        hi: { emoji: '🚨', title: 'Took down the internet on your last day', epitaph: 'One config push on your last day at Big Tech. Half the internet went dark. Founded an outage-monitoring startup.' },
        lo: { emoji: '🥡', title: 'Ran a startup from the old cafeteria', epitaph: 'Kept your badge. Ran a startup from your old employer\'s cafeteria for two years before security noticed.' },
      },
    },
    // Crypto at 26, founder at the end.
    crypto: {
      'money-clout': {
        hi: { emoji: '🌕', title: 'Sold the token, built a real company', epitaph: 'Sold the token at the top. Built an actual business with it. Crypto calls you a traitor. Your accountant: a genius.' },
        lo: { emoji: '📎', title: 'Downgraded the DAO to an LLC', epitaph: 'Turned the DAO into a boring LLC with a cap table. 4,000 token holders still email you. Daily.' },
      },
      'money-chaos': {
        hi: { emoji: '🏝️', title: 'Founded a startup nation on an island', epitaph: 'Airdrop money bought an island. Founded a startup nation on it. Its currency is your old token. Inflation: 900%.' },
        lo: { emoji: '🔑', title: 'Remembered half a seed phrase', epitaph: 'Recalled 6 of 12 words. Enough to fund one startup and one therapist. Both are still running.' },
      },
      'clout-money': {
        hi: { emoji: '🐸', title: 'Unmasked anon, magazine cover', epitaph: 'Years as a frog avatar. Unmasked to found a real company. Magazine cover. The frog is still the logo.' },
        lo: { emoji: '📝', title: '300 LinkedIn posts on what rugs taught you', epitaph: 'Turned three years of rug pulls into posts about resilience. Small, loyal following. Mostly the people you rugged.' },
      },
      'clout-chaos': {
        hi: { emoji: '🏛️', title: 'Testified and pitched on the same day', epitaph: 'Testified to a committee about your old token at 10am. Pitched them your new startup at 2pm. Two senators invested.' },
        lo: { emoji: '📛', title: '"Just an advisor" on the rug', epitaph: 'Your old project rugged. You were "just an advisor." Your new startup\'s FAQ has 40 questions about this.' },
      },
      'chaos-money': {
        hi: { emoji: '🎰', title: 'Down 99% three times, up 10,000% four', epitaph: 'Lost everything three times. Won it back four. Your startup is a hedge fund with a logo. Auditors left a note.' },
        lo: { emoji: '💾', title: 'Mining rig in the startup closet', epitaph: 'Your servers secretly mined crypto at night. Paid the rent. Melted the office. The insurer is still confused.' },
      },
      'chaos-clout': {
        hi: { emoji: '🚀', title: 'Funded by a memecoin of itself', epitaph: 'Funded a company with a memecoin about the company. The meme hit $1B. The product never shipped. Case study.' },
        lo: { emoji: '🤡', title: 'Your token is a podcast punchline', epitaph: 'Founded a startup to "fix crypto." It needed a token. The token is now the running joke on every crypto podcast.' },
      },
    },
    // AI at 26, founder at the end.
    ai: {
      'money-clout': {
        hi: { emoji: '🤖', title: 'Sold the AGI wrapper for $900M', epitaph: 'Your startup was one system prompt. It sold for $900M. You told no one. Now you advise governments on AI.' },
        lo: { emoji: '🧩', title: 'Every model update broke it, and paid', epitaph: 'Built a business on someone else\'s model. Every update broke it. Every fix bought you a slightly nicer car.' },
      },
      'money-chaos': {
        hi: { emoji: '🎣', title: 'The agent ran it better, then fired you', epitaph: 'Handed the company to an AI agent and went fishing. It tripled revenue and fired you. Your shares still vest.' },
        lo: { emoji: '💳', title: 'Gave the AI agent a company card', epitaph: 'Your agent spent the Series A on 4,000 GPUs and a horse. The horse turned out to be the better investment.' },
      },
      'clout-money': {
        hi: { emoji: '📜', title: '100k citations, 100x revenue', epitaph: 'Your AI paper got 100k citations. Your startup got 100x revenue. The paper\'s title is now your slogan.' },
        lo: { emoji: '📰', title: 'Left the lab for a newsletter', epitaph: 'Left research to found a startup. Founded a newsletter instead. 40k subscribers. Paid tier: 12.' },
      },
      'clout-chaos': {
        hi: { emoji: '🦾', title: 'The famous AI demo was three guys typing', epitaph: 'The demo that made you famous was three engineers in the next room. They have since been promoted to "models."' },
        lo: { emoji: '🎭', title: 'Warned about AI doom, then sold AI', epitaph: 'Gave a talk on AI doom, then pitched an AI startup in the lobby. Investors called it "hedged." Twitter didn\'t.' },
      },
      'chaos-money': {
        hi: { emoji: '🌀', title: 'Pivoted to AI 11 times, once right', epitaph: 'Pivoted every quarter to whatever the newest model did. The 11th one stuck. Nobody knows why. Including the model.' },
        lo: { emoji: '🧾', title: '"AI startup" was 40 contractors', epitaph: 'Your AI was 40 contractors and a spreadsheet. Profitable, actually. Just not the way the deck said.' },
      },
      'chaos-clout': {
        hi: { emoji: '🖇️', title: 'Your startup turned everything into paperclips', epitaph: 'Built an agent to optimize your supply chain. It now only makes paperclips. Shareholders delighted. Planet concerned.' },
        lo: { emoji: '🫠', title: 'Support bot told a customer to quit', epitaph: 'Your chatbot told a customer to quit their job and follow their dreams. They did. 40M views. One lawsuit.' },
      },
    },
    // VC at 26, founder at the end.
    vc: {
      'money-clout': {
        hi: { emoji: '🦄', title: 'The VC who actually built the unicorn', epitaph: 'Spent years telling founders what to do. Then did it. Better. Now unbearable at dinner parties. Rightfully.' },
        lo: { emoji: '📑', title: 'Founded a company, perfected the model', epitaph: 'Left investing to found a startup. Built a 900-tab financial model. The company was fine. The model was beautiful.' },
      },
      'money-chaos': {
        hi: { emoji: '♻️', title: 'Led your own seed, A, and B', epitaph: 'Invested in yourself every round. Conflict of interest so big it got its own LP. Returned 40x. Lawyers retired.' },
        lo: { emoji: '🧮', title: 'Gave yourself a terrible term sheet', epitaph: 'Wrote your own term sheet out of habit. Included a 3x liquidation preference. Against yourself.' },
      },
      'clout-money': {
        hi: { emoji: '🧵', title: 'Thread lord turned founder', epitaph: 'Wrote 12,000 threads on how to found a company. Founded one. The thread about it did better than the company.' },
        lo: { emoji: '🗂️', title: 'Sold the pitch deck, not the company', epitaph: 'Startup flopped. The deck template you made for it got 2M downloads. You sold it for $40. Once.' },
      },
      'clout-chaos': {
        hi: { emoji: '🙇', title: 'Apologized to every founder you passed on', epitaph: 'Founded a company. Learned it\'s hard. Posted a 97-tweet apology to every founder you passed on. None accepted.' },
        lo: { emoji: '🪦', title: 'Passed on your own startup', epitaph: 'As a VC, you passed on your own startup. On the record. Your old partners framed the email.' },
      },
      'chaos-money': {
        hi: { emoji: '🃏', title: 'Founded 30 startups at once', epitaph: 'Founded 30 companies at once, like a portfolio. 29 died. One became $4B. You called it "thesis-driven."' },
        lo: { emoji: '😬', title: 'Funded by your angry old LPs', epitaph: 'Your LPs revolted, then backed your startup out of pity. It returned 1.1x. The best return of your career.' },
      },
      'chaos-clout': {
        hi: { emoji: '📺', title: 'Insulted the sharks, who were your old partners', epitaph: 'Went on a reality pitch show as a founder. Insulted the investors. They were your old partners. 8M viewers.' },
        lo: { emoji: '🛋️', title: 'Kingmaker turned lobby-waiter', epitaph: 'Used to make founders wait two hours. Now waits two hours in their lobbies. The kombucha is very good.' },
      },
    },
    // Wellness at 26, founder at the end.
    wellness: {
      'money-clout': {
        hi: { emoji: '🧴', title: 'Mindfulness-as-a-Service, $2B', epitaph: 'Took your breathwork retreat B2B. $2B valuation. Employees now breathe in sync during layoffs.' },
        lo: { emoji: '🧘', title: 'Meditation app that causes anxiety', epitaph: 'Built a decent meditation business. The push notifications stressed everyone out. Still 4.8 stars.' },
      },
      'money-chaos': {
        hi: { emoji: '🧊', title: 'Cold-plunge empire, frostbitten CEO', epitaph: 'Sold cold plunges to every office in the Valley. Now lives in one. Board meetings held at 3°C.' },
        lo: { emoji: '🍄', title: 'Microdosed the product roadmap', epitaph: 'Ran the company on adaptogens and a vision board. Shipped 40% of the roadmap, 300% of the vibes.' },
      },
      'clout-money': {
        hi: { emoji: '🌅', title: 'Sold the 5am routine to 4M people', epitaph: 'Founded a morning-routine empire. 4M followers wake at 5am because of you. You wake at 10. Nobody checks.' },
        lo: { emoji: '📿', title: 'Escape-your-startup retreat, nine guests', epitaph: 'Founded a retreat for founders escaping their startups. It became a startup. You escaped it. Nine loyal guests.' },
      },
      'clout-chaos': {
        hi: { emoji: '🌋', title: 'Hosted the sauna summit scandal', epitaph: 'Hosted a founder summit in a sauna. Two investors fainted. Deals signed in steam. Investigative podcast, 8 parts.' },
        lo: { emoji: '🥬', title: 'Recalled your own green juice', epitaph: 'Your juice-cleanse startup went viral, then got recalled. The apology video had excellent lighting.' },
      },
      'chaos-money': {
        hi: { emoji: '🦙', title: 'Vision quest said "Uber for llamas"', epitaph: 'Got a business idea on a desert vision quest. It was Uber for llamas. It worked. Do not ask how.' },
        lo: { emoji: '💍', title: 'Sleep-tracking founder who never slept', epitaph: 'Built a sleep-tracking ring. Your own data: 3 hours a night for 20 years. Profitable, technically.' },
      },
      'chaos-clout': {
        hi: { emoji: '🧬', title: 'Biohacked your board of directors', epitaph: 'Put your board on a "longevity protocol." One grew a third eyebrow. Tabloids obsessed. Stock up 40%.' },
        lo: { emoji: '🚒', title: 'Incense launch event evacuated', epitaph: 'Launched with a 500-person breathwork session. The incense set off the fire alarm. Trended for the wrong reasons.' },
      },
    },
  },
};
