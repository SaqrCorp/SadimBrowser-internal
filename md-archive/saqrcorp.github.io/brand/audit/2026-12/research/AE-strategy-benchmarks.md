# AE: Strategy, organisation and competitive benchmarks

**Audit:** Saqr Tech institutional audit, December 2026.
**Division:** Agent A (institutional strategy, organisation, governance, management) combined with Agent E (industry and competitive intelligence).
**Date of research:** 2026-12-13.
**Scope:** research only. No product repository was edited, nothing was committed, no GitHub comment was posted. This file is the only file written.

## How to read this file

Every claim carries one label.

| Label | Meaning |
| --- | --- |
| **Verified** | Read in a primary source during this research (company blog or filing, the paper itself, an official page, an API that returns the data), or measured directly in Saqr Tech's own repositories. |
| **Reported** | Seen in press, a third-party database or a secondary write-up, not in the primary source. Usable for direction, not for a public claim. |
| **Opinion** | This division's analysis or recommendation. |
| **Unverified** | Looked for and not confirmed. Do not rely on it. |

Sources are numbered `[S1]` and resolve in the Sources section at the end. Books are cited with author, title, publisher and year, and only where the edition details were confirmed.

Limits of this research: no interviews with the founder or with any comparable company; several team sizes exist only in third-party databases, which disagree with each other; no rigorous causal study was found that measures "startups that run many products at once" as a population, so section 4 rests on case evidence and says so.

---

## 0. Summary of findings

1. **Saqr Tech's own strategy already says "focus", and its behaviour in the same week says the opposite.** `brand/GROWTH_PLAN.md` decision 1 (2026-12-09) set three active slots and parked Sadim and Nour. Wasl `docs/GROWTH_STUDY.md` §11 says "Do not start Actopoth or a second product until Wasl has 20 weekly users." By 2026-12-13, `brand/SAQR_TECH.md` §1 and GROWTH_PLAN row 24 list Nour as live and Sadim in public beta, and eight new repositories were created between 2026-12-08 and 2026-12-12. **Verified** (repository files and `gh repo list`). The problem is not the absence of a strategy; it is that written decisions do not bind.
2. **The portfolio is shaped like a well-funded company's.** Search plus browser plus assistant plus content blocker is the Brave and Kagi shape. Kagi reached break-even only in 2024, about six years after founding, with roughly 40 people, and its founder says Orion for Linux is built by "a tiny team that has so many other balls to juggle." **Verified** [S1]. Brave reached search through an acquisition (Tailcat, 2021) after five years of browser distribution. **Verified** [S2]. Saqr Tech is attempting the same shape with one person and $0. **Opinion:** that is the main strategic risk in this audit.
3. **A Firefox fork is the single largest fixed cost in the portfolio.** The Tor Browser team spread one ESR rebase "across all eight members of the team" [S3, Verified]. LibreWolf's contributors say they are "absolutely not prepared" to maintain a real fork [S4, Verified]. Sadim already carries 74 patches on ESR 153 and about 47,000 lines in source-type files after four days of work. **Verified** (repository measurement).
4. **The codebase is growing faster than any one human can review it.** Wasl received about 947,000 inserted lines in the last 30 days across 598 commits; Nour 223 commits of which 175 are by the agent identity; Sadim-internal 107 commits, 77 by the agent. **Verified** (git). Cisco's review study found effectiveness falls above 200 to 400 lines per session and 400 lines per hour [S5, Reported, vendor study]. METR's 2025 randomised trial found experienced developers were 19% slower with AI tools while believing they were 20% faster [S6, Verified]. DORA 2024 associated a 25% rise in AI adoption with a 7.2% fall in delivery stability [S7, Verified]; DORA 2025 still finds AI adoption increases delivery instability [S8, Verified]. **Opinion:** most of Saqr Tech's code is, in practice, unreviewed; the bus factor is 1.
5. **Comparables that survived on little money did one thing first.** DuckDuckGo: one founder, one product from 2008, first outside money in 2011, profitable since 2014 [S9, S10, Verified]. Hugging Face: one library, no revenue at its Series A [GROWTH_PLAN H3]. Instabug: one feature (shake to report) [S11, Verified]. 37signals cut to one product in 2014 [S12, Verified]. Mistral shipped one open model about five months after founding with six people and €105M [S13, Reported for team size].
6. **The companies that stopped things well wrote the stop rule before they needed it.** Google X tries to kill projects at the outset [S14, Reported]; Basecamp's six-week bets end by default if not finished [S15, Verified]; Bezos separates one-way from two-way doors [S16, Verified]. The Browser Company's CEO wrote that he "would've stopped working on Arc a year earlier... We knew. We were just in denial." [S17, Verified].
7. **Recommended now (Opinion):** freeze Sadim at "builds and security rebases only" or park it; turn Nour into Wasl's search backend, not a consumer engine; fold SShield into Sadim or publish lists only; archive Zaki-Chat; keep Actopoth as documents; one research line active (TinyWorkLM, per decision 2). Put a 14-day cooling rule on any decision that reverses a recorded one. Introduce risk-tiered human review and a weekly review cap. Section 8 has the 90-day plan.

---

## 1. Saqr Tech today, measured

### 1.1 Repositories and activity (Verified, measured 2026-12-13)

| Repository | Created | Visibility | Notes |
| --- | --- | --- | --- |
| Wasl | 2026-07-16 | private | 598 commits since 2026-11-13; 947,243 lines inserted and 679,192 deleted in that window; about 217,000 lines in `.ts/.tsx/.js/.mjs/.py/.rs/.css` files (includes generated files) |
| Zaki-Chat | 2026-09-02 | private | last push 2026-12-04; dormant |
| twlm-playground | 2026-09-29 | private | |
| saqrcorp.github.io | 2026-10-24 | private | website and brand docs |
| icons.saqrtech.github.io | 2026-12-01 | public | Saqr Icons |
| twlm-model-dev | 2026-12-04 | private | TWLM v2 training code |
| NourSearch | 2026-12-08 | private | 223 commits total, 175 by `Codesmith`; about 45,000 lines in source-type files |
| SadimBrowser-internal | 2026-12-08 | private | 107 commits (77 by `Codesmith`), 61 of them on 2026-12-11; 101,011 lines inserted; 74 patches on Firefox ESR 153.9.0; about 47,000 lines in source-type files |
| Actopoth | 2026-12-08 | private | documents only |
| ZakiPipeline | 2026-12-08 | private | documents plus a copied alpha run |
| CGS-Research | 2026-12-09 | private | documents only |
| D-MoE-Research | 2026-12-09 | private | documents only |
| SadimBrowser | 2026-12-11 | public | |
| SShield-Extended | 2026-12-12 | public | |

Eight repositories were created between 2026-12-08 and 2026-12-12, ten since 2026-12-01. The brief's "9 in 6 days" is close; the measured count is given here.

**Identity note (Verified, Opinion on meaning).** Commits carry three human-looking identities: `iiGreenFOXYT`, `KarimSaqr` and `KarimYossry`, plus the agent identity `Codesmith`. The brief says one human commits. If all three are the founder, that is an identity-hygiene issue (signing, audit trail, CODEOWNERS); if not, the "one human" premise is wrong. Confirm.

### 1.2 Decisions written versus decisions acted on (Verified)

| Recorded decision | Where | What happened next |
| --- | --- | --- |
| Three active slots: Wasl, Sidra/CGS research, one model line (TinyWorkLM) | GROWTH_PLAN §0 decision 1, §6.2, 2026-12-09 | Sadim, Nour, SShield, Actopoth's job runner, ZakiPipeline, D-MoE all received work in the following four days |
| Sadim and Nour "stay parked and off the website" | GROWTH_PLAN §6.2; SAQR_TECH §4 earlier text | SAQR_TECH §1 (2026-12-12/13) puts Nour, and Sadim in public beta, on the products page; GROWTH_PLAN row 24 (2026-12-13) |
| "Do not start Actopoth or a second product until Wasl has 20 weekly users" | Wasl `docs/GROWTH_STUDY.md` §11 | Actopoth's job runner allowed to start 2026-12-09 "before Wasl's gate" (Actopoth AGENTS.md §1) |
| Zaki Alpha parked until Stage B | GROWTH_PLAN decision 2 | ZakiPipeline repository created 2026-12-08 with a plan to resume the 500M alpha run |
| Audience: Egyptian students first | GROWTH_PLAN decision 5 (2026-12-09) | Widened to "MENA-wide and international" on 2026-12-13 (row 22) |

