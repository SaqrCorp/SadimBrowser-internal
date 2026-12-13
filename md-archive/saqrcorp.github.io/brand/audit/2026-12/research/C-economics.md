# Division C: economics, revenue and financial sustainability

Institutional audit of Saqr Tech, December 2026. Research only: no product repository was changed and nothing was
posted. Written 2026-12-13.

## 0. Method and labels

- **Company documents read** (repositories at `origin/main` on 2026-12-13): SaqrCorp/Wasl `docs/BUSINESS_PLAN.md`,
  `docs/MONETIZATION.md`, `docs/OPERATING_MANUAL.md`, `docs/FEASIBILITY_STUDY.md`, `docs/GROWTH_STUDY.md`,
  `docs/SERVING_TERMS.md` (section 5), `docs/SELLING-SPOTLIGHT.md`, `docs/research/BUSINESS_FEASIBILITY_2026-12.md`,
  `server/wasl.config.example.json`, `packages/core/src/economics.ts`, `packages/core/src/billing.ts`;
  SaqrCorp/saqrcorp.github.io (current branch `iiGreenFOXYT/institutional-audit`, not checked out to main)
  `brand/GROWTH_PLAN.md`, `brand/MARKETING_PLAN.md`, `brand/marketing/PLAN.md`, `brand/marketing/COMPETITORS.md`
  (the brief named `COMPETITORS.md` at the root; it lives under `brand/marketing/`); SaqrCorp/SadimBrowser-internal
  `docs/MONETIZATION.md`; SaqrCorp/NourSearch `docs/ROADMAP.md` and `docs/BUSINESS.md`.
- **Live company data** (read-only, aggregate queries, 2026-12-13): the production Wasl D1 database `wasl` on the
  Cloudflare account `kimo`, and the public GitHub releases of SaqrCorp/SadimBrowser. No row content was read.
- **Labels.** **[P]** primary source opened (vendor, government or regulator page). **[S]** secondary source or
  search-result excerpt; re-check before relying on it. **[C]** the company's own document. **[D]** measured in the
  company's live systems on 2026-12-13. **Estimate** is this division's own number, always with its formula. A number
  with none of these labels does not appear.
