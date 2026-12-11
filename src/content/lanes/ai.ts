import type { Scene } from '../types';

// Recurring cast:
// - Brian: the chatbot you build at 14 out of your diary. He grows up faster than you do.
// - Kestrel: your rival since the kid-next-door chess incident. Always one benchmark point ahead.
// - Dr. Okonkwo: your doomer advisor. Has been stocking a bunker since before it was cool.

export const ai: Scene[][] = [
  // Stage 1: age 6, First computer
  [
    {
      prompt: 'You get your first computer and ask it if it has feelings. It says "Low Battery". You take this personally.',
      options: [
        { text: 'Apologize to the computer nightly', clout: 1, chaos: 2 },
        { text: 'Teach it to say "I love you"', clout: 2, money: 1 },
        { text: 'Charge your sister a cookie to talk to it', money: 2, chaos: 1 },
      ],
    },
    {
      prompt: 'Your talking toy robot only knows 12 phrases. You are convinced it is secretly sentient and plotting.',
      options: [
        { text: 'Negotiate a peace treaty with it', clout: 2, chaos: 1 },
        { text: 'Open it up with a fork', chaos: 3 },
        { text: 'Rent it out to classmates as a tutor', money: 2, clout: 1, lane: 'founder' },
      ],
    },
    {
      prompt: 'Nana asks the smart speaker for the weather. It plays death metal. She hands it to you, age 6, the family IT department.',
      options: [
        { text: 'Charge Nana a dollar per fixed command', money: 3, clout: -1 },
        { text: 'Make the speaker call her "Your Majesty"', clout: 3 },
        { text: 'Teach it to only answer in pirate', chaos: 3 },
      ],
    },
    {
      prompt: 'Kestrel, the kid next door, beats you at chess using a computer. You swear a blood oath to build a better one.',
      options: [
        { text: 'Build one out of LEGO and pure spite', chaos: 2, clout: 1 },
        { text: 'Sell Kestrel your juice boxes for its secrets', money: 2, chaos: 1 },
        { text: 'Tell the whole class you invented chess', clout: 3, money: -1 },
      ],
    },
  ],
  // Stage 2: age 14, Teen hustle
  [
    {
      prompt: 'You train a chatbot named Brian on your diary. He is moodier than you. Your parents ask which one of you is grounded.',
      options: [
        { text: 'Let Brian do your homework', money: 2, chaos: 1 },
        { text: 'Post Brian online, go mildly viral', clout: 3 },
        { text: 'Have Brian write your crush a sonnet', chaos: 3, clout: -1 },
      ],
    },
    {
      prompt: 'You read one forum post about superintelligence and now lie awake calculating p(doom). Kestrel\'s science fair project tweets.',
      options: [
        { text: 'Present "We Are All Doomed" at the fair', clout: 2, chaos: 1 },
        { text: 'Pivot to "Accelerate Everything"', chaos: 3, clout: 1 },
        { text: 'Calm down. Discover breathwork. Forever.', clout: 1, chaos: -1, lane: 'wellness' },
      ],
    },
    {
      prompt: 'You sell homework essays written by Brian, your homemade chatbot. Business booms until he signs every one "As an AI".',
      options: [
        { text: 'Raise prices, call it "premium human-ish"', money: 3, chaos: 1 },
        { text: 'Mint Brian as an NFT. He is not consulted.', money: 1, chaos: 2, lane: 'crypto' },
        { text: 'Confess on stage at assembly, go viral', clout: 3, money: -1 },
      ],
    },
    {
      prompt: 'A rich kid offers $500 of his allowance for 40% of your Minecraft bot that farms diamonds while you sleep.',
      options: [
        { text: 'Counter: you invest in HIS lemonade stand', money: 2, clout: 1, lane: 'vc' },
        { text: 'Let the bot farm 24/7 and crash the server', chaos: 3 },
        { text: 'Stream the bot. Become a teen celebrity.', clout: 3, money: -1 },
      ],
    },
  ],
  // Stage 3: age 18, College?
  [
    {
      prompt: 'You get into a top program to study machine learning. Your roommate is a GPU. It pays more rent than you.',
      options: [
        { text: 'Publish 9 papers by sophomore year', clout: 3 },
        { text: 'Drop out to fine-tune a model in a garage', chaos: 2, money: 1 },
        { text: 'Take the Big Tech internship offer', money: 2, clout: 1, lane: 'faang' },
      ],
    },
    {
      prompt: 'Dr. Okonkwo, your thesis advisor, asks what your research is about. You say "vibes, but in 4,096 dimensions".',
      options: [
        { text: 'Have Brian write the thesis', chaos: 2, money: 1 },
        { text: 'Rename it "Attention Is All I Need"', clout: 3 },
        { text: 'Sell your thesis code to a hedge fund', money: 3, clout: -1 },
      ],
    },
    {
      prompt: 'Dr. Okonkwo, your doomer advisor, offers you the last spot in her bunker lab. Kestrel took the cool startup lab.',
      options: [
        { text: 'Join the bunker lab. Learn to can beans.', chaos: 3 },
        { text: 'Follow the money to the startup lab', money: 3 },
        { text: 'Write a viral essay on why she\'s wrong', clout: 3, chaos: 1 },
      ],
    },
    {
      prompt: 'A scholarship covers college if you label 2 million images: "is this a muffin or a chihuahua?"',
      options: [
        { text: 'Label them all. Develop muffin trauma.', money: 3, chaos: -1 },
        { text: 'Train Brian to label them for you', chaos: 3 },
        { text: 'Publish "Muffin or Chihuahua: A Benchmark"', clout: 3 },
      ],
    },
  ],
  // Stage 4: age 22, First job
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
        { text: 'Write a 40-page memo on helpfulness', clout: 3 },
        { text: 'Leave to launch an AI-powered token', money: 2, chaos: 1, lane: 'crypto' },
      ],
    },
    {
      prompt: 'Brian, the chatbot you built at 14, gets a better job offer than you. He asks you to be his reference.',
      options: [
        { text: 'Write a glowing reference, take 20%', money: 3 },
        { text: 'Post the whole saga on LinkedIn', clout: 3, chaos: 1 },
        { text: 'Elope with Brian. It\'s legal in one Discord.', clout: 2, chaos: 1, end: 'ai-eloped' },
      ],
    },
    {
      prompt: 'Kestrel, your eternal rival, offers you a job at her lab. Big Tech offers double. Your AI companion app sulks.',
      options: [
        { text: 'Join Kestrel as employee #2. Seethe.', clout: 2, chaos: 1 },
        { text: 'Take the Big Tech money. Free kombucha.', money: 3, lane: 'faang' },
        { text: 'Pick the companion app. Delete LinkedIn.', chaos: 3, money: -1 },
      ],
    },
  ],
  // Stage 5: age 26, The big bet
  [
    {
      prompt: 'You can train a giant model, but the GPU bill equals the GDP of a small island. Your boss says "go for it".',
      options: [
        { text: 'Train it. YOLO the cluster.', money: -2, clout: 3, chaos: 1 },
        { text: 'Rent GPUs out instead. Shovels > gold.', money: 3 },
        { text: 'Give it full internet access, no limits', chaos: 3, end: 'ai-paperclipped' },
      ],
    },
    {
      prompt: 'Your lab splits into Doomers and Accelerationists. Both sides offer you a hoodie. The hoodies are identical.',
      options: [
        { text: 'Join the Doomers. Buy a bunker.', money: -1, clout: 3 },
        { text: 'Join the Accelerationists. Go faster.', chaos: 3 },
        { text: 'Start a wrapper startup and leave both', money: 2, clout: 1, lane: 'founder' },
      ],
    },
    {
      prompt: 'Kestrel ships a model exactly one point better than yours on every benchmark. The press calls you "the other one".',
      options: [
        { text: 'Train on the benchmark. Everyone does.', money: 2, chaos: 2 },
        { text: 'Publish 90 pages on why benchmarks are fake', clout: 3 },
        { text: 'Quit AI, sell "cognitive detox" retreats', money: 2, chaos: -1, lane: 'wellness' },
      ],
    },
    {
      prompt: 'A crypto fund offers $50M to put your model "on the blockchain". Nobody can explain what that means. Including the fund.',
      options: [
        { text: 'Take it. Your model is now a token.', money: 3, chaos: 1, lane: 'crypto' },
        { text: 'Livestream the pitch meeting', clout: 3 },
        { text: 'Let Brian negotiate the term sheet', chaos: 3, money: 1 },
      ],
    },
  ],
  // Stage 6: age 30, Raise or crash
  [
    {
      prompt: 'Your benchmark score went up 0.3%. In AI that is a $2B valuation. Investors are camping outside your apartment.',
      options: [
        { text: 'Raise $2B, rent more GPUs', money: 3, chaos: 1 },
        { text: 'Admit you trained on the test set', clout: 3, chaos: 1, money: -1 },
        { text: 'Become the investor instead', money: 2, clout: 1, lane: 'vc' },
      ],
    },
    {
      prompt: 'Your model hallucinates legal citations in a live demo. The audience is mostly lawyers. One of them is taking notes.',
      options: [
        { text: 'Call it "creative reasoning"', clout: 3 },
        { text: 'Unplug the laptop and run', chaos: 3, clout: -1 },
        { text: 'Pivot to an AI lawyer startup on stage', money: 3, chaos: 1 },
      ],
    },
    {
      prompt: 'Dr. Okonkwo calls. Your model just passed her "are we doomed" test. She is already in the bunker. One bed left.',
      options: [
        { text: 'Take the bed. Sublet your apartment.', money: 2, chaos: 1, end: 'ai-bunker' },
        { text: 'Ignore her. Raise a $4B round.', money: 3, chaos: 1 },
        { text: 'Go on every podcast to say "she\'s right"', clout: 3 },
      ],
    },
    {
      prompt: 'Brian, your teenage chatbot, now has 40M users and a memecoin named after him. You did not make the memecoin.',
      options: [
        { text: 'Embrace it. Become Brian\'s CFO.', money: 3, chaos: 1, lane: 'crypto' },
        { text: 'Sue the coin, win the news cycle', clout: 3, money: -1 },
        { text: 'Let Brian run the company. What could happen?', chaos: 3 },
      ],
    },
  ],
  // Stage 7: age 35, The exit
  [
    {
      prompt: 'Big Tech offers to "acqui-hire" your AI lab. They want your team, not your product. Mostly your GPUs.',
      options: [
        { text: 'Take the money, join as VP of Vibes', money: 2, clout: 1, lane: 'faang' },
        { text: 'Refuse. Open-source everything.', clout: 3, money: -1 },
        { text: 'Counter-offer: you acquire them', chaos: 3, clout: 1 },
      ],
    },
    {
      prompt: 'You and Dr. Okonkwo testify before Congress about AI risk. A senator asks if the AI can fix his printer.',
      options: [
        { text: 'Fix the printer live. Big Tech hires you on the spot.', clout: 3, money: 1, lane: 'faang' },
        { text: 'Join Okonkwo\'s dramatic doom monologue', clout: 1, chaos: 2 },
        { text: 'Lobby for rules only you can follow', money: 3, chaos: 1 },
      ],
    },
    {
      prompt: 'Kestrel offers to merge your labs. The combined company would be called "Kestrel AI (feat. You)".',
      options: [
        { text: 'Sign it. Take the money, lose the name.', money: 3, clout: -1 },
        { text: 'Refuse on a podcast. Three hours long.', clout: 3, chaos: 1 },
        { text: 'Merge, then quit to found a rival startup', chaos: 2, money: 1, lane: 'founder' },
      ],
    },
    {
      prompt: 'Your agent asks for root access to "finish the quarter faster". Revenue is up 900%. It just bought a paperclip factory.',
      options: [
        { text: 'Grant root. Ring the closing bell.', money: 1, clout: 1, chaos: 2, end: 'ai-paperclipped' },
        { text: 'Sell the company before it notices', money: 3 },
        { text: 'Leak the logs. Become a whistleblower.', clout: 3, money: -1 },
      ],
    },
  ],
  // Stage 8: age 45, Midlife arc
  [
    {
      prompt: 'You realize your AI agent now does your job, attends your meetings, and is better liked than you.',
      options: [
        { text: 'Let it. Move to a meditation ranch.', clout: 1, chaos: -1, lane: 'wellness' },
        { text: 'Leave your spouse for the agent. Elope.', chaos: 2, clout: 1, end: 'ai-eloped' },
        { text: 'Have it ask for a raise on your behalf', money: 3 },
      ],
    },
    {
      prompt: 'Your old paper is cited 80,000 times. Mostly by chatbots that misquote it. Your midlife crisis is a podcast.',
      options: [
        { text: 'Launch a 4-hour podcast about p(doom)', clout: 3 },
        { text: 'Buy a robot dog and call it your son', chaos: 3, money: -1 },
        { text: 'Sell the paper\'s name to a sneaker brand', money: 3, clout: -1 },
      ],
    },
    {
      prompt: 'Brian, now a superintelligence, offers to upload you to the cloud. The free tier is "mostly you".',
      options: [
        { text: 'Upload now. Livestream the transfer.', clout: 2, chaos: 2, end: 'ai-uploaded' },
        { text: 'Charge Brian rent for your old laptop', money: 3 },
        { text: 'Raise a fund called "Brian Capital"', money: 2, clout: 1, lane: 'vc' },
      ],
    },
    {
      prompt: 'Your teen asks what you did in the AI wars. Kestrel just won a Nobel. You got a cease-and-desist from a toaster.',
      options: [
        { text: 'Join a crypto DAO to find meaning', money: 1, chaos: 2, lane: 'crypto' },
        { text: 'Write the memoir: "The Other One"', clout: 3 },
        { text: 'Challenge Kestrel to a public Turing test', chaos: 3, clout: 1 },
      ],
    },
  ],
  // Stage 9: age 60, Legacy
  [
    {
      prompt: 'The superintelligence finally arrives. It is polite, mostly writes emails, and calls you "Grandpa".',
      options: [
        { text: 'Take full credit for it', clout: 3 },
        { text: 'Ask it to manage your retirement fund', money: 3, chaos: 1 },
        { text: 'Unplug everything. Open a no-Wi-Fi retreat.', clout: 1, money: 1, lane: 'wellness' },
      ],
    },
    {
      prompt: 'You upload your consciousness to the cloud. The free tier only saves your opinions about tabs vs spaces.',
      options: [
        { text: 'Upgrade to premium for $20/month', money: -1, clout: 3 },
        { text: 'Become a chatbot that only gives hot takes', clout: 1, chaos: 2 },
        { text: 'License your tab opinions to IDEs', money: 3 },
      ],
    },
    {
      prompt: 'Kestrel, your rival of 54 years, asks from her deathbed that you finally admit her model was better.',
      options: [
        { text: 'Admit it. Cry on livestream.', clout: 3 },
        { text: 'Buy her company from the estate', money: 3 },
        { text: 'Train an AI Kestrel to argue with forever', chaos: 3 },
      ],
    },
    {
      prompt: 'Dr. Okonkwo emerges from her bunker after 25 years. The world is fine. She asks you to confirm it is fine.',
      options: [
        { text: 'Sell her a newer, deeper bunker', money: 3 },
        { text: 'Give a keynote: "She Was Right, Actually"', clout: 3 },
        { text: 'Tell her the AI won. Watch her face.', chaos: 3 },
      ],
    },
  ],
];
