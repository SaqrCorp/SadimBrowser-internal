# Nour: how it earns from AI builders and advertisers

Status: **plan** (2026-12-11). Nothing here is built or sold. Nour is not deployed, has no users and no revenue. This
document answers the owner's questions of 2026-12-11: what made Brave grow and how Nour and Sadim compete with it, what
an Arabic search API for AI builders should cost and what it costs to run, when query-matched ads become possible, and
the milestones from today to that point.

Every figure carries its source and the date it was read (all on 2026-12-11 unless stated). Estimates say so and show
the method. UNVERIFIED marks a claim no page confirmed; `[CONFIRM]` marks a decision for the owner, or a legal point
for a lawyer. Long notes: `docs/research/business/` (`brave-feedback.md`, `news-terms.md`, `sources.md`). This
document names other products because it is an internal plan; the public site and the interface never do
(`AGENTS.md`, section 5).

## Summary

| Question | Answer |
| --- | --- |
| Brave's strongest selling point | Ad and tracker blocking on by default (Shields), years before Brave Search: 20 million monthly users in 2020, search launched in June 2021 |
| Brave today | 133.7M monthly and 56.4M daily users (2026-11-30); 80M+ searches a day; an index of about 40 billion pages |
| What Sadim ships first `[CONFIRM]` | Blocking on by default, an honest counters page with its method, Nour as the default engine with a choice screen, Arabic done properly; no crypto, no affiliate codes, nothing installed without asking, AI off until asked |
| API price `[CONFIRM]` | $2 per 1,000 calls (Brave: $5), 2,000 free calls a month with no card (Brave: $5 credit, about 1,000 calls, card required) |
| Cloudflare cost of the API | Workers Free stops at about 3,500 calls a day (D1 reads, estimate). On Workers Paid: $5 a month at 10,000 and 100,000 calls a day, about $18 at 1,000,000, plus R2 reads once English and `web-ar` live in R2 ($0 to $385) |
| What may be resold today | Wikipedia (CC BY-SA 4.0, attribution and share-alike passed on), Wikidata (CC0), 10 English feeds under open licences. No Arabic news feed is cleared yet |
| When advertisers become reachable | About 70,000 searches a week for one $500-a-month direct sponsor (estimate); ad networks that serve Egypt and the Gulf all put a third party on the page or the click |
| Revenue per 1,000 searches, one ad a page, no tracking | Low $0.16, middle $1.70, high $9.20 (estimate), against about $45 for Google and about $2.70 for DuckDuckGo |
| End point | v0.3 to v0.4: paying API customers once the quality bar is met, and a direct sponsor once traffic passes about 70,000 searches a week |

## 0. What made Brave grow, and where Nour can beat it

### 0.1 The order Brave shipped things

