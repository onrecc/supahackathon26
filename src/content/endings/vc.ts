import type { LaneEndings } from '../types';

export const vcEndings: LaneEndings = {
  exits: {
    'vc-subpoena': {
      money: { emoji: '⚖️', title: 'Settled with the SEC, kept the boat', epitaph: 'Paid a fine smaller than one quarter of fees. Neither admitted nor denied. Mostly denied. Boat renamed "No Comment."' },
      clout: { emoji: '🎙️', title: 'Turned your deposition into a podcast', epitaph: 'Leaked your own deposition. "Episode 1: The Binder" hit #3 in Business. The SEC is a listener. Also a co-host, legally.' },
      chaos: { emoji: '🚔', title: 'Perp walk in a fleece vest', epitaph: 'Led out at dawn in a fleece vest. The vest got its own Wikipedia page. The judge did not accept "vibes-based valuation."' },
    },
    'vc-lp-revolt': {
      money: { emoji: '📉', title: 'Fired by your LPs, kept the fees', epitaph: 'Uncle Marty led the coup. You lost the fund but kept 2% of nothing for ten years. Your lawyer called it a win.' },
      clout: { emoji: '📻', title: 'LPs revolted, fund became a podcast', epitaph: 'Uncle Marty seized the fund. You kept the brand. It now invests exclusively in your own podcast.' },
      chaos: { emoji: '🔒', title: 'Locked out of your own fund', epitaph: 'LPs changed the Slack password. Uncle Marty is managing partner now. He bought a boat with the first distribution.' },
    },
    'vc-family-office': {
      money: { emoji: '🏰', title: 'Retired into a family office of one', epitaph: 'Sold at the open. Hired 14 people to manage your money. They mostly manage each other. You manage the ranch dog.' },
      clout: { emoji: '🤠', title: 'Ranch-posting full time', epitaph: 'Logged off forever, then logged on to post sunsets daily. "Touch grass," you wrote, to 900k people, from a phone.' },
      chaos: { emoji: '🐎', title: 'Bought a ranch, started a horse fund', epitaph: 'Moved to a ranch to slow down. Launched a venture fund run by horses. The horses outperformed Thad. Twice.' },
    },
    'vc-desert-city': {
      money: { emoji: '🏜️', title: 'Founded a city, sold it to a data center', epitaph: 'Bought 40,000 acres of desert. Built nothing. Flipped the land to a server farm. Called it "urbanism" on the podcast.' },
      clout: { emoji: '🏙️', title: 'Mayor of a startup city, pop. 11', epitaph: 'Built a city in the desert. Residents: you, nine founders, a podcast crew. Named the only street after yourself.' },
      chaos: { emoji: '🌵', title: 'Seceded from the state over a water bill', epitaph: 'Declared a "network state" in the sand. Seceded over a water bill. National currency: a token Thad shorted.' },
    },
  },
  full: {
    vc: {
      'money-clout': {
        hi: { emoji: '🦄', title: 'Returned the fund 40x', epitaph: 'One lucky check into a dog-walking app. Explained it as "thesis-driven." Keynoted every LP summit until 80.' },
        lo: { emoji: '🦺', title: 'Top-quartile, technically', epitaph: 'Fund returned 1.4x. Picked the one benchmark that made it top-quartile. LinkedIn says "consistent." Uncle Marty says "meh."' },
      },
      'money-chaos': {
        hi: { emoji: '🎰', title: 'Rich off the one deck you never read', epitaph: 'Signed a term sheet while boarding a flight. It was Dex\'s dog app. Returned the fund 60x. Still hasn\'t read the deck.' },
        lo: { emoji: '🧾', title: 'Management fees were the real product', epitaph: 'Lost money on nearly every deal for 30 years. Charged 2% the whole time. Retired comfortable and deeply unaccountable.' },
      },
      'clout-money': {
        hi: { emoji: '🧵', title: 'Thread lord', epitaph: 'Wrote 12,000 threads. Got paid to write the 12,001st. Your eulogy is a thread. 1/97.' },
        lo: { emoji: '🎤', title: 'Famous for a 2x2 nobody uses', epitaph: 'Named a 2x2 matrix after yourself. Taught it at Stanford-adjacent events. Made exactly one good investment, by accident.' },
      },
      'clout-chaos': {
        hi: { emoji: '📣', title: 'Ratioed by an entire generation', epitaph: 'Posted daily for 40 years. Started four wars about remote work. Your last post, "building," got 2M likes, mostly bots.' },
        lo: { emoji: '🗯️', title: 'Reply guy emeritus', epitaph: 'Replied "this" to 80,000 posts. Thad blocked you in 2031. You framed the screenshot like a term sheet.' },
      },
      'chaos-money': {
        hi: { emoji: '🎲', title: 'Spray and pray legend', epitaph: 'Invested in 900 startups. 899 died. The 900th paid for everything. You call it "portfolio construction."' },
        lo: { emoji: '🎯', title: 'Picked deals by dartboard, broke even', epitaph: 'Threw darts at pitch decks for 30 years. Matched the index exactly. LPs couldn\'t decide whether to sue or hug you.' },
      },
      'chaos-clout': {
        hi: { emoji: '🔥', title: 'Main character of every VC scandal', epitaph: 'Hot-tub deals, leaked memos, a fund named after a meme. Every scandal had your face on it. The documentary got three seasons.' },
        lo: { emoji: '🫠', title: 'Forever "the guy who tweeted the deck"', epitaph: 'Leaked a board deck at 22. Spent 38 years explaining it. Thad still sends the screenshot to every new hire.' },
      },
    },
    founder: {
      'money-clout': {
        hi: { emoji: '💼', title: 'Founder turned kingmaker', epitaph: 'Sold your startup, then funded everyone who copied it. Tells founders "I\'ve been in your shoes." The shoes were custom.' },
        lo: { emoji: '🪑', title: 'Ex-founder with a modest Fund I', epitaph: 'Small exit, $12M fund. Interrupted every pitch to tell your own founder story. Returned 1.3x and 4,000 anecdotes.' },
      },
      'money-chaos': {
        hi: { emoji: '🔪', title: 'Funded your old startup\'s killers', epitaph: 'Ex-founder. Backed every startup trying to kill your old one. One finally did. You owned 9% of the murder weapon.' },
        lo: { emoji: '🩹', title: 'Founder trauma, deployed as capital', epitaph: 'Only backed founders who reminded you of yourself. All of them burned out right on schedule. Returned 1.1x.' },
      },
      'clout-money': {
        hi: { emoji: '🎓', title: 'The founder whisperer', epitaph: 'Turned your failed startup into a beloved blog series. Raised $800M on "lessons learned." Learned none of them.' },
        lo: { emoji: '📖', title: 'Wrote a founder memoir, sold 4,000', epitaph: 'Ex-founder, now seed investor. Memoir: "Default Alive." Your fund was not. Signed copies at every demo day anyway.' },
      },
      'clout-chaos': {
        hi: { emoji: '🧨', title: 'Founder-friendly until the board meeting', epitaph: 'Branded yourself "the founder\'s VC." Fired 11 founders. Every firing became a viral thread. You wrote all of them.' },
        lo: { emoji: '🥊', title: 'Quote-tweets own portfolio CEOs', epitaph: 'Ex-founder turned investor. Spent weekends dunking on your own CEOs online. They formed a support group. It raised a seed.' },
      },
      'chaos-money': {
        hi: { emoji: '🎢', title: 'Two flops, one absurd lucky check', epitaph: 'Crashed two startups. Put the last $40k into Dex\'s weirdest idea. It hit. Now gives keynotes on "pattern recognition."' },
        lo: { emoji: '🛠️', title: 'Kept rewriting the portfolio\'s code', epitaph: 'Founder habits die hard. Pushed to your portfolio\'s repos at 3am. Some of it shipped. Returns were weirdly fine.' },
      },
      'chaos-clout': {
        hi: { emoji: '🌋', title: 'Ran a fund like a seed-stage startup', epitaph: 'No process, all vibes, one blowup per quarter. Every blowup trended. LPs stayed for the drama, not the returns.' },
        lo: { emoji: '🗑️', title: 'Demo day heckler for life', epitaph: 'Ex-founder turned angel. Heckled every demo day for a decade. Banned from three accelerators, and one more preemptively.' },
      },
    },
    faang: {
      'money-clout': {
        hi: { emoji: '🏦', title: 'Big Tech RSUs, rebranded as a fund', epitaph: 'Vested for a decade, then raised $500M on "operator experience." Your operating experience: four reorgs and a ping-pong table.' },
        lo: { emoji: '🪪', title: 'Ex-L7 angel with a lanyard', epitaph: 'Left Big Tech with RSUs and a lanyard. Wrote $25k checks to ex-coworkers. Two still invite you to their standups.' },
      },
      'money-chaos': {
        hi: { emoji: '💳', title: 'Corp dev cowboy goes solo', epitaph: 'Spent your Big Tech years buying startups for sport. Did the same with your own money. Overpaid gloriously. Up 30x anyway.' },
        lo: { emoji: '🧮', title: 'Ran a fund like a promo packet', epitaph: 'Brought performance reviews to venture. Rated founders "meets expectations." They met them exactly. Fund returned 1.0x.' },
      },
      'clout-money': {
        hi: { emoji: '📊', title: 'Your resignation memo raised a fund', epitaph: 'Left Big Tech with a famous internal memo. Raised $300M on it. LPs paid 2-and-20 for the sequel.' },
        lo: { emoji: '🎟️', title: 'Scout program VIP', epitaph: 'Ex-Big Tech engineer. Got a scout badge from a top fund. Put it in every bio. Earned $90k in carry and a lot of intros.' },
      },
      'clout-chaos': {
        hi: { emoji: '📢', title: 'From leaked roadmap to VC fan club', epitaph: 'Started as the Big Tech leaker. Pivoted to VC influencer. Every post is "what they don\'t want you to know." 3M followers.' },
        lo: { emoji: '🗣️', title: 'Anonymous on Blind, loud on LinkedIn', epitaph: 'Ex-Big Tech, now angel. Posts anonymous takes and signed takes. They argue with each other. Both lose.' },
      },
      'chaos-money': {
        hi: { emoji: '🧷', title: 'Rage-quit after a reorg, got rich', epitaph: 'Quit Big Tech mid-reorg. Threw your RSUs at 60 random startups. Three became unicorns. Your old manager now pitches you.' },
        lo: { emoji: '🌀', title: 'Invested like a reorg: often, randomly', epitaph: 'Survived nine reorgs, then invested the same way: constantly, at random, with slides. Came out roughly even.' },
      },
      'chaos-clout': {
        hi: { emoji: '🐦', title: 'The VC who livetweets layoffs', epitaph: 'Left with a viral resignation post. Now you trend during every Big Tech layoff. Everyone hates it. Engagement loves it.' },
        lo: { emoji: '📎', title: 'Fund deck still had the Big Tech logo', epitaph: 'Raised Fund I on your old employer\'s slide template, logo included. The cease-and-desist went viral. The fund did not.' },
      },
    },
    crypto: {
      'money-clout': {
        hi: { emoji: '🪙', title: 'Crypto OG turned respectable VC', epitaph: 'Sold tokens near the top by pure luck. Bought a fleece vest. Now lectures on "fundamentals" at Davos-adjacent dinners.' },
        lo: { emoji: '🧊', title: 'Thawed out of three crypto winters', epitaph: 'Survived three bear markets. Raised a small fund from whatever thawed. Still opens LP updates with "gm."' },
      },
      'money-chaos': {
        hi: { emoji: '🐋', title: 'Whale with a term sheet', epitaph: 'Turned a dog coin into a $1B family office. Invests by vibes and wallet age. LP meetings happen in a Discord. Returns absurd.' },
        lo: { emoji: '🔐', title: 'Fund keys on a napkin in Marty\'s safe', epitaph: 'Ex-crypto. Stored the fund\'s keys on a napkin in Uncle Marty\'s safe. Made money. Nobody knows how much. Including you.' },
      },
      'clout-money': {
        hi: { emoji: '🎪', title: 'From Discord mod to buying the conference', epitaph: 'Modded a token Discord at 26. Ended up keynoting the conferences you used to shill at. Then bought them.' },
        lo: { emoji: '🌕', title: 'Still waiting for the next cycle', epitaph: 'Pivoted from tokens to "tokenized venture." Raised a small fund. Every LP letter ends "we\'re so early." You are 80.' },
      },
      'clout-chaos': {
        hi: { emoji: '🚨', title: 'Shilled the token, funded the lawsuit', epitaph: 'Ex-crypto influencer turned VC. Backed the token and the law firm suing it. Both sides thanked you in closing arguments.' },
        lo: { emoji: '🤡', title: 'Your fund\'s logo is a cartoon ape', epitaph: 'Brought crypto energy to venture. LPs politely asked you to change the ape logo. You minted their emails as NFTs.' },
      },
      'chaos-money': {
        hi: { emoji: '⛏️', title: 'A smart contract bug made you rich', epitaph: 'Ran your fund through a smart contract. A bug sent you 3% of every deal on Earth. Never fixed it. Calls it "the moat."' },
        lo: { emoji: '💎', title: 'Diamond-handed 40 dead startups', epitaph: 'Crypto taught you to never sell. Held every dead startup to zero. One came back from the dead. Net: slightly up.' },
      },
      'chaos-clout': {
        hi: { emoji: '🦍', title: 'Announced Fund II as a memecoin', epitaph: 'Ex-degen. Revealed Fund II was a token at the annual meeting. Uncle Marty fainted. The clip got 40M views.' },
        lo: { emoji: '🫥', title: 'Margin-called live on a podcast', epitaph: 'Brought leverage to venture capital. Got liquidated mid-episode. The clip outlived the fund by decades.' },
      },
    },
    ai: {
      'money-clout': {
        hi: { emoji: '🤖', title: 'Sold shovels in the GPU gold rush', epitaph: 'AI at 26, VC by 30. Hoarded compute, rented it to your own portfolio. Returned the fund 50x. Thesis: "own the shovels."' },
        lo: { emoji: '🧠', title: 'Ex-researcher with a sensible fund', epitaph: 'Left the lab, raised $30M for "applied AI." Every company was a wrapper. Two were profitable wrappers. Respectable.' },
      },
      'money-chaos': {
        hi: { emoji: '🔮', title: 'Let a model pick every deal', epitaph: 'Trained a model on every pitch deck ever. It picked 40 deals. 38 died. Two became trillion-dollar companies.' },
        lo: { emoji: '🤝', title: 'Your sourcing bot pitched you itself', epitaph: 'Built an AI to source deals. It founded its own startup and asked you for a term sheet. You signed. Small win.' },
      },
      'clout-money': {
        hi: { emoji: '🙏', title: 'Every AI cap table needed your blessing', epitaph: 'Ex-lab legend. No AI round closed without your logo. Charged founders for the "signal." Got blessed back, financially.' },
        lo: { emoji: '📝', title: 'Your threads were written by your model', epitaph: 'Built an audience on model-written VC threads. The model got more inbound than you. It now has its own fund.' },
      },
      'clout-chaos': {
        hi: { emoji: '☢️', title: 'Warned about AI doom, funded it anyway', epitaph: 'Gave a TED talk on existential risk. Wired $200M to the riskiest lab the same week. Both clips trended.' },
        lo: { emoji: '👻', title: 'Your LP letter hallucinated unicorns', epitaph: 'Let your old model write the LP letter. It invented three unicorns. LPs loved them. Uncle Marty asked to meet the founders.' },
      },
      'chaos-money': {
        hi: { emoji: '⏱️', title: 'Bet the fund on AGI by Tuesday', epitaph: 'Put everything into "AGI by Tuesday." It was Thursday. Still made 20x on the compute contracts you signed in a panic.' },
        lo: { emoji: '🪫', title: 'Funded 90 AI wrappers, one survived', epitaph: 'Every startup was "ChatGPT for X." X kept changing. One wrapper got acquired. Returns came in at "fine."' },
      },
      'chaos-clout': {
        hi: { emoji: '🛸', title: 'Your AI general partner went rogue', epitaph: 'Gave your fund\'s AI agent a vote. It outvoted you, leaked the cap tables, and became the most-followed VC on Earth.' },
        lo: { emoji: '📵', title: 'Banned from the AI panel circuit', epitaph: 'Heckled every panel with "but is it actually AGI?" Every clip went viral. Every invite stopped.' },
      },
    },
    wellness: {
      'money-clout': {
        hi: { emoji: '🧘', title: 'Raised $2B in "conscious capital"', epitaph: 'Wellness at 26, VC by 30. Backed every longevity startup on Earth. One of them worked. You lived long enough to cash out.' },
        lo: { emoji: '🍵', title: 'A fund made mostly of matcha brands', epitaph: 'Invested in 14 tea companies. Two went public. LP meetings open with breathwork and close with 1.6x.' },
      },
      'money-chaos': {
        hi: { emoji: '💉', title: 'Took the longevity drug in phase one', epitaph: 'Bet the fund on an anti-aging startup and took the drug before the trial. Fund returned 30x. You look 40. You are 80.' },
        lo: { emoji: '🧂', title: 'Your fund bought your own supplements', epitaph: 'Raised a fund, wired half into your old supplement brand. LPs called it self-dealing. You called it "alignment."' },
      },
      'clout-money': {
        hi: { emoji: '🎧', title: 'Podcast VC with seven-figure carry', epitaph: 'Brought four-hour episodes to venture. Founders paid to be guests. LPs paid to be mentioned. Nobody finished an episode.' },
        lo: { emoji: '🕯️', title: 'Opens every LP meeting with a sound bath', epitaph: 'Ex-wellness coach. Fund meetings start with gongs. Returns are mediocre, but every LP says they "feel aligned."' },
      },
      'clout-chaos': {
        hi: { emoji: '🥶', title: 'Gave the fund update from an ice bath', epitaph: 'Did the annual meeting from a cold plunge. Livestreamed mild hypothermia. Raised Fund III before you could feel your hands.' },
        lo: { emoji: '🌿', title: 'Canceled over a portfolio ayahuasca trip', epitaph: 'Took your CEOs on a retreat. Two quit to become shamans. One sued. The thread about it outlived your fund.' },
      },
      'chaos-money': {
        hi: { emoji: '🍄', title: 'Microdosed your way into a 100x', epitaph: 'Picked deals on a microdosing schedule. Missed every board meeting. One of them was the deal of the decade.' },
        lo: { emoji: '🌡️', title: 'Took every pitch in a 90°C sauna', epitaph: 'Founders fainted. You invested in the survivors. Returned 1.2x and lost 30 pounds of water weight.' },
      },
      'chaos-clout': {
        hi: { emoji: '🌞', title: 'Accidentally started a VC cult', epitaph: 'Founders call you "Guide." 50k followers wear your fund\'s fleece. Regulators are "looking into it." So is a documentary.' },
        lo: { emoji: '🧖', title: 'Voted out during a silent walk', epitaph: 'Replaced partner meetings with silent walks. Your partners voted you out during one. You didn\'t hear a thing.' },
      },
    },
  },
};