- **Exchange rate used throughout:** USD 1 = EGP 54.2565, the Central Bank of Egypt rate for 10 December 2026 as shown
  by AI Price Atlas [S] (https://aipriceatlas.com/en/regions/eg, read 2026-12-13), consistent with Trading Economics'
  54.24 on the same day [S] (https://tradingeconomics.com/egypt/currency).

## 1. Key findings in one page

1. **Nothing earns today, and the measured base is tiny.** Production Wasl on 2026-12-13 [D]: 6 accounts in `users`,
   5 accounts with any usage in the last 7 days (owner accounts included), 327 messages in 7 days, 0 guest sessions,
   0 Plus waitlist entries, 0 subscriptions, 0 paid transactions, 0 Spotlight campaigns, real model cost $0. Sadim's
   first public beta (153.9.0.1b1) was published 2026-12-13 11:44 UTC and had 18 asset downloads at reading [D].
2. **A Wasl message costs about 2.3 times what the business plan assumes.** Measured list-price cost of the models
   actually called in the last 7 days is $0.794 for 327 messages, so **$0.00243 per message** (Estimate, formula in
   7.2), against the plan's `typicalMessageUsd` of $0.00107 [C]. The plan's input size (4,475 to 5,000 tokens) is
   below what production records: 6,129 input tokens per message in `provider_usage` and 8,790 in `model_costs` [D].
3. **The code's exchange rate is stale.** `usdToEgp` is 50 [C]; the CBE rate is 54.2565. A Plus payment nets $3.49,
   not the $3.79 the plan shows, and every ceiling is 7.8% too generous.
4. **Plus gross margin per subscriber** (EGP 199, not VAT-registered, net EGP 189.34 = $3.49): conservative 14%,
   base 69%, optimistic 91% (section 7.3). Once VAT-registered: 1%, 64%, 89%. The cost ceiling in `economics.ts`
   protects the margin, but at measured costs it does so by throttling: the "about 950 full-model messages" promise
   holds only about 400 at the measured mix (Estimate, 7.4).
5. **Enterprise's API allowance is 8.5 times what its own ceiling can carry.** EGP 5,000 nets $89.20; the ceiling
   (40%) is $35.68, which buys about 1,170 typical API requests a day on gpt-oss-120b, against the advertised 10,000
   (Estimate, 7.6).
6. **Freemium does not pay at list price unless free use is capped near 36 messages a month.** At a 3.5% free-to-paid
   rate [S] each payer carries 27.6 free users; above about 36 free messages per free user per month the payer's
   contribution is negative (Estimate, 8.2). Today the free tiers of Groq, Workers AI and Gemini absorb this; that is
   not a business model.
7. **Monthly burn by stage** (Estimate, section 6): Stage 0 EGP 0; Stage 1 (registered, 2 to 3 hires) EGP 78,338 to
   199,339 ($1,444 to $3,674); Stage 2 (10 people) EGP 336,339 to 511,179 ($6,199 to $9,422), before variable model
   cost.
8. **Break-even** (base, section 8): the first registered year (EGP 45,000 planning figure [C]) needs about 29 Plus
   subscribers or 1.2 Enterprise contracts. Stage 1 low needs about 602 Plus subscribers with no free users, or 1,365
   with free users at 20 messages a month (about 39,000 monthly actives at 3.5%), or about 25 Enterprise-size B2B
   contracts.
9. **First money is B2B, not consumer.** One base Enterprise contract contributes EGP 3,188 a month, 24 times a base
   Plus subscriber (EGP 130). Services and contract R&D convert the founder's existing skill into cash faster than
   any product here.
10. **Funding:** the realistic non-dilutive option is ITIDA/TIEC Start IT, EGP 480,000 at 0% equity [P]. Equity
    programs exist (Flat6Labs Cairo EGP 500,000 to 750,000 for 10% [P]) but conflict with founder decision 7 (no outside
    equity in 2027) [C]. MENA venture funding fell 22% in H1 2026 with deals down 41%, and Egypt took about 2% of MENA
    AI funding [S]. Every program needs a registered company, which waits on a second partner [C].
11. **Seven of the twelve lines of work have no revenue path inside a year** (section 11), and the company's own
    three-slot rule (decision 1) is not visible in practice: this audit was given 16 company repositories, and Sadim
    and Nour, both on the plan's park list, shipped a public beta and a live deploy between 11 and 13 December [C, D].

## 2. The company's economic assumptions, checked

| # | Assumption in the company's documents | Where | Outside evidence | Verdict |
| --- | --- | --- | --- | --- |
| A1 | USD 1 = EGP 50 | `economics.ts` default, config example, `BUSINESS_PLAN.md` [C] | EGP 54.2565 on 2026-12-10 (CBE via AI Price Atlas) [S]; 54.24 (Trading Economics) [S] | **Stale by 8.5%.** Set 54.26 now; the manual already says monthly |
| A2 | Paymob 2.75% + EGP 3, VAT on fee | `economics.ts`, `BUSINESS_PLAN.md` [C] | "Standard pricing: 2.75% + 3 EGP per transaction", no monthly fee (https://www.paymob.com/en/pricing) [P via excerpt] | Holds. Wallet fees still unpublished [C] |
| A3 | Not VAT-registered; 14% VAT from EGP 500,000 a year | `BUSINESS_PLAN.md` [C] | 14% standard rate, registration once turnover passes EGP 500,000 in 12 months (https://trykintsugi.com/sales-tax-guides/africa/egypt) [S]; ETA digital-services guide (https://www.eta.gov.eg/sites/default/files/2023-03/digital-service-guide-english.pdf) [P] | Holds. Note: selling at all requires a company first [C] |
| A4 | gpt-oss-120b on Groq at $0.33 in, $0.165 cached, $0.71 out | config example [C] | Groq models page: GPT OSS 120B $0.33 input, $0.71 output; GPT OSS 20B $0.17 / $0.36 (https://console.groq.com/docs/models, read 2026-12-13) [P]. Several third-party pages still show the old $0.15 / $0.60 [S] | Holds. Third-party price sites lag; read Groq's page |
| A5 | A typical message costs $0.00107 (5,000 tokens in, 600 out, half on a small model) | `economics.ts` `typicalMessageUsd` [C] | Production: $0.00243 per message at list price, 6,129 to 8,790 input tokens per message [D] | **Understated about 2.3 times** (section 7.2) |
| A6 | Plus at EGP 199 sits below ChatGPT Go (EGP 249.99) | `BUSINESS_PLAN.md`, `MONETIZATION.md` [C] | Egypt App Store: ChatGPT Go E£249.99, Google AI Plus E£279.99, ChatGPT Plus and Claude Pro E£999.99, Microsoft 365 Personal E£239 (https://aipriceatlas.com/en/regions/eg, 2026-12-10) [S]. On chatgpt.com Go is reported at E£220 including 14% VAT (https://www.zemith.com/en/learn/chatgpt-price-egypt, checked 2026-12-08) [S] | Holds on the App Store; the web gap is EGP 21, not EGP 51. Once VAT-registered Plus needs EGP 219 [C], which is about equal to Go on the web |
| A7 | Free competitors have no paid consumer plan | `BUSINESS_PLAN.md` [C] | HUMAIN Chat listed free on the Saudi App Store in October 2026 (https://oai.sa/blog/arabic-ai-models-allam-jais) [S] | Holds, and it cuts both ways: state labs give Arabic AI away |
| A8 | "Wasl serves Saqr Tech's own models, so there is no per-token margin paid to another company" | `MONETIZATION.md` [C] | Production answers come from Groq (gpt-oss-120b, qwen3.8-27b), Workers AI and Kaggle/Colab notebooks running Qwen [D]; no Saqr model is trained (`BUSINESS_FEASIBILITY_2026-12.md` section 2) [C] | **False today.** Remove the claim |
| A9 | "No ads" | `MONETIZATION.md` principles [C] | Spotlight sponsored cards are built (`spotlight.ts`), Free's ceiling counts $0.05 of sponsorship (`economics.ts`) [C] | **Internal conflict** |
| A10 | Free's ceiling $0.47: $0.05 sponsorship plus $0.45 free-tier value | `economics.ts` [C] | 0 Spotlight campaigns [D]; Meta CPM range for Egypt is the only basis given [C] | The $0.45 is not money. After free tiers end, Free costs real dollars against $0 revenue |
| A11 | Groq free plan carries about 170 messages a day | `GROWTH_STUDY.md` [C] | Developer-plan limits now shown as 250K TPM, 1K RPM (paid tier) [P]; the free-plan 8,000 TPM / 200,000 TPD is in the config [C] | Plausible; at 6,129 input tokens a message, 200,000 tokens a day is about 30 large-model messages per model per day (Estimate: 200,000 / (6,129 + 414)) |
| A12 | 10,000 monthly users cost about $1,100 at list price and 4% conversion covers it | `FEASIBILITY_STUDY.md` section 1 [C] | Its table counts EGP 480 to 490 of monthly sponsorship that does not exist [D], and its Plus revenue per payer ($2.45) does not match EGP 199 | **Stale arithmetic.** Redo with section 8 |
| A13 | Register a One Person Company in January 2027 | `GROWTH_PLAN.md` decision 4 [C] | `BUSINESS_FEASIBILITY_2026-12.md` (2026-12-11, owner's instruction) removes every one-person form: LLC with at least two partners [C] | **Internal conflict**; the later document reflects the owner's newer instruction |
| A14 | No outside equity in 2027 | `GROWTH_PLAN.md` decision 7 [C] | `FEASIBILITY_STUDY.md` lists Flat6Labs (10%) and a $250,000 to $500,000 round [C] | **Internal conflict** |
| A15 | Egypt market size | `BUSINESS_PLAN.md` [C] | 98.2M internet users (82.7%), 121M mobile connections, 51.6M social media identities, Oct 2025 data (https://datareportal.com/reports/digital-2026-egypt) [P] | Holds |
| A16 | Minimum wage EGP 7,000, EGP 8,500 from January 2027 | `BUSINESS_PLAN.md` [C] | National Wages Council approved EGP 8,500 for the private sector on 15 Nov 2026 (https://egyptianstreets.com/2026/11/16/egypt-sets-private-sector-minimum-wage-at-egp-8500-starting-2027/) [S] | Holds |

Macro context the plan does not price in: urban inflation was 14.3% in November 2026, up from 12.7% in October
(CAPMAS via https://www.egypttoday.com/Article/3/151063/ and https://tradingeconomics.com/egypt/inflation-cpi) [S].
A fixed EGP 199 loses about 12.5% of its real value in a year at that rate (Estimate: 1 - 1/1.143), while model prices
are set in dollars.

## 3. What is measured today

From production Wasl D1, 2026-12-13, aggregate queries only [D]. The cost tables hold 7 days (UTC days 20794 to 20800,
which is 2026-12-07 to 2026-12-13), so "30 days" and "7 days" are the same data.

| Measure | Value |
| --- | --- |
| Accounts in `users` | 6 (the company counted 8 on 2026-12-11 [C]) |
| Accounts with usage, 7 days | 5 (owner accounts included) |
| Messages, 7 days (`daily_usage`) | 327; 1 to 3 accounts a day |
| Guest sessions | 0 |
| Plus waitlist | 0 |
| Subscriptions, paid transactions, Spotlight campaigns | 0, 0, 0 |
| Real model cost (`model_costs.cost_micros`) | $0 |
| Shadow cost recorded (`model_costs.shadow_micros`) | $0.185 |
| Tokens in `model_costs` | 2,874,256 in, 197,194 out |
| Tokens in `provider_usage` | 2,004,226 in, 135,479 out |
| Calls by model, 7 days (`provider_usage`) | gpt-oss-120b on Groq 396; Qwen2.5 14B on a notebook 285; qwen3.8-27b (Groq preview) 228; gpt-oss-20b on Groq 146; gpt-oss-20b on Workers AI 62; Qwen3 30B notebook 55; Qwen2.5 7B notebook 31; others under 10 |

Two data-quality findings:

- **The shadow meter understates list-price cost about 4.3 times.** Re-pricing `provider_usage` at each model's list
  price gives $0.794 (Estimate, 7.2); `model_costs` records $0.185. Either some models carry no `price` (the operating
  manual's `unpriced_models` alert) or calls are metered without an account. Every ceiling and margin view depends on
  this meter.
- **The two token tables disagree by 43%** (2.87M against 2.00M input tokens). One of them misses or double-counts
  calls. Fix before any price decision is made from `/admin`, Economics.

Usage per active account is high because it is mostly the owner's testing: 327 messages over 7 days and on average
about 1.9 accounts a day is about 25 messages per active account-day (Estimate: 327 / 13 account-days). Do not use it
as a customer forecast.

## 4. Market viability per product

No dollar TAM is given anywhere below: there is no sourced figure for the share of Egyptians who pay for software or
AI, so any TAM would be invented. Where a pool is sized, the formula is shown.

### 4.1 Wasl (consumer chat, Arabic and English)

- **Segment.** Students and early-career professionals who read and write across Arabic and English, region-wide
  (decision 24, 2026-12-13) [C]; first reachable group is the founder's own faculty [C].
- **Reachable pool, Egypt (Estimate).** Population aged 18 to 64 is 57.3% of 119M (DataReportal age bands 18-24 11.9%,
  25-34 15.0%, 35-44 13.6%, 45-54 9.9%, 55-64 6.9%) [P] = 68.2M; working-age AI use in Egypt was 15.5% in Q2 2026
  (Microsoft AI Diffusion Report, via `COMPETITORS.md` section 0) [S] → about 10.6M working-age AI users. Sensitivity
  only: each 1% of that pool paying EGP 199 is about 105,700 payers and EGP 21.0M a month (Estimate: 10.6M x 1% x 199).
  The 1% is not a forecast.
- **Demand evidence.** ChatGPT is a top-5 site in Egypt [S, via `COMPETITORS.md`]; IDSC survey: 65% of Egyptians know
  AI apps, ChatGPT 26.3% and Gemini 10.9% used most, 55% worry about data sharing [S, via company study]. Grey-market
  resellers sell shared ChatGPT accounts in EGP through Vodafone Cash and InstaPay: Plus seat EGP 250, Go EGP 350 a month
  (https://elharbystore.com/en/chatgpt/), Go 3 months EGP 599 (https://pigamer.com/en/guides/chatgpt-go-egypt/) [S].
  That market exists because many Egyptian cards are restricted for foreign-currency payments
  (https://spendfigo.com/guides/chatgpt/egypt) [S]. **This is the strongest piece of real willingness-to-pay
  evidence in this audit: people pay EGP 250 to 350 a month, in wallets, for an AI subscription.**
- **Counter-evidence.** India: ChatGPT Go reached over 29M downloads in 90 days but $3.6M of revenue (TechCrunch via
  `COMPETITORS.md`) [S]. Google AI Plus is free for 12 months for Egyptian university students aged 18+ who register by
  2026-12-31, valued at about EGP 3,000 a year (https://egyptinnovate.com/en/news/mcit-partners-with-google-to-offer-university-students-one-year-of-free-google-ai-plus-benefits) [S].
  No Arabic consumer chat app has published revenue [C]. Wasl's own waitlist has 0 entries [D].
- **Competitors.** ChatGPT (Go E£249.99), Gemini (AI Plus E£279.99, free to students), Claude Pro E£999.99, Microsoft
  365 Personal with Copilot E£239 [S]; free regional assistants (HUMAIN Chat on ALLaM 34B, Jais Chat) [S]; DeepSeek
  (Egypt was its second-largest Play download source in January 2025 [S, via `COMPETITORS.md`]).
- **Why switch.** Not model quality, which Wasl rents from the same open models anyone can call. Plausible reasons:
  EGP wallet payment with no card, files read on the device, sourced answers through Nour, Egyptian Arabic tone. The
  company's own growth study already says "a better model, more features, a nicer design" are not reasons [C].
- **Willingness to pay.** Anchors at EGP 220 to 350 a month exist [S]. Plus at EGP 199 is 2.3% of the EGP 8,500
  minimum wage from January 2027 (Estimate: 199 / 8,500). Unproven for Wasl itself (0 payers, 0 waitlist) [D].
- **Viability verdict.** Viable as a low-price local tier only if cost per message is controlled (section 7) and if
  distribution is earned; not yet evidenced.

### 4.2 Wasl API (OpenAI-compatible) and Enterprise

- **Segment.** Egyptian and MENA businesses that want Arabic chat, tools and search inside their own systems and must
  pay in EGP against an invoice.
- **Demand evidence.** None measured (0 API keys sold; payments off) [D]. Indirect: Egyptian firms face the same
  foreign-currency card friction [S]; MENA AI startups took half of H1 2026 venture funding
  (https://magnitt.com/news/ai-companies-captured-half-of-mena-s-venture-funding-in-h1-2026-from-just-a-quarter-of-all-deals-54044) [S],
  so AI builders exist.
- **Competitors.** Groq direct ($0.33 / $0.71 for gpt-oss-120b) [P]; OpenRouter (Qwen3 30B A3B $0.12 / $0.50,
  https://openrouter.ai/qwen/qwen3-30b-a3b) [S]; DeepSeek flash $0.30 / $1.20 peak, half off-peak
  (https://api-docs.deepseek.com/quick_start/pricing/) [P]; Gemini 2.5 Flash-Lite $0.10 / $0.40
  (https://ai.google.dev/gemini-api/docs/pricing) [P]; Claude Haiku 5.5 $0.10 / $0.50 under 100,000 prompt tokens
  (https://platform.claude.com/docs/en/about-claude/pricing) [P]; regional: Inception/G42 (Jais) and HUMAIN (ALLaM)
  sell to enterprises under their own terms [S].
- **Why switch.** Only for what a raw model API lacks: EGP invoicing through a local company, Arabic tools and Nour
  search included, an Arabic-speaking support line. Price cannot be the reason: Wasl resells the same models.
- **Verdict.** Viable as a B2B wrapper sold with integration work; weak as a self-serve token reseller.

### 4.3 Spotlight sponsored cards (in Wasl)

- **Demand evidence.** None (0 campaigns) [D]. The plan's $1 to $2 CPM is Egypt's Meta range [C, S]. EthicalAds pays
  about $2.50 per 1,000 and needs 50,000 page views a month [S, via company study].
- **Revenue at today's scale (Estimate).** 327 messages a week, even at one card per message and $2 CPM, is about
  $0.65 a week (327 / 1,000 x 2). Spotlight is not a revenue line until there are tens of thousands of weekly
  actives.

### 4.4 Nour (search)

- **Segment.** Two: Wasl's own search backend, and an Arabic search API for AI builders.
- **Demand evidence.** Search share in Egypt: Google 97.38%, Bing 1.56%, DuckDuckGo 0.11% (StatCounter, via company
  study) [S]. Nour's own traffic is unmeasured: it runs on a separate Cloudflare account with no usage watcher [C].
- **Comparables.** Kagi: 77,328 members on 2026-12-13 (https://kagi.com/stats) [P], about $1M a year after about 5
  years [C, S]. DuckDuckGo revenue estimates range from $38.5M to over $100M [S, conflicting; no audited figure].
  Ecosia: 2025 revenue reported at EUR 43.2M (Wikipedia infobox) [S]; monthly reports such as EUR 3.89M in August 2025
  [S]. Startpage: contextual ads, consolidated into System1 [P: https://support.startpage.com/hc/en-us/articles/4521498779156].
  Brave Search API sells at $5 per 1,000 (https://api-dashboard.search.brave.com/documentation/pricing) [P via excerpt].
- **Proposed price.** $2 per 1,000 calls, 2,000 free a month [C]. 11 of Nour's 37 news feeds forbid business use and
  10 are unverified [C], so a paid API can only resell Wikipedia and the cleared feeds.
- **Why switch.** An Arabic index with Egyptian news at under half Brave's price. Quality is unproven: Arabic nDCG@10
  0.474 against Google's 0.539 on 37 queries, graded by one agent judge [C].
- **Verdict.** Viable as cost avoidance for Wasl and as a small API later; not viable as a consumer search business at
  this scale (no one-founder engine has escaped the 0.1% to 3% band without a default deal).

### 4.5 SShield (content blocker)

- **Demand evidence.** Ad-blocking rates in 2025: Egypt 30%, Saudi Arabia 28%, UAE 24% (eyeo 2026 report, via
  `COMPETITORS.md`) [P as cited there]. uBlock Origin lost its Chrome listing with Manifest V2's removal [C, P as cited].
- **Comparables.** AdGuard: 150M users, Paddle customer story (https://www.paddle.com/customers/how-adguard-scaled-to-150-million-global-users) [S];
  revenue reported at $5.4M with about 49 staff [S]. uBlock Origin takes no donations
  (https://github.com/gorhill/uBlock/wiki/Why-don't-you-accept-donations%3F) [P]. Adblock Plus's paid allow-listing
  ("about 30 percent of additional revenue") damaged trust [C, S].
- **Verdict.** Not a standalone revenue product. Its value is as a reason to keep Sadim and as a free trust signal.
  Its signed list server and crawler run on Workers Free [C].

### 4.6 Sadim (Firefox ESR fork)

- **Demand evidence.** Firefox is 2.64% of Egypt's browsing (7.26% on desktop); Windows is 29.33% of platforms
  (StatCounter via company study) [S]. 18 downloads of the first beta in its first hours [D]. Repository stars: 0 [D].
- **Comparables.** Mozilla: search royalties $498.2M in 2024, about 86% from one customer [S, via company study].
  Brave: about $100M annualised revenue (The Information, October 2025, via https://getlatka.com/companies/brave.com) [S];
  ads launched about 3 years after the browser [S]. Kagi's Orion: 2,480 paid supporters on 1M+ downloads, about 0.25%
  [S]. Vivaldi: about 3.1M users and about 60 staff [S].
- **Revenue model.** A sponsored new-tab shortcut, built and off, sold as a flat fee because counting is off [C]; a
  default search deal (Nour is the default, so the deal would be with itself) [C].
- **Cost.** Mozilla ESR point release every two weeks; 850 to 1,700 billed build minutes a month on Blacksmith at
  release cadence [C]; now on GitHub's free runners since the repository went public [C]. Windows code signing
  unresolved [C].
- **Verdict.** No revenue path inside 3 years at this scale; long maintenance commitment per Mozilla security
  release. Its economic value is distribution for Nour and Wasl, which requires users first.

### 4.7 Saqr Icons (CC BY 4.0)

- **Comparables.** Font Awesome paid tiers $4 to $16 a month [P as cited in `COMPETITORS.md`]; the company estimates
  sponsor income near EUR 2,500 a year for the best-known open set [C, unverified]. lucide-react's growth came from
  being shadcn's default [C, P as cited].
- **Verdict.** Near-zero cost, near-zero revenue; keep as a brand and developer-goodwill asset.

### 4.8 Research programs (TWLM, Zaki, CGS/Sidra, D-MoE) and Actopoth

- No product, no buyer, no trained model that ships [C]. Sidra and CGS weights are never released by owner rule [C],
  which removes the open-weights reputation channel and leaves papers only. TWLM v2 is code only, not trained [C].
  Zaki's alpha needs about 630 Colab T4 hours to finish [C]. Actopoth is planning only and gated on 20 weekly Wasl
  users [C]; Wasl has 5 [D].
- **Verdict.** Research has economic value only through grants or by lowering Wasl's per-message cost. Lowering cost
  is far off: the cheapest commercial models (Flash-Lite, Haiku 5.5, Qwen3 30B via OpenRouter) already cost $0.0007 to
  $0.0009 per message at the plan's mix (section 7.1), which a self-trained model must beat after GPU rental.

## 5. Revenue model fit, and which can earn first

| Product | Model | Fit | Needs a company | Time to first money (Estimate) | Size of first money |
| --- | --- | --- | --- | --- | --- |
| B2B integration services (Arabic chat, RAG, search) using Wasl and Nour | Fixed-price contracts, invoiced | High: skills exist, buyers pay in EGP by transfer | Yes [C] | 1 to 3 months after registration | One contract at 40 hours x $25 = $1,000 (Estimate on Upwork Egypt range $15 to $75 an hour [S: https://grey.co/blog/top-platforms-to-earn-us-dollars-in-egypt]) |
| Wasl Enterprise (EGP 5,000 pass, API keys) | Subscription | Medium: price is high for SMEs, allowance must be fixed (7.6) | Yes | 2 to 4 months after registration | EGP 3,188 contribution per contract (base) |
| Wasl Plus (EGP 199) | Subscription through Paymob | Medium: real anchors, but low contribution and unproven demand | Yes, plus serving-terms blockers [C] | 3 to 6 months after registration | EGP 130 contribution per subscriber (base) |
| Nour API ($2 per 1,000) | Usage | Low now: quality unproven, licences limit what can be resold | Yes | 6 to 12 months | $2 per 1,000 calls |
| Spotlight, Nour sponsored results | Flat-fee sponsorship | Low until tens of thousands of weekly users | Yes | 12+ months | Below $1 a week at today's volume |
| Sadim sponsored shortcut, search deal | Sponsorship, revenue share | Very low | Yes | 3+ years (Brave's path [S]) | Unknown |
| Saqr Icons sponsors | Donations, sponsor tiers | Low | No, then yes | Uncertain | Small |
| Research (TWLM, Zaki, CGS, D-MoE) | Grants, credits | Grants only | Yes for most | 6 to 18 months (ITAC rounds [C]) | Up to EGP 5M reimbursement in ITAC [C] |

**Which earns first: B2B services and Enterprise contracts built on Wasl and Nour.** One base contract contributes
as much as 24 Plus subscribers (EGP 3,188 / 130.1), it pays by bank transfer without waiting for Paymob or the
consumer serving-terms work, and it produces the letters of intent the company's own registration gates (A4) already
require [C].

## 6. Cost structure today and at three stages

All monthly, EGP and USD at 54.2565. Salaries: software engineer median total compensation EGP 44,234 a month in
December 2026 (https://www.levels.fyi/t/software-engineer/locations/egypt) [S]; local-employer median EGP 27,000 net
(https://www.cvpromaker.com/salaries/egypt/software-engineer, 2,125 respondents) [S]; machine-learning engineer about
EGP 540,237 a year, EGP 45,020 a month (https://www.salaryexpert.com/salary/job/machine-learning-engineer/egypt) [S].
Employer social insurance 18.75% on an insurable wage of EGP 2,700 to 16,700 in 2026, so at most EGP 3,131 per employee
(https://www.salaryeg.com/en/guides/social-insurance-rates-2026) [S]. Coworking desk about EGP 1,750 a month in Cairo
(https://getnomadr.com/cities/cairo/coworking_work_friendly_spaces, November 2026) [S]; 1,400 to 2,000
(https://www.hotdesk.com/blog/cairo-coworking-monthly-plans) [S]. Formation and upkeep from the company's study,
citing firms' estimates: LLC formation EGP 8,000 to 15,000; yearly upkeep (tax filing, audit, register, accounting)
EGP 5,000 to 15,000; first-year planning EGP 30,000 to 45,000 plus capital [C, S]. Cloudflare Workers Paid $5 a month
minimum with 10M requests and 30M CPU-ms included (https://developers.cloudflare.com/workers/platform/pricing/) [P].

### 6.1 Today (Stage 0, pre-registration, solo)

| Line | Cash | Source |
| --- | --- | --- |
| Cloudflare Workers, D1, Workers AI (10,000 neurons a day free) | $0 | [P] https://developers.cloudflare.com/workers-ai/platform/pricing/ ; [D] real cost $0 |
| Groq free plan, Gemini free tier | $0 | [C], [P] |
| CI (Blacksmith free minutes; Sadim on GitHub free runners) | $0 | [C] |
| R2 (card on file, guarded at 90% of free) | $0 | [C] |
| Colab free, TPU Research Cloud ($1 hard cap rule) | $0 | [C] |
| **Total cash burn** | **EGP 0 / $0** | |
| Shadow cost if every free tier ended today, at current usage | about $3.40 a month | Estimate: $0.794 list-price cost per 7 days x 30 / 7 (section 7.2) |
| Founder's time, opportunity cost (not cash) | EGP 44,234 a month | levels.fyi median [S] |

Stage 0 is financially stable only because volume is near zero. Its real exposure is concentration: one Cloudflare
account (`kimo`) carries Wasl, the website, Sadim's site, SShield and the crawler [C].

### 6.2 Stage 1: registered LLC, first 2 to 3 hires (Estimate)

| Line | Low | High | Formula |
| --- | --- | --- | --- |
| Engineers | 54,000 | 132,702 | Low: 2 x 27,000. High: 3 x 44,234 |
| Part-time growth or community | 13,500 | 0 | Low: 0.5 x 27,000. High: folded into 3 engineers |
| Founder salary | 0 | 44,234 | Low: unpaid. High: median |
| Employer social insurance | 8,794 | 12,525 | Low: 2 x 3,131 + 0.1875 x 13,500. High: 4 x 3,131 |
| Coworking | 0 | 7,000 | High: 4 desks x 1,750 |
| Hosting, email, domain, Workers Paid | 1,628 | 1,628 | $30 [C] x 54.2565 |
| Accounting, audit, register (yearly / 12) | 417 | 1,250 | 5,000 / 12 and 15,000 / 12 |
| **Monthly burn, before model cost** | **EGP 78,338 ($1,444)** | **EGP 199,339 ($3,674)** | Sum |
| One-off formation | EGP 8,000 to 15,000 | | [C, S] |

### 6.3 Stage 2: 10-person company (Estimate)

| Line | Low | High | Formula |
| --- | --- | --- | --- |
| 10 salaries (founder, 7 engineering or ML, 1 growth, 1 operations) | 270,000 | 442,340 | 10 x 27,000; 10 x 44,234 |
| Employer social insurance | 31,313 | 31,313 | 10 x 3,131 (cap binds) |
| Office | 17,500 | 20,000 | 10 x 1,750; 10 x 2,000 |
| Hosting and platform | 16,277 | 16,277 | $300 [C] x 54.2565 |
| Accounting, audit | 1,250 | 1,250 | 15,000 / 12 |
| **Monthly burn, before model cost** | **EGP 336,339 ($6,199)** | **EGP 511,179 ($9,422)** | Sum |

Variable model cost is added in section 8. Compute for research (H100 rental) is not in these burns: RunPod H100 PCIe
$1.99 community / $2.89 secure an hour, A100 PCIe $1.19 / $2.09, L4 $0.44 / $0.69
(https://www.runpod.io/pricing, read 2026-12-13) [P]; Vast.ai L4 from $0.10, median $0.33 [S]. One always-on L4 at
$0.69 is about $504 a month (Estimate: 0.69 x 730), matching the company's $500 [C].

## 7. Unit economics

### 7.1 Price per message by model (Estimate)

Formula: cost = input_tokens x input_price / 1,000,000 + output_tokens x output_price / 1,000,000. Two mixes: the plan's
(5,000 in, 600 out) [C] and production's (8,790 in, 603 out per message from `model_costs`) [D].

| Model (price per 1M in / out) | Source | Plan mix | Production mix |
| --- | --- | --- | --- |
| gpt-oss-120b, Groq ($0.33 / $0.71) | [P] console.groq.com/docs/models | $0.00208 | $0.00333 |
| gpt-oss-20b, Groq ($0.17 / $0.36) | [P] same | $0.00107 | $0.00171 |
| Gemini 2.5 Flash-Lite ($0.10 / $0.40) | [P] ai.google.dev/gemini-api/docs/pricing | $0.00074 | $0.00112 |
| Claude Haiku 5.5, prompts under 100K ($0.10 / $0.50) | [P] platform.claude.com pricing | $0.00080 | $0.00118 |
| Qwen3 30B A3B via OpenRouter ($0.12 / $0.50) | [S] openrouter.ai | $0.00090 | $0.00136 |
| DeepSeek flash, off-peak ($0.15 / $0.60) | [P] api-docs.deepseek.com | $0.00111 | $0.00168 |
| DeepSeek flash, peak ($0.30 / $1.20) | [P] same | $0.00222 | $0.00336 |
| GPT-5 mini ($0.25 / $2.00) | [S] modelpricing.ai, promptunit.ai | $0.00245 | $0.00340 |
| Claude Haiku 4.5 ($1 / $5) | [P] platform.claude.com pricing | $0.00800 | $0.01180 |
| Gemini 3.8 Flash from 2027-01-01 ($1.50 / $7.50) | [P] ai.google.dev | $0.01200 | $0.01771 |

Note the direction of travel: Groq more than doubled gpt-oss prices around 2026-12-01 [S: pricingsaas.com] and Gemini
3.8 Flash doubles on 2027-01-01 [P]. The plan's choice of shadow pricing is right; its typical message is not.

### 7.2 Measured cost per message (Estimate from [D])

`provider_usage`, 7 days, re-priced at list:

| Model | Tokens in / out | List price | Cost |
| --- | --- | --- | --- |
| Qwen2.5 14B notebook | 652,068 / 25,373 | $0.12 / $0.50 [C] | $0.0909 |
| gpt-oss-120b, Groq (49,152 cached at $0.165) | 516,272 / 45,378 | $0.33 / $0.71 [P] | $0.1945 |
| qwen3.8-27b, Groq preview | 423,835 / 19,939 | $0.80 / $4.00 [P] | $0.4188 |
| gpt-oss-20b, Workers AI (18,182 / 27,273 neurons per 1M [C] at $0.011 per 1,000 [P]) | 300,988 / 31,839 | neurons | $0.0697 |
| gpt-oss-20b, Groq | 63,489 / 12,336 | $0.17 / $0.36 [P] | $0.0152 |
| Gemini Flash-Lite (14,226 cached at $0.01) | 42,793 / 363 | $0.10 / $0.40 [P] | $0.0031 |
| Llama 4 Scout, Workers AI | 4,781 / 251 | neurons [C] | $0.0015 |
| **Total** | 2,004,226 / 135,479 | | **$0.7939** |

Cost per message = $0.7939 / 327 = **$0.00243**. Over half of it is the Groq preview model qwen3.8-27b, which the
serving-terms review marks removed from service on 2026-12-11 [C]; whether all 228 calls predate the removal cannot be
told from daily rows. Without it, the same week costs $0.375, $0.00115 a message (Estimate: (0.7939 - 0.4188) / 327),
close to the plan's $0.00107. **The plan's figure is reachable only if the expensive preview model stays out and the
notebooks (which block paid plans under Kaggle and Colab terms [C]) are replaced by models at least as cheap.**

### 7.3 A Wasl Plus subscriber, per 30 days

Formulas:
- Paymob fee F = (0.0275 x P + 3) x 1.14 = (5.4725 + 3) x 1.14 = **EGP 9.66** for P = 199.
- Net revenue N = P / (1 + VAT) - F: not VAT-registered N = 199 - 9.66 = **EGP 189.34 = $3.49**; VAT-registered
  N = 199 / 1.14 - 9.66 = **EGP 164.90 = $3.04**.
- Cost of goods C = messages per 30 days x cost per message (hosting is fixed cost, section 6).
- Gross margin GM = (N - C) / N.

| Scenario | Messages per 30 days | Cost per message | C | GM, not registered | GM, VAT-registered |
| --- | --- | --- | --- | --- | --- |
| Conservative | 900 (30 a day, the plan's covered user [C]) | $0.00333 (production mix, all on gpt-oss-120b) | $3.00 | **14%** | **1%** |
| Base | 450 (15 a day, Estimate) | $0.00243 (measured, 7.2) | $1.09 | **69%** | **64%** |
| Optimistic | 300 (10 a day, Estimate) | $0.00107 (the plan's typical message) | $0.32 | **91%** | **89%** |

What the code does about it: the ceiling is N x (1 - 0.6) = 0.4 x $3.49 = **$1.40** at the correct exchange rate
(the code computes $1.51 at EGP 50). It holds GM at or above 60% by moving the account to lighter models, then shorter
answers, then a pause [C]. That protects the margin but not the promise:

### 7.4 The "about 950 full-model messages" promise

- Code: 950 = floor((ceiling x 0.7) / 0.00107 / 50) x 50 at EGP 50 [C].
- At the correct rate and the plan's message cost: 1.40 x 0.7 / 0.00107 = 913, rounded down to **900** (Estimate).
- At the measured cost: 1.40 x 0.7 / 0.00243 = **402** (Estimate).
- At the production mix all on gpt-oss-120b: 1.40 x 0.7 / 0.00333 = **294**, and the pause comes at 1.40 / 0.00333 =
  **419** messages (Estimate).

The plans state "About 950 messages every 30 days with the full models" [C]. With today's measured costs that
statement is not true; it becomes true only if the per-message cost falls back near $0.00107.

### 7.5 A free user

Free's ceiling is $0.47 [C], of which $0.45 is free-tier value, not money. At the measured cost a free user costs
$0.00243 a message (Estimate). Free's daily cap is 150 messages [C], which allows up to $10.94 of list-price cost in
30 days (Estimate: 150 x 30 x 0.00243); only the ceiling (and the free tiers) stop it.

### 7.6 An API customer

**(a) Enterprise pass, EGP 5,000 per 30 days, 10,000 API requests a day [C].**
- F = (0.0275 x 5,000 + 3) x 1.14 = EGP 160.17; N = 4,839.83 = **$89.20**; ceiling 0.4 x 89.20 = **$35.68**.
- Typical API request (Estimate): 2,000 tokens in, 500 out on gpt-oss-120b = 2,000 x 0.33 / 1e6 + 500 x 0.71 / 1e6 =
  **$0.001015**.

| Scenario | Requests a day | C per 30 days | GM |
| --- | --- | --- | --- |
| Conservative: uses its full allowance | 10,000 | 300,000 x 0.001015 = $304.50 | **-241%** (the ceiling pauses it first) |
| Base | 1,000 | $30.45 | **66%** |
| Optimistic | 300 | $9.14 | **90%** |

Requests the ceiling can carry: 35.68 / 0.001015 = 35,154 a month, **about 1,170 a day** (Estimate), against 10,000
advertised. Either cut the allowance to about 1,000 a day or price per token.

**(b) Pay-as-you-go API credits (planned [C]).** Price = model list price x (1 + m). Paymob on an EGP 1,000 top-up =
(27.5 + 3) x 1.14 = EGP 34.77, 3.5%. GM = 1 - 1 / (1 + m) - 0.035:

| Markup m | GM |
| --- | --- |
| 25% (conservative) | 16.5% |
| 50% (base) | 29.9% |
| 100% (optimistic) | 46.5% |

A developer with a dollar card can buy the same model from Groq at list price, so any markup must be paid for by EGP
billing, an invoice, or tools and search that come with the call.

## 8. Break-even

### 8.1 Contribution per unit (Estimate)

| Unit | Contribution per 30 days | Formula |
| --- | --- | --- |
| Plus, conservative (ceiling enforced) | EGP 113.6 | 189.34 x 0.6 |
| Plus, base | EGP 130.1 | 189.34 - 1.09 x 54.2565 |
| Plus, optimistic | EGP 171.9 | 189.34 - 0.32 x 54.2565 |
| Enterprise, base | EGP 3,187.7 | 4,839.83 - 30.45 x 54.2565 |

### 8.2 The free-user load

With free-to-paid conversion at 3.5% (First Page Sage 2026 report, https://firstpagesage.com/seo-blog/saas-freemium-conversion-rates/) [S]
(ChartMogul reports 5.5% for freemium, https://chartmogul.com/reports/saas-conversion-report/ [S]; Kagi's Orion about
0.25% [S]), each payer carries 96.5 / 3.5 = 27.6 free users. Free cost per payer = 27.6 x free messages x
EGP 0.1318 (0.00243 x 54.2565). Base contribution turns negative above 130.1 / (27.6 x 0.1318) = **36 free messages per
free user per month** (Estimate). At 60 free messages the payer's net contribution is EGP -88; at 20 it is EGP 57.4.

### 8.3 Units needed (Estimate)

| Target (monthly) | Plus, no free users (cons / base / opt) | Plus with free users at 20 messages, base | Monthly actives at 3.5% | Enterprise contracts, base |
| --- | --- | --- | --- | --- |
| First registered year, EGP 45,000 / 12 = 3,750 [C] | 33 / 29 / 22 | 65 | 1,860 | 1.2 |
| Stage 1 low, EGP 78,338 | 690 / 602 / 456 | 1,365 | 39,000 | 24.6 |
| Stage 1 high, EGP 199,339 | 1,755 / 1,532 / 1,159 | 3,473 | 99,200 | 62.5 |
| Stage 2 low, EGP 336,339 | 2,961 / 2,585 / 1,956 | 5,860 | 167,400 | 105.5 |
| Stage 2 high, EGP 511,179 | 4,500 / 3,929 / 2,973 | 8,906 | 254,400 | 160.4 |

Formulas: Plus units = burn / contribution; with free users = burn / (130.1 - 72.7); actives = payers / 0.035;
Enterprise = burn / 3,187.7. The company's own study puts team break-even near 150,000 monthly users [C], inside this
range. From 5 weekly actives [D] to 39,000 monthly actives is the gap Stage 1 must cross on consumer revenue alone,
which is why section 10 starts with B2B.

Nour API alternative: Stage 1 low = $1,444 a month = 722,000 paid calls a month at $2 per 1,000 (Estimate).

## 9. Funding options in Egypt

| Option | Terms | Fit now | Source |
| --- | --- | --- | --- |
| Bootstrapping by services and contract R&D | Egyptian freelancers on Upwork typically $15 to $75 an hour; Upwork fee 0 to 15% | Highest, but the owner excluded personal income paths before registration (2026-12-11) [C]; after registration it is the fastest cash | [S] grey.co; jobbers.io |
| ITIDA / TIEC Start IT | EGP 480,000 support per startup, 0% equity, $10,000 AWS credits; quarterly intake with a pitch | **Most realistic non-dilutive money.** Whether incorporation is needed first is unverified [C] | [P] https://itida.gov.eg/English/PressReleases/Pages/start-it-47-cohort-digital-perks-2025.aspx ; [S] https://www.for9a.com/en/opportunity/start-it-incubation-program-2026-for-tech-startups-by-tiec |
| ITIDA ITAC product development | Up to EGP 5M partial reimbursement over 18 months; round 41 closed 2026-10-29 | Fits TWLM or Arabic work with a university partner; needs a company in ITIDA's database | [C, citing ITIDA] |
| AUC Venture Lab | Equity-free accelerator, two cycles a year; needs an MVP and initial traction | After traction; Wasl has the MVP, not the traction | [S] https://www.startupkit.pro/accelerators/auc-venture-lab ; https://gust.com/programs/auc-venture-lab-accelerator-fall-26 |
| Flat6Labs Cairo | EGP 500,000 to 750,000 cash for 10% equity; EGP 5,000 monthly stipend for teams from outside Cairo | Conflicts with decision 7 (no outside equity in 2027) [C] | [P] https://www.flat6labscairo.com/offering/funding/ |
| Falak Startups | Up to EGP 2M; earlier model EGP 100,000 to 500,000 for 4% to 8% | Equity; same conflict | [S] https://www.openvc.app/fund/Falak%20Startups |
| Angels (Cairo Angels, Endure Capital) | Endure listed at $50,000 to $250,000 per ticket | Unrealistic before revenue and a team | [S] https://www.ellty.com/investors/cairo-angel-investors |
| Egypt Startup Charter, startup ID | Launched 2026-02-07; reduced tax for revenue under EGP 20M; 30 certificate applications by 2026-02-09 | Useful after registration | [P] https://mped.gov.eg/singlenews?id=6969&lang=en ; https://sis.gov.eg/en/media-center/news/ministerial-group-for-entrepreneurship-announces-receiving-30-applications-for-startup-classification-certificates/ |
| Law 6/2025 small-enterprise tax | 0.4% to 1.5% of turnover for turnover up to EGP 20M, from 2025-03-01 | Lowers tax far below 22.5% corporate tax | [P] https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises |
| Cloud credits (Cloudflare, AWS, Google, Microsoft, NVIDIA Inception) | $1,000 to $10,000 at entry tiers; larger tiers need an investor | Need a company [C] | [C], growth plan sources |

Market context: Egypt VC $304M across 69 transactions in 2025, down 11% (MAGNiTT via EnterpriseAM,
https://enterpriseam.com/egypt/2026/01/13/egypt-closed-69-vc-transactions-last-year-the-most-among-its-african-peers/) [S];
Wamda counts $263M across 89 deals (https://www.wamda.com/research/2025-year-review-investments-mena) [S]. MENA raised
$1.35B across 214 deals in H1 2026, funding down 22% and deals down 41%
(https://magnitt.com/research/mena-venture-capital-the-h1-2026-review-51047) [S]; AI took half of MENA funding, with
Egypt at about 2% of it [S]. Regional AI raises that set the bar: Lucidya $30M Series B, July 2025
(https://www.globenewswire.com/news-release/2025/07/14/3114677/0/en/Lucidya-Raises-USD30-Million-in-Largest-AI-Funding-Round-in-MENA.html) [S];
Mawdoo3 about $23.5M raised in total with $289,000 of revenue in 2018 [S]; Instabug (Luciq) took $10,000 from
Flat6Labs early [C] and is now estimated at $14M to $75M revenue [S, wide]. None of these raised as a solo founder with
five weekly users.

**What is realistic:** in 2027, Start IT (if eligibility without long traction holds) plus revenue from B2B contracts.
Equity money is neither available on current evidence nor allowed by decision 7. A precondition for all of it is the
LLC, which needs a second partner of full legal capacity; the company's own study makes every founder's capacity the
lawyer's first question [C].

## 10. Recommended revenue sequence

1. **Before registration (now to the gate review):** no sales, as the owner ruled [C]. Spend the time on what the
   numbers say is broken: correct `usdToEgp` to the CBE rate, fix the shadow meter (section 3), keep qwen3.8-27b and
   the notebooks out of the paid path, and set `typicalMessageUsd` from measurement. Collect letters of intent from
   B2B buyers at named prices (gate A4 [C]). Cost: $0.
2. **Registration day to month 3: B2B integration contracts by bank transfer.** Arabic chat, document reading and
   Nour search for small businesses, priced per project. Reason: 24 times the contribution of a Plus subscriber per
   customer, no dependency on Paymob or consumer serving terms, and it funds the company year (EGP 45,000 needs about
   1.2 base contracts).
3. **Month 2 to 4: Wasl Enterprise, re-priced.** Cut the API allowance to what the ceiling carries (about 1,000
   requests a day at EGP 5,000), or charge per token in EGP with a minimum. Reason: section 7.6.
4. **Month 3 to 6: Wasl Plus through Paymob wallets**, only after the per-message cost is back near $0.00107 and the
   promise is recomputed at the true rate. Lead with wallet payment and no card, the gap the grey market shows. Hold
   Free near 36 messages a month per user at list cost (8.2) or accept that Free is funded by free tiers that can end.
5. **Month 6 to 12: Nour API**, after two human judges and the licence review, reselling only cleared sources.
6. **Later, only with tens of thousands of weekly users:** Spotlight and Nour sponsored results.
7. **Not in a 3-year plan:** Sadim's sponsored shortcut and search deals.

Prices should be reviewed every quarter against urban inflation (14.3% in November 2026 [S]) and the dollar rate.

## 11. Projects that consume resources without a path to revenue

| Line of work | State | Recurring cost | Revenue path | Recommendation |
| --- | --- | --- | --- | --- |
| Sidra / CGS | Research, no trained model; weights never released [C] | Founder time, Colab, TRC with $1 cap | Papers only; grants later | Park until Wasl earns (decision 1 already says one research slot) |
| D-MoE | Research plan, 28 CPU tests, no GPU run [C] | Founder time | None; depends on Zaki | Park |
| Zaki (pipeline, Zaki-Chat) | Plan; alpha run needs about 630 T4 hours [C] | Colab time | Open weights (no direct revenue) | Park (decision 2 already parks it) |
| TWLM v2 and Playground | Code only, not trained [C]; Playground pre-releases | Founder time | Apache-2.0 weights, no revenue | Keep as the one model slot only if it lowers Wasl's cost; otherwise park |
| Actopoth | Planning; gated on 20 weekly Wasl users [C] | Founder time (job runner allowed now) | None before Wasl | Stop the job runner work until the gate is met |
| Sadim | Beta published 2026-12-13, 18 downloads [D]; ESR releases every two weeks [C] | Highest maintenance load of any product: security rebases, 850 to 1,700 build minutes a month at release cadence [C] | 3+ years | Keep only as a beta with security updates; no new features until Wasl earns |
| SShield and the crawler | Live on Workers Free [C] | Low | None standalone | Keep, tied to Sadim |
| Saqr Icons | Live | Near zero | Small sponsors | Keep |

The growth plan limits Stage A to three active slots (decision 1) [C]; this audit was given 16 company repositories
across products and research, and the Sadim and Nour work of 2026-12-09 to 2026-12-13 contradicts the
plan's own park list (`GROWTH_PLAN.md` section 6.2 lists Sadim and Nour as parked) [C]. The economic cost is the
founder's time, which is the company's only resource.

## 12. Internal conflicts to resolve

1. One Person Company (growth plan decision 4) against LLC with partners (business feasibility, 2026-12-11).
2. No outside equity (decision 7) against Flat6Labs and a pre-seed round (Wasl feasibility study).
3. "No ads" (`MONETIZATION.md`) against Spotlight and the sponsored shortcut, both built.
4. "Own models, no per-token margin" (`MONETIZATION.md`) against production on Groq, Workers AI and notebooks.
5. Plus promise of about 950 full-model messages against the measured cost (7.4).
6. Enterprise's 10,000 API requests a day against its ceiling (7.6).
7. `usdToEgp` 50 against EGP 54.26.
8. `model_costs` against `provider_usage` token counts, and the shadow meter against list price (section 3).
9. Growth plan's park list (Sadim, Nour parked) against the marketing plan's "Nour live, Sadim public beta" and the
   work done this week.
10. `FEASIBILITY_STUDY.md` phase tables count sponsorship that does not exist and use a pre-EGP 199 price.

## 13. What to measure next (owner, $0)

- Cost per message by model and per account, weekly, from a corrected shadow meter.
- Weekly actives excluding admins, day-7 and day-30 retention (gates A1, A2 [C]).
- Messages per free user per month against the 36-message line (8.2).
- Letters of intent: count, EGP a year, product.
- Nour searches a day from people, on its own account.
- Sadim installer downloads and update-file reads.

## Sources

Read 2026-12-13 unless stated. [P] primary, [S] secondary or search excerpt.

| Topic | URL | Label |
| --- | --- | --- |
| Groq model prices | https://console.groq.com/docs/models | P |
| Groq price rise | https://pricingsaas.com/news/article/groq-raised-gpt-oss-120b-and-20b-token-prices | S |
| Gemini API prices | https://ai.google.dev/gemini-api/docs/pricing | P |
| Anthropic API prices | https://platform.claude.com/docs/en/about-claude/pricing | P |
| DeepSeek API prices | https://api-docs.deepseek.com/quick_start/pricing/ | P |
| GPT-5 mini price | https://modelpricing.ai/models/openai/gpt-5-mini ; https://www.promptunit.ai/ai-api-pricing/gpt-5-mini | S |
| Qwen3 30B A3B on OpenRouter | https://openrouter.ai/qwen/qwen3-30b-a3b | S |
| Workers pricing | https://developers.cloudflare.com/workers/platform/pricing/ | P |
| Workers AI pricing | https://developers.cloudflare.com/workers-ai/platform/pricing/ | P |
| RunPod GPU prices | https://www.runpod.io/pricing | P |
| Vast.ai prices | https://markaicode.com/pricing/vast-ai-pricing/ | S |
| Egypt App Store AI prices, CBE rate | https://aipriceatlas.com/en/regions/eg | S |
| ChatGPT web prices in Egypt | https://www.zemith.com/en/learn/chatgpt-price-egypt | S |
| Grey-market ChatGPT in EGP | https://elharbystore.com/en/chatgpt/ ; https://pigamer.com/en/guides/chatgpt-go-egypt/ | S |
| Card restrictions | https://spendfigo.com/guides/chatgpt/egypt | S |
| Google AI Plus for students | https://egyptinnovate.com/en/news/mcit-partners-with-google-to-offer-university-students-one-year-of-free-google-ai-plus-benefits ; https://egyptianstreets.com/2026/10/14/egyptian-students-to-receive-free-year-of-google-ai-access/ | S |
| USD/EGP | https://tradingeconomics.com/egypt/currency ; https://www.cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates | S, P |
| Inflation November 2026 | https://www.egypttoday.com/Article/3/151063/ ; https://tradingeconomics.com/egypt/inflation-cpi | S |
| Digital 2026 Egypt | https://datareportal.com/reports/digital-2026-egypt | P |
| Paymob fees | https://www.paymob.com/en/pricing | P (excerpt) |
| Egypt VAT | https://www.eta.gov.eg/sites/default/files/2023-03/digital-service-guide-english.pdf ; https://trykintsugi.com/sales-tax-guides/africa/egypt | P, S |
| Law 6/2025 | https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises | P |
| Minimum wage | https://egyptianstreets.com/2026/11/16/egypt-sets-private-sector-minimum-wage-at-egp-8500-starting-2027/ | S |
| Engineer salaries | https://www.levels.fyi/t/software-engineer/locations/egypt ; https://www.cvpromaker.com/salaries/egypt/software-engineer ; https://www.salaryexpert.com/salary/job/machine-learning-engineer/egypt | S |
| Social insurance | https://www.salaryeg.com/en/guides/social-insurance-rates-2026 | S |
| Coworking | https://getnomadr.com/cities/cairo/coworking_work_friendly_spaces ; https://www.hotdesk.com/blog/cairo-coworking-monthly-plans | S |
| Company formation | https://www.gafi.gov.eg/English/eServices/Pages/DepartmentService.aspx?DSID=7 ; https://ig-bs.com/articles/how-to-register-company-egypt | P, S |
| Freelance rates | https://grey.co/blog/top-platforms-to-earn-us-dollars-in-egypt | S |
| Freemium conversion | https://firstpagesage.com/seo-blog/saas-freemium-conversion-rates/ ; https://chartmogul.com/reports/saas-conversion-report/ | S |
| Brave revenue | https://getlatka.com/companies/brave.com ; https://sacra.com/c/brave/ | S |
| Brave Search API | https://api-dashboard.search.brave.com/documentation/pricing | P (excerpt) |
| Kagi members | https://kagi.com/stats | P |
| DuckDuckGo revenue | https://getlatka.com/companies/duckduckgo.com | S (conflicting estimates) |
| Ecosia | https://en.wikipedia.org/wiki/Ecosia ; https://www.patharoundtheworld.com/how-does-ecosia-make-money/ | S |
| Startpage | https://support.startpage.com/hc/en-us/articles/4521498779156 | P |
| Perplexity revenue | https://sacra.com/c/perplexity/ | S |
| Mistral revenue | https://sacra.com/c/mistral/ ; https://presenc.ai/research/mistral-ai-revenue-and-arr-2026 | S |
| AdGuard | https://www.paddle.com/customers/how-adguard-scaled-to-150-million-global-users ; https://www.dailydropout.com/startup/adguard | S |
| uBlock Origin donations | https://github.com/gorhill/uBlock/wiki/Why-don't-you-accept-donations%3F | P |
| Inception / Jais | https://inception42.ai/ ; https://www.rfp.wiki/artificial-intelligence/generative-ai-model-providers/inception-g42/alternatives-and-competitors | P, S |
| ALLaM / HUMAIN | https://oai.sa/blog/arabic-ai-models-allam-jais ; https://lmmarketcap.com/reports/allam | S |
| Mawdoo3 | https://en.wikipedia.org/wiki/Mawdoo3 | S |
| Lucidya | https://www.globenewswire.com/news-release/2025/07/14/3114677/0/en/Lucidya-Raises-USD30-Million-in-Largest-AI-Funding-Round-in-MENA.html | S |
| Instabug / Luciq | https://www.tamtam.ai/c/luciq | S |
| MAGNiTT | https://magnitt.com/research/mena-venture-capital-the-h1-2026-review-51047 ; https://enterpriseam.com/egypt/2026/01/13/egypt-closed-69-vc-transactions-last-year-the-most-among-its-african-peers/ | S |
| Wamda | https://www.wamda.com/research/2025-year-review-investments-mena | S |
| ITIDA Start IT | https://itida.gov.eg/English/PressReleases/Pages/start-it-47-cohort-digital-perks-2025.aspx ; https://tiec.gov.eg/English/Programs/Start-IT/Pages/default.aspx | P |
| Flat6Labs Cairo | https://www.flat6labscairo.com/offering/funding/ | P |
| Falak Startups | https://www.openvc.app/fund/Falak%20Startups | S |
| AUC Venture Lab | https://www.startupkit.pro/accelerators/auc-venture-lab | S |
| Startup Charter | https://mped.gov.eg/singlenews?id=6969&lang=en | P |
| Cairo angels | https://www.ellty.com/investors/cairo-angel-investors | S |