Brave sold a browser for five years before it had a search engine. Its search grew because the browser made it the
default for new users: "it's the default search engine for most new users of the Brave browser"
(https://brave.com/blog/search-api-growth/, 2026-02-24).

| Year | What shipped | Monthly users | Source |
| --- | --- | --- | --- |
| 2015 | Brave Software founded by Brendan Eich and Brian Bondy | | https://brave.com/about/ |
| 2016 | First desktop beta, blocking ads (publishers objected to its plan to replace them) | | https://brave.com/about/ , https://www.wired.com/2016/04/brave-software-publishers-respond/ |
| 2017 | $35M raised in the BAT token sale | | https://brave.com/about/ |
| 2018 | Chromium-based desktop browser; private windows with Tor | 3M | https://brave.com/about/ |
| 2019 | Version 1.0 with Brave Rewards and opt-in Brave Ads; new tab counters measured anew | 5.5M, then 10M | https://brave.com/about/ , https://brave.com/blog/accurately-predicting-ad-blocker-savings/ |
| 2020 | VPN on iOS, sync, Brave News | 20M (7M daily, November) | https://brave.com/about/ , https://news.ycombinator.com/item?id=24972738 |
| 2021 | Tailcat bought (March); Brave Search beta (June); default search engine (October) | 25M in March, 36M by year end | https://brave.com/blog/brave-search/ , https://news.ycombinator.com/item?id=27593360 , https://news.ycombinator.com/item?id=28926582 |
| 2022 | VPN on Android; cookie banner blocking; Goggles | 50M | https://brave.com/about/ , https://news.ycombinator.com/item?id=33261846 |
| 2023 | Every web result from Brave's own index (April; Bing had supplied about 7%); Search API (May); VPN on desktop; Leo (November 2) | 60M | https://brave.com/blog/search-independence/ , https://brave.com/about/ |
| 2024 | Brave Search Ads in five countries; "Answer with AI" | 65M (May) | https://brave.com/blog/brave-search-ads-launch/ |
| 2025 | 100M monthly users in September | 80M (January), 100M | https://brave.com/blog/2025-search-ads-update/ , https://brave.com/blog/brave-search-ads-launch/ |
| 2026 | API plans rebuilt around LLM Context (February); lawsuits from News Corp (July) and four newspapers (November) | 133.7M monthly, 56.4M daily (2026-11-30) | https://brave.com/transparency/ , https://llmpulse.ai/blog/brave-search-index-licensing/ (secondary) |

Brave Search queries:

| When | Queries | Source |
| --- | --- | --- |
| June 2021 | Launch; 87% of results from its own index | https://brave.com/blog/search-independence/ |
| June 2022 | 2.5 billion in total since launch | https://news.ycombinator.com/item?id=31837865 |
| April 2023 | About 22 million a day | https://brave.com/blog/search-independence/ |
| January 2024 | 656 million a month | https://brave.com/blog/2025-search-ads-update/ |
| December 2024 | 1.19 billion a month | same |
| January 2025 | 1.29 billion a month | same |
| Undated, read 2026-12-11 | 80 million+ a day, 2.4 billion+ a month, 28.9 billion+ a year | https://brave.com/about/ |

The owner's point holds: Brave reached 20 million monthly users before it had a search engine, and launched search
with between 25 and 36 million; search then grew with the browser (656 million to 1.29 billion queries a month in one year, while users went
from about 65 to 80 million).

### 0.2 Brave's selling points, ranked by what users say

Method: 289 comments from 2025 and 2026 (Hacker News through Algolia, r/brave_browser through the Arctic Shift archive)
and the 100 newest App Store reviews in the US and Egyptian stores, read on 2026-12-11; details and quotes in
`docs/research/business/brave-feedback.md`. The comments were found by searching for these topics, so the counts show
what people discuss, not what made them switch. Ranked by mentions, with the tone.

| Rank | Selling point | Since | Comments (of 289) | Reviews (of 100) | What users say |
| --- | --- | --- | --- | --- | --- |
| 1 | Shields: ads and trackers blocked by default | 2016 beta | 67, mostly praise | 22, mean 4.1 stars | The reason most give; complaints are about ads that get through on iOS |
| 2 | Speed, memory and battery | Claimed since 2016; Memory Saver date UNVERIFIED | 41, mostly praise | 6, mean 5.0 | Brave's own test of 2026-09-02: 28% less memory, 10% less energy, 20% faster than Chrome, Edge and Firefox on one Mac mini (https://brave.com/blog/brave-outperforms-other-browsers/); its compare page still says "3x - 6x faster" and "33% less memory" (https://brave.com/compare/) |
| 3 | Brave Search, its own index | June 2021; own index April 2023 | 33, mixed | 1 | "own index" and no forced AI praised; results, images and local results criticised |
| 4 | Privacy in general (fingerprinting, HTTPS upgrades) | 2016 | 26, praise with some distrust | 11, mean 4.6 | |
| 5 | YouTube without ads | Part of Shields | 25, praise | 7, mean 4.1 | |
| 6 | The new tab counters: trackers and ads blocked, bandwidth saved, time saved | Method changed 2019-10-21 | Shared as screenshots ("What are your Brave Browser stats?", r/brave_browser, 2026, search result) | | Time saved was "the total number of ads and trackers blocked ... multiply that by 50 milliseconds" before Brave moved to a model (https://brave.com/blog/accurately-predicting-ad-blocker-savings/) |
| 7 | Leo, the AI assistant | 2023-11-02 | 24, mixed to negative | 4 ask to turn AI off, mean 3.3 | |
| 8 | VPN | iOS 2020, Android 2022, desktop 2023 | 9, mixed | | The 2023 install without consent is still cited |
| 9 | Tor windows | 2018 | 5, praise | | |
| 10 | Brave Rewards and BAT | 2017 to 2019 | 48, mostly complaint | | "crypto coin / brave-reward holding garbage" (HN, 2026-02-03) |

So the order users give is close to the owner's list, with two changes: the counters matter less than the blocking they
count, and Rewards is a cost to Brave's reputation more than a selling point.

### 0.3 What users love and hate

| Love | Hate |
| --- | --- |
| Ads and trackers gone without setup | "Bloat": Rewards, Wallet, VPN, Leo, News to turn off (35 comments); Brave now sells Brave Origin, a version without them |
| Feels faster and lighter than Chrome | Crypto in a browser, and tips collected in creators' names before they joined (2018) |
| An index that is not Google's or Bing's | The 2020 affiliate code added to binance.us typed in the address bar (Brave apologised: https://brave.com/blog/referral-codes-in-suggested-sites/) |
| YouTube without ads | VPN services installed on Windows without asking, found 2023-10-18 (https://www.ghacks.net/2023/10/18/brave-is-installing-vpn-services-without-user-consent/) |
| Tor in a private window | Tor windows leaked .onion names to DNS (2021-02-19) |
| | AI that cannot be turned off; Leo's answers |
| | Search: weaker results than Google for some, weak images and local results; Arabic laid out left to right and no Arabic interface (`docs/RESEARCH.md`, section 8.2) |
| | "Brave sells the index to AI": an unnamed crawler that follows Googlebot's rules, an index sold to AI companies, and suits from News Corp, The New York Times and three other papers in 2026 (https://llmpulse.ai/blog/brave-search-index-licensing/, secondary) |
| | The free API plan replaced by a $5 credit with a card in February 2026 (https://github.com/openclaw/openclaw/issues/16629) |

Brave keeps "Google fallback mixing", an opt-in that has the browser fetch Google's results when Brave's are thin
(https://search.brave.com/help/google-fallback). A "Gemini fallback" was not found on any page: UNVERIFIED.

### 0.4 Competitors and what each sells

| Product | What it sells to users | Own index? | How it earns |
| --- | --- | --- | --- |
| Brave | Shields, counters, VPN, Tor, Leo, Brave Search | Yes, about 40 billion pages (https://brave.com/blog/search-api-growth/) | Search ads, browser ads, Search API, subscriptions; 2025 revenue above $100M per the publishers' complaints (secondary) |
| DuckDuckGo | Browser with tracker blocking and the Fire button, App Tracking Protection on Android, Duck.ai | Results largely from Bing plus its own sources (`docs/RESEARCH.md`) | Contextual search ads, mostly through Microsoft (`docs/research/ADS.md`, PR #24); revenue "over $100 million" a year and about 100 million searches a day per secondary sources, UNVERIFIED |
| Opera, Opera GX | Free unlimited VPN with no account, ad blocker; GX: RAM and CPU limiters (https://www.opera.com/features/free-vpn , https://www.opera.com/gx) | No | Search deals and ads: $614.8M revenue in 2025; search was 33% of Q1 2025 (investor releases, search results) |
| Vivaldi | Configurable browser, built-in blocker | No | Search engine partner deals, none from Google (https://vivaldi.com/blog/vivaldi-business-model/, search result) |
| Firefox | Enhanced Tracking Protection with Total Cookie Protection on by default | No | Search royalties: $498.2M in 2024 (Mozilla's audited statements, search result) |
| Edge | Sleeping tabs (median memory 26% lower in Microsoft's early tests), efficiency mode | Bing (Microsoft's own) | Microsoft search and news advertising: $13.9B in fiscal 2025 (secondary) |
| Kagi with Orion | Paid search with no ads: 100 free searches, $5 for 300, $10 and $25 unlimited (https://kagi.com/pricing); Orion, a WebKit browser with zero telemetry | Partly; buys from others, Brave among them (logo on https://brave.com/search/api/) | Subscriptions; 77,182 members (kagi.com/stats, search result) |
| Startpage | Google's results without tracking; Anonymous View | No (Google) | Non-personalized ads from Google; majority owned by System1 since 2019 (secondary) |
| Ecosia | Trees from ad revenue; monthly financial reports | EUSP index with Qwant for part of French queries since 2025; the rest Bing and Google | Search ads from Bing and Google |
| Qwant | Search with an AI summary | EUSP (joint venture with Ecosia, announced November 2024) | Ads |
| Mojeek | Independent results, no tracking | Yes, past 9 billion pages (https://www.mojeek.com/about) | Mojeek Ads, its search API |

Two lessons for Saqr Tech: Brave and Mojeek are the two in this list that sell from an index they built (Google and
Microsoft aside), and every browser here earns mostly from search, either its own or a deal with an engine.

### 0.5 What this means for Saqr Tech

Nour is the engine; Sadim (`SaqrCorp/SadimBrowser`, planned) is the browser that gives it users, as the Brave browser
did for Brave Search. Nour cannot reach Brave's level by search quality alone: Brave had 25 million or more users
before it shipped search.

**What Sadim should ship first so Nour has users** `[CONFIRM]`, a Sadim decision; copy this list to the Sadim
repository's plan (`SaqrCorp/SadimBrowser` `docs/ROADMAP.md`), which this task could not read or change:

1. **Blocking on by default**: ads and trackers, with open filter lists and an open blocking engine whose licences are
   checked before use (UNVERIFIED which ones today). One switch per site, shown plainly.
2. **An honest counters page**: trackers and ads blocked (an exact count), data saved (the bytes of the blocked
   requests that were measured, and an estimate for the rest, with the method linked), time saved only with a stated
   method or not at all. Memory and battery savings appear only as a published benchmark with its machine, date and
   method, never as a number per user. Brave's own early figure was a fixed 50 ms per blocked item, which it later
   replaced; Sadim starts with the measured version.
3. **Nour as the default engine, with a choice screen** on first run, and Nour's suggestions only when the user allows
   them (`docs/ARCHITECTURE.md`, section 7).
4. **Arabic done properly**: the interface, settings and privacy text written in Arabic and English, right to left
   everywhere, Arabic results laid out right to left (Brave Search does not:
   https://community.brave.app/t/603367).
5. **Memory saving that is measured**: inactive tabs put to sleep (Chromium already has Memory Saver; Edge reports 26%
   lower median memory), published with a benchmark against Chrome and Edge on one named machine.
6. **YouTube and video ad blocking** follows from item 1; whether to promise it by name is a legal question
   `[CONFIRM]`.

**Brave's mistakes to avoid** (each is in section 0.3): no crypto or token in the browser; never rewrite or complete a
typed address with an affiliate code; install nothing (VPN, services, extensions) without asking; never collect money
in someone's name before they agree; AI off until the user asks for it, with a switch that stays off (also
`docs/RESEARCH.md`, section 8.2); every extra feature off by default, so there is nothing to "debloat"; a named crawler
(NourBot already is) that honours robots.txt; sell only content Nour is licensed to resell (section 1.6).

**Where Saqr Tech can do better than Brave for Arabic speakers and the region**:

| Area | Brave today | Nour and Sadim |
| --- | --- | --- |
| Arabic search quality | No Arabic interface; Arabic results laid out left to right (community posts, 2025 and 2026) | Arabic folding, stemming and dialects in the index (`packages/text`); a published Arabic test set (`eval/`) |
| Arabic news | Not measured | Arabic and regional news every 15 minutes (`ingest/`), once licences allow (section 1.6) |
| Privacy text | In English; an Arabic version was not checked (UNVERIFIED) | Written natively in Arabic and English, the same length and detail |
| Prices | US dollars, card required for the API | Egyptian pounds through Paymob (already in Wasl: `docs/MONETIZATION.md` there), dollars elsewhere |
| Regional features | None | Hijri dates, prayer times, Arabic-Indic digits: off by default, one Regional section (owner's decision of 2026-12-11) |
| Arabic share of the web | | Arabic is 0.6% of Common Crawl's pages (https://www.voctos.com/research/ai-search-optimization-middle-east/) and 0.9% of websites (https://w3techs.com/technologies/overview/content_language, December 2026): a small index can cover a large share of it |

## 1. An Arabic search and news API for AI builders

### 1.1 What it returns

`/api/v1/search` exists today (`docs/ARCHITECTURE.md`, section 7). The paid API adds fields for builders, no new
index:

| Field | Today | For builders |
| --- | --- | --- |
| `title`, `url`, `site`, `date`, `lang` | Yes | Same |
| `snippet` | Plain text, at most 300 characters | Same, cleaned of markup; the 600-character Wikipedia lead with `context=1` |
| `attribution` | "Wikipedia, CC BY-SA 4.0" on Wikipedia results | On every result: the source's name and licence, or `null` when the source gives none |
| `licence` | No | `cc-by-sa-4.0`, `cc0`, `cc-by-4.0`, `cc-by-nd-4.0`, `public-domain-us`, `licensed`, so a builder can filter |
| `citation` | No | A ready line: title, site, date, link |
| `also_from` | Yes | Same |
| `summary` | No | Optional, `summary=1`: two or three sentences picked from the stored snippets of the top results (extractive, no model) |
| News endpoint | `type=news` | `GET /api/v1/news?q=&lang=&recent=day`: the same fields, newest first |

```json
{
  "title": "...",
  "url": "https://ar.wikipedia.org/wiki/...",
  "snippet": "...",
  "lang": "ar",
  "date": "2026-12-01",
  "licence": "cc-by-sa-4.0",
  "attribution": "Wikipedia, CC BY-SA 4.0",
  "citation": "... · ar.wikipedia.org · 2026-12-01 · https://ar.wikipedia.org/wiki/..."
}
```

Nour never calls a chat model (`docs/ARCHITECTURE.md`, section 1), so there is no "answers" plan like Brave's; a
builder brings its own model, and Saqr Tech's answers stay in Wasl.

### 1.2 The market (prices read 2026-12-11)

| API | Price per 1,000 calls | Free tier | Rate limit | Storage and resale | Source |
| --- | --- | --- | --- | --- | --- |
| Brave Search (web, LLM Context, news) | $5 | $5 credit a month (about 1,000 calls), card required | 50 a second | "transient storage" only; no resale; storage and training need a custom plan | https://api-dashboard.search.brave.com/documentation/pricing , https://api-dashboard.search.brave.com/terms-of-service |
| Brave Answers | $4 plus $5 per million tokens in and out | $5 credit | 2 a second | as above | same |
| Perplexity Search API | $5 ($1 for Fast) | UNVERIFIED | UNVERIFIED | UNVERIFIED | https://docs.perplexity.ai/docs/getting-started/pricing |
| Exa | $4 Lite, $7 Auto, $12 Deep | $10 a month plus $10 once, no card (about 2,500 Lite) | 10 a second free | UNVERIFIED | https://exa.ai/pricing |
| Tavily | $8 for 1,000 basic searches pay as you go ($0.008 a credit; an advanced search is 2 credits) | 1,000 credits a month, no card | UNVERIFIED | Internal business use; no resale | https://docs.tavily.com/documentation/api-credits , https://www.tavily.com/terms |
| You.com | $5 | 100 a day through its MCP server | UNVERIFIED | UNVERIFIED | https://you.com/pricing/web-search-apis |
| Linkup | $5 to $6 | 4,000 queries | UNVERIFIED | UNVERIFIED | https://www.linkup.so/pricing |
| SerpApi (Google's pages) | $25 to $10 by plan | 250 a month | UNVERIFIED | Scraped results; "U.S. Legal Shield" offered | https://serpapi.com/pricing |
| Jina Reader | Free with limits, then tokens | 20 a minute without a key, 500 with a free key | as stated | UNVERIFIED | https://jina.ai/reader/ |

Brave's API page says "Up to $20 in free calls every month" (https://brave.com/search/api/), which reads as $5 for each
of four products (Search, Answers, Autosuggest, Spellcheck); the pricing page gives $5 per plan.

### 1.3 Proposed price and free tier `[CONFIRM]`

| | Nour | Brave Search |
| --- | --- | --- |
| Price | **$2 per 1,000 calls**, search and news alike; EGP 100 per 1,000 in Egypt at Wasl's rate of EGP 50 to the dollar (`docs/BUSINESS_PLAN.md` in Wasl, `[CONFIRM]` monthly) | $5 per 1,000 |
| Free | **2,000 calls a month, no card**, 1 call a second | $5 credit (about 1,000 calls), card required |
| Paid rate limit | 20 calls a second | 50 a second |
| Billing | Prepaid packs (10,000 calls for $20), Paymob in Egypt as Wasl does, card elsewhere | Prepaid credits |
| Storage | Cache up to 24 hours; Wikipedia and Wikidata text may be kept under their licences; no training on news snippets | Transient only, more by contract |

Why this price:

- **The index is small.** Nour answers from 200,000 Arabic Wikipedia articles and a few dozen feeds; Brave sells about 40
  billion pages. A builder adds Nour beside a general API for Arabic queries; it does not replace one. Below every
  general search API listed except Perplexity Fast, so trying it costs little.
- **Cost is not the floor.** On Workers Paid the API costs about $0.0006 per 1,000 calls at 1,000,000 calls a day
  (section 1.5). The price pays for the licences (BBC's metadata licence may cost a fee: section 1.6), the judges and
  support.
- **The free tier beats Brave's with no card** (2,000 calls against about 1,000 with a card), the complaint developers
  made when Brave dropped its free plan in February 2026. It is capped in total, so free use stays under 20% of the
  daily budget.
- **A higher tier later.** Once `web-ar` and English leads are live and the quality bar below holds, $3 to $4 per 1,000
  becomes defensible against Exa Lite ($4) and Brave ($5).

### 1.4 The quality bar before selling

| Measure | Now (2026-12-11) | Target before the first paid key | How it is measured |
| --- | --- | --- | --- |
| Relevance, Arabic | nDCG@10 0.474, MRR@10 0.815 on 37 queries; Google 0.539 and 0.739, Bing 0.407 and 0.490 (`eval/results/2026-12-11-world.md`, PR #39) | nDCG@10 at least Google's on the same queries, MRR@10 at least 0.80 | `node eval/src/cli.ts score`, pooled judging |
| Relevance, English | nDCG@10 0.226 (0.025 with the 20,000-article English sample); Google 0.529, Bing 0.671 | Not sold until 0.45 or more | same |
| Judges | One ([code]smith), 2,673 pages | Two people grade a pooled sample of about 200 pages (100 Arabic, 100 English); agreement (Cohen's weighted kappa) 0.6 or more `[CONFIRM]` | `eval/` judge agreement, already in `metrics.ts` |
| Index | 200,000 Arabic Wikipedia articles; 27 feeds (37 with PR #33); no `web-ar` | `web-ar` live (v0.1.5, 500,000 pages) | `docs/ROADMAP.md` |
| Uptime | Not deployed | 99.9% a month (43 minutes down), three months in a row; Brave claims 99.99% | An outside probe of `/api/v1/health` every 5 minutes, as Wasl's status page does (`STATUS_CRON` in Wasl) |
| Latency | Server `took_ms` p95 4 ms locally; CPU per search p50 3.97 ms, p95 7.83 ms on a new isolate (`eval/results/2026-12-11-quiet-perf.md`) | Server p95 under 300 ms (`docs/VISION.md`); end to end from Cairo and Riyadh p95 under 800 ms `[CONFIRM]` | `node eval/src/cli.ts latency` against the deployed Worker |
| News freshness | Not measured deployed | Median age of the newest result for 20 news queries under 1 hour (`docs/VISION.md`) | eval run every day |
| Status page | None | Public, with incidents in Arabic and English | Wasl's status page pattern |
| Licences | 10 of 37 feeds cleared | Only cleared sources in paid answers | `docs/research/business/news-terms.md` |

### 1.5 What it costs on Cloudflare

Inputs, each measured or sourced:

| Input | Value | Source |
| --- | --- | --- |
| CPU per call | 4 ms planning figure (new isolate p50 3.97 ms, p95 7.83 ms; kept files p50 1.50 ms) | `eval/results/2026-12-11-quiet-perf.md` |
| D1 rows read per call | 1,000, an estimate: never measured. Local D1 (`wrangler d1 execute --local --json`) does not report `rows_read`; tried on 2026-12-11 | `docs/ARCHITECTURE.md`, section 10 |
| Wikipedia shards | Static assets: requests free and unlimited | https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ |
| R2 reads per call (English and `web-ar` shards, later) | 36 on average, up to 43, with no cache hit | `docs/research/LANGUAGES.md` (PR #31), measured in PR #21 |
| Egress | None charged | https://developers.cloudflare.com/r2/pricing/ |

**Workers Free first.** At 70% (the warning line) the first limit Nour reaches is D1's 5 million rows read a day:
3,500 calls a day at 1,000 rows each (and every page search reads D1 too). Workers' 100,000 requests a day come later,
at about 70,000. So the free plan carries a private beta, not a paid API. If one call reads 300 rows, the wall moves to
about 11,700 calls a day; measuring `rows_read` on Cloudflare is the first job after the account exists.

**Workers Paid ($5 a month, all usage monthly).** Prices from the Workers, D1, R2 and Vectorize pricing pages
(read 2026-12-11).

| | 10,000 calls a day | 100,000 a day | 1,000,000 a day |
| --- | --- | --- | --- |
| Calls a month (30 days) | 300,000 | 3,000,000 | 30,000,000 |
| Base | $5.00 | $5.00 | $5.00 |
| Requests: 10M included, then $0.30 per million | $0 | $0 | (30M - 10M) × $0.30 = $6.00 |
| CPU at 4 ms: 30M ms included, then $0.02 per million ms | 1.2M ms: $0 | 12M ms: $0 | (120M - 30M) × $0.02 = $1.80 (at 8 ms: $4.20) |
| D1 reads at 1,000 rows: 25B included, then $0.001 per million | 0.3B: $0 | 3B: $0 | (30B - 25B) × $0.001 = $5.00 |
| D1 writes, Queues (news ingest: about 600,000 rows and 121,000 operations a month) | $0 | $0 | $0 |
| **Total, today's stack** | **$5.00** | **$5.00** | **$17.80** |
| Add: R2 reads at 36 a call, 10M included, then $0.36 per million, no cache hit | 10.8M: $0.29 | 108M: $35.28 | 1,080M: $385.20 |
| Same at a 50% cache hit | $0 | $15.84 | $190.80 |
| Same at a 90% cache hit | $0 | $0.29 | $35.28 |
| Add: Vectorize on every call, 256 dimensions, 19,000 stored | $0.32 | $7.23 | $76.35 |
| Cost per 1,000 calls, today's stack | $0.017 | $0.0017 | $0.0006 |

Notes: the Cache API (on a custom domain) saves CPU and R2 reads, not requests: "requests served from the Worker's
cache are billed at the same per-request rate" (https://developers.cloudflare.com/workers/platform/pricing/). R2
storage stays under the 10 GB-month free (about 0.6 GB for English and `web-ar`); its price rises to $0.0185 per
GB-month from 2027-01-01. Pages, pictures and Wasl's calls add requests on top of the API's.

Revenue beside cost, at the proposed $2 per 1,000 and every call paid: $600 a month at 10,000 calls a day, $6,000 at
100,000, $60,000 at 1,000,000 (arithmetic, before Paymob's 2.75% + EGP 3 and VAT on the fee in Egypt).

### 1.6 What content may be resold

| Source | Licence | May Nour resell it? | What it obliges |
| --- | --- | --- | --- |
| Wikipedia text (leads, how-to excerpts) | CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) | Yes, "for any purpose, even commercially" | Attribution (title, link, licence) on every result, which the API already sends; share-alike: a customer that adapts the text (an extract it rewrites, a summary built from it) must release that adaptation under CC BY-SA too. Nour's API terms must say so, and Nour cannot forbid the customer from passing the text on under the same licence `[CONFIRM]` with a lawyer |
| Wikidata facts | CC0 for structured data (https://www.wikidata.org/wiki/Wikidata:Copyright) | Yes | None; credit recommended |
| Commons pictures | Each file's own licence; Wikimedia gives no warranty (https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) | Only files whose licence allows commercial use, with author and licence per picture; the API returns Nour's `/img/` path, not the file | Per file |
| News feeds | Each outlet's terms | 10 of 37 feeds today, all English (The Conversation ×6, Global Voices, Mongabay, NASA, European Commission); 5 to ask (BBC Arabic, DW, Hespress, An-Nahar, Middle East Eye); 11 no; 10 UNVERIFIED; 1 out (`docs/research/business/news-terms.md`) | Credit and link; CC BY-ND allows extracts but no changes, so the 300-character cut ends with an ellipsis and links the article |
| `web-ar` snippets from Common Crawl | Common Crawl's terms: its crawled content "may be subject to separate terms of use ... from the owners" (https://commoncrawl.org/terms-of-use); its terms recommend legal advice before commercial use (`docs/RESEARCH.md`) | Not until a lawyer has read them `[CONFIRM]` | Each site's copyright still applies; no personal data |

Every row marked Yes is still `[CONFIRM]` with a lawyer, together with Egyptian and Gulf law on snippets
(`docs/ROADMAP.md`, "Public launch criteria"). The first paid keys carry only Wikipedia, Wikidata and the ten cleared
English feeds; Arabic news joins as each agreement is signed (DW's partner feed is free; the BBC's metadata licence may
cost a fee).

## 2. Query-matched search ads, no personal data, one per page

### 2.1 The rule already decided

PR #24 (`.agents/memory/sponsored-results.md` on `origin/iiGreenFOXYT/sponsors`): an ad is chosen on the server from
the query's words, the country Cloudflare reports (never stored) and the page's language; at most one a page, labelled
«إعلان» and "Sponsored", with "Why this ad"; counted only as impressions and clicks per campaign per day; no ad
network, pixel or third-party script; clicks through Nour's own `/ad/c/<id>`; off (`SPONSORS = "off"`) until a real
paid campaign exists. Sections 2.2 to 2.4 ask who could fill that slot and when.

### 2.2 Who sells such ads, and whether they fit

| Source | Minimum to join | Serves Egypt and the Gulf? | Takes a new independent engine? | Needs personal data or a third party? | Fit |
| --- | --- | --- | --- | --- | --- |
| Direct sponsors sold by Saqr Tech (Wasl's Spotlight model) | None but a buyer | Yes | Yes | No | **Yes: the plan** |
| Google AdSense for Search, Custom Search Ads | Google's approval; then more than 20 search ad impressions in two of six months to keep it (https://support.google.com/adsense/answer/9879) | Yes | By approval, UNVERIFIED for an engine with its own index | Google's script on the page and the reader's address to Google | No |
| Programmable Search Engine with ads | AdSense account | Yes | It shows Google's results, not Nour's (https://support.google.com/programmable-search/answer/13315956) | Google's script | No |
| Microsoft Advertising search syndication (as DuckDuckGo) | By agreement; no public threshold found (UNVERIFIED) | Advertisers in Egypt, Saudi Arabia, the UAE and other Gulf states since 2022 (Microsoft blog, search result) | UNVERIFIED | "Microsoft Advertising will use your full IP address and user-agent string" on a click (DuckDuckGo, in `docs/research/ADS.md`) | No under the current rule `[CONFIRM]` |
| Yahoo (search and the Media.net contextual network) | By agreement, UNVERIFIED | UNVERIFIED | UNVERIFIED | Third party | No |
| Brave Ads | Advertiser side: $500 a month self-serve minimum (https://brave.com/blog/self-serve-ads/); Search Ads only in the US, Canada, UK, France, Germany | No publisher programme found (UNVERIFIED) | No | | No |
| EthicalAds | 50,000 pageviews a month, developer sites; about $2.50 per 1,000 pageviews (https://www.ethicalads.io/publishers/faq/) | Global advertisers | Developer sites only | No tracking | No (audience) |
| Carbon Ads | 10,000 pageviews a month, developer and design sites (https://www.carbonads.net/join) | Global | Same | | No (audience) |
| Amazon.ae Associates | A qualifying site; commission per purchase (https://affiliate-program.amazon.ae/) | UAE, Saudi Arabia, Egypt | Yes | Amazon sees the click | In the ad slot only `[CONFIRM]` |
| noon affiliates | Email and phone; up to 10% (https://affiliates.noon.com/en, search result) | UAE, Saudi Arabia, Egypt | Yes | noon sees the click | In the ad slot only `[CONFIRM]` |
| Jumia Egypt affiliates | Pay per sale (https://www.jumia.com.eg/sp-jumia-affiliate/) | Egypt | Yes | Jumia sees the click | In the ad slot only `[CONFIRM]` |
| Admitad, ArabClicks | Publisher sign-up; links and coupon codes (https://www.arabclicks.com/support/affiliate-marketing/) | Saudi, UAE, Egypt (Admitad's store pages); GCC and MENA (ArabClicks) | Yes | Network sees the click | In the ad slot only `[CONFIRM]` |

Affiliate offers are the closest fit that needs no traffic minimum, but an affiliate link inside the results is Brave's
2020 mistake. They may appear only in the one labelled ad slot, matched to the query, with "Why this ad", and never by
rewriting a result's link `[CONFIRM]`.

### 2.3 When advertisers become reachable (estimate)

A direct sponsor needs enough clicks to judge the money. Brave's own floor for small advertisers is $500 a month. The
arithmetic at the middle assumptions of section 2.4 (an ad on 10% of searches, 4.2% click rate, $0.40 a click):

- $500 ÷ $0.40 = 1,250 clicks a month;
- 1,250 ÷ 4.2% = about 29,800 ad impressions;
- 29,800 ÷ 10% = about 298,000 searches a month, **about 70,000 searches a week** (10,000 a day).

At the low assumptions (4% of searches, 2%, $0.20) the same sponsor needs about 3.1 million searches a month; at the
high ones (18%, 6.64%, $0.77) about 54,000. A flat sponsorship at EthicalAds' $2.50 per 1,000 views would need 200,000
ad views a month. For comparison, the networks' own minimums are 10,000 (Carbon) and 50,000 (EthicalAds) pageviews a
month, and Brave's managed Search Ads require "a minimum threshold of eligible ad impressions" it does not publish
(https://brave.com/blog/brave-search-ads-launch/).

So: about 70,000 searches a week before selling a direct campaign, which is also past the free plan's wall (about
24,500 searches a week, section 1.5).

### 2.4 Revenue per 1,000 searches

Benchmarks (each an estimate from the figures named):

| Engine | Revenue per 1,000 searches | How |
| --- | --- | --- |
| Google | About $45 | Google Search & other revenue $224.5B in 2025 (Alphabet 10-K, search result) ÷ "more than 5 trillion" searches a year (Google, 2025, search result). "Search & other" includes more than search ads |
| DuckDuckGo | About $2.70 | Over $100M a year ÷ about 100M searches a day (secondary sources, UNVERIFIED) |
| Brave Search | About 1.7 ad clicks per 1,000 searches; revenue per click not public | 2.2M ad clicks ÷ 1.3B searches in January 2025, with 4% of queries carrying an ad (Digiday, 2025-04-02) |
| Microsoft | Not computable | $13.9B search and news advertising in fiscal 2025 (secondary); query counts not published |

Click prices in the region: WordStream (updated 2025-09-29) puts the US at $1 to $2 a click on the search network, Egypt
65% lower, Saudi Arabia 60% lower, Kuwait 64%, Oman 61%, Qatar 81% and Bahrain 90% lower, and the UAE 8% higher
(https://www.wordstream.com/blog/average-cost-per-click). Semrush figures for 2026-11-17: a median of about $5 over 26
UAE searches and about $0.77 over 16 Saudi searches, mostly in Arabic
(https://digital-rocket.io/blog/performance-marketing-benchmarks-mena-2026.html). Egypt "indicatively" $0.20 to $0.60
(Entasher, search result). Google's average search click rate is 6.64% (WordStream 2026 benchmarks).

Nour, one ad a page, contextual, no tracking (estimate: share of searches with an ad × click rate × price per click ×
1,000):

| Case | Searches with an ad | Click rate | Price per click | Revenue per 1,000 searches |
| --- | --- | --- | --- | --- |
| Low | 4% (Brave's monetized share) | 2% | $0.20 (Egypt, low) | **$0.16** |
| Middle | 10% | 4.2% (Brave's implied rate: 2.2M ÷ 4% of 1.29B) | $0.40 (Egypt, middle) | **$1.70** |
| High | 18% (Brave's estimate for Google) | 6.64% (Google's average) | $0.77 (Saudi median) | **$9.20** |

Direct-sold sponsors are priced by agreement, so these are guides for the asking price, not forecasts.

## 3. Milestones from today to paying customers and reachable advertisers

Weekly searches are targets to plan against, not forecasts. Costs from section 1.5; revenue from sections 1.3 and 2.4.
Each milestone ties to `docs/ROADMAP.md`.

| Milestone | Weekly searches | Index | Eval | Uptime | Cost a month | Revenue a month | Team | Free-limit wall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Today** (2026-12-11): Planning status, nothing deployed, PRs #21 to #39 open | 0 | 200,000 Arabic Wikipedia articles; 27 feeds (37 with PR #33); no `web-ar` | ar nDCG@10 0.474, MRR@10 0.815; en 0.226 and 0.541 (90 queries); Google 0.539 and 0.529; one judge | None | $0 | $0 | Owner, agents | None |
| **v0.1** deployed on Nour's own account | 1,000 to 5,000 | The same; about 60,000 stories kept 30 days (2,000 a day, estimate) | Baseline published; two judges on 200 pooled pages, agreement measured | Probe from day one; 99.5% | $0 (Workers Free) | $0 | Owner; two judges about 10 hours each once | Under 10% of each limit; measure `rows_read` |
| **v0.1.5** `web-ar` | 5,000 to 20,000 | Plus 500,000 Arabic web pages in R2 | Arabic 0.50 or more; web queries graded | 99.5% | $0 (R2 free tier) | $0 | Plus a lawyer, once (snippets, feeds, Common Crawl) | D1 reads pass 70% near 24,500 a week (estimate) |
| **v0.2** Wasl and Sadim use Nour | 25,000 to 100,000 (Wasl's searches included) | The same, plus licensed feeds (DW, BBC) | Arabic at Google's 0.539; English measured | 99.9% | $5 (Workers Paid) | $0; 3 to 5 builders on free keys | Owner, one engineer part time | Workers Paid from here |
| **v0.3** answers and vectors; **paid API opens** when the bar in 1.4 holds | 100,000 to 300,000 | Plus news vectors | Two judges; freshness under 1 hour | 99.9% three months running | $5 to $15 | API: 5 customers at 100,000 calls a month = $1,000 (estimate) | Plus support, a few hours a week | None on Paid |
| **v0.4** curated sites, English; **first direct sponsor** | 300,000 to 700,000 | Plus curated sites; 200,000 English leads in R2 | English 0.45 or more | 99.9% | $5 to $40 (R2 reads: 36 a search, 0% to 50% cache) | Ads at 500,000 a week: $350 / $3,700 / $20,000 (low, middle, high); API as above or more | Plus ad sales (owner) | None on Paid |
| **v0.5 and v0.6** published results; Brave fallback | 1,000,000 or more | Wider `web-ar` | Published research note | 99.9% | About $20 to $60 at 1M calls a day, plus Brave calls past its $5 credit at $5 per 1,000 | API and ads | Owner, two engineers, judges | None on Paid |

The end point the owner asked for falls at v0.3 and v0.4: paying API customers once the quality bar holds, and a direct
sponsor once Nour passes about 70,000 searches a week. Neither depends on Workers Free: the free plan ends near 24,500
searches a week (estimate), before either.

## [CONFIRM] items, with recommendations

| Item | Recommendation |
| --- | --- |
| API price and free tier | $2 per 1,000 calls, 2,000 free a month with no card, EGP 100 per 1,000 in Egypt; revisit at $3 to $4 once `web-ar` and English pass the bar |
| Sadim's first features (section 0.5) | Approve the six items and the list of mistakes; copy them to `SaqrCorp/SadimBrowser` `docs/ROADMAP.md` |
| YouTube ad blocking named in Sadim's copy | Ask a lawyer first; ship blocking without naming sites until then |
| Licences for Arabic news | Ask DW for its free partner feed and the BBC for its metadata licence before anything else; drop feeds marked No from the paid API |
| Share-alike passed to API customers | A lawyer writes the API terms' Wikipedia clause before the first paid key |
| `web-ar` in the paid API | Not before the lawyer has read Common Crawl's terms and the snippet question |
| Microsoft or Google ads | Keep the rule of PR #24: no network on the page or the click |
| Affiliate offers | Allow them only in the one labelled ad slot, never in results |
| Uptime and latency targets | 99.9% a month; server p95 under 300 ms; end to end p95 under 800 ms from Cairo and Riyadh |
| Judge agreement target | Weighted kappa 0.6 or more on 200 pooled pages before publishing any number |
| Second judge | Hire or ask one Arabic and English reader for about 10 hours a quarter |

## Sources

`docs/research/business/sources.md` lists every page with its URL, what it gave, and whether it was opened or only seen
as a search result. Brave's feedback and incidents: `docs/research/business/brave-feedback.md`. Each feed's terms:
`docs/research/business/news-terms.md`.
