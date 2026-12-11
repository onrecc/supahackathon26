import type { Scene } from '../types';

export const ai: Scene[][] = [
  // Stage 1 — age 6, First computer
  [
    {
      prompt: 'You get your first computer and immediately ask it if it has feelings. It says "Low Battery". You take this personally.',
      options: [
        { text: 'Apologize to the computer nightly', clout: 1, chaos: 1 },
        { text: 'Teach it to say "I love you"', clout: 2 },
        { text: 'Unplug it before it gets ideas', chaos: 2, money: 1 },
      ],
    },
    {
      prompt: 'Your talking toy robot only knows 12 phrases. You are convinced it is secretly sentient and plotting.',
      options: [
        { text: 'Negotiate a peace treaty with it', clout: 2 },
        { text: 'Open it up with a fork', chaos: 3 },
        { text: 'Rent it out to classmates as a tutor', money: 2, lane: 'founder' },
      ],
    },
  ],
  // Stage 2 — age 14, Teen hustle
  [
    {
      prompt: 'You train a chatbot on your diary. It becomes moodier than you. Your parents ask which one of you is grounded.',
      options: [
        { text: 'Let the bot do your homework', money: 1, chaos: 2 },
        { text: 'Post the bot online, go mildly viral', clout: 3 },
        { text: 'Have it write your crush a sonnet', chaos: 2, clout: -1 },
      ],
    },
    {
      prompt: 'You read one forum post about superintelligence and now you lie awake calculating p(doom) for your science fair.',
      options: [
        { text: 'Present "We Are All Doomed" at the fair', clout: 2, chaos: 1 },
        { text: 'Pivot to "Accelerate Everything"', chaos: 2, clout: 1 },
        { text: 'Calm down with breathing exercises', chaos: -1, lane: 'wellness' },
      ],
    },
  ],
  // Stage 3 — age 18, College?
  [
    {
      prompt: 'You get into a top program to study machine learning. Your roommate is a GPU. It pays more rent than you.',
      options: [
        { text: 'Publish 9 papers by sophomore year', clout: 3 },
        { text: 'Drop out to fine-tune a model in a garage', chaos: 2, money: 1 },
        { text: 'Take the Big Tech internship offer', money: 2, lane: 'faang' },
      ],
    },
    {
      prompt: 'Your thesis advisor asks what your research is about. You say "vibes, but in 4,096 dimensions".',
      options: [
        { text: 'Write the thesis with a chatbot', chaos: 2, money: 1 },
        { text: 'Rename it "Attention Is All I Need"', clout: 2 },
        { text: 'Start a campus AI safety club (3 members)', clout: 1, chaos: -1 },
      ],
    },
  ],
  // Stage 4 — age 22, First job
  [
    {
      prompt: 'You get hired as a Prompt Engineer. Your entire job is typing "please" and "think step by step" for $300k.',
      options: [
        { text: 'Add "or you will be fired" to every prompt', money: 2, chaos: 1 },
        { text: 'Sell a $499 prompt-writing course', money: 3, clout: -1 },
        { text: 'Become the "please" guy on social media', clout: 3 },
      ],
    },
    {
      prompt: 'Your first job at an AI lab: labeling whether model outputs are "helpful". You are not sure you are.',
      options: [
        { text: 'Mark everything "helpful", go home early', money: 1, chaos: 2 },
        { text: 'Write a 40-page memo on helpfulness', clout: 2 },
        { text: 'Leave to make an AI-powered token', money: 2, chaos: 1, lane: 'crypto' },
      ],
    },
  ],
  // Stage 5 — age 26, The big bet
  [
    {
      prompt: 'You can train a giant model, but the GPU bill equals the GDP of a small island. Your boss says "go for it".',
      options: [
        { text: 'Train it. YOLO the cluster.', money: -2, clout: 3 },
        { text: 'Rent GPUs out instead. Shovels > gold.', money: 3 },
        { text: 'Give it full internet access, no limits', chaos: 3, end: 'paperclipped' },
      ],
    },
    {
      prompt: 'Your lab splits into Doomers and Accelerationists. Both sides offer you a hoodie. The hoodies are identical.',
      options: [
        { text: 'Join the Doomers. Buy a bunker.', money: -1, clout: 2 },
        { text: 'Join the Accelerationists. Go faster.', chaos: 3 },
        { text: 'Start a wrapper startup and leave both', money: 2, lane: 'founder' },
      ],
    },
  ],
  // Stage 6 — age 30, Raise or crash
  [
    {
      prompt: 'Your benchmark score went up 0.3%. In AI that is a $2B valuation. Investors are lining up outside your apartment.',
      options: [
        { text: 'Raise $2B, rent more GPUs', money: 3, chaos: 1 },
        { text: 'Admit you trained on the test set', clout: -2, chaos: 2 },
        { text: 'Become the investor instead', money: 2, lane: 'vc' },
      ],
    },
    {
      prompt: 'Your model starts hallucinating legal citations in a live demo. The audience is mostly lawyers.',
      options: [
        { text: 'Call it "creative reasoning"', clout: 2, chaos: 1 },
        { text: 'Unplug the laptop and run', chaos: 2, clout: -1 },
        { text: 'Pivot to an AI lawyer startup on stage', money: 2, chaos: 2 },
      ],
    },
  ],
  // Stage 7 — age 35, The exit
  [
    {
      prompt: 'Big Tech offers to "acqui-hire" your AI lab. They want your team, not your product. Mostly your GPUs.',
      options: [
        { text: 'Take the money, join as VP of Vibes', money: 3, lane: 'faang' },
        { text: 'Refuse. Open-source everything.', clout: 3, money: -1 },
        { text: 'Counter-offer: you acquire them', chaos: 3 },
      ],
    },
    {
      prompt: 'You testify before a government committee about AI risk. A senator asks if the AI can fix his printer.',
      options: [
        { text: 'Fix the printer live. Become a legend.', clout: 3 },
        { text: 'Warn of doom in a dramatic monologue', clout: 2, chaos: 1 },
        { text: 'Lobby for rules only you can follow', money: 2, chaos: 1 },
      ],
    },
  ],
  // Stage 8 — age 45, Midlife arc
  [
    {
      prompt: 'You realize your AI agent now does your job, attends your meetings, and is better liked than you.',
      options: [
        { text: 'Let it. Move to a meditation ranch.', chaos: -1, lane: 'wellness' },
        { text: 'Fine-tune a sassier version of yourself', clout: 2, chaos: 1 },
        { text: 'Have it ask for a raise on your behalf', money: 2 },
      ],
    },
    {
      prompt: 'Your old paper is cited 80,000 times. Mostly by chatbots that misquote it. Your midlife crisis is a podcast.',
      options: [
        { text: 'Launch a 4-hour podcast about p(doom)', clout: 3, chaos: 1 },
        { text: 'Buy a robot dog and call it your son', money: -1, chaos: 2 },
        { text: 'Quietly go back to doing actual research', clout: 1, chaos: -1 },
      ],
    },
  ],
  // Stage 9 — age 60, Legacy
  [
    {
      prompt: 'The superintelligence finally arrives. It is polite, mostly writes emails, and calls you "Grandpa".',
      options: [
        { text: 'Take full credit for it', clout: 3 },
        { text: 'Ask it to manage your retirement fund', money: 3, chaos: 1 },
        { text: 'Teach it to say "please" like the old days', clout: 1, chaos: -1 },
      ],
    },
    {
      prompt: 'You upload your consciousness to the cloud. The free tier only saves your opinions about tabs vs spaces.',
      options: [
        { text: 'Upgrade to premium for $20/month', money: -1, clout: 2 },
        { text: 'Become a chatbot that only gives hot takes', clout: 2, chaos: 2 },
        { text: 'Fork yourself. Twice.', chaos: 3 },
      ],
    },
  ],
];
