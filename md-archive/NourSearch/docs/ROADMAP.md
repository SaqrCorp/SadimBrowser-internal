# Nour: roadmap

Status: **proposal** (2026-12-09). No dates are promised: each milestone ends with a demo that can be recorded and a
dated deploy, and the next starts after it. Limits and prices are from `docs/RESEARCH.md` (checked 2026-12-08 and
2026-12-09). Sadim's milestones are in `SaqrCorp/SadimBrowser` `docs/ROADMAP.md`; the two meet at Nour v0.2 and
Sadim v0.2.

Every milestone costs $0, except CI minutes past the free month (v0.1.5). "Free" names the free tier used and its
limit; "Later" names the first cost.

## v0.0: plan (this change)

- **Result:** `docs/VISION.md`, `RESEARCH.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `DESIGN.md`; `AGENTS.md` filled.
- **Decisions (2026-12-09):** Nour on its own Cloudflare account (briefly replaced by Wasl's account kimo on 2026-12-11,
  then restored the same day, `docs/ARCHITECTURE.md` section 1); v0.1 is Arabic Wikipedia plus about 30 news feeds; off the
  website until a v0.1 demo exists. Still open: the licence and query logging.

## v0.1: Arabic news and Wikipedia search

- **Demo:** on the search page in Arabic, "سعر الذهب اليوم" shows headlines from the last hours with their outlet and
  time; "الأهرامات" and "اهرامات الجيزه" both put the Arabic Wikipedia article first; "pyramids of giza" in the
  English interface returns the same article with a language label; the JSON API returns the same results; the test
  set report is in `eval/`.
- **Scope:** `packages/text/` with the parity test against Wasl's folds; the builder and 200,000 `wiki-ar` articles in
  static shards (spike: deploy size and CPU per query first); the Cron Worker, queue and D1 news index over about 30
  feeds (32 since 2026-12-13, when four feeds whose terms forbid Nour's use were dropped after the December audit:
  `sources/feeds.json`, `notIncluded`); the server-rendered page in English and Arabic; `/api/v1/search` and `/api/v1/health`; the eval set (200
  Arabic, 100 English queries, graded by two people) and its first numbers.
- **Free:** Workers Free (100,000 requests a day, 10 ms CPU), static assets (free), D1 (500 MB, 100,000 rows written
  a day), Queues (10,000 operations a day), one Cron Trigger of five, Blacksmith CI (3,000 minutes a month).
- **Later:** none.
- **Risks:** 10 ms CPU per query with JSON shards; static asset size limit per Worker (UNVERIFIED); feeds that block
  `CF-Worker` traffic or change their address; Wikimedia's dump paths change by January 2027.

- **Website:** once this demo is recorded, Nour may be listed on the Saqr Tech website with its status label
  (decided 2026-12-09).

## v0.1.5: Arabic web index from Common Crawl

Decided by the owner on 2026-12-10 as the next milestone after v0.1. Plan: `docs/ARCHITECTURE.md` section 13; sources
and the first spike: `docs/RESEARCH.md`; decision: `.agents/memory/common-crawl-index.md`.

- **Demo:** «استخراج جواز سفر مصري», «وصفة الكشري» and «تنسيق الجامعات 2026», which neither Wikipedia nor the news
  feeds answer, return Arabic web pages from well-linked sites, each with its site and "Crawled November 2026"; the
  same pages come back from `/api/v1/search?type=web`; the eval report shows the web queries against Brave and
  DuckDuckGo.
- **Spike 1 (done, 2026-12-10):** 81 of the 300 URL Index files of CC-MAIN-2026-47 read in full: 0.79% of pages Arabic
  first (Common Crawl: 0.6771%, about 14.9 million pages), 38.5 KB a compressed record, the top 10,000 of 75,988
  hosts hold 84% of Arabic pages, UT1's adult list matches only 0.33%. Sixteen parallel readers were blocked by
  Common Crawl's CDN within a minute. `docs/RESEARCH.md`, "Spike".
- **Spike 2 (first step):** measure, at four requests at a time: the whole URL Index scan (bytes, minutes), the host
  graph's ranks file (bytes), 1,000 WARC records by byte range (records a second, any 4xx or 5xx, that a range
  decompresses alone), title and summary extraction on them, the share of adult and spam titles among the top 500
  hosts, and the share of pages whose `content_digest` is unchanged from CC-MAIN-2026-43 (the monthly refresh cost).
  Each number goes in `docs/RESEARCH.md` before the full build.
- **Scope:** `webindex/` (selection, fetch with checkpoints, extraction, shards; Node 24, no new dependency unless the
  spike shows one is needed, then with a line in `docs/DEPENDENCIES.md`); `sources/web-blocked.json` with a reason per
  entry; the `web-ar` shards in R2 and the Worker's reader; `type=web` on the API; the result line with the crawl
  month; `eval/web-queries.json` graded and run against Brave and DuckDuckGo for relevance and p50 and p95 latency.
- **Size:** 500,000 pages at first (about 380 MB of shards, about 19 GB of WARC records fetched once, then only new
  and changed pages each month).
- **Free:** Common Crawl (free access); R2 (10 GB-month, 1M Class A and 10M Class B operations a month); a free Colab
  CPU runtime, or Blacksmith CI (3,000 minutes a month; the first build is about 840 minutes at 10 records a second).
- **Later:** R2 past 10 GB at $0.015 per GB-month; CI minutes past the free month (December 2026's are already used).
- **Measured against the leader:** for each web query, nDCG@10 and "a good result in the top 3" from two judges, and
  p50 and p95 latency, for Nour, Brave and DuckDuckGo on the same queries (`eval/`). Brave needs `BRAVE_API_KEY`.
- **Risks:** Common Crawl's rate limits (measured: blocked at 16 readers) make the first fetch slow; the safe rate is
  unmeasured. Common Crawl's terms recommend legal advice before commercial use: no public listing of `web-ar` before
  a lawyer has read them with the snippet review below. Arabic adult and spam sites that UT1 misses (a reviewed block
  list and a title check). CPU per search with a second shard set (target p95 under 6 ms of 10 ms). Whether R2 needs a
  payment method on the free plan (UNVERIFIED).

## v0.2: Wasl searches Nour; Sadim uses Nour

- **Demo:** in Wasl, ask «إيه آخر أخبار مترو القاهرة؟»; the step card shows the search ran on Nour, the answer cites
  Nour's news results with their dates. Ask something Nour does not cover; Wasl falls through to its other engines.
  In Sadim, type in the address bar and land on Nour.
- **Scope:** in `SaqrCorp/Wasl`: the `NOUR` engine in `freeSearch.ts` behind `NOUR_SEARCH_URL`, `parseNour`, the
  `nourApiKey` secret, docs and privacy policy updated; in Nour: the API key, per-address limits, `covered: false`.
  Ask Wasl links to Wasl with the query.
- **Free:** as v0.1; Wasl's calls count in Nour's 100,000 requests a day.
- **Later:** none.
- **Risks:** ranking that is
  worse than Bing for some queries (the `relevant` check and the fall-through limit the damage; the share of Wasl
  searches answered by Nour is measured).

## v0.3: answers with sources, and meaning search

- **Demo:** search «هل رفع البنك المركزي الفائدة؟», press Ask Wasl; the answer streams beside the results with `[1]`
  and `[2]` pointing at two news results; Check this answer marks each claim. A long question with no shared words
  ("why did prices rise after the currency change") finds the right news through vectors.
- **Scope:** the answer on Nour's page, built 2026-12-11 and off until the owner sets the key (`worker/src/ask.ts`:
  Ask Wasl on request (the Wasl tab, a line on question-like queries, "?", follow-ups in Nour) through Wasl's
  existing `/api/v1/chat/completions`, not streamed, `docs/ARCHITECTURE.md` section 8); Wasl's proposed `POST /api/answer` (`[CONFIRM]` in Wasl) to stream it and add Check this answer; Vectorize index
  `nour-recent-256` with `embeddinggemma-2`; the embedding comparison on the test set (256 against 768 dimensions,
  `bge-m3`), published; RRF fusion.
- **Free:** Vectorize (5M stored, 30M queried dimensions a month), Workers AI (10,000 neurons a day), Wasl's
  allowances and Groq's free plan behind Wasl (30 RPM, 1,000 requests a day per model, shared).
- **Later:** if vector queries pass the free month, Workers Paid ($5 a month: 50M queried dimensions, then $0.01 per
  million).
- **Risks:** Vectorize free allowances are described inconsistently across Cloudflare's pages (`docs/RESEARCH.md`
  section 4); answers depend on Wasl's free model quota.

## v0.4: curated sites, English and dialects

- **Demo:** «عايز أقدّم في تنسيق الجامعات» finds the official coordination page from the curated list; "ezay a3mel
  passport" (Arabizi) finds the passport service page; an English question finds the English Wikipedia lead.
- **Scope:** sitemap crawler for `sources/sites.json` (one request a second per host, robots.txt, `NourBot` page);
  `wiki-en` leads for articles linked from `wiki-ar`; the dialect rewrite table and Arabizi candidates; `/api/v1/suggest`
  for Sadim (opt-in).
- **Free:** D1 storage (5 GB in 10 databases), R2 for builder snapshots (10 GB).
- **Later:** none.
- **Risks:** site owners who object (a removal address on the bot page); dialect rewrites that change meaning (each
  entry reviewed, measured on the test set).

### English Wikipedia coverage (proposal, 2026-12-10; prepared, R2 on, waiting for the first upload)

English is first-class (`docs/VISION.md`), and v0.1 does not meet that yet. On the local demo, 0% of the English
queries' top 10 was in English and no English query got an English first result, against 100% for Arabic
(`eval/results/2026-12-10-local.md`): English queries reach Arabic articles through their English titles, and the
English news feeds rarely match. English Wikipedia leads are the fix. They were not built in v0.1 because they do not
fit with margin:

| | Number | Source |
| --- | --- | --- |
| English CirrusSearch dump, 2026-12-06 | 69 files, 42.19 GB, against 10 files and 5.71 GB for Arabic | https://dumps.wikimedia.org/other/cirrussearch/ |
| Builder time | Arabic scanned in about 376 s on 8 cores, so English about 46 minutes (7.4 times the bytes) | `docs/SPIKE_WIKI.md` |
| Static asset files | 20,000 a version (https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/); Arabic uses 15,001, 75%, past the 70% warning line | `worker/public/wiki` build, `docs/RESEARCH.md` section 4 |
| English 200,000 articles as static assets | About 15,000 more files: does not fit | Same layout as Arabic |
| English 20,000 articles as static assets | About 2,000 more files, 85% of the limit: fits, without margin | 20k sample build: 1,971 files, 20.6 MB |
| English 200,000 articles in R2 | About 0.2 GB of the 10 GB-month free; reads at 3,000 searches a day and up to 14 files a search: about 1.26 million Class B a month, 12.6% of the 10 million free; the monthly upload about 15,000 Class A, 1.5% of the 1 million free. Measured on 2026-12-10: 13 to 43 files a search, so at most 39% of Class B at that rate with no cache hit; about 0.11 GB a build (`docs/DEPLOYMENT.md`, "R2 free-tier guards") | https://developers.cloudflare.com/r2/pricing/ |

Recommendation `[CONFIRM]`: English leads for the 158,958 Arabic articles that link to English, plus the most-read
English articles by `popularity_score`, about 200,000 in all, built by the same builder and served from R2 through
a binding, read the way the Worker reads static assets today. Whether R2's free tier needs a payment method on file is
UNVERIFIED; on 2026-12-10 the owner enabled R2 with a card on file, so Nour must stay inside the free tier. A cheaper first step that stays in static assets: pack the
Arabic `d/` files 40 to a file instead of 20, which frees about 5,000 files, then measure CPU per search again
against the 10 ms limit (`eval/results/2026-12-10-perf.md`).

**Prepared (2026-12-10), not deployed.** The recommendation is built: the builder's `--lang en` and `--keep-titles`
(the Arabic build's 158,954 English titles first, then the most read, 200,000 in all, no extras), the R2 layout
(`nour-wiki`, `wiki-en/<version>/` behind `wiki-en/current`), the Worker's `WIKI_EN` store and the routing (a query
with no Arabic letter reads English, any other Arabic), the Wiki build's `lang: en` with an `upload` job, and the
switch in the deploy (`docs/ARCHITECTURE.md`, sections 4 and 5; `docs/DEPLOYMENT.md`, "English Wikipedia in R2"). On a
local sample (one dump file of 69 plus ten fetched articles, in local R2), `pyramids of giza` answers from English
Wikipedia, and Latin-script searches cost p95 2.0 ms of CPU against 4.2 ms when they read the Arabic build
(`eval/results/2026-12-10-wiki-en.md`; a full build will cost about what an Arabic search does).

What remains, in order:

1. Done 2026-12-10 on the account first set up for Nour: R2 enabled (with a card on file) and the deploy token given
   R2 Edit. Nour deploys on that account again (2026-12-11), where the bucket list answers: check that the
   `production` token has R2 Edit first. Because a
   card is on file, the free-tier guards are built (`docs/DEPLOYMENT.md`, "R2 free-tier guards"): at most half of each
   R2 free limit planned, a warning at 70%, English back on the Arabic shards at 90% until the month changes.
2. Actions, Wiki build, Run workflow with `lang: en` (about an hour on the 8-vCPU runner): the release
   `wiki-en-<date>`, then the upload to R2 inside the guards.
3. The repository variable `WIKI_EN_ENABLED` = `true`, then a deploy: the binding goes in and Latin-script queries
   read English. From then on the English build also runs monthly.
4. Run the test set against the deployed Worker and record the English numbers, the CPU per search and the R2 reads
   per search on Cloudflare (`/api/v1/health`, `r2`).

## v0.5: a wider index and published results

- **Demo:** the test set report shows v0.1 against v0.5 numbers, published as a Saqr Tech research note with what did
  not work.
- **Scope:** per-site quality signals from `web-ar`'s monthly runs (v0.1.5; the job runs in CI or Colab, never on the
  owner's computer); sites it finds proposed for the curated list, each reviewed by a person; the research note.
- **Free:** Common Crawl (free access; terms recommend legal advice before commercial use), as in v0.1.5.
- **Later:** a larger index outgrows D1's 5 GB free storage: D1 at $0.75 per GB-month, or R2 shards.
- **Risks:** legal review of snippets and caching in Egypt and MENA (UNVERIFIED today) before Nour is public.

## v0.6: web results from Brave when Nour has none (decided 2026-12-10)

Owner decision of 2026-12-10: Nour builds its own index now and adds the Brave Search API later. This milestone is
that later step; nothing of it is built before v0.5 ships.

- **Demo:** a query Nour's index cannot answer (an empty list, or only partial any-word news) shows up to ten web
  results labelled "From Brave" and «من Brave», below anything Nour found.
- **Scope:** `BRAVE_API_KEY` as a secret of the search Worker; a call to `GET /res/v1/web/search` with `q`, `count`,
  `search_lang` and `country`
  (https://api-dashboard.search.brave.com/api-reference/web/search/get), only on a query with no relevant result of
  Nour's own; `BRAVE_DAILY_CAP`, 33 by default, counted in D1 per UTC day so a month stays inside the free credit; the
  API marks those results `collection: "web"` and `source: "brave"`; a 429 (`RATE_LIMITED` or `QUOTA_LIMITED`) shows
  Nour's own page as it is today.
- **Free:** Brave gives a $5 credit a month, about 1,000 searches at $5 per 1,000
  (https://api-dashboard.search.brave.com/documentation/pricing). 33 a day is about 1,000 a month. The cap stops
  calls for the day; a warning goes out once the month passes 700 calls, 70% of the credit, around day 22.
- **Later:** every search past the credit is $0.005; the owner raises the cap.
- **Measure:** `eval/` already times Nour, Brave and DuckDuckGo on the same queries (`node eval/src/cli.ts
  latency`); relevance against Brave needs Brave's pages judged too.
- **Risks:** Brave's terms on storing or caching results are UNVERIFIED; read them before building. Brave's index is
  40 billion pages or more (https://brave.com/search/api/), so a fallback that shows too often would make Nour a
  Brave front end; the cap and the "no result of our own" rule keep it a fallback.

## Public launch criteria

- The test set shows Nour ahead of its own earlier versions, with method and numbers published (`brand/SAQR_TECH.md`
  section 5: benchmarks only with method and numbers).
- A lawyer has reviewed snippet storage and the feed list. The four feeds the December audit found forbid Nour's use
  (`bbc-arabic`, `france24-ar`, `dw-arabic`, `aljazeera-en`) were dropped on 2026-12-13; the terms of 22 feeds are
  still unreviewed.
- `docs/DESIGN.md` passes in both languages.
- The website listing (from v0.1, with its status label) moves from "In development" to its launch status.
