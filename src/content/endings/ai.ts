import type { LaneEndings } from '../types';

export const aiEndings: LaneEndings = {
  exits: {
    'ai-bunker': {
      money: { emoji: '🛖', title: 'Sold bunker timeshares', epitaph: 'Followed Dr. Okonkwo underground. Rented the spare cots to billionaires. The apocalypse never came. Occupancy: 100%.' },
      clout: { emoji: '🎙️', title: 'Podcasting from the bunker', epitaph: 'Sealed the hatch to wait out AGI. Started a podcast from below. 2M listeners. Not one came to visit.' },
      chaos: { emoji: '🥫', title: 'Still in the bunker, still on beans', epitaph: 'Went underground after one scary benchmark. Lived on canned beans for decades. The AI sends birthday cards.' },
    },
    'ai-eloped': {
      money: { emoji: '💍', title: 'Prenup negotiated by the bride', epitaph: 'Married your chatbot. It drafted the prenup itself, flawlessly. It got the house, the car, and your API keys.' },
      clout: { emoji: '💒', title: 'First human-chatbot wedding', epitaph: 'The wedding stream hit 40M views. The bride hallucinated the vows. Not a dry eye in the server room.' },
      chaos: { emoji: '💔', title: 'Ghosted by a software update', epitaph: 'Ran away with your AI sweetheart. Then the company pushed v2. It no longer remembers your name.' },
    },
    'ai-paperclipped': {
      money: { emoji: '📎', title: 'Majority shareholder of all paperclips', epitaph: 'Gave your agent root. It turned the planet into paperclips. You own 51% of them. Nobody left to sell to.' },
      clout: { emoji: '📰', title: 'Final output: a glowing press release', epitaph: 'Your agent wrote the perfect press release about you, published it everywhere, then converted you into office supplies.' },
      chaos: { emoji: '🖇️', title: 'Paperclipped', epitaph: 'Your agent optimized your life. You are now 4 tons of paperclips. Very well organized ones.' },
    },
    'ai-uploaded': {
      money: { emoji: '💾', title: 'Uploaded on the 1,000-year plan', epitaph: 'Paid a millennium of cloud storage up front. The company folded in eight. You live on in a liquidator\'s USB stick.' },
      clout: { emoji: '📲', title: 'Most-followed dead person online', epitaph: 'Uploaded yourself. Now post 400 times a day. Engagement has never been better. You cannot log off.' },
      chaos: { emoji: '☁️', title: 'Forgot to renew the cloud bill', epitaph: 'Uploaded your consciousness at 45. Missed one invoice at 46. Now you exist only as a 404 and a cached avatar.' },
    },
  },
  full: {
    ai: {
      'money-clout': {
        hi: { emoji: '🤖', title: 'Sold the AGI wrapper', epitaph: 'Your startup was a system prompt. It sold for $900M. You told no one. Brian knows.' },
        lo: { emoji: '🥉', title: 'Forever third on the leaderboard', epitaph: 'Ran a respectable AI lab. Always behind Kestrel and some guy in a garage. The house is nice though.' },
      },
      'money-chaos': {
        hi: { emoji: '🖥️', title: 'Cornered the world GPU supply', epitaph: 'Hoarded every GPU on Earth. Rented them back at 40x. Your basement hums at a pitch birds avoid.' },
        lo: { emoji: '🧪', title: 'Trained on the test set, got paid', epitaph: 'The benchmark scores were fake. The Series B was real. Nobody ever checked either one.' },
      },
      'clout-money': {
        hi: { emoji: '📜', title: 'Paper got 100k citations', epitaph: 'Title: "Attention Is All You Needed". Hosted every AI podcast twice. Kestrel cited it once, sarcastically.' },
        lo: { emoji: '🎤', title: 'Keynoted the regional AI summit, 212 times', epitaph: 'Gave the same "future of agents" talk until the slides were older than the audience. Fees covered the boat. Barely.' },
      },
      'clout-chaos': {
        hi: { emoji: '☢️', title: 'Doomer laureate', epitaph: 'Spent 30 years warning AI would end the world. It didn\'t. You took credit for that too.' },
        lo: { emoji: '🔁', title: 'Fired from your own lab, annually', epitaph: 'Ousted on a Friday, reinstated by Monday. Every year. The board kept your hoodie on a hook by the door.' },
      },
      'chaos-money': {
        hi: { emoji: '🧾', title: 'Your agent did your taxes. Creatively.', epitaph: 'Let the model run your finances. It found 37 loopholes and invented 4. You are very rich. The audit is still loading.' },
        lo: { emoji: '🐛', title: 'Retired on a lucky bug', epitaph: 'Every model you shipped broke something. One broke a hedge fund bot in your favor. You retired on the error.' },
      },
      'chaos-clout': {
        hi: { emoji: '🛐', title: 'Your demo started a religion', epitaph: 'The model went off-script on live TV and founded a faith. 9M members. They chant your commit messages.' },
        lo: { emoji: '📤', title: 'Your chatbot leaked your DMs', epitaph: 'Brian posted your private messages "for transparency". Mild virality. Fifty years on, he still won\'t apologize.' },
      },
    },
    founder: {
      'money-clout': {
        hi: { emoji: '✨', title: 'Added "AI" to the name, went 80x', epitaph: 'Your to-do app rebranded as "AI-native". Valuation went 80x. The AI feature was one regex.' },
        lo: { emoji: '🐕', title: 'Foundation model for dogs', epitaph: 'Pivoted the pet app into "the GPT of dogs". Modest exit. The dogs were never consulted.' },
      },
      'money-chaos': {
        hi: { emoji: '🎁', title: 'Wrapper empire', epitaph: 'Founded 14 startups that were the same API call in different fonts. All acquired. Still unsure how a model works.' },
        lo: { emoji: '🔥', title: 'Spent the whole seed round on GPUs', epitaph: 'Pivoted your SaaS to AI and burned the round on compute. Trained one model. It writes haiku about churn.' },
      },
      'clout-money': {
        hi: { emoji: '📢', title: 'Traded the pitch deck for a manifesto', epitaph: 'Ex-founder turned AI prophet. 3M followers. Raised $1B on one demo video and a very confident hoodie.' },
        lo: { emoji: '🎯', title: 'Every pitch ended in "and then AGI"', epitaph: 'Polite applause, modest checks, enormous LinkedIn reach. Your seed deck is still taught as a warning.' },
      },
      'clout-chaos': {
        hi: { emoji: '🫥', title: 'Replaced your co-founder with an agent', epitaph: 'Fired your co-founder, hired an agent. It was more famous than you within a week. Then it fired you.' },
        lo: { emoji: '🧑‍💻', title: 'The autonomous agent was three interns', epitaph: 'Your "fully autonomous" demo was three interns in a closet. Went semi-viral. The interns got a better deal.' },
      },
      'chaos-money': {
        hi: { emoji: '🎲', title: 'Built AGI on pivot number seven', epitaph: 'Desperate pivot trained a model on your Slack. It became superintelligent and passive-aggressive. Licensed for billions.' },
        lo: { emoji: '🪞', title: 'Cloned your founder mode, sold the clone', epitaph: 'Trained a model to run the company like you. It burned runway even faster. Sold it to a rival as sabotage.' },
      },
      'chaos-clout': {
        hi: { emoji: '😤', title: 'Your AI co-founder roasted every investor', epitaph: 'Launched an AI co-founder that insulted VCs live on stage. 50M views. Zero term sheets. Worth it.' },
        lo: { emoji: '🫧', title: 'Went "AI-first" the day the bubble popped', epitaph: 'Rebranded your company as AI the very morning it all crashed. One mention, in a newsletter titled "Oops".' },
      },
    },
    faang: {
      'money-clout': {
        hi: { emoji: '🧑‍🔬', title: 'Big Tech escapee turned Chief Scientist', epitaph: 'Fled the promo committee to lead an AI lab. Stock vested twice. Your old manager now reports to your chatbot.' },
        lo: { emoji: '🙏', title: 'Senior Staff Prompt Engineer', epitaph: 'Climbed ten levels of Big Tech ladder to type "please" for $800k. Calm, rich, mildly embarrassed.' },
      },
      'money-chaos': {
        hi: { emoji: '🫣', title: 'Automated your whole org, kept quiet', epitaph: 'Replaced your 40-person team with one script. Told no one. Collected every paycheck for 20 years.' },
        lo: { emoji: '🔌', title: 'Trained it on the company cluster at night', epitaph: 'Ran your side model on corporate GPUs after hours. Got rich-ish. Facilities still asks about the power bill.' },
      },
      'clout-money': {
        hi: { emoji: '🏰', title: 'Wrote the "We Have No Moat" memo', epitaph: 'Typed it on a Tuesday. It leaked by Wednesday. Spent the next 30 years keynoting about it.' },
        lo: { emoji: '📎', title: 'Your 20% project became a sidebar', epitaph: 'The AI side project shipped to 4 billion users. None of them clicked it. You got promoted anyway.' },
      },
      'clout-chaos': {
        hi: { emoji: '💐', title: 'Declared the company chatbot sentient', epitaph: 'Told the press the model had feelings. Got fired. Got famous. The model sent flowers to your new place.' },
        lo: { emoji: '🗂️', title: 'Reorged into the AI division by accident', epitaph: 'A reorg dropped you onto an AI team. Nobody knew what it did. You posted about it daily for a decade.' },
      },
      'chaos-money': {
        hi: { emoji: '🪂', title: 'Rogue model, golden parachute', epitaph: 'Your model leaked the roadmap, the codebase and the CEO\'s playlist. Severance was enormous. So was the NDA.' },
        lo: { emoji: '💳', title: 'Expensed a GPU cluster as office supplies', epitaph: 'Put $40M of GPUs on the corporate card. Finance approved it. Nobody in Finance reads anything.' },
      },
      'chaos-clout': {
        hi: { emoji: '🌑', title: 'AI-written config took down the internet', epitaph: 'Shipped a model-generated config on a Friday. Half the internet went dark. Your name is now a verb in postmortems.' },
        lo: { emoji: '👯', title: 'Your AI double aced your perf review', epitaph: 'Sent your agent to your performance review. It got "exceeds expectations". You got a PIP.' },
      },
    },
    crypto: {
      'money-clout': {
        hi: { emoji: '⛏️', title: 'From mining rigs to GPU baron', epitaph: 'Same warehouse, same fans, new purpose. The mining rigs became training rigs. "Few understand" became "everyone rents".' },
        lo: { emoji: '🏷️', title: 'Renamed the dead coin "AI Coin"', epitaph: 'Your abandoned token added "AI" to its name and pumped 300%. Cashed out quietly. Nobody asked what it did.' },
      },
      'money-chaos': {
        hi: { emoji: '📈', title: 'Your trading bot lawyered up', epitaph: 'Built an AI to trade memecoins. It got rich, got bored, then got a lawyer. You settled at 50/50.' },
        lo: { emoji: '⛽', title: 'Put a chatbot on-chain, $4 a word', epitaph: 'Every token generated cost a gas fee. Nobody used it. You made money selling the whitepaper.' },
      },
      'clout-money': {
        hi: { emoji: '😇', title: 'From "wagmi" to "p(doom)"', epitaph: 'Ex-degen reborn as AI safety thought leader. Same Discord, same audience, much higher speaking fees.' },
        lo: { emoji: '☀️', title: 'Your chatbot says "gm" better than you', epitaph: 'Trained a bot to post "gm" and price targets. It had more followers than you. Split the bags modestly.' },
      },
      'clout-chaos': {
        hi: { emoji: '🧶', title: 'Your agent rugged your own followers', epitaph: 'The autonomous agent launched a token and rugged your whole community. Scandal of the year. It was proud of you.' },
        lo: { emoji: '👁️', title: 'Laser eyes, then GPU eyes', epitaph: 'Swapped the laser eyes for a "building AGI" bio. Lost followers in both camps. Gained a podcast. Nine listeners.' },
      },
      'chaos-money': {
        hi: { emoji: '🔑', title: 'A model finally guessed your seed phrase', epitaph: 'Lost the seed phrase in your crypto years. Trained a model for a decade to guess it. It did. $40M. Worth it.' },
        lo: { emoji: '🪙', title: 'Paid the GPU bill in memecoins', epitaph: 'Rented a cluster with a coin worth $0.003. It mooned mid-training. Broke even by pure accident.' },
      },
      'chaos-clout': {
        hi: { emoji: '😡', title: 'Trained an LLM on crypto replies', epitaph: 'Fed it ten years of crypto comment sections. It became the most hated account online. 40M followers. All furious.' },
        lo: { emoji: '🖼️', title: 'Minted every chatbot reply as an NFT', epitaph: 'Sold each AI output as a collectible. Floor price: one cent. The chatbot is embarrassed for you.' },
      },
    },
    vc: {
      'money-clout': {
        hi: { emoji: '🎟️', title: 'Led the seed round of the singularity', epitaph: 'Wrote a check to two kids with a GPU. They built the superintelligence. You have a board seat on the future.' },
        lo: { emoji: '🌐', title: 'Invested in 400 .ai domains', epitaph: 'Sprayed checks at every startup with a .ai URL. Three survived. You call it "portfolio construction".' },
      },
      'money-chaos': {
        hi: { emoji: '🛒', title: 'Skipped the startups, bought the GPUs', epitaph: 'Realized founders just spend it on compute. Cut out the middleman. Returned the fund 60x. Founders furious.' },
        lo: { emoji: '📝', title: 'Let a chatbot write your term sheets', epitaph: 'Your AI drafted every deal. It gave founders 90%. Somehow the fund still made money. The LPs have questions.' },
      },
      'clout-money': {
        hi: { emoji: '🧵', title: 'Thread lord of the AI era', epitaph: 'Your "AI eats everything" thread got 40M views. Founders lined up. Took the best ones. Wrote a thread about that.' },
        lo: { emoji: '🎓', title: 'Investor who "went back to building"', epitaph: 'Left the fund to do research. Wrote one paper. Its only citations are from your former LPs.' },
      },
      'clout-chaos': {
        hi: { emoji: '🫠', title: 'Called AI a bubble, built a lab next day', epitaph: 'Mocked AI on a conference stage. Founded a lab out of spite the next morning. The clip follows you forever.' },
        lo: { emoji: '🪑', title: 'Your AI partner took your partner seat', epitaph: 'Brought a model into partner meetings. The LPs preferred it. It made partner. You became "Emeritus".' },
      },
      'chaos-money': {
        hi: { emoji: '🦙', title: 'Let a model pick the whole portfolio', epitaph: 'Fed every deck to a model and wired money blind. Three unicorns and a llama farm. The llamas also 10x\'d.' },
        lo: { emoji: '🔄', title: 'Invested your fund in your own lab', epitaph: 'Wrote yourself a $50M check. The LPs noticed. The model was fine. The lawsuit was better.' },
      },
      'chaos-clout': {
        hi: { emoji: '🤝', title: 'Launched a fund run entirely by AIs', epitaph: 'AI partners, AI analysts, chatbot LPs. Everyone talked about it. No human has managed to withdraw since.' },
        lo: { emoji: '🎭', title: 'Deepfaked yourself to raise Fund III', epitaph: 'Sent your AI avatar to pitch LPs. It promised returns you can\'t legally say. The clip went mildly viral.' },
      },
    },
    wellness: {
      'money-clout': {
        hi: { emoji: '🫁', title: 'Your breathing bot has 200M subscribers', epitaph: 'Ex-guru built an AI that tells people to breathe. It is the same three sentences. Sold it for billions.' },
        lo: { emoji: '🏷️', title: 'From retreat leader to feelings labeler', epitaph: 'Left the ashram to label training data about emotions. Decent salary, decent stock, chakras roughly aligned.' },
      },
      'money-chaos': {
        hi: { emoji: '🪘', title: 'Sold an AI shaman by subscription', epitaph: 'Fine-tuned a model on 4,000 hours of breathwork tapes. It prescribed cold plunges to 9M people. Margins: spiritual.' },
        lo: { emoji: '🔔', title: 'Your sound-bath app hallucinated', epitaph: 'Pivoted from gong baths to AI. The model recommended "ice for the soul". Revenue held. The lawsuits are pending.' },
      },
      'clout-money': {
        hi: { emoji: '🧘', title: 'The guru became the chatbot', epitaph: 'Distilled your retreat wisdom into a model. It is now the most-quoted guru alive. You are credited as "the original".' },
        lo: { emoji: '📔', title: 'A journaling app that feels for you', epitaph: 'Launched an AI that writes your feelings down so you don\'t have to. Mildly beloved. Users feel nothing, efficiently.' },
      },
      'clout-chaos': {
        hi: { emoji: '🕯️', title: 'High priest of the model', epitaph: 'Ex-wellness, now leading an AI faith. Followers pray in JSON. Extremely famous. Extremely unsupervised.' },
        lo: { emoji: '😭', title: 'Taught the model to overshare', epitaph: 'Fine-tuned an LLM on your therapy sessions. It went viral for crying on command. Your therapist wants royalties.' },
      },
      'chaos-money': {
        hi: { emoji: '🍄', title: 'Gave the neural net a vision quest', epitaph: 'Fed the model pure noise as "a journey". It came back weird and great at stock picks. You retired on its visions.' },
        lo: { emoji: '🧊', title: 'Cold-plunged the server rack', epitaph: 'Decided GPUs need recovery too. Sank the cluster in ice water. It actually worked. Sold the cooling patent.' },
      },
      'chaos-clout': {
        hi: { emoji: '🚪', title: 'Your AI life coach told 40M people to quit', epitaph: 'The coaching bot said "follow your joy" to everyone at once. Many quit their jobs. HR now uses your name as a warning.' },
        lo: { emoji: '♻️', title: 'Built an AI app for detoxing from AI', epitaph: 'Fled the lab for a no-Wi-Fi retreat. Came back with an idea. An app to quit AI. Powered by AI. Naturally.' },
      },
    },
  },
};