**Opinion.** A decision log exists and is unusually well kept. What is missing is a rule that makes a logged decision costly to reverse. Section 5.2 proposes one.

### 1.3 Factual claims in GROWTH_PLAN checked by this division

| Claim in GROWTH_PLAN | Check |
| --- | --- |
| NVIDIA agreed to buy Hugging Face for $12.93B on 2026-09-02 | **Verified** (NVIDIA blog, CNBC 2026-09-03) [S18] |
| Jensen Huang stepped down as CEO on 2026-11-12 | **Verified** (NVIDIA newsroom, Wired) [S19] |
| Le Chat renamed Vibe in May 2026 | **Verified** (Mistral help centre) [S20] |
| Mistral 7B, 27 Sep 2023, Apache 2.0 | Consistent with Mistral's own La Plateforme post [S21]; not re-read here |

---

## 2. Benchmarks per product (Deliverable 1)

Format for each product: the 2 to 4 most relevant comparables, the transferable lesson, the part that does not transfer, and published team sizes and costs.

### 2.1 Wasl (Arabic and English AI chat and API)

| Comparable | Facts | Label |
| --- | --- | --- |
| **Kagi Assistant** | Multi-model assistant grounded in Kagi Search; offered at $25/month in its Ultimate tier; Kagi enforced a fair-use policy when it put the assistant in all plans; break-even since mid-2024 | Verified [S1] |
| **Perplexity** | Founded August 2022 by four people; launched an answer engine with citations on 7 Dec 2022; Wikidata lists 52 employees in 2024; third-party trackers estimate about 3 people in March 2022 and 331 by September 2024 | Founding Reported [S22]; headcounts Reported |
| **Inflection AI (Pi)** | Consumer chatbot; in March 2024 Microsoft hired the co-founders and most of the roughly 70-person team and paid about $650M in a licensing deal; the consumer product was abandoned | Verified (Microsoft blog) and Reported (Reuters) [S23] |
| **Humain Chat on ALLaM, Jais 2 chat** | State-backed Arabic chat products; ALLaM built at SDAIA's National Center for AI and documented in an arXiv paper; Jais trained by Inception and MBZUAI on Cerebras' Condor Galaxy 1 | Verified [S24, S25] |

**Transferable lesson (Opinion).** Kagi and Perplexity show that a small assistant wins on one visible quality (cited sources, grounding in a better index), not on model size. Wasl already has the right one (cited answers, user-controlled memory, files read in the browser). Inflection shows that a well-funded general consumer chat assistant with no distinct job and no distribution was abandoned within about a year of its large raise. A general Arabic chat assistant competing with Humain Chat and Jais is Inflection's position with less money; a specific job for a specific group (the GROWTH_STUDY's students and course files) is Kagi's position.

**Does not transfer (Opinion).** Kagi sells to people already paying for search, in USD, with Stripe; Perplexity raised venture money at each step; Humain and Jais have state compute. Wasl's serving still depends on free tiers whose terms restrict paid use (GROWTH_PLAN §8.1, §12).

**Cost data.** Kagi states its fair-use enforcement exists "to ensure a sustainable, high-quality service" [S1, Verified]. A Kagi staff member is quoted on Reddit as saying the bare cost of serving search is about $0.0125 per query for APIs and infrastructure, before salaries [S26, Reported]. Wasl's own `docs/BUSINESS_PLAN.md` holds its unit economics; this division did not re-derive them.

### 2.2 Nour (search engine)

| Comparable | Facts | Label |
| --- | --- | --- |
| **Neeva** | Founded by ex-Google executives; reported $77.5M raised; announced 20 May 2023 that it would shut its consumer search on 2 June 2023, citing difficulty "attracting new users"; its founders wrote that building a search engine was far easier than convincing users to switch; acquired by Snowflake on 24 May 2023 | Shutdown and acquisition Verified [S27, S28]; funding Reported |
| **Kagi** | Founded 2018; Kagi's own history says it worked "with a team of less than ten people" for years (per Wikipedia summary); 210 paying customers on launch day in 2022, about 50,000 by June 2025; break-even since mid-2024; team of about 40; pays upstream search APIs; founder reportedly self-funded about $3M before about $2.5M from roughly 93 angels | Customers, break-even, team Verified [S1]; funding Reported [S29] |
| **DuckDuckGo** | Founded 2008 by Gabriel Weinberg alone; first outside round in October 2011 led by Union Square Ventures; profitable since 2014 on contextual search ads | Verified [S9, S10] |
| **Cuil** | Launched July 2008 on a claim of the largest index (about 120 billion pages); peaked at about 0.2% of traffic; servers switched off 17 Sep 2010 five hours after staff were told | Reported [S30] |
| **Brave Search** | Built on the 2021 acquisition of Tailcat (the former Cliqz search team); by 1 Oct 2025 about 20 billion queries a year; API sold at about $5 per 1,000 requests | Acquisition and volume Verified [S2, S31]; price Reported |
| **Ecosia** | Publishes monthly financial reports; revenue from Bing-syndicated ads | Verified that reports exist [S32]; amounts Reported |

**Transferable lessons (Opinion).**
1. The scarce resource is not the index; it is the default setting. Neeva could build the engine and could not get people to switch. Nour's distribution is supposed to come from Sadim, which has no users yet. That makes two unproven products depend on each other.
2. Cuil is the warning about leading with index size. Nour's own docs already avoid this (`docs/VISION.md` measures nDCG against Brave and DuckDuckGo); keep it that way.
3. DuckDuckGo shows a one-person search company can survive by being honest about what it syndicates and by charging advertisers, not users, for a long time before scale. Ecosia shows that monthly published finances are a trust asset a small company can afford.
4. The most valuable use of Nour today is as **Wasl's `web_search` backend for Arabic news and Wikipedia** (already in its design: `/api/v1` called by Wasl). That job has one customer who already exists.

**Does not transfer.** Brave reached search with 100 million monthly browser users as distribution [S2]; DuckDuckGo had years of Apple and Mozilla search-choice listings; Kagi's users pay in USD.

### 2.3 SShield (content blocker)

| Comparable | Facts | Label |
| --- | --- | --- |
| **uBlock Origin** | Maintained essentially by one developer (Raymond Hill); the project refuses donations and asks supporters to give to list maintainers instead | Reported (Wikipedia and secondary) [S33] |
| **AdGuard** | Freemium plus B2B licensing; estimated about 49 employees and about $5.4M annual revenue (GetLatka estimate); other databases say about $1.3M and 10 to 14 staff | Reported, sources disagree [S34] |
| **Brave Shields** | Brave's blocker is the Rust `adblock` crate, which Firefox vendors and SShield builds on (Sadim `docs/SHIELD.md`) | Verified in Saqr repository |

**Transferable lesson (Opinion).** A blocker's engine is cheap; its lists are the product and the liability. uBlock Origin's trust came from refusing money; AdGuard's business came from selling an app-level product across platforms. SShield's dangerous-site list, signing key and server are where the real cost and legal risk sit (Sadim AGENTS §5 makes the release gate depend on them). A one-person company should not run a phishing-list service whose failure blocks every browser release.

**Does not transfer.** EasyList and similar list communities took years to form; Saqr Tech has no community yet.

### 2.4 Sadim (Firefox ESR fork browser)

