import type { Scene } from '../types';

export const faang: Scene[][] = [
  // Stage 1 — age 6, First computer
  [
    {
      prompt: 'Your dad brings home a work laptop with a sticker that says "Property of Big Tech". You sense destiny and a lanyard.',
      options: [
        { text: 'Wear his badge to kindergarten', clout: 2 },
        { text: 'Request a 1:1 to discuss snack budget', money: 1, clout: 1 },
        { text: 'Delete System32 to see what happens', chaos: 3 },
      ],
    },
    {
      prompt: 'Your first computer has one game: a typing tutor. You treat it like a performance review.',
      options: [
        { text: 'Hit 40 WPM and demand a promo', clout: 2 },
        { text: 'Write your own self-assessment in crayon', clout: 1, chaos: 1 },
        { text: 'Sell your sister’s login for candy', money: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 2 — age 14, Teen hustle
  [
    {
      prompt: 'You grind LeetCode in the school library while classmates go to parties. You have solved 300 mediums and 0 conversations.',
      options: [
        { text: 'Grind 300 more. Hards this time.', clout: 1, money: 1 },
        { text: 'Start a paid LeetCode Discord', money: 2, lane: 'founder' },
        { text: 'Go to one party. Explain Big-O there.', chaos: 2, clout: -1 },
      ],
    },
    {
      prompt: 'You land a summer internship at Big Tech by lying about being 16. They give you a hoodie and zero tasks.',
      options: [
        { text: 'Eat 400 free kombuchas', money: 1, chaos: 1 },
        { text: 'Ship a feature nobody asked for', clout: 2, chaos: 1 },
        { text: 'Network aggressively at the ball pit', clout: 2 },
      ],
    },
  ],
  // Stage 3 — age 18, College?
  [
    {
      prompt: 'You get into a fancy CS program. Big Tech recruiters are already at orientation handing out branded water bottles.',
      options: [
        { text: 'Major in CS, minor in internships', money: 2, clout: 1 },
        { text: 'Drop out, get the offer anyway', money: 2, chaos: 2 },
        { text: 'Take one ethics class. Feel things.', clout: 1, lane: 'wellness' },
      ],
    },
    {
      prompt: 'A recruiter DMs you on a professional networking site: "Your profile is a great fit!" Your profile is blank.',
      options: [
        { text: 'Reply with a 9-page cover letter', clout: 1, chaos: 1 },
        { text: 'Negotiate a signing bonus at 18', money: 3 },
        { text: 'Ghost them. Play hard to hire.', clout: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 4 — age 22, First job
  [
    {
      prompt: 'Day one at Big Tech. Your onboarding is 47 Confluence pages and a laptop that needs 14 hours of updates.',
      options: [
        { text: 'Read every page. Become the wiki.', clout: 2 },
        { text: 'Push to prod on day one', chaos: 3, clout: 1 },
        { text: 'Locate all four free cafeterias', money: 1, chaos: -1 },
      ],
    },
    {
      prompt: 'You are an L3 now. Your manager says the path to L4 is "impact". Nobody can define impact.',
      options: [
        { text: 'Write a design doc about design docs', clout: 2 },
        { text: 'Rewrite the build system for fun', chaos: 2, clout: 1 },
        { text: 'Quietly start a side project at 2am', chaos: 1, money: 1, lane: 'founder' },
      ],
    },
  ],
  // Stage 5 — age 26, The big bet
  [
    {
      prompt: 'Your RSUs just vested and the stock is up 40%. Your financial advisor is a guy named Chad from the gym.',
      options: [
        { text: 'Hold forever. Diamond lanyard.', money: 2, chaos: -1 },
        { text: 'Sell it all for a magic internet coin', money: -1, chaos: 3, lane: 'crypto' },
        { text: 'Buy a 1-bedroom condo for $1.4M', money: -2, clout: 2 },
      ],
    },
    {
      prompt: 'A new VP wants a team for a moonshot: smart glasses for dogs. Your gut says no. Your RSU refresh says yes.',
      options: [
        { text: 'Join Dog Vision. Woof.', clout: 2, chaos: 2 },
        { text: 'Stay on the boring ads team', money: 3 },
        { text: 'Pitch cat glasses instead', clout: 1, chaos: 2 },
      ],
    },
  ],
  // Stage 6 — age 30, Raise or crash
  [
    {
      prompt: 'Perf review season. Your packet for L6 is 30 pages. Your skip-level read the title and said "nice".',
      options: [
        { text: 'Add a 31st page of peer feedback', clout: 2 },
        { text: 'Threaten to leave for a competitor', money: 3, chaos: 1 },
        { text: 'Accept "Meets Expectations" with grace', chaos: -1, money: 1 },
      ],
    },
    {
      prompt: 'Layoffs hit via a 6am email. Your badge still works. For now. The snacks have been downgraded to almonds.',
      options: [
        { text: 'Work so hard they forget to fire you', money: 2, chaos: 1 },
        { text: 'Post "Open to Work" with a sad selfie', clout: 2, chaos: 1 },
        { text: 'Take severance, go raise money', money: 1, chaos: 2, lane: 'vc' },
      ],
    },
  ],
  // Stage 7 — age 35, The exit
  [
    {
      prompt: 'You hit L7. Your job is now attending meetings about meetings. You have 11 direct reports and 0 hobbies.',
      options: [
        { text: 'Golden handcuffs: tighten them', money: 3, clout: -1 },
        { text: 'Volunteer for the reorg committee', chaos: 3, end: 'reorg-limbo' },
        { text: 'Quit to "explore AI opportunities"', clout: 2, chaos: 1, lane: 'ai' },
      ],
    },
    {
      prompt: 'Your org gets acquired by a different org in the same company. Nobody knows who your boss is, including you.',
      options: [
        { text: 'Declare yourself your own manager', clout: 2, chaos: 2 },
        { text: 'Lay low, collect checks, play golf', money: 2, chaos: -1 },
        { text: 'Write a viral "Why I left" blog post', clout: 3, money: -1 },
      ],
    },
  ],
  // Stage 8 — age 45, Midlife arc
  [
    {
      prompt: 'You are a Distinguished Engineer. Your title has more words than your last commit. A midlife crisis approaches.',
      options: [
        { text: 'Buy an electric sports car', money: -2, clout: 2 },
        { text: 'Go on a silent retreat. Check Slack.', chaos: -1, clout: 1 },
        { text: 'Rewrite everything in a new language', chaos: 3 },
      ],
    },
    {
      prompt: 'A 24-year-old on your team calls your architecture "legacy". You built it in your prime. Last year.',
      options: [
        { text: 'Approve their PR with "lgtm, boomer"', clout: 1, chaos: 1 },
        { text: 'Mentor them. Ugh. Fine.', clout: 2 },
        { text: 'Angel-invest in their side project', money: 1, clout: 1, lane: 'vc' },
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
        { text: 'Come back as a contractor next Monday', money: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Your old codebase is still running in production. Nobody understands it. They call you "The Oracle".',
      options: [
        { text: 'Charge $900/hour to explain one function', money: 3 },
        { text: 'Write a memoir: "Meets Expectations"', clout: 2 },
        { text: 'Leave one final TODO for future generations', chaos: 2, clout: 1 },
      ],
    },
  ],
];
