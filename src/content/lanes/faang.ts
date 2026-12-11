import type { Scene } from '../types';

// Recurring cast:
// - Dad: a lifelong L5 at Big Tech. Laid off, rehired as a contractor, never leaves.
// - Kyle: your rival since the sandbox. Always exactly one level above you.
// - Deb: managed your dad, then you, then everyone. Eternal skip-level.

export const faang: Scene[][] = [
  // Stage 1 — age 6, First computer
  [
    {
      prompt: 'Your dad, a lifelong L5, brings home a laptop stamped "Property of Big Tech". You sense destiny and a lanyard.',
      options: [
        { text: 'Wear his badge to kindergarten', clout: 2 },
        { text: 'Request a 1:1 to discuss snack budget', money: 2, clout: 1 },
        { text: 'Delete System32 to see what happens', chaos: 3 },
      ],
    },
    {
      prompt: 'Your first computer has one game: a typing tutor. You treat it like a performance review.',
      options: [
        { text: 'Hit 40 WPM and demand a promo', clout: 2, money: 1 },
        { text: 'Self-assess in crayon: "Exceeds"', clout: 1, chaos: 2 },
        { text: 'Sell your sister’s login for candy', money: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Kyle next door already has an email address and a "roadmap". He is one grade above you. He always will be.',
      options: [
        { text: 'Charge Kyle rent for the sandbox', money: 3, clout: -1 },
        { text: 'Challenge Kyle to a typing duel', clout: 2, chaos: 1 },
        { text: 'Pay Kyle in "Sandbox Coin" you invented', money: 1, chaos: 2, lane: 'crypto' },
      ],
    },
    {
      prompt: 'Take Your Kid to Work Day. Dad’s manager Deb gives you a visitor badge and nine minutes on her calendar.',
      options: [
        { text: 'Ask Deb what a stock option is', money: 2, clout: 1 },
        { text: 'Present your crayon roadmap to Deb', clout: 3, chaos: -1 },
        { text: 'Befriend the lobby robot. Forever.', chaos: 2, clout: 1, lane: 'ai' },
      ],
    },
  ],
  // Stage 2 — age 14, Teen hustle
  [
    {
      prompt: 'You grind LeetCode in the school library while classmates go to parties. You have solved 300 mediums and 0 conversations.',
      options: [
        { text: 'Grind 300 more. Hards this time.', clout: 2, money: 1 },
        { text: 'Start a paid LeetCode Discord', money: 2, chaos: 1, lane: 'founder' },
        { text: 'Go to one party. Explain Big-O there.', chaos: 3, clout: -1 },
      ],
    },
    {
      prompt: 'You land a summer internship at Big Tech by lying about being 16. They give you a hoodie and zero tasks.',
      options: [
        { text: 'Smuggle 400 kombuchas home to resell', money: 2, chaos: 1 },
        { text: 'Ship a feature nobody asked for', chaos: 2, clout: 1 },
        { text: 'Network aggressively at the ball pit', clout: 3 },
      ],
    },
    {
      prompt: 'Kyle, your lifelong rival, posts a calculator app with 2,000 stars. You suspect bots. Dad asks why you aren’t more like Kyle.',
      options: [
        { text: 'Buy 2,001 stars for your own repo', clout: 3, money: -1, chaos: 1 },
        { text: 'Open 40 issues on Kyle’s repo', chaos: 3 },
        { text: 'Sell Kyle’s calculator to your math class', money: 3, clout: -1 },
      ],
    },
    {
      prompt: 'Dad gets laid off after 19 years as an L5. He gets a hoodie, a box, and a new habit of saying "my journey".',
      options: [
        { text: 'Help Dad negotiate his severance', money: 3 },
        { text: 'Help Dad start a podcast about it', clout: 2, chaos: 1 },
        { text: 'Follow Dad to his breathwork retreat', clout: 1, chaos: 2, lane: 'wellness' },
      ],
    },
  ],
  // Stage 3 — age 18, College?
  [
    {
      prompt: 'You get into a fancy CS program. Big Tech recruiters are already at orientation handing out branded water bottles.',
      options: [
        { text: 'Major in CS, minor in internships', money: 2, clout: 1 },
        { text: 'Drop out, get the offer anyway', money: 1, chaos: 2 },
        { text: 'Take one ethics class. Feel things.', clout: 2, chaos: 1, lane: 'wellness' },
      ],
    },
    {
      prompt: 'A recruiter DMs you on a professional networking site: "Your profile is a great fit!" Your profile is blank.',
      options: [
        { text: 'Reply with a 9-page cover letter', clout: 2, chaos: 1 },
        { text: 'Negotiate a signing bonus at 18', money: 3 },
        { text: 'Ghost them. Play hard to hire.', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Kyle gets into the fancy school. You get into a state school with a great cafeteria. Kyle’s dorm tour video has a sponsor.',
      options: [
        { text: 'Turn the cafeteria into a summer internship', money: 2, clout: 1 },
        { text: 'Post "State school > Kyle". It goes viral.', clout: 3, chaos: 1, money: -1 },
        { text: 'Hack the school’s grading portal "for fun"', chaos: 3 },
      ],
    },
    {
      prompt: 'A professor offers a PhD slot in neural nets: $31k and free ramen. Big Tech offers $210k to "do AI" with a stapler.',
      options: [
        { text: 'Take the $210k. AI is AI.', money: 3 },
        { text: 'Do the PhD. Become very attentive.', clout: 2, chaos: 1, lane: 'ai' },
        { text: 'Make them bid against each other', money: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 4 — age 22, First job
  [
    {
      prompt: 'Day one at Big Tech. Your onboarding is 47 Confluence pages and a laptop that needs 14 hours of updates.',
      options: [
        { text: 'Read every page. Become the wiki.', clout: 3 },
        { text: 'Push to prod on day one', chaos: 3, clout: 1 },
        { text: 'Locate all four free cafeterias', money: 2, chaos: -1 },
      ],
    },
    {
      prompt: 'You are an L3 now. Your manager says the path to L4 is "impact". Nobody can define impact.',
      options: [
        { text: 'Write a design doc about design docs', clout: 2, money: 1 },
        { text: 'Rewrite the build system for fun', chaos: 2, clout: 1 },
        { text: 'Quietly start a side project at 2am', chaos: 1, money: 1, lane: 'founder' },
      ],
    },
    {
      prompt: 'Your first manager is Deb, who managed your dad in 2009. She says you have his eyes and his calibration rating.',
      options: [
        { text: 'Ask Deb for his rating, plus 10%', money: 3 },
        { text: 'Request Dad’s old desk. Frame it.', clout: 2, chaos: 1 },
        { text: 'Tell Deb about your crypto side hustle', money: 1, chaos: 2, lane: 'crypto' },
      ],
    },
    {
      prompt: 'Rent near campus is $4,800 for a closet. The parking lot has Wi-Fi, gym showers, and three free meals a day.',
      options: [
        { text: 'Live in a van in Lot C. Save everything.', money: 3, chaos: 1, end: 'faang-van-life' },
        { text: 'Rent the closet. Post the room tour.', clout: 3, money: -1 },
        { text: 'Sublet your desk at night as a hostel', chaos: 3, money: 1 },
      ],
    },
  ],
  // Stage 5 — age 26, The big bet
  [
    {
      prompt: 'Your RSUs just vested and the stock is up 40%. Your financial advisor is a guy named Chad from the gym.',
      options: [
        { text: 'Hold forever. Diamond lanyard.', money: 3, chaos: -1 },
        { text: 'Sell it all for a magic internet coin', money: -1, chaos: 3, lane: 'crypto' },
        { text: 'Buy a 1-bed condo for $1.4M. Post it.', money: -1, clout: 3, chaos: 1 },
      ],
    },
    {
      prompt: 'A new VP wants a team for a moonshot: smart glasses for dogs. Your gut says no. Your RSU refresh says yes.',
      options: [
        { text: 'Join Dog Vision. Woof.', clout: 2, chaos: 2 },
        { text: 'Stay on the boring ads team', money: 3 },
        { text: 'Pitch cat glasses instead', chaos: 3, clout: 1, money: -1 },
      ],
    },
    {
      prompt: 'Kyle makes L5 at 26 and announces it in a 900-word post. You are L4. Deb says you are "trending toward" L5.',
      options: [
        { text: 'Level-hop to a rival at L5 plus 30%', money: 3, clout: 1, chaos: -1 },
        { text: 'Write a 1,000-word post. Outrank Kyle.', clout: 3, chaos: 1, money: -1 },
        { text: 'Quit to be a VC "scout". Judge Kyle.', clout: 2, money: 1, lane: 'vc' },
      ],
    },
    {
      prompt: 'Your team is "sunset". You have 60 days to find a new team. The internal job board is just your own posting.',
      options: [
        { text: 'Interview everywhere. Land on Ads.', money: 3 },
        { text: 'Join the AI org. Retitle yourself "Applied"', clout: 2, chaos: 1, lane: 'ai' },
        { text: 'Do nothing. Wait for Deb to sort it out.', chaos: 2, money: 1, end: 'faang-reorg-limbo' },
      ],
    },
  ],
  // Stage 6 — age 30, Raise or crash
  [
    {
      prompt: 'Perf review season. Your packet for L6 is 30 pages. Your skip-level read the title and said "nice".',
      options: [
        { text: 'Add a 31st page of peer feedback', clout: 3, chaos: -1 },
        { text: 'Threaten to leave for a competitor', money: 3, chaos: 1 },
        { text: 'Accept "Meets". Launch a burnout podcast.', clout: 1, chaos: 2, lane: 'wellness' },
      ],
    },
    {
      prompt: 'Layoffs hit via a 6am email. Your badge still works. For now. The snacks have been downgraded to almonds.',
      options: [
        { text: 'Work so hard they forget to fire you', money: 2, chaos: 1 },
        { text: 'Post "Open to Work" with a sad selfie', clout: 3, chaos: 1, money: -1 },
        { text: 'Take severance, become a VC "operator"', money: 2, clout: 1, lane: 'vc' },
      ],
    },
    {
      prompt: 'Dad gets rehired as a contractor on your team. He calls you "boss" at standup. He has strong opinions about tabs.',
      options: [
        { text: 'Bill Dad’s hours to three cost centers', money: 3, chaos: 1, clout: -1 },
        { text: 'Make Dad your mentee. Post about it.', clout: 3 },
        { text: 'Quit and co-found a startup with Dad', chaos: 2, clout: 1, lane: 'founder' },
      ],
    },
    {
      prompt: 'Your badge beeps red at the turnstile. Security says it’s "probably a glitch". Kyle’s badge works fine. He waves.',
      options: [
        { text: 'Tailgate in behind Kyle. Act normal.', chaos: 2, money: 1, end: 'faang-badge-revoked' },
        { text: 'Email the CEO a 40-slide appeal', clout: 2, chaos: 1 },
        { text: 'Take the hint. Join a crypto exchange.', money: 2, chaos: 1, lane: 'crypto' },
      ],
    },
  ],
  // Stage 7 — age 35, The exit
  [
    {
      prompt: 'You hit L7. Your job is now attending meetings about meetings. You have 11 direct reports and 0 hobbies.',
      options: [
        { text: 'Golden handcuffs: tighten them', money: 3, clout: -1 },
        { text: 'Volunteer for the reorg committee', chaos: 3, end: 'faang-reorg-limbo' },
        { text: 'Quit to "explore AI opportunities"', clout: 2, chaos: 1, lane: 'ai' },
      ],
    },
    {
      prompt: 'Your org gets acquired by a different org in the same company. Nobody knows who your boss is, including you.',
      options: [
        { text: 'Declare yourself your own manager', clout: 2, chaos: 2 },
        { text: 'Lay low, collect checks, play golf', money: 3, chaos: -1, end: 'faang-rest-and-vest' },
        { text: 'Write a viral "Why I left" post. Don’t leave.', clout: 3, chaos: 1, money: -1 },
      ],
    },
    {
      prompt: 'Deb, now a VP, offers you her old job. It comes with a parking spot and a legal duty to say "let’s take this offline".',
      options: [
        { text: 'Trade the parking spot for more equity', money: 3 },
        { text: 'Take it. Say "double-click" 40x a day.', clout: 3, chaos: -1 },
        { text: 'Decline. Start a newsletter about Deb.', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Your feature ships to 2 billion users. It’s a slightly rounder button. Your launch award is a plexiglass cube.',
      options: [
        { text: 'Trade the cube for a retention grant', money: 3, chaos: -1 },
        { text: 'Put the cube in your profile banner', clout: 3 },
        { text: 'Make the button square at 4:58pm Friday', chaos: 3, clout: 1 },
      ],
    },
  ],
  // Stage 8 — age 45, Midlife arc
  [
    {
      prompt: 'You are a Distinguished Engineer. Your title has more words than your last commit. A midlife crisis approaches.',
      options: [
        { text: 'Buy an electric sports car. Plate: "L8"', money: -2, clout: 3, chaos: 1 },
        { text: 'Go on a silent retreat. Check Slack.', clout: 1, money: 1, chaos: 1 },
        { text: 'Rewrite everything in a new language', chaos: 3 },
      ],
    },
    {
      prompt: 'A 24-year-old on your team calls your architecture "legacy". You built it in your prime. Last year.',
      options: [
        { text: 'Approve their PR with "lgtm, boomer"', chaos: 2, clout: 1 },
        { text: 'Mentor them. Ugh. Fine.', clout: 3, chaos: -1 },
        { text: 'Angel-invest in their side project', money: 2, clout: 1, lane: 'vc' },
      ],
    },
    {
      prompt: 'Kyle, your lifelong rival, is now your manager. One level above you, as foretold in the sandbox. He books a "quick sync".',
      options: [
        { text: 'Coast. Kyle can’t fire your tenure.', money: 3, chaos: -1, end: 'faang-rest-and-vest' },
        { text: 'Manage up until Kyle gets promoted away', clout: 2, money: 1 },
        { text: 'Quit. Build an AI startup to crush Kyle.', chaos: 2, clout: 1, lane: 'ai' },
      ],
    },
    {
      prompt: 'Big Tech panics and launches a blockchain division. They need a "Head of Web3". You once owned a dog coin.',
      options: [
        { text: 'Become Head of Web3. Expense a sports car.', clout: 2, chaos: 2, lane: 'crypto' },
        { text: 'Stay on Search. Take the retention bonus.', money: 3 },
        { text: 'Write the memo that kills the division', clout: 3, chaos: -1 },
      ],
    },
  ],
  // Stage 9 — age 60, Legacy
  [
    {
      prompt: 'Retirement party at Big Tech. They give you a plaque, a hoodie, and revoke your badge before the cake.',
      options: [
        { text: 'Give a 45-minute speech about Kubernetes', clout: 2, chaos: 1 },
        { text: 'Retire to a vineyard with your RSUs', money: 3 },
        { text: 'Come back as a contractor next Monday', money: 1, chaos: 2 },
      ],
    },
    {
      prompt: 'Your old codebase is still running in production. Nobody understands it. They call you "The Oracle".',
      options: [
        { text: 'Charge $900/hour to explain one function', money: 3 },
        { text: 'Write a memoir: "Meets Expectations"', clout: 3 },
        { text: 'Leave one final TODO for future generations', chaos: 2, clout: 1 },
      ],
    },
    {
      prompt: 'Kyle retires at L9, one level above you to the end. His farewell email gets 4,000 reactions. You get to reply-all.',
      options: [
        { text: 'Buy Kyle’s house. Repaint it beige.', money: 3 },
        { text: 'Give a gracious toast. Steal the room.', clout: 3 },
        { text: 'Reply-all with 54 years of receipts', chaos: 3, clout: 1 },
      ],
    },
    {
      prompt: 'Big Tech wants to train an AI on your 30 years of Slack messages. It will replace you. It’s already better at standup.',
      options: [
        { text: 'Sell your Slack history for $2M', money: 3 },
        { text: 'Become the AI’s "senior advisor"', clout: 2, chaos: 1, lane: 'ai' },
        { text: 'Train it only on your worst opinions', chaos: 3, clout: 1 },
      ],
    },
  ],
];