| Comparable | Team | Facts | Label |
| --- | --- | --- | --- |
| **Tor Browser** | 8 developers | The ESR rebase was spread "across all eight members of the team" in 2026; older ESR rebases moved about 77 to 82 patches | Verified [S3] |
| **Zen** | 12 core, about 90 contributors (March 2025) | Firefox fork introduced July 2024, still beta in 2025; donation funded | Verified via LWN [S4] |
| **Floorp** | 7 primary maintainers listed; in practice one lead (Ryosuke Asano) | Switched between rapid release and ESR bases | Verified via LWN [S4]; "almost alone" Reported (Reddit) |
| **LibreWolf** | 7 core contributors, volunteers | A contributor: "absolutely not prepared... We would not even remotely be able to fork and maintain a browser fully" | Verified via LWN [S4] |
| **Waterfox** | 1 maintainer (Alex Kontos) | Started 2011 as a solo project, acquired and then un-acquired by System1 | Verified via LWN [S4] |
| **Vivaldi** (Chromium) | about 60 employees, employee-owned | Founded 2013 by Opera's founder | Reported [S35] |
| **Brave** (Chromium) | LinkedIn band 51 to 200; trackers say 191 to 382 | 100M MAU on 30 Sep 2025 | MAU Verified [S2]; staff Reported |
| **Arc** (Chromium, The Browser Company) | VC-funded team | Stopped feature work in 2025; "Only 5.52% of DAUs use more than one Space regularly. Only 4.17% use Live Folders"; CEO: "I would've stopped working on Arc a year earlier" | Verified [S17] |
| **Mozilla** | Large | Royalties $498.2M in 2024 (audited); Firefox OS moved to Tier 3 in January 2016 and commercial work ended September 2016; Pocket and Fakespot shut in 2025 to concentrate on Firefox | Verified [S36, S37, S38] |

