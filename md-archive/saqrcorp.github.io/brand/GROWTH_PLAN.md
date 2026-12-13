# GROWTH_PLAN.md: How Saqr Tech Grows

**Purpose of this file:** a growth plan for Saqr Tech, built from how large multi-domain technology companies and AI labs were founded and run. Part 1 is the research. Part 2 applies it to Saqr Tech as it is today: one founder in Cairo, no budget, free tiers only.

**Status:** v1.0 · 2026-12-09 · research checked in December 2026. Adopted: the founder decided all 15 choices on 2026-12-09, recorded in [§13](#13-founder-decisions). No choice in this plan is open.

**Depends on:** `brand/SAQR_TECH.md` (definition, principles, proof rule, voice), `brand/WEBSITE_CONTENT.md`, and the product pages in `src/content/`. If this plan conflicts with `SAQR_TECH.md`, `SAQR_TECH.md` wins.

**How to read the citations.** Each fact carries a key such as `[G2]`. The key resolves to a URL in [Sources](#sources). Facts marked **UNVERIFIED** could not be confirmed from a primary or reputable source; check them before relying on them. Lines marked *Analysis* are this plan's reading of the facts, not facts.

---

## 0. One-page summary

**The situation.** Saqr Tech has one live product (Wasl, an Arabic and English chat assistant in open beta), one published research report (Sidra CGS, v1.0, 2026-05-01), two model lines in development (Zaki Alpha, TinyWorkLM), a desktop app in development (TWLM Playground), and a long list of parked ideas. It has no budget, no revenue, and one person.

**What the research says, in five lines.**

1. Almost every company here began with **one product for one audience**, and added domains only after the first one paid. Google had search, Amazon had books, NVIDIA had gaming GPUs, Hugging Face had one open-source library [G2][A1][N3][H3].
2. **New domains were paid for by an existing profit engine.** Search pays for Other Bets; AWS paid for Amazon's retail losses in 2022; GeForce paid for CUDA for a decade [G4][A18][N5].
3. **Marketing on little money was mostly product and proof**: word of mouth, free tiers, open code, public results, and developer seeding. Google said its users grew "primarily by word-of-mouth"; Amazon spent $30,000 on advertising in 1995 [G2][A1].
4. **Focus is a decision repeated every quarter.** Apple cut its line to four products in 1997; X rewards teams for killing projects early [P7][G5].
5. **The failures that hurt most were launches before the product or its data handling were ready** (Apple III, Galaxy Note 7, Tay, DeepMind Streams) and **valuations that outran revenue** (Swvl) [P14][S7][M14][D7][W4].

**What Saqr Tech will do** (decided 2026-12-09).

| # | Decision | Why |
|---|---|---|
| 1 | Run **three active slots** only: Wasl (product), Sidra (research), one model line. Park the rest with a dated note. | One person cannot run seven domains. Every company here started with one. |
| 2 | Make **Wasl the profit engine**: make it reliable on serving terms that allow a paid service, then launch Wasl Plus to a waitlist before the public. | Products fund research only once one product earns. |
| 3 | **Register a One Person Company** and apply to the equity-free programs that need incorporation: ITIDA/TIEC Start IT, NVIDIA Inception, AWS Activate Founders, Cloudflare for Startups. Take no equity money in 2027. | These cost no control. The equity programs cost 10 to 15% or more. |
| 4 | **Market with proof**: a public Arabic evaluation, dated release notes, open model cards, university sessions, and native Arabic content. Never a number that is not measured. | It is free, it fits the proof rule, and it is how TII, Hugging Face and Instabug got noticed. |
| 5 | **Keep the endorsed brand** ("Wasl, by Saqr Tech"), with strict naming rules and no new names until something ships. | A house of brands needs a marketing budget per brand. A single master brand ties every product to the company's risk. |

The 12-month roadmap is in [§11](#11-roadmap-december-2026-to-december-2027). The decision record is in [§13](#13-founder-decisions).

---

# Part 1: Research

## 1. The large multi-domain companies

### 1.1 Google and Alphabet

- **Founding.** Larry Page and Sergey Brin built a link-ranking search engine, Backrub, at Stanford in 1996. In August 1998 Andy Bechtolsheim wrote a $100,000 cheque and the company started in a Menlo Park garage [G1]. It began licensing search in Q1 1999. Revenue was $220K in 1999, $19.1M in 2000 and $86.4M in 2001, when it turned profitable after AdWords [G2].
- **Structure.** On 10 Aug 2015 Page announced Alphabet: "mostly a collection of companies," with Google the largest, each run by its own CEO, with capital allocation handled "rigorously" at the top [G3]. In 2024 Google Services earned $121.3B of operating income and Other Bets lost $4.4B [G4]. The 2004 founders' letter set the bar for bets: projects with "a 10% chance of earning a billion dollars" [G2].
- **Start, keep, kill.** X teams are rewarded, including with bonuses, for killing ideas "as soon as the evidence is on the table" [G5]. Loon graduated from X in 2018 and closed in January 2021 [G6]. A community site lists hundreds of retired Google products; the exact count is **UNVERIFIED** [G7].
- **Research and product.** DeepMind was bought in January 2014 and merged with Google Brain into Google DeepMind on 20 Apr 2023 [G8][G9]. The Transformer paper was published openly on arXiv on 12 Jun 2017 [G10]. Google Research says it publishes "hundreds of papers each year" [G11]. In May 2023 staff were reportedly told to hold back some AI work (press) [G12].
- **Process.** The 2004 S-1 encouraged "20% of their time" on self-chosen work; AdSense for content and Google News began that way. It described "frequent releases of test products" and betas that "often last a year or more" [G2].
- **Funding.** $25M from Sequoia and Kleiner Perkins on 7 Jun 1999 [G15]. The company said it sold only $26M of stock before profit [G2]. Auction IPO on 19 Aug 2004 at $85, raising $1.67B (press) [G16].
- **Brand.** Alphabet is a holding name, "not intending for this to be a big consumer brand"; Google stays the master brand for internet products [G3].
- **Marketing.** "Our user base has grown primarily by word-of-mouth," with brand built at "relatively low marketing costs" [G2]. Self-serve AdWords launched on 23 Oct 2000 with about 350 beta advertisers [G17]. Gmail launched on 1 Apr 2004 with 1 GB, "more than 100 times" competitors' storage, and was invite-only [G13][G14].
- **Failures.** Wave stopped in August 2010 for lack of "user adoption" [G18]. Google+ closed after "90 percent of Google+ user sessions are less than five seconds" and an API bug exposed up to 500,000 profiles [G19]. Glass Explorer closed in January 2015 [G20]. Stadia closed on 18 Jan 2023 with full refunds [G21].

### 1.2 Amazon

- **Founding.** Incorporated in July 1994. Bezos's parents bought shares in 1995, about $245K in total (calculated from the prospectus). The store opened in July 1995 as "Earth's Biggest Bookstore." Net sales were $511K in 1995 and $15.7M in 1996 [A1]. About 20 angels put in roughly $1M (Bezos, via press) [A2].
- **Structure.** New businesses compete for capital through a written PR/FAQ; "most PR/FAQs never made it" to launch [A5]. AWS grew from a 2003 offsite that reframed internal infrastructure as an "operating system" for the internet (press) [A3]; Amazon S3 launched on 14 Mar 2006 [A4].
- **Research and product.** Research sits inside product units; the 2018 letter credits AWS with giving Amazon "a front row seat" that fed Echo and Alexa [A16].
- **Process.** The PR/FAQ is a press release under one page plus an FAQ of five pages or less, often redrafted ten or more times [A5]. Two-pizza teams with "single-threaded ownership" [A7]. Six-page narrative memos instead of slides [A8]. The 1997 letter: "It's All About the Long Term" and "Day 1" [A6].
- **Funding.** Kleiner Perkins put in about $8.0M in June 1996 [A1]. IPO of 3,000,000 shares at $18 in May 1997 [A9]. In 2022 AWS earned $22.8B of operating income while the company as a whole earned $12.2B [A18].
- **Brand.** One master brand with descriptive sub-brands: Amazon S3, Amazon Prime, Amazon Kindle [A4][A12]. That this is a written policy is **UNVERIFIED**.
- **Marketing.** Advertising was $30,000 in 1995 [A1]. "Word of mouth remains the most powerful customer acquisition tool we have" (1997); repeat orders were over 58% [A6]. The Associates affiliate program had several thousand members by 1997 [A1]. Free shipping started at $99 in January 2002, dropped to $49, and became Prime at $79 a year in February 2005; Amazon calls these "effective worldwide marketing tools" [A11][A12][A10]. The AWS Free Tier started on 21 Oct 2010 [A13].
- **Failures.** The Fire Phone ($199, June 2014) led to a $170M charge [A14][A15]. Bezos: "While the Fire phone was a failure, we were able to take our learnings (as well as the developers)" into Echo and Alexa [A16]. Amazon Destinations closed after six months; the reason is **UNVERIFIED** [A17].

### 1.3 Apple

- **Founding.** Founded on 1 Apr 1976 by Jobs, Wozniak and Wayne [P1]. The Apple I sold at $666.66; the Byte Shop ordered 50 [P2]. First revenue came within about four months. Mike Markkula provided $250,000 in 1977 as equity and loans; the split is **UNVERIFIED** [P3]. Sales grew from $774,000 in 1977 to $118M in 1980 [P17].
- **Structure.** In 1997 Jobs removed the business-unit general managers in one day and put the company under one P&L, a functional organization where "experts lead experts." Apple grew from about 8,000 staff in 1997 to 137,000 in 2019 on that model [P4]. The 1997 product grid cut the line to four products (secondary sources only) [P7].
- **Research and product.** Apple's AI researchers could not publish until December 2016 [P8]. The Machine Learning Journal opened on 19 Jul 2017 [P9].
- **Process.** Every task has a "DRI, or directly responsible individual" [P5]. "Focusing is about saying no" (WWDC 1997) [P6].
- **Funding.** Venture round in January 1978 (Arthur Rock, Venrock, Sequoia; amounts partly **UNVERIFIED**). IPO on 12 Dec 1980: 4.6M shares at $22 [P10].
- **Brand.** One master brand for every product. A primary source for the naming policy is **UNVERIFIED**.
- **Marketing.** Markkula's 1977 "Apple Marketing Philosophy": empathy, focus, impute [P11]. The "1984" ad ran once nationally during the Super Bowl [P12]. Products launch on stage; the iPhone was introduced at Macworld on 9 Jan 2007 [P13].
- **Failures.** Apple III shipped with stability and heat problems; early units were recalled [P14]. Lisa cost $9,995 [P15]. Newton was ended in 1998 to "focus all of our software development resources" on the Mac [P16].

### 1.4 Microsoft

- **Founding.** Gates and Allen sold Altair BASIC to MITS in 1975. Sales that year were $16,005 [M1]. Revenue came before the company had a formal name.
- **Structure.** The "One Microsoft" memo (11 Jul 2013) replaced product divisions with engineering groups by function [M4]. Nadella's 17 Jul 2014 email cut up to 18,000 jobs and management layers [M5]. In January 2025 a CoreAI platform group was formed [M18].
- **Research and product.** Microsoft Research started in 1991 from Nathan Myhrvold's memo and Rick Rashid's leadership [M6]. "We believe in working openly, and we publish our research" (Rashid, 2008) [M7]. Its computer vision work went into Kinect [M8].
- **Platform.** Free Visual Studio Community and open-source .NET in November 2014 [M9]. Microsoft was the largest organization on GitHub in 2016 [M17] and bought GitHub for $7.5B in 2018 [M10].
- **Funding.** One outside investment: $1M for 5% in 1981 [M2]. IPO on 13 Mar 1986 at $21, raising $61M; DOS royalties on every PC sold paid for growth [M3].
- **Brand.** Product brands (Windows, Office, Xbox, Azure) moving toward Microsoft-prefixed names; Office 365 consumer plans became Microsoft 365 in April 2020 [M16].
- **Marketing.** Distribution through partners: the 1980 IBM deal was non-exclusive, so DOS could be licensed to every PC maker [M11]. Developer programs remain the entry point: Microsoft for Startups starts at $200 of Azure credit [M12].
- **Failures.** Kin lasted 48 days in 2010 [M15]. The Nokia phone business cost a $7.6B impairment in July 2015 [M13]. Tay was taken offline in March 2016 after coordinated abuse [M14].

### 1.5 NVIDIA

- **Founding.** Founded on 5 Apr 1993 by Jensen Huang, Chris Malachowsky and Curtis Priem [N1]. Sequoia invested after an introduction from Huang's former employer [N2]. The first chip, NV1 (1995), bet on quadratic surfaces while the industry chose triangles; about 249,000 of 250,000 units came back (Huang's recollection) [N2]. RIVA 128 was built in six to eight months and saved the company [N2]. Product revenue was $1.1M in 1995 and $27.3M in 1997 [N3].
- **Structure.** Huang described about 60 direct reports and no one-on-ones: "Almost everything that I say, I say to everybody" [N4][N5]. Staff send "Top 5 Things" emails [N16]. Huang stepped down as CEO on 12 Nov 2026 [N14].
- **The CUDA bet.** CUDA was unveiled in 2006 [N1]. Huang says it raised GeForce cost by about 50%, "consumed all of the company's gross profit dollars," and took "a decade" to pay off [N5]. Universities were seeded: the first CUDA Center of Excellence (Illinois, June 2008) had to teach a CUDA class [N7]. AlexNet (2012) trained on two GTX 580 cards [N15]. cuDNN followed in 2014 [N8].
- **Research.** NVIDIA Research was founded in 2006 and publishes at conferences and journals [N6].
- **Funding.** IPO on 22 Jan 1999 at $12 [N3]. Gaming revenue funded the compute platform.
- **Brand.** NVIDIA master brand with product brands: GeForce, RTX, DGX, Jetson [N1].
- **Marketing.** Developer relations and education: "we went to universities and wrote books and taught classes" [N5]. The first GTC ran in 2009 [N11]. Inception, a free program for AI startups, started in 2016 [N9]. Academic grants today offer up to 30,000 H100 hours [N10].
- **Failures.** Icera, bought for $367M, was wound down in 2015 [N12]. The Arm deal ended in February 2022 after the FTC sued [N13].

### 1.6 Samsung

- **Founding.** A trading store in Daegu on 1 Mar 1938 [S1]. Samsung Electronics followed on 13 Jan 1969 [S2]. The 1983 "Tokyo Declaration" committed the group to memory chips [S3], with licensed technology and state support [S11].
- **Structure.** A chaebol of many affiliates. The 7 Jun 1993 Frankfurt declaration: "Change everything except your wife and children" [S4]. SAIT was founded in 1987 as the group R&D hub [S5].
- **Funding.** The chip bet was paid for inside the group, including 120B won for the 256M DRAM (1994) [S6].
- **Brand and marketing.** A 1993 identity program created today's logo [S6]. Marketing ran on large budgets such as Olympic sponsorship [S10]. *Analysis:* not a model for a zero-budget company.
- **Failures.** The Galaxy Note 7 recall (2.5M phones, 2016) cost at least $5.3B [S7][S8]. Samsung Motors entered cars in 1995 and went into receivership in 1999 [S9].

---

## 2. AI labs closest to Saqr Tech's situation

### 2.1 DeepMind, 2010 to 2014

- Founded in London in 2010 by Demis Hassabis, Shane Legg and Mustafa Suleyman [D3]. Peter Thiel put in £1.4M after a pitch at his Singularity Summit [D2]; Founders Fund and Horizons followed [D3].
- No product revenue before the sale is known (**UNVERIFIED**). The main public output was an arXiv paper on Atari play in December 2013 [D1]. It had about 75 staff when Google bought it in January 2014 for a price reported between about $400M and over $500M [D3].
- **Cost in control.** Google agreed to an ethics board as a deal condition; its members were never made public [D4].
- **Marketing by research.** After the sale, Nature papers (DQN, 2015) and the AlphaGo match in March 2016, watched by over 200M people, built the brand [D5][D6].
- **Failure.** The Royal Free hospital shared about 1.6M patient records for the Streams app; in July 2017 the UK regulator found patients were "not adequately informed" [D7]. DeepMind: "We underestimated the complexity of the NHS and of the rules around patient data" [D8].

### 2.2 OpenAI, 2015 to 2019

- Announced on 11 Dec 2015 as a nonprofit whose funders "have committed $1 billion" [O1]. Filings show about $133.2M donated through 2021 [O3]; OpenAI's own account says "less than $45M from Elon and more than $90M from other donors" [O2].
- First output: OpenAI Gym, a free toolkit, in April 2016 [O4]. First revenue came with the API in June 2020, about four and a half years after founding [O5].
- **Structure.** The capped-profit OpenAI LP (March 2019) capped first-round returns at 100x under a nonprofit board [O6]. Microsoft invested $1B in July 2019 [O7].
- **Publishing.** GPT-2 was held back in February 2019 "due to our concerns about malicious applications" and released in full in November 2019 [O8][O9].
- **Marketing.** ChatGPT launched on 30 Nov 2022 as a free research preview [O10] and passed 1M users in five days [O11]; about 100M monthly users in two months was an analyst estimate [O12].
- **Failure.** On 17 Nov 2023 the board removed the CEO; on 22 Nov he returned with a new board [O13][O14]. *Analysis:* formal control without economic weight did not hold.

### 2.3 Mistral AI

- Founded in April 2023 by Arthur Mensch, Guillaume Lample and Timothée Lacroix [R1]. Raised a €105M seed in June 2023 [R2].
- **Open and commercial split.** Mistral 7B shipped on 27 Sep 2023 under Apache 2.0 [R3], announced with a bare torrent link that drew about 1.8M views [R4]. Paid API (La Plateforme) opened in December 2023, about eight months after founding, with one model kept closed [R5]. Later large models used research-only licenses [R6].
- **Product.** Le Chat launched in February 2024 [R7] and was renamed Vibe in May 2026 (press) [R11].
- **Failure.** Mistral 7B shipped without "any moderation mechanism," and press showed harmful outputs [R3][R9].

### 2.4 Hugging Face

- Founded in 2016. The first product was an iOS chatbot app for teenagers, backed by $1.2M [H1], then a $4M seed in 2018 [H2].
- **Pivot.** An open-source PyTorch port of BERT (November 2018) became the Transformers library. By the $15M Series A in December 2019 it had over 1M installs, about 19,000 GitHub stars and more than 1,000 companies in production, and **no revenue** [H3][H4].
- **Platform.** Free hosting for demos (Spaces, 2021), then paid tiers; PRO is $9 a month today [H7][H10]. BLOOM (2022) was built by an open research collaboration across 46 languages [H6]. The company called itself profitable in July 2024 [H8]. NVIDIA agreed to buy it for $12.93B on 2 Sep 2026, subject to regulators [H9].
- **Marketing.** Community, open code and GitHub stars were the traction investors measured [H3].
- **Failure.** The chatbot app never became the business [H4].

### 2.5 Cohere

- Founded in Toronto in 2019 by Aidan Gomez (a Transformer paper co-author), Ivan Zhang and Nick Frosst [C1]. Radical Ventures was the founding investor; Index led a $40M Series A in 2021 [C2].
- **Product.** Enterprise API, generally available in November 2021 [C3], plus private deployment on a customer's own infrastructure [C7]. Annualized revenue reached $100M by May 2025 [C4].
- **Research and community.** Cohere For AI (June 2022, now Cohere Labs) is a nonprofit research lab with an open community [C5]. Its Aya model (February 2024) covered 101 languages with "over 3,000 independent researchers from 119 countries" [C6].
- **Failure.** Fourteen publishers sued over copyright in February 2025 [C8].

---

## 3. Regional institutions and MENA startups

### 3.1 TII and Falcon (Abu Dhabi)

- TII was unveiled on 10 Nov 2020 as the applied-research arm of the Abu Dhabi government's ATRC: state-funded [T1].
- Falcon 40B was released on 25 May 2023 under a royalty license, then moved to Apache 2.0 on 31 May 2023 "in response to global demand," and claimed first place on Hugging Face's leaderboard [T2][T3]. Falcon 180B (September 2023) used a restrictive license that excluded hosting use [T4].
- In May 2025 TII released Falcon Arabic, trained on "native (non-translated)" Arabic across MSA and dialects, and said Falcon had been downloaded over 55 million times [T5].
- **Marketing.** Every launch led with a third-party leaderboard result and a joint Hugging Face post. TII co-launched the Open Arabic LLM Leaderboard in May 2024 [T6]. *Analysis:* a license change created a second news cycle in six days.

### 3.2 G42, Inception and Jais (Abu Dhabi)

- Jais 13B (August 2023) came from Inception, MBZUAI and Cerebras under Apache 2.0, trained on 116B Arabic and 279B English tokens [J1][J2]. Jais 30B (November 2023) and a family of 20 models up to 70B (August 2024) followed [J3][J4]. Jais 2 (December 2025) added a consumer chat app [J5].
- Inception was merged into Core42 in October 2023 [J9]. Microsoft invested $1.5B in G42 in April 2024 [J6], after US lawmakers questioned G42's ties to Chinese firms [J7].
- MBZUAI's ArabicMMLU benchmark (2024) is built from regional school exams [J8].

### 3.3 Humain (Saudi Arabia)

- Launched on 12 May 2025 as a company owned by the Public Investment Fund [U1]. Its Arabic model line, ALLaM, began at SDAIA in 2023 [U5]; a 7B preview has open weights [U4].
- Humain Chat launched on 25 Aug 2025 on ALLaM 34B, with dialect speech input and Arabic and English in one conversation [U2]. Launch messaging named "Saudi talent" and over 120 AI specialists [U3].
- *Analysis:* TII, G42 and Humain are state-backed. Saqr Tech cannot compete on scale or budget. It can compete on a specific use, product quality and openness about method.

### 3.4 MENA startups that grew on little money

| Company | Start | First wedge | Growth on little money | Lesson |
|---|---|---|---|---|
| **Careem** (Dubai, 2012) | Corporate car booking; first app February 2013; first round $1.7M [K1] | Business customers | Cash payment, first in Saudi Arabia in 2013 [K2]; drivers called "captains", women's safety features [K3] | Local fit beat a better-funded rival. Uber paid $3.1B in 2019 [K4]. |
| **Swvl** (Cairo, 2017) | Founders spent $30,000 of their own money by July 2017 [W1] | Commuter buses | Fast, cheap experiments; $8M Series A in 2018 [W2] | A $1.5B SPAC listing (2022) [W3] was followed by 50% layoffs [W4]. Recovery came from B2B contracts: FY2025 revenue $24.2M [W5]. |
| **Vezeeta** (Cairo, 2012) | Clinic software for doctors; $1.3M seed [V1] | B2B software | Moved to patients and pay-as-you-go for doctors in 2015; 10,000 doctors by 2018 [V2] | Lower the barrier for the hard side of the market. |
| **Instabug** (Cairo, c. 2012) | Founders at Cairo University; founding year reported as 2012 to 2014, **UNVERIFIED** [I1] | One SDK feature: shake to report a bug | A demo video on Hacker News: "One hundred people applied to use the product on the first day" [I1]; Y Combinator W16 [I2] | A demoable feature marketed itself to a global developer audience. Renamed Luciq in 2025 [I4]. |

Instabug took $10K from Flat6Labs early on [I5] and later raised from Accel [I3].

---

## 4. Patterns across all of them

*Analysis, built on the facts above.*

1. **One wedge first.** Search, books, a BASIC interpreter, gaming chips, one library, corporate rides, one SDK feature. Nobody launched as multi-domain.
2. **First revenue came fast when the product was sold, slowly when it was researched.** Microsoft and Apple earned in months; Amazon in about a year; NVIDIA in two; Cohere in about two; OpenAI in four and a half; Hugging Face took years [M1][P1][A1][N3][C3][O5][H4].
3. **A profit engine pays for the next domain.** Search for Other Bets, AWS for retail, GeForce for CUDA, DOS royalties for Microsoft's growth [G4][A18][N5][M3].
4. **Research earns trust when it is published, and earns money when it reaches a product.** MSR to Kinect, AWS to Alexa, Transformers to the Hub [M8][A16][H3].
5. **Cheap marketing is proof marketing.** Free tiers and generous limits (Gmail's 1 GB, AWS Free Tier), open code and weights (Transformers, Falcon, Mistral 7B), public results (leaderboards, Nature papers), and teaching (CUDA in universities) [G13][A13][H3][T3][R3][D5][N7].
6. **Structure follows size.** Apple and NVIDIA keep a flat or functional structure with one owner per decision. Alphabet's holding company came 17 years after founding [P4][N4][G3].
7. **Control is the price of money.** DeepMind accepted an ethics board, OpenAI a capped-profit structure, Mistral large investors [D4][O6][R8].

---

# Part 2: Applying it to Saqr Tech

## 5. What to copy, and what not to copy

The test for every row: can one person with no budget do it this year, and does it obey the proof rule?

| Company | Copy | Do not copy | Why it fits a one-person institution |
|---|---|---|---|
| Google | Launch in beta, iterate in public with dated releases. A clear bar for new bets. Word of mouth through a generous free tier. | 20% time (there is no 80% to protect). Launching many products and closing them. A holding company. | Beta labels and changelogs cost nothing. A graveyard of closed products costs trust that a new institution does not yet have. |
| Amazon | The working-backwards brief, shrunk to one page. Single-threaded ownership. Narrative memos for decisions. Free tier as marketing. | Losing money on purpose to win a market. | Writing is the cheapest planning tool, and AI agents work best from a written brief. |
| Apple | One DRI per item. Saying no. A short product list. "Impute": the website and the product look as careful as the work. | Secrecy about research. Big launch ads. | Focus is the main advantage a single founder can choose. Secrecy contradicts principle 4 (open research). |
| Microsoft | Developers as a channel. Free tools for students. Distribution through partners. A research lab that publishes and transfers to products. | Buying companies. Product-brand sprawl. | Saqr Tech has a research line and products; the MSR link (publish, then transfer) is the model for Sidra and Wasl. |
| NVIDIA | One platform bet paid for by a current product. Seeding universities. Public "top 5" notes to everybody at once. | A single owner for every decision without a backup (see §12). | Wasl is the GeForce: it must pay before a long research bet can. |
| Samsung | A written restart moment when direction changes (Frankfurt 1993). | Chaebol structure, big sponsorships, entering capital-heavy fields (cars, chips). | The semiconductor track stays parked for this reason. |
| DeepMind | Publish to earn credibility. Keep a clear mission statement before taking money. | Handling sensitive data before the legal work is done. | Wasl holds user chats and memories; its legal texts come before paid launch. |
| OpenAI | A free research preview with clear limits. | Announcing money that is pledged but not received. | The proof rule already forbids it. |
| Mistral | Open weights under a clear license, released with a short technical note. | Releasing a model with no safety layer. | Principle 1 (safe by design) requires a model card with known limits. |
| Hugging Face | Community and open code first; revenue from a paid tier once people depend on the free one. | Assuming community equals revenue for years. | Wasl already has a free tier and a planned paid one. |
| Cohere | A research community that publishes, separate in name from the product. Private deployment for organizations later. | Enterprise sales before there is a team. | The Sidra write-ups can grow into an open research community. |
| TII, G42, Humain | Third-party Arabic benchmarks. Native Arabic data. License clarity. | Competing on model size. Leading with nationality. | `SAQR_TECH.md` §6 forbids leading with nationality; benchmarks with published method satisfy §5. |
| Careem, Vezeeta | Remove local friction: local payment methods, Arabic support, trust features. | Capital-heavy expansion. | Paying in EGP through a local provider is Wasl's version of Careem's cash. |
| Swvl | Cheap, fast experiments in the first months. | Valuation ahead of revenue; growth by acquisition. | Independence is a brand claim; debt and dilution put it at risk. |
| Instabug | One demoable feature, shown to a global developer audience. | Nothing specific. | Wasl's in-browser file reading and visible memory are demoable in seconds. |

---

## 6. Structure for many domains

### 6.1 The staged model

The four public domains stay (Research, Models, Software, Systems). What changes with each stage is how many items are **active**: worked on every week, with a dated next artifact.

| Stage | Entry condition | Active slots | Who runs it |
|---|---|---|---|
| **A: One founder** (now) | Today | 3: one product, one research line, one model line | The founder as DRI for all three, with AI agents as executors |
| **B: Product pays** | Wasl revenue covers its own serving cost for three months in a row | 4: add one slot | The founder plus paid or volunteer contributors, each owning a named item |
| **C: Small team** | Revenue covers serving cost plus at least one salary | One slot per DRI | Small teams, one owner each (Amazon's two-pizza rule [A7]); research and products report to the founder |

A holding structure like Alphabet's makes sense only when separate businesses need separate leaders and books [G3]. That is years away, if ever.

### 6.2 What one founder runs now (Stage A, decided 2026-12-09)

| Item | Domain | State | Next dated artifact |
|---|---|---|---|
| Wasl | Software | **Active (product slot)** | Reliability fixes, then Wasl Plus |
| Sidra / CGS | Research | **Active (research slot)**; weights never released, write-ups only | A second report (§11) |
| TinyWorkLM | Models | **Active (model slot)**: the 2027 model line (decision 2) and the first open weights (decision 8) | Model card, evaluation and Apache 2.0 weights |
| TWLM Playground | Software | Maintenance; ships with TinyWorkLM | Release with the model |
| Zaki Alpha | Models | Parked until Stage B (decision 2) | None |
| Formatix | Software | Maintenance only; not on the site | None |
| OrinOS | Systems | **Parked** until Stage C (decision 3) | None |
| Space agency, cyber security agency, semiconductors, Sadim, Nour, ACYS, games | Parked | Stay parked and off the website (`SAQR_TECH.md` §4) | None |

The private repositories follow their item: CGS-Research and D-MoE-Research serve Sidra; ZakiPipeline serves Zaki; Actopoth gets a state in the parking list like everything else.

### 6.3 Criteria to start, keep, park or kill

**Start** a new item only if all are true:
1. It passes the `SAQR_TECH.md` §2 test: fits the mission and can carry the principles.
2. A one-page brief exists (§7.1).
3. It can ship a dated, public artifact within 90 days.
4. It runs on the existing stack and free tiers, or on revenue already earned.
5. A slot is free. If no slot is free, something else is parked first.

**Keep** an active item at each quarterly review if:
1. It shipped a dated artifact in the last 90 days.
2. Its one metric moved (users, citations, downloads or revenue; chosen in its brief).
3. Its cost stays inside free tiers or is covered by revenue.

**Park** an item (move it to a dated parking list, keep the repository, publish nothing about it) when it has no slot, is blocked on money or hardware, or misses its 90-day artifact once.

**Kill** an item (archive the repository, write a short dated post-mortem if it was ever public) when:
1. It misses its keep criteria at two reviews in a row, or
2. It conflicts with a principle, or carries legal risk that cannot be fixed, or
3. Its cost exceeds what it earns or teaches.

Write the kill criteria into the brief at the start, as X does [G5]. Publishing a short post-mortem fits principle 4 ("including what did not work").

### 6.4 Keeping research and products linked

1. **Every research line names its product consumer.** Sidra's persistent memory and calibration feed Wasl's memory and "I am unsure" behavior; TinyWorkLM's tool calling feeds Wasl's tools.
2. **Every product names its research question.** Wasl's open question: how well do small models answer in Arabic, in dialect, and when mixing languages? That becomes a public evaluation (§10.4).
3. **A quarterly transfer review** asks: what moved from research into a product this quarter? Microsoft Research to Kinect is the model [M8].
4. **Publishing policy.** Sidra: write-ups only, weights never released. Models: weights may be open under a stated license with a model card. Products: architecture notes in the Journal. Negative results are published.

---

## 7. Product development for one person plus AI agents

### 7.1 The one-page brief

A shrunk Amazon PR/FAQ [A5]. Written before any code, kept in the item's repository, dated and versioned.

```
Title:          <Product> <version>: <one line>
Date / version: 2027-01-15 / v1
DRI:            <one name>
Press line:     <one sentence a user would repeat, in EN and AR>
Who it is for:  <one audience, one sentence>
Problem:        <what they cannot do today>
What ships:     <3 to 5 lines, each testable>
What it will not do in this version: <list>
Data:           <what is collected, what is not>
Proof artifact: <the public thing that will exist: release, page, report>
One metric:     <the number that decides keep or kill>
Kill criteria:  <what result in 90 days ends it>
Cost:           <free tier used, limits, cost per user if paid>
FAQ:            <5 to 10 hard questions with answers>
```

### 7.2 One DRI, agents as executors

- The founder is the DRI for every active item [P5]. An agent never owns an outcome.
- Each agent task gets a written spec: the brief, the files it may touch, the check that proves it is done.
- Agents open pull requests; the founder reviews and merges. Nothing reaches users without that review.
- Repository maps such as `AGENTS.md` stay current so each agent starts from facts.

### 7.3 Ship small and dated

- **Two-week cycles.** Each cycle ends with something dated: a release, a report section, an evaluation, or a written decision.
- **Beta labels mean something.** "Beta" on Wasl tells users what to expect [G2]. Remove it only when the reliability target is met.
- **A weekly "top 5" note** in the style of NVIDIA's emails [N16]: five lines on what moved, written for the founder's own record and, in shorter form, for the public changelog.
- **Release checklist.** Before any public release: privacy text updated, data handling stated on the product page, model and data licenses checked, abuse tested (Tay [M14]), EN and AR copy authored natively.
- **Decisions in writing.** Any choice that affects more than two weeks of work is a one-page memo with options and a recommendation [A8].

### 7.4 Platform and ecosystem

The long-term shape is a small platform: models (Zaki, TinyWorkLM) served in a product (Wasl) and runnable locally (TWLM Playground, Wasl desktop with Ollama). Each layer is useful alone. Open model weights and documented interfaces invite outside developers, as CUDA and Transformers did [N5][H3]. This waits until one model ships.

---

## 8. Funding path from $0

Terms below were read from official pages in December 2026 unless marked. Programs change often; re-check each page before applying.

### 8.1 Stage 0: now, no company, no money

| Source | What it gives | Fit for Saqr Tech | Control cost |
|---|---|---|---|
| Cloudflare Workers and D1 free plan | Hosting for the site and Wasl today | Already in use | None |
| Groq free tier | Per-model limits, for example 30 requests a minute and 1,000 a day on large models [F6] | Fine for a beta; too small to back a paid plan. Commercial-use terms of the free tier: **UNVERIFIED**, check | None |
| Google Colab free | GPUs, not guaranteed, 12-hour sessions; the FAQ lists web-UI serving and production-like services as not allowed on the free tier [F9] | Training and experiments only. **Serving Wasl from a free notebook may break these terms** (§12) | None |
| Kaggle | GPU about 30 hours a week, TPU up to 20 hours (search excerpt) [F10] | Training and evaluation runs | None |
| Google TPU Research Cloud | Free access to over 1,000 Cloud TPU devices; participants are expected to share research through papers, code or blog posts [F7] | Sidra and Zaki training; Sidra write-ups may satisfy the sharing condition. Whether companies qualify: **UNVERIFIED** | None; publishing expected |
| Hugging Face free and PRO | Free model hosting; ZeroGPU daily quota 5 minutes free, 40 minutes on PRO at $9 a month [F8][H11] | Model cards, weights, a demo Space | None |

### 8.2 Stage 1: register a company (One Person Company)

Most programs need a registered company. NVIDIA's FAQ is explicit: "My startup isn't incorporated yet. Can I still apply? No." [F3]. An Egyptian One Person Company is registered with GAFI; minimum capital was EGP 1,000 per an excerpt of GAFI's page, which now returns 404 (**UNVERIFIED**; confirm total cost at GAFI) [F21].

| Program | What it gives | Eligibility notes for Egypt | Control cost |
|---|---|---|---|
| **ITIDA / TIEC Start IT incubation** | EGP 480,000 funding, 0% equity, $10,000 AWS credits, consulting; one year; quarterly intake with a final pitch [F14] | ICT project led by its founder; no parallel incubator. Whether incorporation is needed first: **UNVERIFIED** | None stated |
| **Egypt Startup Charter / Startup ID** | Launched 7 Feb 2026 [F13]. Startup ID valid 3 years; described measures include reduced tax under EGP 20M revenue and a deferred first tax audit [F11][F12] | Must be a company. Which tax measures are in force today: **UNVERIFIED** | None |
| **NVIDIA Inception** | Partner credits, GPU pricing, training; free [F3] | Incorporated, under 10 years, working website; Egypt is on the form | None |
| **AWS Activate Founders** | From $1,000, up to $5,000 for selected startups [F4] | Self-funded allowed; incorporation and country rules not stated (**UNVERIFIED**) | None |
| **Cloudflare for Startups** | Tier 3: $10,000 for one year for bootstrapped companies [F5] | Workers AI and AI Gateway are not covered for new startups; the page also lists a "funded within the last 12 months" line that may exclude bootstrapped firms. Ask before applying | Logo may appear in Cloudflare marketing |
| **Microsoft for Startups** | $200 at signup, up to $5,000 after business verification, more over time [F2] | Registered name must match legal documents; Egypt on the Azure country list: **UNVERIFIED** | None |
| **Google for Startups Cloud, Start tier** | Up to $2,000 [F1] | Requires "planning to seek venture funding soon," a live site and business email. Not applying in 2027: no outside equity (decision 7) | None |

### 8.3 Stage 2: revenue and research grants

- **Wasl Plus** at EGP 199 a month, roughly USD 4 (check the rate). Paymob lists 2.75% + EGP 3 per transaction, about EGP 8.47 per payment, with no monthly fee (search excerpt) [F23]. Paymob's onboarding documents: **UNVERIFIED**. Stripe does not list Egypt [F22]. Paddle accepts sellers outside its sanctions list, and Egypt is not on it; its fee on a USD 4 payment: **UNVERIFIED** [F24]. Lemon Squeezy closed new sign-ups and shuts down on 31 Mar 2027 [F25].
- **Price against cost.** Before launch, compute the paid inference cost of a heavy Plus user per month from the provider's price list. *Recommendation:* the price should be at least three times that cost after payment fees.
- **ITIDA ITAC Product Development Projects.** Up to EGP 5,000,000 as partial reimbursement over 18 months; company must be in ITIDA's database; round 41 closed on 29 Oct 2026 [F15]. High effort; good fit for TinyWorkLM or Wasl's Arabic work with a university partner.
- **STDF and ASRT.** Official pages did not load during research. Whether startups can apply and current amounts: **UNVERIFIED** [F26][F27].

### 8.4 Stage 3: programs that cost equity or need traction

| Program | Terms | Control cost |
|---|---|---|
| Flat6Labs Cairo | Seed funding for about 10 to 15% equity; amounts on official pages conflict (EGP 70K to 750K) [F16] | 10 to 15% |
| Falak Startups | Up to EGP 2M per a third-party site; equity **UNVERIFIED** [F17] | Equity |
| Google for Startups Accelerator: MENA, Africa | Equity-free, 10 weeks, Seed to Series A with traction; 2026 windows closed [F18][F19] | None, but needs traction |
| AUC Venture Lab | Equity-free, needs an MVP and initial traction, two cycles a year [F20] | None |
| Venture capital (not in 2027, decision 7) | Large credit tiers (Google Scale up to $350,000, AWS Portfolio, Cloudflare Tier 2) need an investor [F1][F4][F5] | Equity, board rights, pressure to grow fast |

*Analysis:* `SAQR_TECH.md` §5 allows "Independent" only "while no outside party holds control." Minority equity does not transfer control by itself, but board seats and investor rights can. OpenAI and DeepMind show how structure decides who controls [O13][D4].

---

## 9. Branding

### 9.1 The endorsed model, confirmed

The evidence supports keeping the endorsed model from `SAQR_TECH.md` §4, and the founder confirmed it on 2026-12-09 (decision 12): products keep their own names and are signed "by Saqr Tech."

| Model | Who uses it | Fit for Saqr Tech |
|---|---|---|
| Single master brand | Apple; Hugging Face; Amazon with descriptive sub-brands [A4][A12] | Every product failure lands on the company name. Works when all products are one experience, which Saqr's four domains are not. |
| Endorsed brands | Microsoft's move to "Microsoft 365" and "Microsoft Teams" [M16]; Google products under Google [G3] | Product names carry meaning (Wasl = connection); the endorsement carries trust. One visual system keeps cost low. |
| House of brands | Alphabet at holding level, by design "not a big consumer brand" [G3] | Each brand needs its own audience and budget. Not affordable. |

**Adjustment.** Make the endorsement visible where trust is decided: the Wasl sign-in page, the payment page, model cards, and the footer of every product. Renaming is costly later (Le Chat to Vibe, Instabug to Luciq [R11][I4]), so names should be settled before launch.

### 9.2 Naming and portfolio rules

1. **No new public name before a shipped artifact.** Parked items keep working titles in private repositories.
2. **Flagship products and model families** get one short Arabic-rooted word that reads well in both scripts (Wasl / وصل, Zaki / زكي, Sidra / سدرة).
3. **Tools and companions** get descriptive names tied to their parent (TWLM Playground).
4. **Models** use family, generation, variant and size: for example "Zaki Alpha Instruct 1.5B." Versions are dated in the model card.
5. **Paid tiers** add one word to the product name: "Wasl Plus." No separate brand.
6. **Check each new name** for collisions in the Egyptian trademark register and on major app stores before first use (process: **UNVERIFIED**; ask a local lawyer).
7. **One visual system** for all: the palette and mark rules in `AGENTS.md` §4.8.
8. **The Arabic company name** is صقر تك (decision 13), as on the site today. It appears on invoices from the Plus launch.

---

## 10. Marketing plan: the next 12 months on zero budget

### 10.1 Who Wasl is for first

**Changed 2026-12-13 (§13 row 22):** the scope is now MENA-wide and international; the first audience inside it is an open question in `brand/marketing/PLAN.md` §4. The text below is the 2026-12-09 decision, kept as the record.

**First audience (decision 5): university students and early-career professionals in Egypt who study or work in both Arabic and English.** They read English material, write and think in Arabic, and mix the two. They have little money, so a free tier matters, and EGP pricing matters. They can be reached for free on campuses and in Arabic online communities.

Why this group: Wasl already answers in both languages, reads PDF, Word, Excel and PowerPoint files in the browser without uploading them, searches the web with cited sources, and lets users see and edit what it remembers (`src/content/products/en/wasl.md`). Each of those is a daily need for this group. Careem and Vezeeta grew by fitting local needs first [K2][V2].

**Second audience (from Q3 2027): developers**, through open model weights, TWLM Playground and technical write-ups, the channel that worked for Instabug, NVIDIA and Hugging Face [I1][N5][H3].

### 10.2 Positioning and messages

Positioning (internal): *For students and professionals who work in Arabic and English, Wasl is an assistant that answers in both, shows where its answers come from, and leaves the user in control of what it remembers.*

One-line messages. The Arabic lines are written for Arabic readers and need the founder's native read before use (`AGENTS.md` §7.20).

| Use | English | العربية |
|---|---|---|
| Wasl, main line | Every answer, with its sources. | كل إجابة ومصادرها. |
| Memory | You decide what Wasl remembers. | أنت من يقرر ما يتذكره وصل. |
| Files | Wasl reads your files in your browser. The file stays with you. | يقرأ وصل ملفاتك داخل متصفحك، ويبقى الملف معك. |
| Trying it | Three messages as a guest. No account needed. | ثلاث رسائل ضيفًا، دون حساب. |
| Wasl Plus (when live; price set by decision 9, contents by decision 16) | Wasl Plus: EGP 199 a month, with more daily messages and larger files. | وصل بلس: 199 جنيهًا في الشهر، وفيه رسائل يومية أكثر وملفات أكبر. |
| Company | Saqr Tech builds models, software and systems, and publishes its research. | صقر تك تبني نماذج وبرمجيات وأنظمة، وتنشر أبحاثها. |

Rules for every message: state what the product does; give dates and limits; no "first", "only", "revolutionary"; no nationality lead; no "X, not Y" lines; no claim the product cannot show today (`SAQR_TECH.md` §5 to §6). Arabic quality is shown through the evaluation in §10.4, never announced.

### 10.3 Channels

| Channel | What to do | Cost | Who it reaches |
|---|---|---|---|
| **Universities in Egypt** | 45-minute sessions for student clubs (for example IEEE student branches and campus developer groups): "Using an AI assistant for study, honestly." Live demo of file reading and sources. One per month in term time (Oct to Dec, Feb to Apr). | Time, transport | First audience |
| **Arabic social platforms** | Short native-Arabic demos (30 to 60 seconds) and plain how-to posts on the platforms the audience already uses; answer questions in relevant study and tech groups without spamming. Two posts a week. | Time | First audience |
| **Website** | The site is the proof archive: product pages with status and dates, Journal release notes, research, the evaluation. The "Ask Wasl" panel is a live demo on every page. Add a Plus waitlist link that points to the Wasl app. | Free | Everyone |
| **Journal and changelog** | Dated release notes every two weeks; one longer technical write-up a month (EN and AR). Syndicate to LinkedIn and developer forums. | Time | Developers, press, partners |
| **Hugging Face** | TinyWorkLM model card and Apache 2.0 weights (June 2027), the Arabic evaluation dataset and results, a ZeroGPU demo Space. | Free | Developers, researchers |
| **GitHub** | Open-source the website (planned in `AGENTS.md` §7.17) and small tools; keep READMEs in EN and AR. All other repositories are private today; open them one at a time when each is ready. | Free | Developers |
| **Public evaluations** | §10.4. | Free compute tiers | Researchers, press |
| **Partners** | Student clubs, Arabic NLP communities, ITIDA/TIEC events once incubated. | Time | Both |

Channels not to use now: paid ads, influencer deals, giveaways tied to follows, cold mass messaging.

### 10.4 The public Arabic evaluation (the main proof asset; quarterly from March 2027, decision 14)

1. Pick the models Wasl serves today and run them on public Arabic benchmarks with public tooling: the Open Arabic LLM Leaderboard pipeline and ArabicMMLU [T6][J8].
2. Add a small Saqr Tech test set for what the first audience does: mixed Arabic and English questions, Egyptian dialect, summarizing a file. Publish the set, method, prompts and scores.
3. Publish it as a dated research report (EN and AR) and on Hugging Face.
4. Repeat each quarter, and whenever Wasl's models change.

This is what TII did with leaderboards [T3][T6], held to the proof rule: method and numbers published together (`SAQR_TECH.md` §5). It also counts toward "2+ research reports" in the launch checklist of `WEBSITE_CONTENT.md` §7.

### 10.5 Launch plan for Wasl Plus

Payments stay off until the legal texts and model terms are cleared. The order:

| Step | When | Gate to pass |
|---|---|---|
| 1. Reliability | Dec 2026 to Feb 2027 | Serving runs on infrastructure whose terms allow a paid service; uptime and response time measured for 30 days |
| 2. Legal | by Feb 2027 | Terms, privacy policy and refund policy for Plus (EN and AR); model licenses and inference provider terms checked; One Person Company registered; Paymob account approved (decision 11) |
| 3. Define Plus | Feb 2027 | One-page brief: exactly what Plus adds, its cost per user, the kill metric |
| 4. Waitlist | Feb to Mar 2027 | Link on the website and in the Wasl app; shown only to signed-in users who hit the free allowance |
| 5. Soft launch (decision 10) | Mar 2027 | First 50 waitlist users; a short feedback call or form with each |
| 6. Public launch | May 2027 | Journal post (EN and AR) with the price, what is included, and the evaluation; university sessions resume in the autumn term |
| 7. Review | Jul 2027 | Keep, change price, or pause, by the metrics below |

Pricing as marketing: a useful free tier, one clear paid tier in EGP, monthly with no lock-in. An annual option can come later.

### 10.6 Metrics to watch

Internal targets, never published as claims. Publish only measured numbers, with their date.

| Metric | Why it matters |
|---|---|
| Weekly active accounts | Core usage |
| Guest-to-account conversion | Whether the free trial works |
| Day-7 and day-30 retention | Whether Wasl is useful beyond curiosity |
| Share of conversations in Arabic or mixed | Whether the first audience is the real audience |
| Free-allowance hits per week | Demand for Plus |
| Plus conversion and churn | Revenue health |
| Serving cost per active user | Must stay below price after fees |
| Model availability (percent of time at least one model is online) | Reliability before payment |
| Evaluation scores, quarterly | Proof of quality |
| Website: visits to the Wasl page, "Ask Wasl" opens | The website's role in the funnel |

### 10.7 What never to do

- No hype words, no "first/only/revolutionary", no nationality lead.
- No fake or rounded-up numbers, no testimonials that were not given, no invented user counts.
- No benchmark without method and data.
- No promise of features that are not live; "planned" is said as planned, with a date or not at all.
- No parked project on the website or in marketing.
- No engagement tricks (streaks, dark patterns); principle 3 forbids building for engagement.
- No marketing that uses user chats, even anonymized, without explicit consent.

---

## 11. Roadmap: December 2026 to December 2027

Dates are targets for the founder's planning, not public promises. The website shows the company's plan windows labelled Planned (decision 17).

| Month | Milestones |
|---|---|
| **Dec 2026** | Founder decisions recorded (§13, done 2026-12-09). Start the weekly "top 5" note and the two-week cycle. Write the Wasl one-page brief. Confirm whether current model serving is allowed by each provider's terms. |
| **Jan 2027** | Register the One Person Company (decision 4). Apply to TPU Research Cloud. Move Wasl serving to terms that allow paid use (decision 6). Start measuring model availability. |
| **Feb 2027** | Apply to NVIDIA Inception, AWS Activate Founders, and Cloudflare for Startups (after asking about the funding clause). Plus legal texts in EN and AR. Paymob application. Plus brief. Waitlist opens. |
| **Mar 2027** | Arabic evaluation v1 published (§10.4). Wasl Plus soft launch to the first 50 waitlist users. Two university sessions. |
| **Apr 2027** | Apply to ITIDA/TIEC Start IT (quarterly intake). Startup ID application. Sidra report 2 (a write-up of one CGS component, no weights). |
| **May 2027** | Wasl Plus public launch with a Journal post. Quarterly review: keep, park or kill each active item. |
| **Jun 2027** | Model slot: TinyWorkLM model card, evaluation and Apache 2.0 weights published (decision 8). TWLM Playground release with it. |
| **Jul 2027** | Plus review (price, contents, churn). Second public evaluation. Open-source the website repository (if decided under `AGENTS.md` §7.17). |
| **Aug 2027** | Quarterly review. Prepare an ITAC proposal with a university partner if a round opens. |
| **Sep 2027** | Developer push: Hugging Face Space demo, technical write-up on tool calling, GitHub README in EN and AR. |
| **Oct 2027** | Autumn university sessions (two a month). Third evaluation. Decide whether Stage B conditions are close. |
| **Nov 2027** | Quarterly review. Sidra report 3. |
| **Dec 2027** | Annual report in the Journal with measured numbers only: users, revenue range if the founder chooses, releases, reports. Set 2028 slots. |

### 11.1 Three-year horizon

| Year | Aim |
|---|---|
| **2027** | One paid product (Wasl Plus). One open model or model card. Two or more research reports. A registered company with equity-free support. |
| **2028** | Stage B: Wasl revenue covers serving. A Saqr Tech model (Zaki or TinyWorkLM) answers inside Wasl, with its evaluation published. Wasl desktop app with local models. First paid or regular volunteer contributor. Fourth slot opens (candidate: Zaki Alpha). |
| **2029** | Stage C if revenue allows one salary: small teams with one owner each. Consider a governance council with named members, which would unlock the "governed by a council" claim (`SAQR_TECH.md` §5). Re-examine OrinOS and the parked list against the start criteria. |

---

## 12. Risks and the warnings from history

| Risk | Warning from history | Mitigation |
|---|---|---|
| **One person carries everything** | NVIDIA ran with about 60 direct reports and no one-on-ones [N4], and its founder stepped down as CEO on 12 Nov 2026 [N14]. Even large companies depend on one person. | Written briefs, current `AGENTS.md` maps, a weekly note, and documented runbooks so work survives a pause. Protect the founder's time with the three-slot limit. |
| **Spreading too thin** | Apple before 1997 [P7]; Google's closed products [G7]; Samsung Motors [S9]. | Three active slots. Park before starting. |
| **Free-tier terms or vendors change** | Colab's free tier disallows production-like serving [F9]; Cloudflare excludes Workers AI from startup credits [F5]; Lemon Squeezy is shutting down [F25]; Hugging Face is being acquired [H9]. | Keep serving portable across two providers. Never put paid users on a tier whose terms forbid it. Export data regularly. |
| **Launching before ready** | Apple III [P14], Galaxy Note 7 [S7], Tay [M14], Mistral 7B without moderation [R3]. | Release checklist (§7.3). Beta label until reliability gates pass. Abuse testing before each model release. |
| **Data and privacy failure** | DeepMind Streams [D7]; the Google+ API bug [G19]. | Minimal data, plain privacy text, legal review before payments, no use of chats in marketing. |
| **Hype and claims outrunning proof** | Pledged money announced as committed [O1][O3]; Swvl's valuation ahead of revenue [W3][W4]. | The proof rule. Publish method with every number. |
| **Licensing and copyright** | Publishers' suit against Cohere [C8]; license reversals at Falcon and Mistral [T3][R6]. | Track the license of every model and dataset used; state licenses on every model card. |
| **Competing with state-backed labs** | TII, G42 and Humain have state budgets and their own chips and data centers [T1][J6][U1]. | Compete on a narrow use, product care and openness, never on model size. |
| **Loss of control through money** | DeepMind's ethics board [D4]; OpenAI's 2023 board crisis [O13]. | No outside equity in 2027 (decision 7); equity-free programs only. Any later equity deal gets its terms written out before signing. |
| **Pricing in EGP** | *Analysis:* currency moves change the real price and the cost of USD-billed compute. | Review the price every six months against serving cost. |
| **Building for no one** | Hugging Face's first app and Google Wave [H4][G18]. | One audience, one metric, kill criteria in every brief. |

---

## 13. Founder decisions

**Decided on 2026-12-09.** The founder accepted the recommended option for all 15 questions, and decided questions 16 to 18 later the same day. No choice is open. Rows 22 and 23 (2026-12-13) change rows 5 and 16 and leave the details they name to `brand/marketing/PLAN.md` §4. The options not taken are listed so the record shows what was weighed.

| # | Question | Decision | Options not taken |
|---|---|---|---|
| 1 | How many active slots in Stage A? | Three: one product, one research line, one model line | Four; no fixed limit |
| 2 | Which model line takes the model slot in 2027? | TinyWorkLM, with TWLM Playground; Zaki Alpha parked until Stage B | Zaki Alpha |
| 3 | OrinOS? | Parked until Stage C | Keep in active development |
| 4 | Register a One Person Company by January 2027? | Yes | Wait until first revenue |
| 5 | Who is Wasl for first? | Students and early-career professionals in Egypt who work in Arabic and English. **Scope widened 2026-12-13, see row 22** | Developers; the general public across the region |
| 6 | Serving for paid users? | Move to inference whose terms allow a paid service before Plus launches | Keep the current notebook serving |
| 7 | Outside equity in 2027? | None: equity-free programs only, and no applications to programs that require plans to raise venture money | Accelerator equity (about 10 to 15%); venture capital |
| 8 | First open weights? | TinyWorkLM under Apache 2.0, with a model card and evaluation | Zaki Alpha first; no open weights in 2027 |
| 9 | Wasl Plus price? | EGP 199 a month | A lower launch price; free through 2027 |
| 10 | Wasl Plus launch? | Waitlist soft launch to 50 users, then public | Public launch at once |
| 11 | Payment provider for EGP? | Paymob | Fawry; Paddle (USD) |
| 12 | Brand architecture? | Endorsed brands, signed "by Saqr Tech" | Single master brand; house of brands |
| 13 | Arabic company name? | صقر تك, as used on the site today | صقر تيك; the Latin "Saqr Tech" on Arabic pages |
| 14 | Public Arabic evaluation? | Quarterly, starting March 2027 | Only with model releases |
| 15 | Founder visibility in marketing? | A short factual founder note on About, and technical posts signed by name | Company voice only |
| 16 | What does Wasl Plus include first? | More daily messages and larger files, at the price in decision 9. The website names no price or plan on sale until Wasl's payments open. **The waitlist clause was lifted 2026-12-13, see row 23** | Not recorded |
| 17 | Publish the plan target dates on the website? | Yes, as they are now (early to mid 2027), each labelled Planned | Keep them internal |
| 18 | Publish the values document and mention the One Person Company on the website? | Neither until each is final | Publish now |
| 19 | Hardware department (components, embedded systems, a TPU-like processor of Saqr's own design and naming) and the gaming department? | Record both as departments. Research only, with no active slot, until one of the three slots opens (decision 1) | Make both active slots now; hardware active and gaming parked |
| 20 | Gaming sub-brand "Talon Interactions" (the way Xbox sits under Microsoft)? | Reserve the name now. Use it publicly only when its first game ships; until then it appears on no public page | Announce it on the website now |
| 21 | Where models are trained and saved? | Train only on Google Colab (and TPU Research Cloud once step S0 is done); save checkpoints and data only to private Hugging Face repositories. Nothing is trained or stored on the founder's own computer | Train on the founder's computer; keep checkpoints on Google Drive |
| 22 | Audience scope (2026-12-13, changes row 5) | MENA-wide and international, Arabic first, measured against category leaders. First audience and job: people who read and write across Arabic and English for study or work, region-wide (row 24) | Egypt first, as row 5 decided |
| 23 | A waitlist before Wasl's payments open? (2026-12-13, changes row 16) | Yes. A waitlist for each product's paid features, on that product's site (SShield, Sadim, Nour) and on the Wasl site and app for Plus; one confirm email, one email when the feature opens, a leave link in each, all sent by Wasl from saqrcorp@gmail.com (`brand/marketing/PLAN.md` §4 Q6); no price is shown until payments open | No waitlist until payments open, as row 16 decided |
| 24 | Marketing plan decisions (2026-12-13, `brand/marketing/PLAN.md` §4) | All recommendations accepted: (1) the first 90 days lead with options 1 and 2, option 5 underneath, option 3 as the February release; (2) first audience: people who read and write across Arabic and English for study or work, region-wide; (3) Modern Standard Arabic in films and posts, dialect only when replying to someone who wrote in dialect; (4) one Saqr Tech account per platform, products as series; (5) GitHub, Hacker News, X, LinkedIn, plus TikTok, Instagram and YouTube for one vertical cut, a WhatsApp channel as the owned channel, Snapchat when a Saudi-timed release exists; (7) referral: credit only (release notes, contributors list), two-sided capacity decided when Plus exists; (8) decision 15 plus a regular signed founder account on X and LinkedIn; (9) limits stated as plain facts with a checkable promise, never a rank or comparison; (10) Ramadan 2027: an in-product release a week before, no film during the month; (11) English and Arabic released the same day everywhere, posts scheduled by city; (12) `SAQR_TECH.md` §4 lists Nour as live and Sadim in public beta; (13) no site analytics: aggregate server numbers, platform numbers and opt-in surveys. Q6 is row 23 | Other options in `brand/marketing/PLAN.md` §4 |

Changing any of these is a new founder decision, recorded here with its date.

---

## Sources

All URLs were read or seen in search results in December 2026. Wikipedia was used only as a pointer and is not cited.

**Google / Alphabet**
- [G1] https://about.google/company-info/our-story/
- [G2] https://www.sec.gov/Archives/edgar/data/1288776/000119312504073639/ds1.htm
- [G3] https://blog.google/alphabet/google-alphabet/
- [G4] https://www.sec.gov/Archives/edgar/data/1652044/000165204425000014/goog-20241231.htm
- [G5] https://www.ted.com/talks/astro_teller_the_unexpected_benefit_of_celebrating_failure
- [G6] https://www.businessinsider.com/alphabet-google-internet-balloon-startup-loon-2021-1
- [G7] https://killedbygoogle.com/
- [G8] https://www.bbc.com/news/technology-25908379
- [G9] https://deepmind.google/blog/announcing-google-deepmind/
- [G10] https://arxiv.org/abs/1706.03762
- [G11] https://research.google/philosophy/
- [G12] https://www.washingtonpost.com/technology/2023/05/04/google-ai-stop-sharing-research/
- [G13] http://googlepress.blogspot.com/2004/04/google-gets-message-launches-gmail.html
- [G14] https://time.com/43263/gmail-10th-anniversary/
- [G15] http://googlepress.blogspot.com/1999/06/google-receives-25-million-in-equity.html
- [G16] https://money.cnn.com/2004/08/18/technology/googleipo/
- [G17] http://googlepress.blogspot.com/2000/10/google-launches-self-service.html
- [G18] https://googleblog.blogspot.com/2010/08/update-on-google-wave.html
- [G19] https://blog.google/technology/safety-security/project-strobe/
- [G20] https://www.bbc.com/news/technology-30831128
- [G21] https://blog.google/products-and-platforms/products/stadia/message-on-stadia-streaming-strategy/

**Amazon**
- [A1] https://www.sec.gov/Archives/edgar/data/1018724/0000891020-97-000847.txt
- [A2] https://www.businessinsider.com/jeff-bezos-on-early-amazon-investors-2016-10
- [A3] https://techcrunch.com/2016/07/02/andy-jassys-brief-history-of-the-genesis-of-aws/
- [A4] https://press.aboutamazon.com/2006/3/amazon-web-services-launches
- [A5] https://www.aboutamazon.com/news/workplace/an-insider-look-at-amazons-culture-and-processes
- [A6] https://www.aboutamazon.com/news/company-news/amazons-original-1997-letter-to-shareholders
- [A7] https://aws.amazon.com/executive-insights/content/amazon-two-pizza-team/
- [A8] https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders
- [A9] https://press.aboutamazon.com/1997/5/amazon-com-inc-announces-initial-public-offering-of-3-000-000-shares-of-common-stock
- [A10] https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm
- [A11] https://www.sec.gov/Archives/edgar/data/1018724/000103221002000059/dex991.htm
- [A12] https://press.aboutamazon.com/2005/2/amazon-com-announces-record-free-cash-flow-fueled-by-lower-prices-and-free-shipping-introduces-new-express-shipping-program----amazon-prime
- [A13] https://press.aboutamazon.com/2010/10/amazon-web-services-to-launch-free-usage-tier
- [A14] https://press.aboutamazon.com/2014/6/introducing-fire-the-first-smartphone-designed-by-amazon
- [A15] https://www.sec.gov/Archives/edgar/data/1018724/000101872414000055/amzn-20140930x10q.htm
- [A16] https://www.aboutamazon.com/news/company-news/2018-letter-to-shareholders
- [A17] https://www.geekwire.com/2015/amazon-destinations-travel-site-shuttered-six-months-after-launching/
- [A18] https://www.sec.gov/Archives/edgar/data/1018724/000101872423000004/amzn-20221231.htm

**Apple**
- [P1] https://guides.loc.gov/this-month-in-business-history/april/apple-computer-founded
- [P2] https://www.apple1registry.com/en/theapple1.html
- [P3] https://www.ebsco.com/research-starters/biography/mike-markkula/
- [P4] https://hbr.org/2020/11/how-apple-is-organized-for-innovation
- [P5] https://fortune.com/article/inside-apple/
- [P6] https://observer.com/2011/08/steve-jobs-the-value-of-saying-no-wwdc-1997/
- [P7] https://www.businessinsider.com/chart-that-saved-apple-2011-10
- [P8] https://www.denverpost.com/2016/12/06/apple-publishing-artificial-intelligence-research/
- [P9] https://www.cnbc.com/2017/07/19/apple-launches-machine-learning-journal.html
- [P10] https://www.computerhistory.org/tdih/december/12/
- [P11] https://stevejobsarchive.com/artifact/the-apple-marketing-philosophy
- [P12] https://americanhistory.si.edu/explore/stories/remembering-apples-1984-super-bowl-ad
- [P13] https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/
- [P14] https://www.macrumors.com/2023/01/14/apples-biggest-hardware-flops/
- [P15] https://computerhistory.org/blog/the-lisa-apples-most-influential-failure/
- [P16] https://web.archive.org/web/20001205004900/https://www.apple.com/pr/library/1998/feb/27newton.html
- [P17] https://www.fastcompany.com/4001956/apples-sales-grew-150x-between-1977-1980-2

**Microsoft**
- [M1] https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1975
- [M2] https://www.geekwire.com/2024/a-new-look-at-microsofts-startup-story-with-insights-for-today-microsoft-50-chapter-2/
- [M3] https://www.goldmansachs.com/our-firm/history/moments/1986-microsoft-ipo
- [M4] https://news.microsoft.com/source/2013/07/11/one-microsoft-company-realigns-to-enable-innovation-at-greater-speed-efficiency-2/
- [M5] https://news.microsoft.com/source/2014/07/17/starting-to-evolve-our-organization-and-culture/
- [M6] https://www.microsoft.com/en-us/research/people/nathan-myhrvold/
- [M7] https://news.microsoft.com/speeches/rick-rashid-techfest-2008-keynote/
- [M8] https://www.microsoft.com/en-us/research/blog/rashid-on-the-value-of-research/
- [M9] https://news.microsoft.com/source/2014/11/12/microsoft-takes-net-open-source-and-cross-platform-adds-new-development-capabilities-with-visual-studio-2015-net-2015-and-visual-studio-online/
- [M10] https://news.microsoft.com/source/2018/06/04/microsoft-to-acquire-github-for-7-5-billion/
- [M11] https://www.pcmag.com/news/the-rise-of-dos-how-microsoft-got-the-ibm-pc-os-contract
- [M12] https://learn.microsoft.com/en-us/startups/microsoft-for-startups/application
- [M13] https://news.microsoft.com/source/2015/07/08/microsoft-announces-restructuring-of-phone-hardware-business/
- [M14] https://blogs.microsoft.com/blog/2016/03/25/learning-tays-introduction/
- [M15] https://www.fastcompany.com/1665620/microsoft-axes-kin-phones-just-six-weeks-after-launch
- [M16] https://redmondmag.com/articles/2020/03/30/microsoft-office-365-brand-changes.aspx
- [M17] https://octoverse.github.com/2016/
- [M18] https://blogs.microsoft.com/blog/2025/01/13/introducing-core-ai-platform-and-tools/

**NVIDIA**
- [N1] https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/
- [N2] https://sequoiacap.com/podcast/crucible-moments-nvidia
- [N3] https://d18rn0p25nwr6d.cloudfront.net/CIK-0001045810/327515c2-03c2-4795-8946-5968098fa73a.pdf
- [N4] https://stripe.com/sessions/2024/a-conversation-with-nvidias-jensen-huang
- [N5] https://lexfridman.com/jensen-huang-transcript/
- [N6] https://www.nvidia.com/en-us/research/about/
- [N7] https://www.ks.uiuc.edu/Publications/pdfs/2008-06-30-nvidia.com-NVIDIA_Appoints_First_CUDA_Center_of_Excellence.pdf
- [N8] https://developer.nvidia.com/blog/accelerate-machine-learning-cudnn-deep-neural-network-library/
- [N9] https://nvidianews.nvidia.com/news/nvidia-supercharges-deep-learning-innovation-with-program-to-support-ai-startups-3949580
- [N10] https://www.nvidia.com/en-us/industries/higher-education-research/academic-grant-program/
- [N11] https://www.khronos.org/news/permalink/nvidia-to-host-the-first-gpu-technology-conference
- [N12] https://arstechnica.com/gadgets/2015/05/nvidia-throws-in-the-towel-on-its-smartphone-modem-business/
- [N13] https://nvidianews.nvidia.com/news/nvidia-and-softbank-group-announce-termination-of-nvidias-acquisition-of-arm-limited
- [N14] https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition
- [N15] https://d2l.ai/chapter_convolutional-modern/alexnet.html
- [N16] https://www.businessinsider.com/nvidia-keeps-t5t-email-strategy-after-jensen-huang-departs-2026-11

**Samsung**
- [S1] https://www.britannica.com/money/Samsung-Electronics
- [S2] https://news.samsung.com/global/the-history-of-samsung-electronics-1-paving-a-new-path-19681970
- [S3] https://www.chosun.com/english/companies-info-en/2024/02/28/JBTFMDQVUBFOPJ3V5WM4OB6FWM/
- [S4] https://www.koreaherald.com/article/3140834
- [S5] https://semiconductor.samsung.com/sait/about/history/
- [S6] https://news.samsung.com/global/history-of-samsung-11-adoption-of-new-corporate-identity-and-development-of-worlds-first-256-mega-dram-semiconductor-1993-1997
- [S7] https://www.bbc.com/news/business-38714461
- [S8] https://www.latimes.com/business/technology/la-fi-tn-samsung-recall-20161014-snap-story.html
- [S9] https://www.smh.com.au/business/samsung-ordered-to-pay-27bn-over-car-venture-20080131-1pd1.html
- [S10] https://www.olympics.com/ioc/partners/samsung
- [S11] https://www.koreatimes.co.kr/business/companies/20260919/who-helped-samsung-become-chip-giant

**DeepMind**
- [D1] https://arxiv.org/abs/1312.5602
- [D2] https://www.cnbc.com/2020/12/07/deepminds-demis-hassabis-used-chess-to-get-peter-thiels-attention.html
- [D3] https://techcrunch.com/2014/01/26/google-deepmind/
- [D4] https://www.theguardian.com/technology/2017/jan/26/google-deepmind-ai-ethics-board
- [D5] https://www.nature.com/articles/nature14236
- [D6] https://deepmind.google/research/alphago/
- [D7] https://web.archive.org/web/20170705141936/https://ico.org.uk/about-the-ico/news-and-events/news-and-blogs/2017/07/royal-free-google-deepmind-trial-failed-to-comply-with-data-protection-law/
- [D8] https://www.theguardian.com/technology/2017/jul/03/google-deepmind-16m-patient-royal-free-deal-data-protection-act

**OpenAI**
- [O1] https://openai.com/index/introducing-openai/
- [O2] https://openai.com/index/openai-elon-musk/
- [O3] https://techcrunch.com/2023/05/17/elon-musk-used-to-say-he-put-100m-in-openai-but-now-its-50m-here-are-the-receipts/
- [O4] https://openai.com/index/openai-gym-beta/
- [O5] https://openai.com/index/openai-api/
- [O6] https://openai.com/index/openai-lp/
- [O7] https://openai.com/index/microsoft-invests-in-and-partners-with-openai/
- [O8] https://openai.com/index/better-language-models/
- [O9] https://openai.com/index/gpt-2-1-5b-release/
- [O10] https://openai.com/index/chatgpt/
- [O11] https://x.com/sama/status/1599668808285028353
- [O12] https://www.reuters.com/technology/chatgpt-sets-record-fastest-growing-user-base-analyst-note-2023-02-01/
- [O13] https://openai.com/index/openai-announces-leadership-transition/
- [O14] https://openai.com/index/sam-altman-returns-as-ceo-openai-has-a-new-initial-board/

**Mistral AI**
- [R1] https://mistral.ai/about/
- [R2] https://www.reuters.com/technology/french-company-mistral-ai-raises-105-mln-euros-shortly-after-being-set-up-2023-06-13/
- [R3] https://mistral.ai/news/announcing-mistral-7b/
- [R4] https://x.com/mistralai/status/1706877320844509405
- [R5] https://mistral.ai/news/la-plateforme/
- [R6] https://mistral.ai/news/mistral-large-2407/
- [R7] https://mistral.ai/news/le-chat-mistral/
- [R8] https://www.cnbc.com/2025/09/09/ai-firm-mistral-valued-at-14-billion-as-asml-takes-major-stake.html
- [R9] https://www.404media.co/260-million-ai-company-releases-chatbot-that-gives-detailed-instructions-on-murder-ethnic-cleansing/
- [R11] https://the-decoder.com/mistral-rebrands-lechat-as-vibe-betting-its-chatbots-future-is-as-a-full-blown-work-agent/

**Hugging Face**
- [H1] https://techcrunch.com/2017/03/09/hugging-face-wants-to-become-your-artificial-bff/
- [H2] https://techcrunch.com/2018/05/23/hugging-face-raises-4-million-for-its-artificial-bff/
- [H3] https://www.luxcapital.com/news/our-investment-in-hugging-face
- [H4] https://www.alleywatch.com/2019/12/hugging-face-natural-language-processing-open-source-clement-delangue/
- [H6] https://huggingface.co/bigscience/bloom
- [H7] https://huggingface.co/blog/summer-at-huggingface
- [H8] https://x.com/ClementDelangue/status/1811675386368966682
- [H9] https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/
- [H10] https://huggingface.co/pricing
- [H11] https://huggingface.co/docs/hub/spaces-zerogpu

**Cohere**
- [C1] https://www.utoronto.ca/news/ai-startup-cohere-raises-us40-million-natural-language-software-globe-and-mail
- [C2] https://www.globenewswire.com/en/news-release/2021/09/07/2292856/0/en/Cohere-Raises-40-Million-in-Series-A-Financing-to-Make-Natural-Language-Processing-Safe-and-Accessible-to-Any-Business.html
- [C3] https://cohere.com/blog/the-cohere-platform-is-now-publicly-available-2
- [C4] https://www.reuters.com/business/ai-firm-cohere-doubles-annualized-revenue-100-million-enterprise-focus-2025-05-15/
- [C5] https://cohere.com/blog/introducing-cohere-for-ai
- [C6] https://cohere.com/blog/aya
- [C7] https://cohere.com/private-deployments
- [C8] https://techcrunch.com/2025/02/13/publishers-sue-ai-startup-cohere-over-alleged-copyright-infringement/

**TII and Falcon**
- [T1] https://www.businesswire.com/news/home/20201110005653/en/Abu-Dhabi-Unveils-a-Pioneering-Global-Centre-for-Advanced-Technology-Research
- [T2] https://www.atrc.gov.ae/news/uaes-technology-innovation-institute-launches-open-source-falcon-40b-large-language-model
- [T3] https://www.tii.ae/news/uaes-falcon-40b-now-royalty-free
- [T4] https://huggingface.co/blog/falcon-180b
- [T5] https://www.tii.ae/news/middle-easts-leading-ai-powerhouse-tii-launches-two-new-ai-models-falcon-arabic-first-arabic
- [T6] https://huggingface.co/blog/leaderboard-arabic

**G42, Inception and Jais**
- [J1] https://huggingface.co/inception42/jais-13b
- [J2] https://www.cerebras.ai/press-release/meet-jais-the-worlds-most-advanced-arabic-large-language-model-open-sourced-by-g42s-inception
- [J3] https://www.g42.ai/resources/news/core42-sets-new-benchmark-arabic-large-language-models-release-jais-30b
- [J4] https://www.g42.ai/resources/news/g42-launches-jais-70b-and-20-other-ai-models-champion-arabic-natural-language-processing
- [J5] https://www.prnewswire.com/ae/news-releases/inception-cerebras-and-mbzuai-release-jais-2--the-next-generation-of-the-worlds-leading-arabic-open-weight-llm-302636745.html
- [J6] https://news.microsoft.com/source/2024/04/16/microsoft-invests-1-5-billion-in-abu-dhabis-g42-to-accelerate-ai-development-and-global-expansion/
- [J7] https://chinaselectcommittee.house.gov/media/letters/letter-secretary-raimondo-ai-firm-ties-prc-military
- [J8] https://arxiv.org/html/2402.12840v2
- [J9] https://www.g42.ai/resources/news/g42-launches-core42-deliver-national-scale-enterprise-cloud-and-ai-capabilities

**Humain**
- [U1] https://www.pif.gov.sa/en/news-and-insights/press-releases/2025/hrh-crown-prince-launches-humain-as-global-ai-powerhouse/
- [U2] https://www.spa.gov.sa/en/N2385004
- [U3] https://www.arabnews.com/node/2613023/saudi-arabia
- [U4] https://huggingface.co/humain-ai/ALLaM-7B-Instruct-preview
- [U5] https://mea.newsroom.ibm.com/sdaia-launches-allam-on-watsonx

**Careem, Swvl, Vezeeta, Instabug**
- [K1] https://www.menabytes.com/careem-first-pitch-deck/
- [K2] https://www.thenationalnews.com/uae/transport/careem-rolling-out-cash-payment-option-in-abu-dhabi-1.41269
- [K3] https://www.cnbc.com/2016/06/21/careem-a-middle-east-uber-rival-calls-its-drivers-captains-heres-why.html
- [K4] https://techcrunch.com/2019/03/26/uber-is-paying-3-1bn-to-pick-up-middle-east-rival-careem/
- [W1] https://www.menabytes.com/mostafa-kandil-swvl-interview/
- [W2] https://www.menabytes.com/swvl-8-million/
- [W3] https://techcrunch.com/2022/03/31/all-eyes-are-on-swvl-as-it-starts-trading-on-a-spac-combination/
- [W4] https://techcrunch.com/2022/11/28/swvl-reduces-its-headcount-by-50-six-months-after-axing-400-staff/
- [W5] https://www.globenewswire.com/news-release/2026/04/20/3276896/0/en/Swvl-Announces-FY-2025-Results-Revenue-Up-41-to-24-2-million-Net-Income-1-3-million-NDR-of-128-GCC-Revenue-Up-122.html
- [V1] https://thestartupscene.me/BehindTheStartup/How-Egypt-s-Top-HealthTech-Startup-Vezeeta-is-Solving-one-of-the-Nation-s-Biggest-Pains
- [V2] https://www.ifc.org/en/stories/2010/health-tech-start-up-vezeeta-empowers-millions-patients
- [I1] https://www.london.edu/think/iepc-instabug-shake-it-till-you-make-it
- [I2] https://techcrunch.com/2016/02/02/instabug-the-yc-startup-out-of-cairo-is-out-of-beta-to-squash-mobile-bugs/
- [I3] https://news.crunchbase.com/startups/almost-profitable-instabug-nets-5m-accel-led-series-a-to-help-keep-your-apps-from-crashing/
- [I4] https://www.businesswire.com/news/home/20250924435921/en/Instabug-Becomes-Luciq.ai-Pioneers-New-Category-Agentic-Mobile-Observability
- [I5] https://www.thenationalnews.com/business/generation-start-up-how-egypt-s-instabug-plans-to-shake-up-the-mobile-app-space-1.1023576

**Funding programs and payments**
- [F1] https://cloud.google.com/startup/benefits
- [F2] https://learn.microsoft.com/en-us/startups/microsoft-for-startups/application
- [F3] https://www.nvidia.com/en-us/startups/
- [F4] https://aws.amazon.com/startups/credits
- [F5] https://www.cloudflare.com/forstartups/
- [F6] https://console.groq.com/docs/rate-limits
- [F7] https://sites.research.google/trc/about/
- [F8] https://huggingface.co/pricing
- [F9] https://research.google.com/colaboratory/faq.html
- [F10] https://www.kaggle.com/docs/efficient-gpu-usage
- [F11] https://startup.gov.eg/charter-eng
- [F12] https://startup.gov.eg/startupid-eng
- [F13] https://sis.gov.eg/en/media-center/news/egypt-launches-1st-startup-charter/
- [F14] https://itida.gov.eg/English/Pages/Incubation.aspx
- [F15] https://itida.gov.eg/English/Programs/ITAC-CFP/pages/default.aspx
- [F16] https://www.flat6labs.com/offering_cat/funding/
- [F17] https://falakstartups.com/
- [F18] https://startup.google.com/programs/accelerator/middle-east-north-africa-turkey/
- [F19] https://startup.google.com/programs/accelerator/africa/
- [F20] https://en.incarabia.com/auc-venture-lab-opens-applications-for-cycle-26-of-its-spring-2026-accelerator-program-805099.html
- [F21] https://www.gafi.gov.eg
- [F22] https://stripe.com/global
- [F23] https://www.paymob.com/en/pricing
- [F24] https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle
- [F25] https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy
- [F26] https://stdf.eg/web/grants/open
- [F27] https://asrt.sci.eg

**Saqr Tech (internal)**
- `brand/SAQR_TECH.md`, `brand/WEBSITE_CONTENT.md`, `src/content/products/{en,ar}/*.md`, `src/content/research/{en,ar}/sidra-cgs-report.md`, `AGENTS.md`.
