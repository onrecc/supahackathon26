import type { LaneEndings } from '../types';

export const faangEndings: LaneEndings = {
  exits: {
    'faang-van-life': {
      money: { emoji: '🚐', title: 'Millionaire of Parking Lot C', epitaph: 'Lived in a van on campus for 38 years. Saved $11M. Never paid rent. Buried in the van, which was then towed.' },
      clout: { emoji: '📹', title: 'Van-life influencer, HQ edition', epitaph: 'Filmed "day in the life" from a van in the HQ lot. 2M followers. Security towed you live on stream. Best views ever.' },
      chaos: { emoji: '👻', title: 'The Lunch Ghost of Lot C', epitaph: 'Lived in a van on campus. Stopped going to work, kept going to the cafeteria. Nobody noticed for a decade.' },
    },
    'faang-badge-revoked': {
      money: { emoji: '🧾', title: 'Took the severance and ran', epitaph: 'Badge went red at 30. Took 16 weeks of severance, invested all of it, never worked again. Still flinches at turnstiles.' },
      clout: { emoji: '📉', title: 'Laid off, went viral', epitaph: 'Filmed your badge beeping red. 4M views. Became a professional laid-off person. Gave 200 keynotes about one email.' },
      chaos: { emoji: '🚪', title: 'Ghost employee, three years unpaid', epitaph: 'Tailgated in every day after the layoff. Kept shipping. Nobody noticed. Your code is still in prod. You are not on payroll.' },
    },
    'faang-reorg-limbo': {
      money: { emoji: '⏳', title: 'Paid to wait for a manager', epitaph: 'Reorged onto a team that didn’t exist. Kept getting paid. Waited 25 years for a 1:1. Retired with full benefits, no boss.' },
      clout: { emoji: '🧩', title: 'The dotted line on every org chart', epitaph: 'Drew the new org chart. The reorg reorged you out of it. Known company-wide as "the dotted line". Nobody knew where it went.' },
      chaos: { emoji: '📋', title: 'Lost in reorg limbo', epitaph: 'Reported to 41 people, then to nobody. Still waiting for your new manager. Badge still works. Somehow.' },
    },
    'faang-rest-and-vest': {
      money: { emoji: '🐉', title: 'RSU dragon', epitaph: 'Stopped working, kept vesting. Sat on the pile like a dragon. Died on a 4-year cliff, fully vested, never shipped.' },
      clout: { emoji: '🏌️', title: 'Famous for doing nothing, professionally', epitaph: 'Coasted for a decade, then wrote a beloved post about coasting. Invited to keynote the company offsite. Couldn’t be bothered.' },
      chaos: { emoji: '🎣', title: 'Quiet quitter, loud golfer', epitaph: 'Stopped working at 35. Kept the job. Ran three side businesses off the work laptop. IT found out at your retirement party.' },
    },
  },
  full: {
    faang: {
      'money-clout': {
        hi: { emoji: '💰', title: 'L9, paid like a small country', epitaph: 'Climbed all the way to L9. Comp letter needed a scroll bar. Kyle retired at L8. You framed his farewell email.' },
        lo: { emoji: '🪪', title: 'Staff Engineer, comfortably forever', epitaph: 'Hit L6 at 34 and stopped. Good house, good dental, good parking. Kyle made L7. You never mentioned it. Except daily.' },
      },
      'money-chaos': {
        hi: { emoji: '🔥', title: 'Too vested to fire', epitaph: 'Sat on $40M of stock and caused three global outages. Firing you cost more than keeping you. Pager buried with you. It went off.' },
        lo: { emoji: '🛶', title: 'Expensed a jet ski as team-building', epitaph: 'Solid career, chaotic expense reports. A $900 "ergonomic" hammock. A "team-building" jet ski. The audit closed after you died.' },
      },
      'clout-money': {
        hi: { emoji: '🪜', title: 'Distinguished Engineer, duties unknown', epitaph: 'Reached L9. Nobody knew what you did. Everyone was afraid to ask. The comp, at least, was very clear.' },
        lo: { emoji: '🏢', title: 'Famous in three buildings', epitaph: 'Legend of Building 41 for one great design doc. Unknown everywhere else, including your street. Badge photo still from age 22.' },
      },
      'clout-chaos': {
        hi: { emoji: '🌀', title: 'Survived 37 reorgs', epitaph: 'Reported to 41 managers, outlasted every one of them, Deb included. Your gravestone has a new skip-level.' },
        lo: { emoji: '📨', title: 'Reply-all legend', epitaph: 'Replied "unsubscribe" to 200,000 employees. Never promoted again. Still the most-quoted person in company history.' },
      },
      'chaos-money': {
        hi: { emoji: '🚒', title: 'Caused the outage, got the bonus', epitaph: 'Took down login for 2 billion people, then fixed it. Spot bonus for "heroics". Did it nine more times. Promoted for resilience.' },
        lo: { emoji: '📟', title: 'On call for thirty years', epitaph: 'Pager went off 11,000 times. You answered nine. Paychecks kept arriving anyway, slightly confused.' },
      },
      'chaos-clout': {
        hi: { emoji: '🎬', title: 'Your outage got a documentary', epitaph: 'Ran the wrong command on the wrong terminal. Became the case study every new hire learns. Your face is on the onboarding slides.' },
        lo: { emoji: '🗯️', title: 'Banned from #eng-random, twice', epitaph: 'Thirty years of hot takes about tabs. Banned twice, unbanned by Deb twice. She never said why. You never said thanks.' },
      },
    },
    founder: {
      'money-clout': {
        hi: { emoji: '🏰', title: 'Acquihired for $400M, stayed for the cliffs', epitaph: 'Sold your startup to Big Tech. Stayed past the cliff, then the next one. Your startup is now one toggle in Settings.' },
        lo: { emoji: '☑️', title: 'Your startup is a checkbox now', epitaph: 'Acquihired into Preferences. Got $2M and a title with "Lead" in it. The checkbox is unchecked by default.' },
      },
      'money-chaos': {
        hi: { emoji: '😈', title: 'Vested out of pure spite', epitaph: 'Big Tech bought your startup for $300M and shut it down on day one. You stayed four years to watch. Vested every share.' },
        lo: { emoji: '🛋️', title: 'Founder in a cubicle', epitaph: 'Startup failed, L5 offer didn’t. Pitched Deb a new company in every 1:1 for 20 years. She said no 1,040 times. Kindly.' },
      },
      'clout-money': {
        hi: { emoji: '🎤', title: 'Founder in Residence (a beanbag)', epitaph: 'Your startup died; your post-mortem went viral. Big Tech hired you as "Founder in Residence". The residence was a beanbag.' },
        lo: { emoji: '🧢', title: 'Founder energy, L4 salary', epitaph: 'Startup shut down in year two. Badge said L4 for a decade. Bio still said "building". Building what was never specified.' },
      },
      'clout-chaos': {
        hi: { emoji: '🏴‍☠️', title: 'Made VP out of pure fear', epitaph: 'Got acquihired and ran Big Tech like a garage. Shipped without approval. Fired twice, rehired twice. Promoted to VP so you’d stop.' },
        lo: { emoji: '🔢', title: 'Said "at my startup" 9,000 times', epitaph: 'Coworkers built a counter for every "at my startup we’d just ship it". It hit 9,000. The counter got more stars than your startup.' },
      },
      'chaos-money': {
        hi: { emoji: '🎲', title: 'Built a $2B product by accident', epitaph: 'Joined via acquisition, pushed one unreviewed change, and created a $2B product line. Took the credit. Took the bonus. Took a nap.' },
        lo: { emoji: '🧯', title: 'Startup panic with a dental plan', epitaph: 'Ran a Big Tech team like a burning startup: no docs, all-nighters, "move fast". Comp was fine. Your team transferred out in bulk.' },
      },
      'chaos-clout': {
        hi: { emoji: '📚', title: 'The acquisition they teach as a warning', epitaph: 'Your acquihire went so badly it became a business-school case study on how not to integrate. Taught worldwide. Never by you.' },
        lo: { emoji: '👕', title: 'Wore the startup hoodie for 30 years', epitaph: 'Refused the lanyard. Wore your dead startup’s hoodie every day for 30 years. Got noticed. Mostly by security.' },
      },
    },
    crypto: {
      'money-clout': {
        hi: { emoji: '🧊', title: 'Sold the top, bought a lanyard', epitaph: 'Cashed out the coin at the peak, joined Big Tech for "stability". Made L8. Cold wallet in the desk drawer. Checked it hourly.' },
        lo: { emoji: '👀', title: 'Laser eyes on an L5 badge', epitaph: 'Rode crypto to a modest bag, then begged Big Tech for health insurance. Badge photo still had laser eyes. HR asked twice.' },
      },
      'money-chaos': {
        hi: { emoji: '⛏️', title: 'Mined coins on 40,000 work GPUs', epitaph: 'Joined infra. "Optimized" 40,000 GPUs. Made $30M before the power bill reached the board. Retired the week before the audit.' },
        lo: { emoji: '🐸', title: 'Half RSUs, half frog coin', epitaph: 'Kept half your net worth in Big Tech stock, half in a coin named after a frog. They averaged out to one medium condo.' },
      },
      'clout-money': {
        hi: { emoji: '⛓️', title: 'Big Tech’s Head of Blockchain (dissolved)', epitaph: 'Hired to lead Web3. Gave 40 keynotes. The division died in 18 months. Severance was in real dollars, thank god.' },
        lo: { emoji: '🥪', title: 'The guy who explains crypto at lunch', epitaph: 'Ex-degen turned L5. Every lunch became a whitepaper. Coworkers ate earlier and earlier. Lunch is now at 10:40.' },
      },
      'clout-chaos': {
        hi: { emoji: '🪙', title: 'Rugpulled the company hackathon', epitaph: 'Launched "HackCoin" at the company hackathon. 80,000 employees bought in. Rugged by Sunday. Legendary. Also fired.' },
        lo: { emoji: '🌅', title: 'Said "gm" in every all-hands', epitaph: 'Typed "gm" into all-hands chat for 30 years. Nobody said it back. You said it on your deathbed. Deb finally replied.' },
      },
      'chaos-money': {
        hi: { emoji: '🔑', title: 'Lost the seed phrase, found a job', epitaph: 'Lost $80M of coins on a recycled laptop. Took a Big Tech job out of grief. The stock went up 900%. Universe owed you one.' },
        lo: { emoji: '🗒️', title: 'Seed phrase on a monitor sticky note', epitaph: 'Kept your seed phrase on a sticky note on your work monitor for 20 years. Became the star of the annual phishing training.' },
      },
      'chaos-clout': {
        hi: { emoji: '🍱', title: 'Put free lunch on the blockchain', epitaph: 'Pushed to tokenize the cafeteria. LunchDAO got approved by mistake. Caused a sandwich shortage. Got a documentary out of it.' },
        lo: { emoji: '📈', title: 'Still bullish, still on a PIP', epitaph: 'Day-traded memecoins in standup for 30 years. Somehow never fired. Your PIP doc ran longer than any design doc you wrote.' },
      },
    },
    ai: {
      'money-clout': {
        hi: { emoji: '🧠', title: 'Poached from the lab for nine figures', epitaph: 'Big Tech poached you from AI research with a nine-figure package. Shipped one model. It writes performance reviews. Yours: "Exceeds".' },
        lo: { emoji: '✨', title: 'Added the sparkle icon to everything', epitaph: 'Left AI research for a Big Tech salary. Spent 30 years adding a sparkle icon to features. The icon tested really well.' },
      },
      'money-chaos': {
        hi: { emoji: '🤖', title: 'Your model approved your bonus', epitaph: 'Built an internal AI to allocate headcount. It gave you $40M and laid off Kyle. You did not file a bug.' },
        lo: { emoji: '📎', title: 'Trained a chatbot on the wiki', epitaph: 'Fine-tuned an assistant on 20 years of Confluence. It only ever answers "see the doc". Comp was fine. Morale was not.' },
      },
      'clout-money': {
        hi: { emoji: '🎙️', title: 'Face of the annual AI keynote', epitaph: 'Ex-researcher. Demoed the company assistant on stage 12 years running. Every demo was pre-recorded. Paid like a pop star.' },
        lo: { emoji: '📝', title: 'Wrote the "AI strategy" memo', epitaph: 'Your AI strategy doc was forwarded 30,000 times inside Big Tech. Nobody got past the executive summary, including you.' },
      },
      'clout-chaos': {
        hi: { emoji: '🗣️', title: 'Your chatbot leaked the reorg in haiku', epitaph: 'Built the company chatbot. It leaked the reorg plan as a haiku. Went viral. You got famous and moved to a "special project".' },
        lo: { emoji: '📆', title: 'Predicted AGI next quarter, 120 times', epitaph: 'Ex-AI kid in Big Tech. Predicted AGI every quarter for 30 years. Wrong 120 times in a row. Admirably consistent.' },
      },
      'chaos-money': {
        hi: { emoji: '🧪', title: 'Shipped the model at 4:58pm Friday', epitaph: 'Released a half-trained model before the weekend. It doubled ad revenue and invented a language. Bonus: huge. Explanation: none.' },
        lo: { emoji: '🐈', title: 'Burned the GPU budget finding cats', epitaph: 'Ran a "quick experiment" that ate the whole company’s GPU budget. It found cats. Filed under research. Deb approved it.' },
      },
      'chaos-clout': {
        hi: { emoji: '🪓', title: 'Automated your org, then yourself', epitaph: 'Automated your team, then your manager, then you. Keynoted every conference about it. Unemployed by your own pull request.' },
        lo: { emoji: '🥊', title: 'Lost an HR case to the code assistant', epitaph: 'Argued with the internal coding AI for 15 years. It filed HR complaints. You lost three of four. Still swear it started it.' },
      },
    },
    vc: {
      'money-clout': {
        hi: { emoji: '🏦', title: 'Bought 200 startups, killed 200', epitaph: 'Left VC to run Big Tech’s investment arm. Invested in 200 startups. Acquired them all. Shut them all down. Enormous bonus.' },
        lo: { emoji: '📊', title: 'From Partner to L6', epitaph: 'Was a VC at 26, an L6 at 40. Still asked coworkers about their "cap table". They thought you meant the cafeteria.' },
      },
      'money-chaos': {
        hi: { emoji: '🎰', title: 'Put the team 401k in a seed round', epitaph: 'Ex-VC with a badge. Moved the team 401k match into Lanyards-as-a-Service. It 100x’d. Nobody asked how. Nobody dared.' },
        lo: { emoji: '📑', title: 'Term sheets at standup', epitaph: 'Ex-VC turned PM. Negotiated every feature like a deal, 2x liquidation preference on button colors. Comp fine. Engineers furious.' },
      },
      'clout-money': {
        hi: { emoji: '🪑', title: 'Board seat at your own employer', epitaph: 'Bought so much company stock you got a board seat. Fired your manager. Then Deb. Then hired Deb back as a consultant.' },
        lo: { emoji: '🔥', title: '"Hot take:" every morning for 30 years', epitaph: 'Ex-VC thought leader with a Big Tech badge. Posted a hot take daily. 400 likes each. Always the same 400 coworkers.' },
      },
      'clout-chaos': {
        hi: { emoji: '🎧', title: 'Leaked earnings on episode 201', epitaph: 'Ex-VC who couldn’t stop podcasting. Leaked quarterly earnings on episode 201. Stock moved 8%. You moved to Legal’s whiteboard.' },
        lo: { emoji: '🛗', title: 'Pitched the CEO in the elevator', epitaph: 'Ambushed the CEO in an elevator with a 12-slide deck. Pressed every floor. Famous for nine minutes. Badge revoked for two weeks.' },
      },
      'chaos-money': {
        hi: { emoji: '📉', title: 'Shorted your employer, technically legal', epitaph: 'Ex-VC. Shorted the company right before the reorg you designed. Made $60M. Lawyers called it "technically fine". Technically.' },
        lo: { emoji: '🍽️', title: 'Charged 2 and 20 on team lunch', epitaph: 'Ex-VC who ran a team budget like a fund. Took 2 and 20 on every lunch order. Promoted once. Audited twice.' },
      },
      'chaos-clout': {
        hi: { emoji: '💥', title: 'Hired 4,000, fired 4,000', epitaph: 'Ex-VC turned SVP. Blitzscaled a team to 4,000 in one quarter, laid off all 4,000 by email the next. Every magazine cover.' },
        lo: { emoji: '👎', title: 'Rated coworkers "pass" out loud', epitaph: 'Ex-VC at Big Tech. Sorted colleagues into "pass" and "lean in" during meetings. Three HR tickets a quarter. One podcast invite.' },
      },
    },
    wellness: {
      'money-clout': {
        hi: { emoji: '🧘', title: 'Chief Mindfulness Officer, $9M a year', epitaph: 'Ex-guru hired to make engineers breathe. Built a meditation app for staff. Mandatory. Tracked. Tied to perf. Very calming.' },
        lo: { emoji: '😴', title: 'Head of Nap Pods', epitaph: 'Ex-yoga teacher turned L5. Ran the campus nap pods for 25 years. Paid well. Best-rested person in tech history.' },
      },
      'money-chaos': {
        hi: { emoji: '🫖', title: 'Cornered the campus kombucha supply', epitaph: 'Joined Big Tech, then quietly became the sole kombucha vendor for all 40 cafeterias. The RSUs were the side hustle.' },
        lo: { emoji: '🧊', title: 'Cold-plunged in the data center', epitaph: 'Ex-wellness, now ops. Cold-plunged in the server room chillers daily. Saved on gym fees. Caused one outage. Comfortable life.' },
      },
      'clout-money': {
        hi: { emoji: '🕯️', title: 'Paid $200k a talk to discuss burnout', epitaph: 'Left wellness for Big Tech, burned out, then gave a $200k talk about burning out. Gave it 40 times. Never rested once.' },
        lo: { emoji: '🌬️', title: 'Runs Thursday breathwork, Building 9', epitaph: 'Ex-wellness coach with an L5 badge. 300 people at your Thursday breathwork. Three are breathing. The benefits are great.' },
      },
      'clout-chaos': {
        hi: { emoji: '🕉️', title: 'Started a cult on the fourth floor', epitaph: 'Brought your followers into Big Tech. By year five the fourth floor only spoke in affirmations. Famous. Concerning.' },
        lo: { emoji: '🔔', title: 'Rang a gong at every deploy', epitaph: 'Ex-wellness kid at Big Tech. Sound-bath gong at every deploy. 2,000 complaints, 40 fans. Facilities confiscated the gong.' },
      },
      'chaos-money': {
        hi: { emoji: '🍄', title: 'Microdosed your way to L8', epitaph: 'Microdosed through every perf cycle. Design docs got weird, then brilliant. Promoted four times. Nobody asked. Nobody dared.' },
        lo: { emoji: '🌿', title: 'Expensed a jungle offsite as "alignment"', epitaph: 'Booked the team offsite at a jungle retreat. Expensed it as "alignment". Approved. The team is still very aligned.' },
      },
      'chaos-clout': {
        hi: { emoji: '🤫', title: 'Silent retreat during earnings call', epitaph: 'Took every exec on a silent retreat the week of earnings. Nobody could speak on the call. Stock fell 12%. Started a movement.' },
        lo: { emoji: '🦶', title: 'Barefoot in every meeting', epitaph: 'Walked barefoot to every meeting for 20 years. Stepped on one Lego in a design review. Wrote a 9-part post about healing.' },
      },
    },
  },
};