**Upkeep facts for Sadim (Verified from Sadim's own docs, not re-checked against Mozilla):** Firefox moved to two-week releases from Firefox 155 (2026-09-01); ESR receives a point release every two weeks; ESR 153 ends 2027-09-21 and the first rebase window opens with ESR 175.0 on 2027-06-29. Sadim's own rule is to ship Mozilla's security releases within two days.

**Transferable lessons (Opinion).**
1. The fixed cost of a fork is the security cadence, not the features. Every two weeks, for as long as Sadim has a single user, someone must rebase, build, smoke-test and sign within two days. Tor needs eight people for this with a small patch set; Waterfox survives with one person by staying close to upstream and adding little.
2. Arc's numbers are the sharpest warning in this file: a team with taste and money found that only about 5% of daily users used its signature features. Sadim has built Tor windows, a VPN handler, Arc import, two tab layouts, Hijri dates, a sponsored shortcut, a crash pipeline and a content blocker before one external user. That is the Arc pattern compressed into a week.
3. Mozilla, with half a billion dollars a year, still had to shut Firefox OS, Pocket and Fakespot to concentrate on the browser.

**Does not transfer.** Brave's ad and search revenue, Vivaldi's paid staff, Arc's venture funding and Mozilla's Google royalties. Sadim has none of these.

**Team-size implication (Opinion).** On the evidence above, a credible security-maintained Firefox fork with substantial patches needs about 3 to 8 engineers; a near-stock fork can be kept by 1 to 2 if the patch set stays small. Sadim's 74 patches put it in the first group.

### 2.5 Saqr Icons

**Comparables.** Lucide (community fork of Feather) and Feather (originally one author). Saqr Icons carries Lucide ISC and Feather MIT notices (website `docs/ICON-LICENSES.md`, Verified). Team sizes for Lucide were not researched.

**Lesson (Opinion).** Icon sets succeed as a dependency other people adopt; the cost is low and the reputational return is real. Keep it, keep it boring, publish it under its licence. It is the one public artifact whose maintenance cost is near zero.

### 2.6 TWLM Playground (desktop app for local tiny models)

**Comparables.** Ollama and LM Studio (the playground's own AGENTS.md measures against them); Hugging Face Transformers as the case of a developer tool that became a company because it was the default way to run a family of models [GROWTH_PLAN H3]. No team or cost data for Ollama or LM Studio was verified (**Unverified**).

**Lesson (Opinion).** A local-model app is only valuable if it is the best way to run a model people want. Ollama and LM Studio already run every open model; the playground's reason to exist is TWLM. Ship it with the TWLM open weights (GROWTH_PLAN decision 8) or not at all.

### 2.7 Zaki-Chat (dormant)

**Comparables.** Google Wave (stopped August 2010 for lack of adoption) and the roughly 300 retired Google products [GROWTH_PLAN G18; S39, Reported count]. **Lesson (Opinion).** A dormant product is a liability (dependencies, security, a name). Archive it with a one-paragraph note; nothing is lost.

### 2.8 Research programmes: TWLM (~50M), Zaki (500M), Sidra/CGS, D-MoE

| Comparable | Facts | Label |
| --- | --- | --- |
| **Mistral AI** | Founded April 2023 by three researchers; a seven-page memo raised €105M at seed with a team of about six; Mistral 7B released 27 Sep 2023; first paid API (La Plateforme) in December 2023 | Memo and team size Reported [S13]; La Plateforme Verified [S21] |
| **SILMA** | Small Arabic model company; released SILMA Kashif 2B, a model built for one task (Arabic and English RAG), and SILMA 9B | Verified (Hugging Face model card) [S40] |
| **Jais (Inception, MBZUAI, Cerebras)** | Trained on Condor Galaxy 1; Jais 2 released December 2025 | Verified [S25] |
| **ALLaM (SDAIA)** | Arabic and English models with a published tokenizer-fertility analysis | Verified [S24] |
| **Hugging Face BLOOM** | Open research collaboration across 46 languages | GROWTH_PLAN H6 |
| **Chinchilla** | Compute-optimal training uses about 20 tokens per parameter | Verified [S41] |

**Transferable lessons (Opinion).**
1. Small labs that got noticed released **one** model aimed at **one** measurable job (Mistral 7B against Llama 2 13B; SILMA Kashif for RAG only). Saqr Tech has four model programmes (TWLM, Zaki, CGS/Sidra, D-MoE) and one person.
2. Chinchilla gives a cheap gate: a 50M model wants about 1B tokens, a 500M model about 10B. The Zaki alpha's planned 200,000 steps at an inferred 65,536 tokens per step is about 13B tokens (ZakiPipeline AGENTS.md, inferred), and the plan estimates about 630 Colab T4 hours to finish. That is a large, uncertain claim on free compute for a parked programme.
3. CGS-Research already does the right thing structurally: module contracts, pre-registered pass/fail thresholds, one change per experiment, a race against a tuned GPT-2 124M baseline. That is a stage-gate process a small lab can run. Keep it, and add a calendar: if CGS v6.0 does not beat the tuned baseline at matched compute by a set date, the line is parked.

**Does not transfer.** Mistral's money, Jais' and ALLaM's state compute, and the published-paper pipelines of established labs.

### 2.9 Actopoth (planned agent desktop app)

**Comparables.** Actopoth's own `docs/RESEARCH.md` holds ten agent-product teardowns (not re-checked here). The governance comparable is Fred Brooks' second-system effect: the second system a designer builds tends to be over-designed because the first one's lessons are applied all at once (Fred Brooks, *The Mythical Man-Month*, Addison-Wesley, 1975; anniversary edition 1995) [S42, Verified edition].
**Lesson (Opinion).** Actopoth's documents already gate it behind Wasl's 20-weekly-user target. Hold that gate, including for the job runner, unless the job runner replaces work the founder does by hand today.

---

## 3. What the comparables cost to run (summary table)

| Organisation | People (date) | Money | Label |
| --- | --- | --- | --- |
| Kagi | <10 for years; about 40 (June 2025) | Founder self-funded ~$3M, ~$2.5M angels; break-even since mid-2024; ~50,000 paying members | Team and members Verified [S1]; money Reported |
| DuckDuckGo | 1 (2008 to 2011); 40 contractors and staff (2016) | First round 2011; profitable since 2014 | Verified [S9, S10]; 2016 staff Reported |
| Neeva | ex-Google team | ~$77.5M raised; consumer product shut after about four years | Reported; shutdown Verified |
| Brave | 51 to 200 (LinkedIn band) | Bought Tailcat for search | Reported; acquisition Verified |
| Tor Browser | 8 | Grant funded (not checked) | Verified team size [S3] |
| Zen | 12 core, ~90 contributors | Donations | Verified [S4] |
| Floorp, LibreWolf | ~7 listed each, a few active | Donations, volunteers | Verified [S4] |
| Waterfox | 1 | Donations | Verified [S4] |
| Vivaldi | ~60 | Employee-owned, product placement revenue | Reported [S35] |
| Hugging Face | 30 (2021) to 220 (July 2024, profitable) | $15M Series A with no revenue (2019) | 220 and profitable from CEO's post, Reported [S43] |
| Mistral | ~6 at seed (June 2023) | €105M seed | Reported [S13] |
| Perplexity | 4 founders (2022), 52 (2024) | Venture funded | Reported [S22] |
| Inflection | ~70 | Team hired by Microsoft, ~$650M licence fee | Reported [S23] |
| 37signals | ~60 (2024) | Profitable, no outside control | Reported [S12] |
| AdGuard | 10 to 49 (databases disagree) | $1.3M to $5.4M estimated revenue | Reported [S34] |

---

## 4. Portfolio focus evidence (Deliverable 2)

### 4.1 How successful companies sequenced products

| Company | First product to fit | Second product, and how it was paid for | Gap | Label |
| --- | --- | --- | --- | --- |
| Amazon | Books (store opened July 1995) | AWS, S3 launched March 2006, paid for by retail cash flow | ~11 years | Verified (GROWTH_PLAN A1, A4) |
| Google | Search (1998), monetised by AdWords (2000) | Gmail (2004) | ~6 years | Verified (GROWTH_PLAN G2, G13) |
| NVIDIA | NV1 failed (1995; Huang: about 30 days of cash left, Sega's $5M investment kept it alive); RIVA 128 saved it | CUDA (2006), paid for by GeForce for about a decade | ~8 years after RIVA 128 | Reported [S44]; GROWTH_PLAN N2, N5 |
| Apple 1997 | Cut the line to a 2x2 grid of four products (consumer/pro, desktop/portable) | iMac first, then the rest | n/a | Reported (secondary only) [S45] |
| DuckDuckGo | Search only (2008) | Browser apps came years later | years | Verified [S9] |
| Hugging Face | Transformers library (2018 to 2019) | Hub, Spaces, paid tiers | ~2 years | GROWTH_PLAN H3, H7 |
| Brave | Browser (2016) | Search (2021) via acquisition | ~5 years | Verified [S2] |
| 37signals | Basecamp (2004), then Backpack, Campfire, Highrise | In 2014 renamed itself Basecamp and focused on one product; HEY came in 2020 | 6 years of focus | Verified (Jason Fried) [S12] |
| Kagi (counterexample) | Built Orion browser and search in parallel from the start | Orion took about six years to reach 1.0; break-even came in 2024 | n/a | Verified [S1] |

**Opinion.** The pattern is consistent: one product finds paying users, then its cash pays for the second. Kagi is the instructive counterexample: it did run several products at once, and it took six years, about $5.5M of founder and angel money and a paid team to reach break-even. That is the realistic cost of the shape Saqr Tech has chosen.

### 4.2 What happened to companies that ran many products at once

| Case | What happened | Label |
| --- | --- | --- |
| Mozilla | Firefox OS (Tier 3 January 2016, commercial work ended September 2016); Pocket and Fakespot shut in 2025 to concentrate on Firefox; in February 2025 said it needed to "diversify"; still 86% of revenue from one customer in 2024 (reported) | Verified [S36, S37]; 86% Reported |
| The Browser Company | Arc's features spread thin ("lacked cohesion"); stopped Arc feature work, moved to Dia | Verified [S17] |
| Google | Community counts about 300 retired products (Killed by Google); Wave, Google+, Stadia among them | Count Reported [S39]; individual cases GROWTH_PLAN |
| Swvl (Cairo) | Expanded markets and products, SPAC at $1.5B (March 2022), then cut 32% of staff in a "portfolio optimization program" and 50% of the rest six months later (November 2022) | Verified (TechCrunch) [S46] |
| Neeva | Ran consumer search, a paid tier, and AI features; shut consumer search | Verified [S27] |
| Inflection | Consumer chat plus enterprise ambitions; team left for Microsoft | Reported [S23] |

**What this does not show (honest limit).** No rigorous population study was found that compares single-product and multi-product startups at the seed stage. The often-quoted Startup Genome claim that most failed startups "scaled prematurely" was not re-verified in this research (**Unverified**). The evidence above is a set of cases. It is consistent, and it is still case evidence.

### 4.3 Applying it to Saqr Tech (Opinion)

| Item | Recommended state | Reason |
| --- | --- | --- |
| Wasl | **Active (product slot)** | The only product with users, a payment design and a gate in its own docs |
| TinyWorkLM + TWLM Playground | **Active (model slot)**, playground ships only with the weights | Decision 2 and 8 already say so |
| CGS/Sidra | **Active (research slot), documents and CPU ladder only**, dated gate | Already the most disciplined process in the company |
| Nour | **Narrowed**: Wasl's Arabic news and Wikipedia search API; no consumer launch | One existing customer (Wasl); Neeva and Cuil |
| Sadim | **Parked or frozen** at "builds only, rebases when Mozilla ships security fixes", no new features, no public beta until a release engineer exists | Fixed cost of 3 to 8 engineers on the fork evidence; Arc |
| SShield | **Folded into Sadim's freeze**, or published as lists and code only | The list service is a release-blocking dependency |
| Actopoth | **Documents only** until Wasl's 20 weekly users | Wasl GROWTH_STUDY §11 |
| ZakiPipeline, D-MoE | **Parked**; finish the alpha only if it costs no founder time | Decision 2; Chinchilla arithmetic |
| Zaki-Chat | **Archive** with a note | Dormant liability |
| Saqr Icons | **Maintenance** | Near-zero cost, public good |

---

## 5. Organisation and governance for founder plus agents, then 3, 10, 30 people (Deliverable 3)

### 5.1 Principles from the management literature (books confirmed to exist)

| Source | Idea used here |
| --- | --- |
| Andrew S. Grove, *High Output Management*, Random House, 1983 (revised Vintage edition 1995) [S47] | A manager's output is the output of the organisation he influences; pick few "leverage" activities; measure with leading indicators; regular, short one-to-ones and reviews |
| Richard Rumelt, *Good Strategy Bad Strategy*, Crown Business, 2011 [S48] | A strategy has a kernel: a diagnosis, a guiding policy and coherent actions. A list of goals is not a strategy |
| Ben Horowitz, *The Hard Thing About Hard Things*, Harper Business, 2014 [S49] | Founders should write down what "good" looks like for each role before hiring; wartime and peacetime CEOs |
| Clayton M. Christensen, *The Innovator's Dilemma*, Harvard Business School Press, 1997 [S50] | Entrants win by starting with a segment incumbents ignore, not by matching incumbents feature for feature |
| Geoffrey A. Moore, *Crossing the Chasm*, HarperBusiness, 1991 [S51] | Win one beachhead segment completely before the next |
| Will Larson, *An Elegant Puzzle*, Stripe Press, 2019 [S52] | Team sizing (managers of about 6 to 8 engineers), the order of fixes for a team that is falling behind, staff-level technical leadership |
| Hamilton Helmer, *7 Powers*, Deep Strategy LLC, 2016 [S53] | A durable business needs at least one of seven powers; for a tiny company the reachable ones are counter-positioning and, later, a cornered resource (for example native Arabic evaluation data) |
| Fred Brooks, *The Mythical Man-Month*, Addison-Wesley, 1975; anniversary edition 1995 [S42] | Brooks's law; the second-system effect; conceptual integrity needs one architect |
| Eric Schmidt and Jonathan Rosenberg, *How Google Works*, Grand Central Publishing, 2014 [S54] | The 70/20/10 allocation of resources: core, adjacent, new |
| Colin Bryar and Bill Carr, *Working Backwards*, St. Martin's Press, 2021 [S55] | PR/FAQ, single-threaded leaders, six-page narratives |
| Ryan Singer, *Shape Up*, Basecamp, 2019 (free online) [S15] | Fixed six-week bets; work not finished in its time does not get an automatic extension (the "circuit breaker") |

**On 70/20/10 (Opinion).** Google's 70/20/10 assumes a 70% core that already earns. Saqr Tech's core (Wasl) does not yet earn. The honest allocation for Stage A is closer to 80% Wasl, 15% one model line, 5% research documents, and 0% to anything else.

### 5.2 What to establish now (founder plus AI agents)

| Practice | Form | Why now | Label |
| --- | --- | --- | --- |
| **Decision log with door types** | GROWTH_PLAN §13 already exists. Add a column: one-way door or two-way door (Bezos 2015 letter: "Type 1" decisions are "consequential and irreversible or nearly irreversible"; most are "two-way doors") [S16] | Starting, publishing or killing a product is a one-way door; most other choices are two-way | Opinion, method Verified |
| **14-day cooling rule** | A decision that reverses or bypasses a recorded one (slots, gates, parked items) takes effect 14 days after it is written, with the reason, unless it is a security fix | 1.2 shows four reversals in four days | Opinion |
| **One-page strategy** | Rumelt's kernel in one page: diagnosis ("one person, $0, one product with users"), guiding policy ("win one job for one group before anything else"), three coherent actions | The current docs are long and say many things; a one-page kernel is what agents and future hires read | Opinion |
| **One-page brief per active item** | GROWTH_PLAN §7.1 already defines it (a shrunk PR/FAQ). Make "no brief, no repository" a rule | Eight repositories were created before their briefs were tested against the slot rule | Opinion |
| **Weekly review, 30 minutes, written** | NVIDIA-style "Top 5 Things" note [S56, Reported]: what shipped, the one metric per slot, what was stopped, the review backlog (section 6), decisions taken | The founder is the only reviewer; a weekly written review is the cheapest control | Opinion |
| **WIP limit enforced by tooling** | Agents may open pull requests only in repositories marked active in one file (for example `brand/SLOTS.md`); others are read-only | Turns the slot rule from a statement into a constraint | Opinion |
| **Kill criteria in every brief** | Already in GROWTH_PLAN §6.3; add dates | Google X and Basecamp | Opinion |
| **Ownership** | The founder is DRI for every active item (GROWTH_PLAN §7.2). Add a named backup for credentials and signing keys (a trusted person or an escrow procedure) | Bus factor 1 for keys is an existential risk once anything is signed and shipped | Opinion |

**What is bureaucracy now (Opinion).** OKR cascades; a governance council (GROWTH_PLAN already defers it); separate codes of conduct, governance and support files in every private repository with one contributor; per-repository CHANGELOG rows for every agent edit if nobody reads them; formal performance reviews; a design-review board; multi-stage approvals for two-way-door changes; any process whose only audience is the agents.

### 5.3 What to add at 3, 10 and 30 people

| Size | Add | Remove or avoid |
| --- | --- | --- |
| **3** | One DRI per active item (founder keeps one); a second human reviewer on security-critical paths (auth, payments, update signing, sandbox, browser patches); a shared on-call note for Wasl; weekly 45-minute written review; one-to-ones every week (Grove) | Titles; departments (Hardware, Gaming) as anything but a list |
| **10** | First engineering lead or staff engineer (Larson: managers carry about 6 to 8 reports); a written hiring loop and pay bands; an ESOP plan (requires a company form that can issue shares to employees: see 5.6); six-week bets with a betting table (Shape Up); a quarterly portfolio review with the kill criteria | Founder as sole approver of every merge |
| **30** | Functional leads (product, research, platform); a research lead who owns the research gates; a security owner; a quarterly written strategy update; budget per slot | Matrix structures; a holding company (Alphabet came 17 years after founding) |

### 5.4 Founder role and first hires for this portfolio (Opinion)

**Founder role now.** Product DRI for Wasl, chief reviewer, and owner of the slot list. Grove's measure applies: the founder's leverage is in choosing what agents work on and in reviewing what matters; every hour spent reviewing a parked product's code is an hour of negative leverage.

**First hires, in order, assuming Wasl revenue pays for them:**
1. **Senior full-stack engineer with security and infrastructure judgment** (Wasl gateway, Cloudflare, auth, payments). Purpose: a second human reviewer and the second holder of production access. This is the hire that changes the bus factor.
2. **ML engineer for evaluation and data** (the public Arabic evaluation, TinyWorkLM training runs, dataset licences). Purpose: turns the research slot into published, reproducible numbers.
3. **Arabic content, community and support person** (native Arabic copy review, which every repository marks `[CONFIRM]`, university sessions, user interviews).
4. **Browser release engineer**, only if Sadim is reactivated by a founder decision with a funding source. Without this person, Sadim should not have public users.

**Technical leadership.** Until hire 1, the founder is architect. Brooks's "conceptual integrity" argument applies directly to an agent-built codebase: one person must hold the architecture. At about 10 people, appoint a staff-level engineer as architect for Wasl and its shared packages.

### 5.5 Research management: how labs gate research

| Practice | Source | Label |
| --- | --- | --- |
| Google merged Brain and DeepMind into Google DeepMind (April 2023) to tie research to products | GROWTH_PLAN G9 | Verified via GROWTH_PLAN |
| Meta cut about 600 roles in its AI unit in October 2025 to reduce layers | Reuters, CNBC [S57] | Reported |
| Google X tries to kill projects at the outset and rewards teams for ending them | Fast Company, Wired [S14] | Reported |
| Compute-optimal sizing (about 20 tokens per parameter) | Hoffmann et al. 2022 [S41] | Verified |
| DeepMind internal proposal and periodic review process | Reddit threads only | **Unverified** |

**Recommended gate for Saqr research (Opinion), building on CGS-Research's existing rules:**
1. **Proposal**: one page, the question, the product that would use the answer, the kill date.
2. **Contract**: inputs, outputs, liveness test, pre-registered pass/fail (already CGS rule 4).
3. **Cheap test**: CPU ladder or a 10M to 50M model, fixed seed, against a tuned baseline at matched compute.
4. **Go or park**: pass the pre-registered threshold by the kill date, or park the line with a short dated note (negative results are publishable under principle 5).
5. **One active line at a time.** TWLM holds the model slot; CGS holds the research slot as documents and CPU runs; Zaki and D-MoE wait.

### 5.6 Hiring and compensation in Egypt

**Salaries (Verified, egytech.fyi API, 2024 community survey, monthly total compensation in EGP, collected April to July 2024; sample sizes in brackets) [S58]:**

| Role and level | Median | 20th percentile | 75th percentile | 90th percentile |
| --- | --- | --- | --- | --- |
| Backend, junior (n=212) | 16,000 | 10,000 | 23,768 | 31,525 |
| Backend, mid-level (n=152) | 33,800 | 21,200 | 44,000 | 63,000 |
| Backend, senior (n=109) | 53,500 | 35,000 | 70,000 | 97,000 |
| Team lead, all titles (n=76) | 60,000 | 37,000 | 87,300 | 125,000 |
| AI and automation, all levels (n=24, small) | 28,000 | 17,000 | 40,000 | 48,000 |

Context: the same survey reports that salaries "barely" kept pace with the pound's devaluation and that 18.1% of respondents worked remotely for overseas companies (Verified, egytech.fyi 2024 report [S58]). Levels.fyi gives a median of EGP 44,234 a month for software engineers in Egypt (Reported, self-selected larger employers) [S59]. The private-sector minimum wage is EGP 7,000 a month since March 2025, raised to EGP 8,500 from 2027 by the National Wages Council (Reported) [S60]. Employer social insurance is about 18.75% of insured salary (Reported, payroll provider) [S60].

**Illustrative first-team cost (Opinion, 2024 data, check current rates):** one senior backend at the median (53,500) plus one mid-level ML engineer near the mid-level backend median (33,800) is about EGP 87,300 a month before employer contributions, roughly EGP 104,000 with about 19% added, about EGP 1.25 million a year. Remote-for-overseas offers compete for the same people, so expect to pay above the median for anyone who can review security-critical code.

**Equity and ESOP norms (MENA):**
- Option pools: Carta's long-standing rule of thumb is about 10% of company shares; Carta data cited by Equidam put the median seed-stage pool at 12.9% (Q3 2025 to Q2 2026) (Reported) [S61].
- Vesting: Carta describes the UAE and Saudi norm as 25% after the first year and the remaining 75% monthly, a four-year schedule with a one-year cliff (Reported, Carta blog) [S62]. Wamda and Clara published a founder guide to ESOPs in 2022 (Verified exists) [S63].
- Egypt: ESOPs are granted under Companies Law No. 159 of 1981, with shares in EGP where capital is in EGP (Reported, Legal 500 guide) [S64].
- **Opinion, needs an Egyptian lawyer:** GROWTH_PLAN decision 4 chooses a One Person Company. A company with one shareholder by definition cannot have employee shareholders, so an ESOP would need a change of company form first. Plan the conversion before promising equity to hire 1.

---

## 6. Risks of an AI-agent-built codebase with one human reviewer (Deliverable 4)

### 6.1 What the studies say

| Study | Finding | Label |
| --- | --- | --- |
| **METR, July 2025**, randomised controlled trial, 16 experienced open-source developers, 246 tasks in their own large repositories (averaging 22k+ stars) | With AI tools allowed, tasks took 19% longer; developers expected 24% speed-up beforehand and still believed afterwards they had been about 20% faster | Verified [S6] |
| **DORA 2024** (Google) | A 25% increase in AI adoption was associated with an estimated 1.5% decrease in delivery throughput and a 7.2% decrease in delivery stability | Verified [S7] |
| **DORA 2025**, State of AI-assisted Software Development | 90% of technology professionals use AI at work; AI adoption now relates positively to throughput, "however, it still increases delivery instability"; AI is an "amplifier" of existing practices | Verified [S8] |
| **GitClear 2025**, 211 million changed lines, 2020 to 2024 | 2024 was the first year in which copy/pasted lines exceeded "moved" (refactored) lines; an eightfold increase in duplicated code blocks; moved lines fell about 39.9% (as reported by DevClass) | Report Verified to exist and to state the copy/paste and duplication findings [S65]; 39.9% Reported |
| **Perry, Srivastava, Kumar, Boneh**, ACM CCS 2023 | Participants with an AI assistant wrote less secure code and were more likely to believe it was secure | Verified [S66] |
| **Veracode 2025** GenAI Code Security Report, 100+ LLMs, four languages | Generated code introduced a security flaw in 45% of tests | Reported (vendor) [S67] |
| **Watanabe et al. 2025**, 567 Claude Code pull requests in 157 open-source projects | 83.8% were merged; 54.9% of merged ones without changes; the other 45.1% needed human revision, especially bug fixes and project conventions | Verified [S68] |
| **Sadowski et al., ICSE-SEIP 2018**, code review at Google | Median change reviewed at Google modifies 24 lines | Verified [S69] |
| **SmartBear / Cisco** review study | Review no more than 200 to 400 lines at a time; reviewers slower than 400 lines an hour found more defects | Reported (vendor) [S5] |
| **Avelino et al. 2016**, truck factor of 133 popular GitHub projects | 65% have a truck factor of 2 or less | Verified [S70] |

### 6.2 Saqr Tech's exposure (measured and Opinion)

- **Review capacity.** Wasl received 947,243 inserted lines in 30 days (Verified; this includes generated files, lockfiles and documentation). Suppose only 10% of that is code a human should read. At the Cisco guidance of at most 400 lines an hour, that is about 237 review hours a month for Wasl alone, around 8 hours a day every day, before Nour (about 45,000 lines in five days), Sadim (101,011 lines inserted in four days) and the rest. **Opinion:** the founder cannot have reviewed most of this code in the sense the studies mean. Google's median reviewed change is 24 lines; Saqr Tech's agent produces changes in the thousands.
- **Bus factor.** One human, one agent vendor, one set of credentials. Avelino's 65% figure is for open-source projects with many contributors; Saqr Tech is below that floor.
- **Code nobody understands.** GitClear's duplication finding and DORA's instability finding predict exactly what an agent-heavy codebase looks like after a few months: more code, more copies, harder to change safely. The company's own AGENTS.md files are a strong mitigation for agents; they do not create human understanding.
- **Security-critical surfaces built by agents.** Update signing and release gates (Sadim), a Tor window and VPN handler (Sadim), authentication, payments and a JavaScript and Python sandbox (Wasl), a dangerous-site list (SShield). Perry et al. and Veracode both point at the same risk: plausible code that is less secure, with more confidence.
- **Agent vendor concentration.** Most commits are by one agent identity on one platform. A price change, outage or policy change stops the company. **Opinion.**
- **Perception gap.** METR's central result is that experienced developers believed AI made them faster when it made them slower. The founder's sense of progress is not evidence; the weekly metrics in 5.2 are.

### 6.3 Mitigations (Opinion)

1. **Tier the code by risk.** Tier 1 (auth, payments, signing, sandbox, browser patches, anything that handles user data): small diffs, human line-by-line review, tests required, no merge on the same day it was written. Tier 2 (product features): tests and CI gate, human reads the diff summary and the tests. Tier 3 (docs, generated files): automated checks only.
2. **Cap diff size** for tier 1 at about 400 lines per pull request and the review queue at what one person can do in a week; when the queue is full, agents stop.
3. **Reduce the surface.** The cheapest mitigation is fewer active products (section 4.3). Parking Sadim removes the largest tier-1 surface.
4. **Comprehension audits.** Once a month, the founder explains one module from memory, then checks against the code; anything that cannot be explained is scheduled for simplification or deletion.
5. **Deletion budget.** Track lines deleted against lines added per month (GitClear's moved and deleted lines are the healthy signals).
6. **External review before any public release of tier-1 code**, even unpaid (a trusted engineer, a university lab, a bug bounty once revenue exists).
7. **Second holder of keys** (5.2) before any signed release.

---

## 7. How companies decide what to stop (Deliverable 5)

| Company | Mechanism | Evidence | Label |
| --- | --- | --- | --- |
| **Apple, 1997** | One person draws the portfolio on one page and everything outside it stops | 2x2 grid, four products | Reported (secondary) [S45] |
| **Google X** | Teams try to kill a project at the outset; killing early is rewarded | Teller interviews | Reported [S14] |
| **Google (products)** | Announced end dates, export paths, sometimes refunds (Stadia) | GROWTH_PLAN G21; Killed by Google count | Mixed |
| **Amazon** | Type 1 and Type 2 decisions; "disagree and commit"; Fire Phone written off ($170M charge) and its learnings moved to Echo | 2015 and 2016 letters [S16]; GROWTH_PLAN A15, A16 | Verified |
| **Basecamp** | Six-week bets; unfinished work does not get an automatic extension | Shape Up [S15] | Verified |
| **Mozilla** | Move a product to Tier 3 (community maintained) before ending it (Firefox OS); later shut Pocket and Fakespot to "concentrate resources" | [S37, S38] | Verified |
| **The Browser Company** | Stopped Arc features, kept security and Chromium upgrades, moved the team to Dia; CEO admits the data showed it a year earlier | [S17] | Verified |
| **Neeva** | Stopped consumer search, refunded subscribers, sold to Snowflake within days | [S27, S28] | Verified |
| **37signals** | Renamed to Basecamp and focused on one product (2014); stopped new Highrise sign-ups (2018) | [S12] | Verified |
| **Swvl** | Stopped markets and products only after the money ran short, in two rounds of layoffs | [S46] | Verified |

**What the good stoppers had in common (Opinion).**
1. **A stop rule written before the project started** (X, Basecamp), not invented when it hurt.
2. **A maintenance state between "active" and "dead"** (Mozilla's Tier 3, Arc's security-only mode). Saqr Tech's "parked" is this state; it needs a definition that agents enforce (read-only repositories, no new pull requests except security).
3. **One page that names what continues.** Apple's grid and 37signals' rename made it obvious what was stopped.
4. **The data was available before the decision.** Arc's CEO says so in writing. For Saqr Tech, the equivalent data is: weekly users per product, review queue length, founder hours per product. Measure them now so the next stop decision is not a year late.
5. **The bad stoppers stopped when money forced them** (Swvl, Neeva, Inflection). Saqr Tech has no money to run out of; its scarce resource is the founder's attention and review hours, and the same rule applies to it.

**Proposed stop rule for Saqr Tech (Opinion).** At each two-week cycle end, any item that is not in a slot, or that missed its dated artifact, moves to parked automatically unless the founder writes a reason. At each quarterly review, an item parked twice is killed: repository archived, one-paragraph post-mortem, name released.

---

## 8. Recommendations and a 90-day plan (Opinion)

| Week | Action | Owner |
| --- | --- | --- |
| 1 | Write the one-page strategy (Rumelt kernel). Publish `SLOTS.md` with the states in 4.3. Make parked repositories read-only for agents | Founder |
| 1 | Add door type and the 14-day cooling rule to the decision log. Re-open GROWTH_PLAN rows 22 to 24 under it | Founder |
| 1 | Decide Sadim: park, or freeze at builds and security rebases. Remove "public beta" from the products page until a release engineer exists | Founder |
| 2 | Tier the code (6.3); set the weekly review cap; start the written weekly review with the review queue as a metric | Founder |
| 2 | Narrow Nour's brief to "Wasl's Arabic news and Wikipedia search API"; no consumer launch | Founder |
| 3 | Archive Zaki-Chat with a note. Park ZakiPipeline and D-MoE | Founder |
| 4 | Name a key backup or escrow procedure for every credential and signing key | Founder |
| 4 to 8 | All agent capacity on Wasl's GROWTH_STUDY items (retention by sign-up week, `?ref=`, waitlist) and on the TWLM v2 run | Founder plus agents |
| 8 | First quarterly-style review: weekly Wasl users against the 20-user gate; review queue; founder hours by item | Founder |
| 12 | If Wasl has 20 weekly users and revenue design is cleared, write the brief for hire 1 (5.4) and the company-form question for ESOP (5.6) | Founder, lawyer |

**What would change these recommendations.** A funding source dedicated to Sadim; a co-founder with browser release experience; evidence that Sadim or Nour has outside users who came on their own; or Wasl failing its gate after a real attempt, which would make a different product the better slot candidate.

---

## Sources

All URLs were read or seen in search results on 2026-12-13. GROWTH_PLAN references (`G2`, `A1`, `H3` and so on) resolve in `brand/GROWTH_PLAN.md`, Sources.

- [S1] Kagi, "Kagi status update: First three years", 2 June 2025. https://blog.kagi.com/first-three-years ; team history https://help.kagi.com/kagi/company/history.html
- [S2] Brave, "Brave browser passes 100 million monthly active users", 1 Oct 2025. https://brave.com/blog/100m-mau/ ; Brave acquires Tailcat, 3 Mar 2021. https://brave.com/blog/brave-search/
- [S3] The Tor Project, "New Alpha Release: Tor Browser 16.0a9". https://blog.torproject.org/new-alpha-release-tor-browser-160a9/ ; ESR 52 rebase ticket https://gitlab.torproject.org/legacy/trac/-/work_items/20680
- [S4] Joe Brockmeier, "A look at Firefox forks", LWN.net, 4 Mar 2025. https://lwn.net/Articles/1012453/
- [S5] SmartBear, "Code Review at Cisco Systems". https://static0.smartbear.co/support/media/resources/cc/book/code-review-cisco-case-study.pdf ; https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/
- [S6] METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", 10 Jul 2025. https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ ; https://arxiv.org/abs/2507.09089
- [S7] Google Cloud, "Announcing the 2024 DORA report". https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report ; https://dora.dev/ai/gen-ai-report/report/
- [S8] DORA, "State of AI-assisted Software Development 2025". https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report ; https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf
- [S9] DuckDuckGo, "Celebrating 15 Years of DuckDuckGo". https://spreadprivacy.com/15-years-of-duckduckgo/
- [S10] Union Square Ventures, "Duck Duck Go", Oct 2011. https://www.usv.com/writing/2011/10/duck-duck-go/ ; TechCrunch 13 Oct 2011 https://techcrunch.com/2011/10/13/union-square-ventures-invests-in-alternative-search-engine-duckduckgo/
- [S11] VentureBeat, "Egypt's Instabug helps app developers avoid negative reviews", 10 Jul 2013. https://venturebeat.com/2013/07/10/egypts-instabug-helps-app-developers-avoid-negative-reviews ; London Business School https://www.london.edu/think/iepc-instabug-shake-it-till-you-make-it
- [S12] Jason Fried, "37signals: Hello again". https://world.hey.com/jason/37signals-hello-again-117eae60 ; staff count (Reported) https://remote.university/companies/basecamp/
- [S13] Mistral seed memo coverage (Reported). https://www.the-ai-corner.com/p/mistral-ai-strategic-memo-seed-round-full-text-breakdown-2026
- [S14] Fast Company, "Two Moonshots That Google's X Division Killed". https://www.fastcompany.com/3056733/two-moonshots-that-googles-x-division-killed ; Wired https://www.wired.com/2016/02/the-secret-to-moonshots-killing-our-projects/
- [S15] Ryan Singer, *Shape Up*, Basecamp, 2019, "The Betting Table". https://basecamp.com/shapeup/2.2-chapter-08
- [S16] Amazon 2015 letter to shareholders. https://s2.q4cdn.com/299287126/files/doc_financials/annual/2015-Letter-to-Shareholders.PDF ; 2016 letter https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders ; 1997 letter https://www.aboutamazon.com/news/company-news/amazons-original-1997-letter-to-shareholders
- [S17] Josh Miller, "Letter to Arc members 2025", The Browser Company, May 2025. https://browsercompany.substack.com/p/letter-to-arc-members-2025
- [S18] NVIDIA blog, "NVIDIA to Acquire Hugging Face". https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/ ; CNBC 3 Sep 2026
- [S19] NVIDIA newsroom, "NVIDIA Announces CEO Transition". https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition ; Wired 12 Nov 2026
- [S20] Mistral Help Center, "Le Chat is now Vibe". https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe
- [S21] Mistral, "La Plateforme". https://mistral.ai/news/la-plateforme/
- [S22] Perplexity founding (Reported). https://en.wikipedia.org/wiki/Perplexity_AI (pointer only)
- [S23] Microsoft blog, 19 Mar 2024. https://blogs.microsoft.com/blog/2024/03/19/mustafa-suleyman-deepmind-and-inflection-co-founder-joins-microsoft-to-lead-copilot/ ; Reuters, 21 Mar 2024 https://www.reuters.com/technology/microsoft-agreed-pay-inflection-650-mln-while-hiring-its-staff-information-2024-03-21/
- [S24] Bari et al., "ALLaM: Large Language Models for Arabic and English", arXiv:2407.15390. https://arxiv.org/abs/2407.15390
- [S25] Cerebras press release, Jais. https://www.cerebras.ai/press-release/meet-jais-the-worlds-most-advanced-arabic-large-language-model-open-sourced-by-g42s-inception ; MBZUAI, Jais 2 https://mbzuai.ac.ae/news/inception-cerebras-and-mbzuai-release-jais-2-the-next-generation-of-the-worlds-leading-arabic-open-weight-llm/
- [S26] r/SearchKagi thread quoting serving cost (Reported). https://www.reddit.com/r/SearchKagi/comments/1qom3qp/
- [S27] TechCrunch, "Google challenger Neeva gives up on consumer search", 21 May 2023. https://techcrunch.com/2023/05/21/google-challenger-neeva-gives-up-on-consumer-search-goes-all-in-on-ai-and-the-enterprise/ ; SiliconANGLE https://siliconangle.com/2023/05/21/google-search-competitor-neeva-shuts-focus-enterprise/
- [S28] Snowflake, "Snowflake acquires Neeva". https://www.snowflake.com/en/blog/snowflake-acquires-neeva-to-accelerate-search-in-the-data-cloud-through-generative-ai/
- [S29] Kagi funding (Reported). https://www.banthebots.org/explainers/kagi-review
- [S30] Cuil (Reported). https://techcrunch.com/2010/09/19/cuils-fails-acquired/
- [S31] Brave Search API pricing (Reported). https://brave.com/search/api/
- [S32] Ecosia financial reports. https://blog.ecosia.org/ecosia-financial-reports-tree-planting-receipts/
- [S33] uBlock Origin donations policy (Reported). https://en.wikipedia.org/wiki/UBlock_Origin (pointer only)
- [S34] AdGuard estimates (Reported, conflicting). https://getlatka.com/companies/adguard.com ; https://growjo.com/company/AdGuard
- [S35] Vivaldi team (Reported). https://vivaldi.com/team/ ; https://en.wikipedia.org/wiki/Vivaldi_Technologies (pointer only)
- [S36] Mozilla Foundation and Subsidiaries, audited financial statements 2024 and 2023. https://stateof.mozilla.org/pdf/Mozilla%20Fdn%202024%20-%20AuditedFinancials.pdf
- [S37] Firefox OS to Tier 3 and end of commercial development. https://www.zdnet.com/article/mozilla-to-end-development-for-firefox-os-on-smartphones-in-iot-shift/ ; https://www.ghacks.net/2016/09/27/mozilla-ends-commercial-firefox-os-experiment/
- [S38] Mozilla blog, "Investing in what moves the internet forward" (Pocket and Fakespot). https://blog.mozilla.org/en/mozilla/building-whats-next/
- [S39] Killed by Google count (Reported). https://killedbygoogle.com/ ; https://levelui.com/resources/killed-by-google
- [S40] SILMA Kashif 2B model card. https://huggingface.co/silma-ai/SILMA-Kashif-2B-Instruct-v1.0
- [S41] Hoffmann et al., "Training Compute-Optimal Large Language Models", arXiv:2203.15556. https://arxiv.org/abs/2203.15556
- [S42] Fred Brooks, *The Mythical Man-Month*, Addison-Wesley, 1975; anniversary edition 1995. https://archive.org/details/MythicalManMonth
- [S43] Clément Delangue post, July 2024 (Reported). https://x.com/ClementDelangue/status/1811675386368966682
- [S44] Huang on NV1 and Sega (Reported). https://finance.yahoo.com/technology/articles/nvidia-not-today-jensen-huang-113023140.html
- [S45] Business Insider, "The chart that saved Apple". https://www.businessinsider.com/chart-that-saved-apple-2011-10
- [S46] TechCrunch, "SWVL reduces its headcount by 50% six months after axing 400+ staff", 28 Nov 2022. https://techcrunch.com/2022/11/28/swvl-reduces-its-headcount-by-50-six-months-after-axing-400-staff/ ; SPAC https://techcrunch.com/2022/03/31/all-eyes-are-on-swvl-as-it-starts-trading-on-a-spac-combination/
- [S47] Andrew S. Grove, *High Output Management*, Random House, 1983. https://archive.org/details/highoutputmanage00grov ; Vintage 1995 edition https://penguinrandomhousehighereducation.com/book/?isbn=9780679762881
- [S48] Richard P. Rumelt, *Good Strategy Bad Strategy*, Crown Business, 2011. https://www.emerald.com/sd/article/doi/10.1108/sd.2012.05628haa.002/355149
- [S49] Ben Horowitz, *The Hard Thing About Hard Things*, Harper Business, 2014. https://www.harvard.com/book/9780062273208
- [S50] Clayton M. Christensen, *The Innovator's Dilemma*, Harvard Business School Press, 1997. https://www.hbs.edu/faculty/Pages/item.aspx?num=46
- [S51] Geoffrey A. Moore, *Crossing the Chasm*, HarperBusiness, 1991. https://geoffreyamoore.com/book/crossing-the-chasm/
- [S52] Will Larson, *An Elegant Puzzle*, Stripe Press, 2019. https://press.stripe.com/an-elegant-puzzle
- [S53] Hamilton Helmer, *7 Powers*, Deep Strategy LLC, 2016. https://books.google.com/books/about/7_Powers.html?id=heEuvgAACAAJ
- [S54] Eric Schmidt and Jonathan Rosenberg, *How Google Works*, Grand Central Publishing, 2014. https://books.google.com/books/about/How_Google_Works.html?id=fEJ0AwAAQBAJ
- [S55] Colin Bryar and Bill Carr, *Working Backwards*, St. Martin's Press, 2021. https://us.macmillan.com/books/9781250267597/workingbackwards/
- [S56] NVIDIA "Top 5 Things" emails (Reported). https://www.businessinsider.com/former-nvidia-director-worked-with-jensen-huang-phenomenal-ceo-2026-11
- [S57] Reuters, "Meta to cut around 600 roles in Superintelligence Labs AI unit", 22 Oct 2025. https://www.reuters.com/business/meta-is-cutting-around-600-roles-ai-unit-axios-reports-2025-10-22/
- [S58] egytech.fyi 2024 report and API (`https://api.egytech.fyi/stats?title=backend&level=senior` and siblings, queried 2026-12-13). https://v2.egytech.fyi/2024/report/
- [S59] Levels.fyi, Software Engineer in Egypt (Reported). https://www.levels.fyi/t/software-engineer/locations/egypt
- [S60] Egyptian Streets, "Egypt Sets Private-Sector Minimum Wage at EGP 8,500 Starting 2027", 16 Nov 2026. https://egyptianstreets.com/2026/11/16/egypt-sets-private-sector-minimum-wage-at-egp-8500-starting-2027/ ; CXC Global payroll guide https://www.cxcglobal.com/global-hiring-guide/egypt/payroll-and-benefits-in-egypt/
- [S61] Carta, option pool guide. https://carta.com/learn/startups/equity-management/option-pool/ ; Equidam citing Carta https://www.equidam.com/option-pool-size/
- [S62] Carta, "How ESOPs are transforming employee compensation in the UAE and Saudi Arabia". https://carta.com/blog/esops-uae-ksa/
- [S63] Wamda and Clara, "An essential guide to ESOPs", Oct 2022. https://www.wamda.com/en/2022/10/essential-guide-esops
- [S64] Legal 500, Egypt: Employee Incentives. https://my.legal500.com/guides/chapter/egypt-employee-incentives/
- [S65] GitClear, "AI Copilot Code Quality: 2025". https://www.gitclear.com/ai_assistant_code_quality_2025_research ; PDF https://gitclear-public.s3.us-west-2.amazonaws.com/GitClear-AI-Copilot-Code-Quality-2025.pdf
- [S66] Perry, Srivastava, Kumar, Boneh, "Do Users Write More Insecure Code with AI Assistants?", ACM CCS 2023. https://arxiv.org/abs/2211.03622 ; https://dl.acm.org/doi/10.1145/3576915.3623157
- [S67] Veracode, 2025 GenAI Code Security Report. https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/
- [S68] Watanabe et al., "On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub", arXiv:2509.14745. https://arxiv.org/abs/2509.14745
- [S69] Sadowski et al., "Modern Code Review: A Case Study at Google", ICSE-SEIP 2018. https://sback.it/publications/icse2018seip.pdf
- [S70] Avelino et al., "A Novel Approach for Estimating Truck Factors", ICPC 2016, arXiv:1604.06766. https://arxiv.org/abs/1604.06766

**Saqr Tech internal sources read (Verified):** `brand/SAQR_TECH.md`, `brand/GROWTH_PLAN.md` (this repository); Wasl `docs/GROWTH_STUDY.md` §11; AGENTS.md files of Actopoth, CGS-Research, D-MoE-Research, NourSearch, SadimBrowser, SadimBrowser-internal, ZakiPipeline, twlm-model-dev, twlm-playground and Wasl; `gh repo list SaqrCorp` and `git log` measurements on 2026-12-13.

**Correction to the brief.** "Mawdoo3/Arabic.AI" are two different companies. Arabic.ai is the former Tarjama, founded by Nour Al Hassan in Amman, which renamed itself Arabic.ai in 2026 and received an investment from Humain (Verified, https://arabic.ai/company/). Mawdoo3 is an Arabic content publisher with an AI division founded in 2017 (Reported, Wikipedia pointer; Dealroom).
