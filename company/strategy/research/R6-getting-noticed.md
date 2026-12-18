# R6: How startups get noticed, what fails and what works

Research notes for Karim Saqr, Saqr Tech. Desk research only, written 2026-12-18 by [code]smith.

How to read this file:

- "Opened" means the page was fetched and read on 2026-12-18.
- "UNVERIFIED" means the fact comes only from a search result snippet, or the page could not be opened. Treat it as a lead, not a fact.
- Dates in brackets are the source's publication date.
- These are internal notes. They name other companies and products on purpose. Saqr Tech's public copy rules (no competitor names on product pages, no hype words) still apply to anything published.

## Summary: the findings that matter most

1. Hype buys days or months before outsiders check it: Reflection 70B lasted about 3 days, Google's edited Gemini demo about 1 day, Devin's Upwork demo about 4 weeks (1.10). Exposure now comes from the people a small company most needs as its first users.
2. Hype is paid for with money or an existing audience. Friend spent $1 million on subway posters against about $348,000 of revenue (1.3); Humane raised over $230 million and sold its assets for $116 million (1.6).
3. Invented numbers come back. Cluely's founder retracted his $7 million ARR claim in March 2026; 11x showed logos of companies that were not customers; Builder.ai, Nate and iLearningEngines ended in insolvency or criminal charges (1.4, 1.9).
4. Of the cases studied, only companies with an existing giant's distribution (Google) or that kept shipping and bought distribution (Cognition) came through exposure; companies whose product was the hype did not (1.10).
5. Show HN is a one-day pulse. The median post scores 2 points, 50 points is the top 6%, and 92% of the GitHub star effect is gone in 48 hours. HN's 2026 rules add "Don't post quickly-generated one-offs" and its launch advice says "Don't use superlatives" (2.1).
6. Product Hunt featured 3.7% of posts in 2026, down from 37% in 2023, and refuses waitlisted products (2.2).
7. Privacy products grew without ads by writing true, useful posts and submitting them to technical communities. Plausible went from $400 to $2,750 a month in 135 days with Hacker News as its top referrer and Google search as its best source of signups (2.4).
8. For a search engine, getting people to try it is harder than getting them to pay (Neeva's founders). Kagi reached 77,524 members in four and a half years, mostly by word of mouth, with live public stats (2.4).
9. Privacy news drives jumps: DuckDuckGo's traffic doubled in the month after the Snowden leaks, and its same-week FLoC response was covered by The Verge and others (2.4, 2.5).
10. Plausible and Brave both run comparison and "switch" pages, but Saqr Tech's rules forbid naming competitors. This needs an owner decision. Arc shuts down on 2026-12-22, and Sadim has an Arc importer but no public release (2.5).
11. In Egypt, Facebook (87.7%), WhatsApp (80.2%), YouTube (74.4%) and TikTok (71.6%) reach most internet users; X reaches 37.3% (and its ads only 3.5% of the population). In Saudi Arabia, WhatsApp (86.7%), YouTube (83.7%) and X (65.4%) lead (3.4).
12. Regional startup media covers funding rounds. Wamda says so, but accepts opinion pieces; on 2026-12-13 Egyptian Streets ran a feature on an Egyptian-built Linux system started by a self-taught developer from Upper Egypt (3.1).
13. Instabug's early coverage in 2013 came from an MIT Arab competition win and a true story about missing a US stage during the unrest. I found no evidence it was ever on TechCrunch's Startup Battlefield (3.2).
14. People rate content lower when they suspect AI wrote it, true or not (Raptive, NIM). Coca-Cola went back to human-made holiday ads in 2026 after two years of AI ones. Wikipedia's guide has moved em dashes to "historical", so the tells that remain are empty claims of importance, vague sources and generic structure (4.1 to 4.3).

## 1. Hype and deception that worked for a while, then failed

### 1.1 Reflection 70B (HyperWrite, Matt Shumer), September 2024

- What was claimed: on 2024-09-05 Shumer posted on X that Reflection 70B, his fine-tune of Meta's Llama 3.1 70B, was "the world's top open-source model", with benchmark scores to match (for example GSM8K 99.2%, MATH 79.7%).
- What happened: independent testers could not reproduce the scores within days, and by 2024-09-08 he was publicly accused of "fraud in the AI research community". Users also suspected the hosted API was passing requests to Anthropic's Claude.
- The admission: on 2024-10-03 Sahil Chaudhary of Glaive AI (whose data was used, and in which Shumer had invested) published a post-mortem. A bug in the evaluation code had inflated scores; corrected MATH was 70.8% and GSM8K 95.22%. He wrote: "We shouldn't have launched without testing, and with the tall claims of having the best open-source model." He denied the Claude relay. Researchers remained skeptical.
- Gained: a few days of worldwide attention. No money raised that I could confirm.
- Lost: trust in the open-model community; the model went nowhere.
- Side note (UNVERIFIED, snippets only): in February 2026 Shumer's essay "Something Big Is Happening" was viewed over 60 million times on X (Business Insider, CNBC 2026-02-13). A founder with an existing large audience got attention back; an unknown founder has no such cushion.
- Sources: VentureBeat [2024-10-03], opened: https://venturebeat.com/ai/reflection-70b-saga-continues-as-training-data-provider-releases-post-mortem-report . Tom's Guide on the 2024-09-08 accusation (snippet): https://www.tomsguide.com/ai/the-reflection-70b-model-held-huge-promise-for-ai-but-now-its-creators-are-accused-of-fraud-heres-what-went-wrong

### 1.2 Builder.ai, collapsed May 2025

- What was claimed: an AI assistant, "Natasha", launched in September 2021 as the "world's first AI-powered product manager". The CEO said the AI could build at least 80% of an app; the company said it built software "up to 6x faster and up to 70% cheaper than traditional human teams".
- What former staff say: AI was used for basic tasks; staff and outsourced developers in India and Ukraine did the large majority of the work, so delivery was slow. The Wall Street Journal had reported the exaggeration as early as August 2019.
- Money: raised over $445 million; valued at $1.5 billion; a $250 million round led by the Qatar Investment Authority in May 2023; a partnership with Microsoft; a place on Fast Company's Most Innovative Companies list.
- Collapse: in March 2025 Bloomberg reported inflated revenue; Bloomberg also reported that an emergency loan was raised on a 2024 revenue forecast four times higher than what came in. The lender Viola Credit seized most of the cash. On 2025-05-20 staff were told in a remote town hall that the company was insolvent ("We all lost our jobs within 30 mins").
- Later (UNVERIFIED, snippets only): in April 2026 India's Enforcement Directorate named founder Sachin Dev Duggal in a money-laundering chargesheet (Sifted, MLex 2026-04-23).
- Gained: about eight years of funding and status. Lost: the company, the money, hundreds of jobs, and a lasting place as the standard example of "AI washing".
- Source: Rest of World [2025-07-29], opened: https://restofworld.org/2025/builderai-ai-apps-downfall/

### 1.3 Friend (friend.com) New York subway campaign, September to October 2025

- What: an always-listening AI pendant. The company spent over $1 million on MTA advertising: over 11,000 rail car ads, over 1,000 platform posters and 130 urban panels, plus over 500 bus shelters in Los Angeles. The founder called it the largest campaign in subway history.
- Reaction: the white posters were defaced across the city ("AI doesn't care if you live or die", "Surveillance capitalism"); Heineken ran a parody ("The best way to make a friend is over a beer"); The Atlantic called the founder New York's "most reviled tech CEO".
- The founder's response: the vandalism was "artistically validating" and "I purchased the zeitgeist".
- Business result: on 2025-10-01 Fortune reported about 3,000 units sold and 1,000 shipped, roughly $348,000 in revenue, against the $1 million campaign and "barely $7 million in venture capital". The founder: "I don't have that much money left."
- Later (UNVERIFIED, snippets only): CNN in November 2025 put total funding near $10 million and sales near 5,000 devices; in February 2026 Prism Reports described an anti-AI sticker campaign in the subway aimed at AI ads in general; in July 2026 a new pendant launched at $249.
- Gained: national press coverage and a meme. Lost: the product became a symbol of what people dislike about AI; sales were small next to the spend.
- Sources: Wikipedia, opened (last edited 2026-11-10): https://en.wikipedia.org/wiki/Friend_(product) . Fortune [2025-10-01], opened: https://fortune.com/2025/10/01/who-is-avi-schiffmann-friend-ai-pendant-necklace/

### 1.4 Cluely, "cheat on everything", 2025 to 2026

- Origin: founder Roy Lee posted on X that Columbia University suspended him for a tool that let people cheat on coding interviews. He turned the tool into Cluely, an overlay that feeds answers during calls without detection.
- Money: $5.3 million seed (Abstract Ventures, Susa Ventures) in April 2025, then a $15 million Series A led by Andreessen Horowitz in June 2025, announced with a video and the line "cheat on everything".
- Method: provocative, rage-bait stunts and videos, which Lee described on stage at TechCrunch Disrupt in October 2025. He also said there that marketing alone is not enough while the product is still changing.
- Backlash: criticism of a16z for funding it; a wave of tools built to detect it. The tagline was dropped by July 2025 (snippet).
- The lie: on 2026-03-05 Lee admitted on X that the $7 million annual recurring revenue figure he gave TechCrunch in mid-2025 was false, "the only blatantly dishonest thing i've said publicly online". TechCrunch showed his own PR representative had offered the interview. His posted Stripe figures for June 2025: consumer ARR $2.7 million, enterprise ARR $2.5 million. Cluely has since rebranded as an AI meeting note-taker.
- Gained: about $20 million and huge attention. Lost: the original positioning, and credibility with the press that amplified it.
- Sources: TechCrunch [2026-03-05], opened: https://techcrunch.com/2026/03/05/cluely-ceo-roy-lee-admits-to-publicly-lying-about-revenue-numbers-last-year/ . TechCrunch on the Series A [2025-06-20] (snippet): https://techcrunch.com/2025/06/20/cluely-a-startup-that-helps-cheat-on-everything-raises-15m-from-a16z/

### 1.5 Rabbit R1, 2024

- Launch: shown at CES in January 2024, $199, sold on the idea of a "large action model" that operates apps for you. About $30 million in venture funding in 2023; 130,000 units sold after CES (Forbes, via Wikipedia).
- Reviews (late April to May 2024): The Verge called it "an unfinished, unhelpful AI gadget"; Marques Brownlee called it "barely reviewable"; Android Authority ran its software as an ordinary Android app on a Pixel phone.
- Use after the hype: in September 2024 the CEO said about 5,000 of roughly 100,000 buyers were using it at any given time (The Verge later corrected the daily figure to about 20,000).
- Other damage: a YouTube investigation (Coffeezilla, May 2024) into the founder's earlier NFT project; hardcoded API keys exposed in June 2024.
- Gained: preorder revenue and a strong launch week. Lost: the product became the standard example of overhyped AI hardware. Rabbit kept shipping updates (rabbitOS 2 in September 2025).
- Source: Wikipedia, opened (last edited 2026-11-17): https://en.wikipedia.org/wiki/Rabbit_r1 . The Verge usage story [2024-09-25] (snippet): https://www.theverge.com/2024/9/25/24254253/rabbit-r1-5000-daily-users-ai-gadget

### 1.6 Humane AI Pin, shut down February 2025

- Money and claim: raised more than $230 million; launched April 2024 at $699 as a smartphone replacement.
- What happened: poor reviews; by August 2024 returns outpaced sales (about 10,000 shipped against a goal of 100,000; snippet, The Verge 2024-08-07); a charging case recall over battery fire risk; a $200 price cut in October 2024. In May 2024 it had sought a buyer at $750 million to $1 billion.
- End: on 2025-02-18 HP bought most assets for $116 million. Pins stopped working on 2025-02-28; only buyers within 90 days got refunds.
- Gained: $230 million and a year of press. Lost: the product; customers lost devices that stopped working; the sale price was about half the money raised.
- Source: TechCrunch [2025-02-18], opened: https://techcrunch.com/2025/02/18/humanes-ai-pin-is-dead-as-hp-buys-startups-assets-for-116m/

### 1.7 Google's edited Gemini "Hands-on" demo, December 2023

- What: a video of Gemini reacting in real time to drawings, gestures and objects reached a million views in a day.
- What was real: Bloomberg's Parmy Olson reported, and Google confirmed, that it was made by prompting with still frames and text. The live rock-paper-scissors moment did not happen as shown; the model needed all three gestures at once and a hint. Google said "we made a few edits"; a DeepMind VP said "We made it to inspire developers."
- Gained: Alphabet shares closed 5.3% higher on 2023-12-07 (Reuters, snippet). Lost: TechCrunch: "Google may have just shot itself in the other foot", and every later Google demo was met with doubt.
- Lesson: a company with Google's distribution survived it. A small company has no such cushion.
- Sources: TechCrunch [2023-12-07], opened: https://techcrunch.com/2023/12/07/googles-best-gemini-demo-was-faked/ . Reuters [2023-12-07] (snippet): https://www.reuters.com/technology/alphabet-soars-wall-street-cheers-arrival-ai-model-gemini-2023-12-07/

### 1.8 Devin (Cognition), 2024

- Claim: launched March 2024 as the "first AI software engineer", with a $21 million Series A led by Founders Fund and a video of it completing a paid Upwork job.
- Questioned: in April 2024 the YouTube channel Internet of Bugs (Carl Brown) showed the Upwork demo did not do what the client asked (snippet; HN thread https://news.ycombinator.com/item?id=40008109).
- Tested: Answer.AI used it for a month and gave it 20 tasks: 14 failures, 3 inconclusive, 3 successes. Their conclusion: "Social media excitement and company valuations have minimal relationship to real-world utility."
- Outcome: the company survived. It raised $400 million at a $10.2 billion valuation in September 2025 after buying Windsurf (snippet, TechCrunch 2025-09-08). Lesson: an overstated demo was survivable for a team that kept shipping and bought distribution, but it cost them credibility with developers for a year.
- Source: Answer.AI [2025-01-08], opened: https://www.answer.ai/posts/2025-01-08-devin.html

### 1.9 Other 2025 to 2026 AI launches exposed as fake or overstated

- Nate (charged 2025-04-09): an "AI" shopping app that claimed checkout "without human intervention". Prosecutors say the real automation rate was "effectively 0%"; hundreds of contractors in a call center in the Philippines placed the orders by hand. It raised over $50 million; investors were left with "near total" losses. TechCrunch [2025-04-10], opened: https://techcrunch.com/2025/04/10/fintech-founder-charged-with-fraud-after-ai-shopping-app-found-to-be-powered-by-humans-in-the-philippines/
- 11x (reported 2025-03-24): an AI sales agent startup backed by Benchmark and a16z showed ZoomInfo and Airtable logos as customers. Both said they were not customers; ZoomInfo said the product "performed significantly worse than our SDR employees" in a one-month trial. Staff said revenue counted trials that customers could cancel after three months (one example given: $14 million claimed against about $3 million). TechCrunch, opened: https://techcrunch.com/2025/03/24/a16z-and-benchmark-backed-11x-has-been-claiming-customers-it-doesnt-have/
- Meta Llama 4 (April 2025): Meta's launch headline was the number 2 spot on LMArena (Elo 1417), but the model tested was an unreleased "experimental chat version" tuned for the arena. LMArena changed its rules; the public model ranked far lower when added (32nd per a snippet; UNVERIFIED). The Verge [2025-04-08], opened: https://www.theverge.com/meta/645012/meta-llama-4-maverick-benchmarks-gaming
- Sakana AI (February 2025): claimed its "AI CUDA Engineer" sped up model training up to 100 times; outsiders found a bug and slower code; Sakana walked the claim back. TechCrunch [2025-02-21] (snippet, UNVERIFIED): https://techcrunch.com/2025/02/21/sakana-walks-back-claims-that-its-ai-can-dramatically-speed-up-model-training/
- iLearningEngines (charged 2026-04-17): an "AI" training company valued at $1.4 billion after its April 2024 SPAC listing. Prosecutors say "virtually all" customers and revenue were fabricated through sham contracts. A short-seller report in August 2024 cut the stock 54%; Chapter 11 followed in March 2025. CFO Dive [2026-04-20], opened: https://www.cfodive.com/news/former-ceo-ex-cfo-ai-company-charged-fraud-ai-revenue-bankruptcy/817986/
- Research (June 2026): Imperial College London and Emlyon Business School describe "façading" in three stages: lying about success, then fake evidence (contracts, invoices), then fake demos and capabilities. A University of Toronto study of 654 fraud cases (2000 to 2023) found venture-backed startups more likely to face fraud charges, startups founded in overheated markets 19% more likely to commit fraud later, and little sign that alleged fraud stops a founder raising again. TechCrunch [2026-07-31], opened: https://techcrunch.com/2026/07/31/vc-backed-startups-commit-more-fraud-and-researchers-think-they-know-why/

### 1.10 The pattern, and what it means for Saqr Tech

| Case | What bought the attention | Who exposed it | Time to exposure |
| --- | --- | --- | --- |
| Reflection 70B | One X post with benchmark claims | Independent testers | About 3 days |
| Gemini demo | A polished video | A Bloomberg columnist | About 1 day |
| Devin | A demo video and a valuation | A YouTuber, then a lab's month-long test | About 4 weeks |
| Rabbit R1, Humane | CES and launch events, preorders | Reviewers, then sales and returns data | 3 to 4 months |
| Friend | $1 million of subway posters | New Yorkers with markers | Days |
| Cluely | Rage-bait videos and stunts | The founder himself, 8 months later | Months |
| 11x | Customer logos, ARR claims | TechCrunch, with ZoomInfo on record | About 1 year |
| Builder.ai, Nate, iLearningEngines | Investor decks and press | Journalists, lenders, prosecutors | Years |

What this means:

1. Every hype case above was paid for with money (a $1 million poster buy, venture rounds, CES booths) or with a large audience the founder already had. Saqr Tech has neither, so the cheap part of hype is not available anyway.
2. Exposure now comes fast and from outsiders: anyone can rerun a benchmark, open an APK, or test a demo for a month. A small product's public claims will be checked by the same people Saqr Tech wants as first users (Hacker News, Reddit, local tech groups).
3. Only companies with an existing giant's distribution (Google) or that kept shipping and bought distribution (Cognition) came through exposure. Companies whose product was the hype (Humane, Rabbit, Friend, Builder.ai) did not.
4. Saqr Tech's existing "proof rule" (every public claim points to something that exists) is the opposite of every tactic in this section, and the evidence supports keeping it.

## 2. Honest tactics that got small products noticed

### 2.1 Hacker News: Show HN

Rules (HN's own pages, opened 2026-12-18):

- Show HN is "for something you've made that other people can play with". Not allowed: blog posts, sign-up pages, newsletters, landing pages, fundraisers. "Please make it easy for users to try your thing out, ideally without barriers such as signups or emails."
- New line aimed at AI-made projects: "The project should be non-trivial. Don't post quickly-generated one-offs; anybody can do that now."
- "Please don't ask friends to upvote or comment."
- Source: https://news.ycombinator.com/showhn.html

HN's writing advice for launches (written for YC companies, but HN says everyone "should still follow the advice"):

- "Don't write in a marketing, sales, or PR style." "Don't use superlatives (fastest, biggest, first, best). Modest language is stronger." "Write in your own voice, not a corporate one."
- Say what the product does in one clear sentence; explain the problem and your backstory; give technical details; say how you make money; "Make your pricing transparent."
- "Don't make lists of features." "Don't use single-sentence paragraphs. They read like sales letters."
- Answer every comment; treat critics as doing you a favour; booster comments from friends are "the worst mistake you can make on HN".
- Source: https://news.ycombinator.com/yli.html

What the numbers say:

- Daniel King analysed all 188,085 Show HN posts from 2012 to April 2026 [2026-04-23], opened: the median post gets 2 points; 50 points puts you in the top 6%; volume nearly tripled to 28,302 posts in 2025 (about 200 a day, against about 30 a decade ago); the best slot was Monday 00:00 UTC (10.8% of posts reach 50 points); each upvote brought about 1.4 GitHub stars within 48 hours; the effect has a half-life of about 24 hours and 92% is over after 48 hours; comments do not predict stars (r = 0.10). His conclusion: "A Show HN launch is not a growth strategy. It's a pulse." https://danfking.github.io/blog/2026/04/23/show-hn-by-the-numbers/
- An arXiv study of 138 AI tool launches on HN in 2024 and 2025 [2025-11-06], opened: on average +121 GitHub stars in 24 hours, 189 in 48 hours and 289 in a week, with much lower medians; posting at 12:00 to 17:00 UTC was worth about 200 extra stars; the "Show HN" label itself gave no advantage after controls. https://arxiv.org/abs/2511.04453
- Plausible Analytics (privacy analytics, see 2.4): Hacker News was its top referrer (43,600 visits) in the period that took it from $400 to $2,750 MRR, and its first HN hit "helped kick-start our growth". Kagi launched with a front-page HN thread in June 2022 and got 210 paying customers on day one (see 2.4).

Takeaway for Saqr Tech: one honest Show HN per product, when a stranger can use it with no account (Nour already needs none; Sadim needs a downloadable build), written by hand, in plain technical language, posted Sunday evening or Monday morning US time, with Karim answering every comment for the first day. Expect a one-day pulse, not growth.

### 2.2 Product Hunt in 2025 and 2026

- The odds collapsed. Share of posts that Product Hunt features on its home page: 37% in 2023, 17% in 2024, 6.4% in 2025 (5,194 of 81,656 posts), 3.7% in 2026 so far (8,096 of 221,489 posts), 3.8% in the last 30 days. Posts per year rose about 2.7 times from 2025 to 2026. Source: hunted.space Product Hunt Pulse, updated hourly, opened 2026-12-18: https://hunted.space/product-hunt-pulse
- Product Hunt's own featuring rules [updated 2026-03-10], opened: it does not feature waitlisted products, services, templates, courses, events or books; it rejects "vaporware" and products "primarily focused on immediate monetization"; "Engagement Isn't Everything". https://help.producthunt.com/en/articles/9883485-product-hunt-featuring-guidelines
- Reported results for an average featured launch: 1,000 to 3,000 visitors (a Reddit summary of founder conversations, UNVERIFIED).
- Verdict: in 2026 Product Hunt is a lottery with about 1-in-27 odds of reaching the home page, weighted toward founders with an existing network. Worth one try per product only when the product is live with no waitlist; not worth time before that.

### 2.3 Building in public with real numbers

- Plausible Analytics published its numbers as it went, in a post titled "How we grew our startup from $400 to $2,750 MRR in 135 days without ads" [2020-07-31], opened: 180,000 visitors in the period, 10 times more trial signups, trial-to-paid conversion of 33.5%, and a public stats dashboard. It later wrote up reaching $1 million ARR (snippet: https://plausible.io/blog/open-source-saas ). https://plausible.io/blog/startup-marketing
- Kagi (paid search engine) runs a live public stats page: 77,524 members and 951,800 searches in the past day when opened on 2026-12-18. Its three-year update says 20,000 members by early 2024, almost 50,000 by June 2025, break-even since mid-2024, and that "the vast majority of our users discovered Kagi through word of mouth". https://kagi.com/stats and https://blog.kagi.com/first-three-years [2025-06-02], both opened.
- Pieter Levels (Nomad List, Remote OK, Photo AI) is the best-known solo case of posting real revenue. Reported figures: about $3 million a year in total with no employees, Photo AI around $132,000 a month in November 2025 (all UNVERIFIED: third-party summaries of his X posts; his public revenue page at nomads.com/open did not load for me). His method is volume plus visibility: many small products, built and launched in public on X, each with its numbers shown.
- What made these work: the numbers were real and small at first, posted regularly, and tied to a product people could use that day. Cluely shows the reverse: a made-up number gets repeated by the press and then has to be retracted (section 1.4).

### 2.4 What worked for privacy products, browsers and search engines

- DuckDuckGo, privacy search:
  - January 2011: a billboard in San Francisco: "Google tracks you. We don't." (Wired, snippet: https://www.wired.com/2011/01/duckduckgo-google-privacy/ ).
  - June 2013: after the Snowden and PRISM revelations its traffic doubled almost overnight: 54.4 million requests the month before, 105.6 million the month after; just over 1 billion searches in 2013. TechCrunch [2014-01-12], opened: https://techcrunch.com/2014/01/12/duckduckgos-popularity-exploded-in-2013-following-the-nsaprism-leaks/
  - Lesson: privacy products grow in jumps when news about the big incumbent breaks, if they are already known as the alternative and have a short message ready.
- Neeva, search engine, shut down 2023-06-02. Its founders wrote: "it is one thing to build a search engine, and an entirely different thing to convince regular users of the need to switch to a better choice", and getting people to pay was "a less difficult problem compared to getting them to try a new search engine in the first place". The Verge listed default-search deals, "are you sure?" pop-ups and hidden settings as the obstacles. The Verge [2023-05-20], opened: https://www.theverge.com/2023/5/20/23731397/neeva-search-engine-google-shutdown
- Kagi, paid search engine: launched on HN in June 2022 (210 paying customers on day one, 121 still paying three years later); growth mostly by word of mouth; public stats, public changelog, a Discord and public feedback forums (kagifeedback.org). Kagi also describes the distribution wall: Safari does not let users add Kagi as a search engine, and on Android and the EU choice screens Kagi cannot get a place. Its iPad browser, Orion, passed one million downloads. https://blog.kagi.com/first-three-years , opened.
- Plausible Analytics, privacy tool:
  - Bootstrapped, no ads. It changed its headline from "Simple analytics for your website" to "Simple and privacy-friendly alternative to Google Analytics" and wrote eight 1,000-word pages on specific pains (ease of use, page speed, privacy law).
  - Its first big blog post was "Why you should stop using Google Analytics on your website" (April 2020).
  - Top referrers: Hacker News 43,600, Twitter 10,000, Facebook 6,400 (from DuckDuckGo boosting the post), Google 6,300, Indie Hackers 4,800, GitHub 2,700, Reddit 2,200 (r/degoogle, r/opensource, r/webdev).
  - Google search sent fewer visits but the most trial signups. Its best single day (94 trials) came from a cold email that led to a guest article on Opensource.com.
  - It said no to paid ads, A/B tests, podcasts, videos and pop-ups.
  - Source: https://plausible.io/blog/startup-marketing , opened.
- Brave, privacy browser: in early 2018 it started a referral programme paying content creators about $5 in its BAT token for each active user they brought in, planning $1 million. By October 2020 it had paid out over $12 million and had over 19 million monthly users, then closed the programme to new creators. It passed 100 million monthly users in September 2025. This works, but it is paid acquisition. Brave blog [2020-10-08], opened: https://brave.com/blog/referral-program-changes/
- Ladybird, independent browser engine: a non-profit since July 2024 with $1 million from GitHub co-founder Chris Wanstrath (Wikipedia snippet, UNVERIFIED), built openly with regular public progress updates; The Verge ran "Ladybird, the first new browser engine in years, is now available to test" on 2026-11-23 (headline seen on The Verge's site, article not opened).

### 2.5 Other honest tactics, with the evidence found

Waitlists and referral codes:

- Robinhood: "Now that we've invited all 800,000 people who signed up for our waitlist, it's your turn" (Robinhood newsroom, March 2015; snippet of Robinhood's own post, UNVERIFIED: https://robinhood.com/newsroom/start-investing-stop-paying/ ). Third-party summaries say queue position depended on referrals (UNVERIFIED).
- Dropbox: Drew Houston's 2010 slides say a referral reward for both sides "permanently increased signups by 60%" and users sent 2.8 million direct referral invites in the 30 days to April 2010 (snippet of the slides; the PDF did not open as text, UNVERIFIED): https://andrewchen.com/wp-content/uploads/2022/08/dropbox-startuplessonslearned-100423230315-phpapp02.pdf
- Arc browser: launched invite-only with a waitlist (snippets), its maker was sold to Atlassian for $610 million in September 2025 (Wikipedia snippet), and Arc itself shuts down on 2026-12-22, with users sent to Dia. The Browser Company's letter, opened: https://arc.net/farewell
- Limits in 2026: Product Hunt does not feature waitlisted products, and Show HN does not accept sign-up pages (2.1, 2.2). A waitlist is a list of emails, not attention.
- Saqr Tech already has the parts: Wasl's sign-up links with `?ref=` codes, counted per code only, and waitlists for Nour, SShield and Wasl Plus (Wasl AGENTS.md). A different ref code per channel (hn, reddit, wamda, a Facebook group) would show which channel brought accounts, with no tracking.

Founder-led short videos:

- I found no independent study. Figures such as "founder-hosted videos increase conversion by 34%" come from companies selling video services (UNVERIFIED).
- The cases above point both ways: Cluely's rage-bait videos bought attention and then a credibility problem (1.4); Plausible grew while deliberately making no videos (2.4).
- What matters for Saqr Tech is the audience: in Egypt, YouTube (74.4%) and TikTok (71.6%) are used monthly by most internet users (3.4). Short screen recordings of the real product (what Nour returns for an Egyptian Arabic query; SShield blocking on a real Arabic news site) fit the proof rule. Talking-head hype does not.

Open-source launches on GitHub:

- HN exposure averaged +121 GitHub stars in 24 hours, and about 1.4 stars per HN upvote (2.1).
- Plausible: its development and roadmap are public on GitHub; GitHub sent 2,700 visits and was its third best source of trial signups (opened, 2.4).
- Supabase runs "launch weeks" (a feature shipped every day for a week, every 3 to 4 months) and credits them for GitHub growth (Medium post, snippet, UNVERIFIED): https://fmerian.medium.com/how-supabase-grew-from-0-to-50k-github-stars-447243e8b2f0
- Which Saqr Tech code qualifies: Sadim and SShield are public under MPL-2.0; Nour, Wasl and Community are proprietary (their AGENTS.md files). An open-source launch is available for Sadim and SShield only.

Changelogs and public roadmaps:

- Kagi publishes a changelog with RSS, a live stats page, public feedback forums (kagifeedback.org, orionfeedback.org) and a Discord with live AMAs (opened, 2.4).
- Plausible keeps its roadmap on GitHub (above).
- No study found that measures changelogs alone. In these cases their value is that each release gives a dated, true thing to post.

Communities on Reddit and Discord:

- Plausible: Reddit sent 2,200 visits, mainly r/degoogle, r/opensource and r/webdev, and some of its best threads were started by users rather than the company (opened).
- Kagi: a Discord for daily conversation and AMAs; it says most users came by word of mouth (opened).
- Arc to Zen: as Arc stalled, r/ArcBrowser and r/zen_browser threads recommending Zen became a migration channel (Reddit threads seen in search; UNVERIFIED as a measured effect).

Comparison or "switch" pages:

- Both privacy products checked use them. Plausible's menu has "vs Google Analytics", "vs Matomo", "vs Cloudflare Analytics" and "Migrate from GA4"; Brave's menu has "Brave vs. other browsers" and "Brave vs. other search engines" (both seen on their pages opened 2026-12-18). Plausible's growth period began when it changed its headline to "alternative to Google Analytics" (2.4).
- Conflict to decide: Saqr Tech's rules forbid this on public pages ("never another company's product as a comparison" in Community's AGENTS.md; "Never another search engine's name on a page" in Nour's). The evidence says naming the incumbent helps people understand a new product quickly. A middle path for the owner to consider: keep product pages as they are, and allow factual, dated "moving from X" help articles. [CONFIRM: owner decision]
- Timing fact: Arc shuts down on 2026-12-22 (opened). Sadim's code includes an Arc importer (spaces, pinned tabs, folders), but Sadim has no public release yet (SadimBrowser AGENTS.md, section 1). People leaving Arc are a real audience only once there is a build they can install.

Explaining a scandal:

- DuckDuckGo, April 2021: when Google began testing FLoC, DuckDuckGo published an explanation and shipped FLoC blocking in its extension; The Verge, Lifehacker, Search Engine Journal, BetaNews and gHacks covered it within days. The Verge [2021-04-09], opened: https://www.theverge.com/2021/4/9/22376110/duckduckgo-privacy-floc-block-chrome-extension-advertising-tech . DuckDuckGo's post (snippet): https://spreadprivacy.com/block-floc-with-duckduckgo/
- Plausible: "Why you should stop using Google Analytics on your website" (April 2020) was its first breakout post (opened).
- Vivaldi has written repeatedly about Google's Manifest V3 limits on ad blockers (snippet): https://vivaldi.com/blog/manifest-v3-webrequest-and-ad-blockers/
- What made these work: they were early, technical, and came with something the reader could do the same day (install a block, switch a tool). For Saqr Tech the natural fit is SShield and Sadim explaining a browser or ad-blocking change with measured numbers (Sadim already has a 50-site protection benchmark in docs/research/protection-benchmark.md).

Mascot content (Duolingo):

- On 2025-02-11 Duolingo announced its owl mascot Duo had died, asked users to earn 50 billion XP to bring him back, and revealed the stunt on 2025-02-25; users earned 50,921,342,438 XP. A marketing professor told NPR it worked because it was "completely consistent with the Owl's character", whose whole persona is pushing people to do their lessons. NPR [2025-02-26], opened: https://www.npr.org/2025/02/26/nx-s1-5309785/duolingo-owl-mascot-lives
- Duolingo's daily active users in Q1 2025 were 46.6 million, up 49% on a year earlier (shareholder letter, snippet): https://investors.duolingo.com/static-files/01420520-3377-4985-887b-55ed3c1e4fc5 . How much of that the campaign caused is not established.
- Its TikTok account grew from under 2 million to over 16 million followers over several years (third-party summaries, UNVERIFIED).
- For Saqr Tech: Wasl already has a character with poses and states (WaslMark, the hard-hat WaslWorker) and Actopoth has an octopus mascot with 19 states (their AGENTS.md files). The Duolingo lesson is that the jokes must come from what the product actually does (Duo nags you to study). A Wasl character that shows its sources, or one that counts trackers SShield blocked, fits; a mascot that hypes does not.

## 3. MENA specifics

### 3.1 Tech media: what each outlet actually covers

| Outlet | What it covers | Route for an unfunded company | Source |
| --- | --- | --- | --- |
| Wamda | Startup news and research for MENA | "We publish news stories on investment rounds." Opinion pieces of 800 to 1,000 words are welcome: send a short brief to editor@wamda.com | FAQ, opened: https://www.wamda.com/index.php/en/faq |
| MAGNiTT | Funding data and reports, not stories | Data only. Egypt 2025: about $304 million across 69 venture deals (via Zawya); first nine months of 2025 down 37% to $202 million (via EnterpriseAM). Snippets | https://www.zawya.com/en/economy/north-africa/egyptian-startups-secure-614mln-in-2025-as-government-prepares-new-incentive-package-369127 |
| MENAbytes | Funding rounds, launches and shutdowns in MENA, Turkey and Pakistan | Mostly funding news (home page, snippet) | https://www.menabytes.com/ |
| EnterpriseAM (Enterprise) | Daily business newsletter for Egypt, with a weekly startup deep-dive, "What's Next" | Business and policy angle (snippet) | https://enterpriseam.com/egypt/whatsnext/ |
| WIRED Middle East | Startup features; a recent piece on Egypt's AI startups (hieroglyph translation, Arabic voice agents, AI chips), "tools that only make sense at home" | Arabic-first technology (snippet) | https://www.wired.me/story/egypts-ai-boom-is-being-built-for-museums-dialects-and-data-centres |
| Egyptian Streets | General Egyptian outlet with a Technology section and a "Submit an Article" link | On 2026-12-13 it ran a long feature on Memphis Linux, an Egyptian-built operating system founded by a self-taught developer from Upper Egypt, framed around privacy, local control and cost | Opened: https://egyptianstreets.com/2026/12/13/how-egypts-businesses-can-save-millions-with-local-technology/ |
| Arabic outlets | The Arab Tech (thearabtech.com), عرب تك (arabtech.com), Tech3arabi, Tech Voice Arabia, Arab Founders (arabfounders.net); The Startup Scene covers Egyptian startups | Submission rules not checked (UNVERIFIED) | Search results, 2026-12-18 |

Takeaway: the regional startup press is organised around funding rounds. An unregistered, unfunded company has three honest hooks:

1. A human story: one Egyptian building a browser, a search engine and an Arabic assistant.
2. Arabic-first technology with something measured, for example how Nour handles Egyptian dialect queries.
3. Signed opinion pieces, which Wamda accepts.

Egyptian Streets' Memphis Linux feature is the closest precedent: a local founder's story, a privacy and local-control angle, and no funding round.

### 3.2 How Egyptian startups got their first coverage: Instabug

The common version ("Instabug launched on TechCrunch Disrupt's Startup Battlefield") does not match the sources I found.

- April 2013: Instabug beat 4,000 entrants to win $50,000 in MIT's Arab business plan competition; Cairo Angels and others added $150,000. Al Jazeera [2013-08-05], opened: https://www.aljazeera.com/features/2013/8/5/cairos-startup-revolution
- July 2013: the founders were due on stage at VentureBeat's MobileBeat 2013 in San Francisco but could not get US visas during the unrest (the US embassy was closed). Al Jazeera (opened, above) reports the missed stage; Fast Company reports that an American friend gave the pitch in their place (snippet: https://www.fastcompany.com/3014195/political-turmoil-leaves-cofounders-of-egypt-based-instabug-in-limbo ). The setback itself became the story both outlets told.
- 2013 onwards: TechCrunch's Mike Butcher met them in Cairo; they went through Flat6Labs Cairo, "made it to TechCrunch Disrupt", then Y Combinator in 2016 and Accel funding. TechCrunch [2020-05-04], opened: https://techcrunch.com/2020/05/04/instabug-raises-5m-series-a-round-led-by-accel-as-mobile-app-usage-surges/
- I found no evidence Instabug was in the Disrupt SF 2013 Startup Battlefield. The six finalists and the winner (Layer) do not include it, and neither does the partial list of the 29 finalists I could see (TechCrunch 2013 and Business Wire, snippets). EgyptInnovate says the founder "represented Instabug in the TechCrunch Disrupt" and that it was a finalist at The Next Web 2013 in New York (snippet; the page returned 404).
- Lesson: early coverage came from a regional competition win, an accelerator, a journalist visiting Cairo and a true human story, years before a big Western stage.

### 3.3 Events

| Event | When and where | What a startup can do | Cost and notes | Source |
| --- | --- | --- | --- | --- |
| RiseUp Summit | 2025: 8 to 10 May, Grand Egyptian Museum, Cairo (20,000 attendees, 350 startups, 200 investors). 2026: reported as 5 to 7 February, same venue. Next date not announced | Exhibit, pitch | Startup pass prices not found | Wamda 2025 (snippet): https://www.wamda.com/2025/04/riseup-2025-gather-mena-startup-ecosystem-theme-tell-story . 2026 dates UNVERIFIED |
| Techne Summit | 2026: Cairo, then Alexandria 3 to 5 October (Bibliotheca Alexandrina) | Competitions: 3 winners at EGP 50,000 each; Startup World Cup regional round on 4 October | Check entry rules | http://www.technesummit.com/2026/compete (snippet) |
| GITEX Global and Expand North Star | Moved to December: Expand North Star 8 to 10 December 2026, Dubai Exhibition Centre; GITEX Global 2027 listed for 6 to 9 December 2027 | Supernova pitch challenge (over 2,000 startups entered in 2025; about $115,000 to $135,000 equity-free) | "No fee published" for Supernova; booths cost money | https://expandnorthstar.com/ and https://www.gitex.com/ (snippets) |
| LEAP | 12 to 15 April 2027, Riyadh | Startup programme; Rocket Fuel pitch competition ($700,000 equity-free listed for 2027) | Check fees | https://onegiantleap.com/startup/become-a-start-up (snippet) |
| Web Summit Qatar | 31 January to 3 February 2027, Doha | ALPHA programme for startups pre-investment or under $1 million raised; pitch competition | ALPHA packages reported at about EUR 895 to 1,500 (UNVERIFIED) | https://qatar.websummit.com/startups/ (snippet) |
| Step Dubai | 3 to 4 February 2027, Dubai Internet City | Startup showcase by application | Not found | https://stepconference.com/dubai/2027/apply-to-showcase-your-startup (snippet) |

For a $0, unregistered company, Egyptian events (RiseUp, Techne) avoid travel and visa costs, and competitions are the only part with a cash upside. None of the pages I checked says whether an unregistered trade name can enter. [CONFIRM before applying]

### 3.4 Where Egyptian and Gulf users are (survey figures)

Share of internet users aged 16 and over who used each platform in the past month: GWI survey, Q2 2026, from DataReportal's Digital 2027 reports (published November 2026). The Facebook, WhatsApp, YouTube, TikTok, Instagram, Messenger and Telegram figures were read from DataReportal's own pages; Snapchat, X and LinkedIn come from HighGround's summary of the same reports.

| Platform | Egypt | Saudi Arabia | UAE |
| --- | --- | --- | --- |
| Facebook | 87.7% | 57.1% | 75.2% |
| WhatsApp | 80.2% | 86.7% | 84.1% |
| YouTube | 74.4% | 83.7% | 81.4% |
| TikTok | 71.6% | 81.9% | 75.5% |
| Messenger | 71.5% | not captured | 57.3% |
| Instagram | 68.5% | 75.7% | 78.5% |
| Telegram | 64.2% | not captured | not captured |
| Snapchat | 42.8% | 74.4% | 46.7% |
| X | 37.3% | 65.4% | 48.2% |
| LinkedIn | 25.5% | 28.6% | 48.7% |

Sources: https://datareportal.com/reports/digital-2027-egypt , https://datareportal.com/reports/digital-2027-saudi-arabia and https://datareportal.com/reports/digital-2027-united-arab-emirates (values read from the pages on 2026-12-18); https://highground.ae/insights/social-media-platforms-uae-saudi-egypt/ (opened). Egypt has 99.0 million internet users (82.2% of the population); X's ads reach only 3.5% of Egypt's population.

How people find things:

- Egypt's communications ministry survey: Facebook pages accounted for 61.7% of the e-commerce activity it measured and WhatsApp groups for 31.8% (Ahram Online, snippet; page blocked, UNVERIFIED).
- PwC Voice of the Consumer 2024, Egypt: over 80% of consumers say they discovered brands through social media (snippet; page blocked, UNVERIFIED).
- Arab Youth Survey (15th edition, 2023): 61% of young Arabs get their news from social media, down from almost 80% in 2019 (PR Newswire and Khaleej Times snippets, UNVERIFIED).
- App discovery specifically: the only regional survey figures found are old (Nimbuzz 2010: 49.6% of MENA respondents find apps through friends and family; MEF 2015: app store browsing and friends' recommendations). I found no 2025 or 2026 survey of how Egyptians discover apps.

What this means: the Hacker News and X playbook in section 2 reaches the global technical audience, not most Egyptians. In Egypt a product is seen and passed on through Facebook (pages and groups), WhatsApp (groups and forwards) and YouTube; in Saudi Arabia through YouTube, TikTok, Snapchat and X. Arabic posts placed where people already are, and easy to forward on WhatsApp, match the data.

## 4. AI slop in marketing

### 4.1 What readers and editors now look for

Wikipedia's "Signs of AI writing" guide, maintained by WikiProject AI Cleanup, is the most detailed public list. I read it through Wikipedia's API on 2026-12-18: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing

- Content signs:
  - Undue emphasis on significance and legacy: "stands as a testament", "plays a pivotal role", "underscores its importance", "reflects broader trends", "setting the stage for", "evolving landscape", "indelible mark", "deeply rooted".
  - Superficial analysis, and vague attributions ("experts say").
  - Outline-style endings about "challenges and future prospects".
- "AI vocabulary": words the guide lists, with studies behind them, include crucial, deep dive, delve, emphasizing, enduring, enhance, pivotal, robust, showcase, tapestry (as an abstract noun), testament, underscore (as a verb), valuable, vibrant.
- Grammar and structure: avoiding plain "is" and "are"; negative parallelisms ("Not just X, but also Y", "Not X, but Y", "Y rather than X"); the rule of three (lists of three adjectives or nouns).
- Formatting: emoji at the start of headings or list items; curly quotation marks; too many headings.
- Chatbot leftovers: "I hope this helps", "Certainly!", "You're absolutely right!", "Would you like...", "let me know".
- What changed in 2026: the guide now files "Overuse of em dashes" (2022 to September 2026) and "Promotional and advertisement-like language" (2023 to 2025) under historical indicators. Newer models changed their habits, so an em dash alone no longer marks text as machine-written. The lasting signs are in the content: empty claims of importance, vague sources and a generic structure.
- Hacker News now writes into its Show HN rules: "Don't post quickly-generated one-offs; anybody can do that now" (2.1).
- Kagi's CEO in a public company update: "please do not send AI generated emails, others will be able to easily tell and it will be embarrassing" (blog.kagi.com/first-three-years, opened).

### 4.2 Evidence that people trust AI-made content less

- Raptive surveyed 3,000 US adults [2025-08-22, opened]. When people thought content was AI-generated, they rated it much worse on trust and authenticity "regardless of whether it was really AI-generated or not", and ads shown next to it suffered too. The reported effect sizes come from snippets of Raptive's companion page and Adweek (UNVERIFIED): 48% less trustworthy, 57% less authentic, and 14% lower purchase intent for ads beside it. https://raptive.com/blog/the-ai-stink-is-real-and-its-costing-brands/
- Nuremberg Institute for Market Decisions (NIM, 2025, opened): the same ad was shown labelled "created by a photographer" or "AI-generated". The AI-labelled version was rated less credible, less emotional and less memorable, and willingness to click fell. AI was accepted better for tech-oriented products; in emotional ads the label acted "like a warning signal". https://www.nim.org/en/publications/detail/transparency-alone-does-not-create-trust
- Pew Research Center (survey June 2025, published 2025-09-17): most Americans say it is important to be able to tell whether content was made by AI, but 53% are not confident they can detect it; one summary gives 76% as "extremely or very important" (Pew's own post and coverage, snippets; exact figures UNVERIFIED). https://www.pewresearch.org/science/2025/09/17/how-americans-view-ai-and-its-impact-on-people-and-society/
- Academic: Israfilzade (2025, Equilibrium) found that clearly labelled AI ads reduced trust and purchase intent, especially for high-involvement products (snippet). https://economic-policy.pl/index.php/eq/article/view/4038

### 4.3 Brands criticised for AI-generated ads

- Coca-Cola: AI remakes of its "Holidays Are Coming" ad in 2024 and again in 2025 were criticised as "soulless" and "AI slop" (Forbes 2025-11-04 and Today, snippets). Marketing Dive [2026-11-19, opened] reports that the 2026 "Enjoy Joy" campaign returned to live action with real actors; the AI ads had exceeded internal benchmarks yet "proved divisive with consumers". https://www.marketingdive.com/news/coca-cola-pivots-from-divisive-ai-generated-ads-for-holiday-campaign/875215/
- McDonald's Netherlands pulled its AI-generated Christmas ad after an online backlash and called it "an important learning". BBC [2025-12-10], checked from the page's own metadata: https://www.bbc.com/news/articles/czdgrnvp082o
- Svedka (February 2026): billed as the first "primarily" AI-generated national Super Bowl ad. The Verge wrote that AI-generated ads "dropped the ball", and by November 2026 Svedka was asking consumers to make its next Super Bowl ad "after AI backlash" (TechCrunch, The Verge, Marketing Dive; snippets).
- Other 2026 cases seen only in snippets (UNVERIFIED): Gucci's AI images before Milan Fashion Week (February 2026); Korean chicken chain Pelicana pulling an AI ad (May 2026); an "AI Ad Index" that counts 21 AI-made ads with documented criticism, 8 of them pulled.

### 4.4 What this means for Saqr Tech

- Karim's view matches the data: readers mark down anything they suspect is AI-written, even when it is not, and the penalty spreads to what sits next to it.
- Saqr Tech's existing voice rules (no hype words, no dashes, no adjective triplets, facts and numbers) already remove most of the listed signs. Three checks from the Wikipedia list are worth adding to VOICE.md: no claims of significance or legacy, no vague attributions, and no "challenges and future prospects" endings.
- AI products get no exemption. NIM found AI labels hurt less for tech products, but Coca-Cola shows a brand can test well internally and still be mocked in public. Copy about Wasl, Nour or the models should be written by a person, in Karim's voice, about what the product did.

## 5. What could not be verified

- Exact effect sizes in the Raptive study; Pew's 76% and 53% figures; the Israfilzade findings (snippets only).
- Pieter Levels' revenue figures (third-party summaries; his open revenue page did not load).
- Dropbox's referral numbers (a snippet of the original slides; the PDF did not open as text) and Robinhood's 800,000 waitlist (a snippet of Robinhood's own post).
- Egypt's communications ministry e-commerce survey (Ahram Online) and PwC's Egypt consumer survey (both pages blocked); the Arab Youth Survey 2023 figures (snippets).
- Event details: RiseUp 2026 dates, Web Summit ALPHA prices, LEAP and Expand North Star prize amounts, and whether any event accepts an unregistered company.
- Whether Instabug ever appeared in a TechCrunch Startup Battlefield (no evidence found that it did).
- Svedka, Gucci and Pelicana's 2026 AI ads; Sakana's retraction; Llama 4's 32nd place; the Builder.ai founder's Indian case; Friend's later sales figures; Ladybird's funding; Arc's sale price (all snippets only).
