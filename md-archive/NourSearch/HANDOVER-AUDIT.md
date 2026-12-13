# NourSearch handover audit

Audited at SaqrCorp/NourSearch `main` 499a501 (13 December 2026). Line numbers refer to that commit.
Updated the same day with the licence, the design zip, the web comparison, the Arabic Wiktionary and storage (#76, #77, #80).

## Summary for an engineer

**What it is.** Nour is Saqr Tech's search engine for Arabic and English: Arabic Wikipedia (English Wikipedia
optional, in R2), about 30 news feeds, a server-rendered results and home page that work without JavaScript, a JSON
API at `/api/v1` that Wasl's `web_search` calls, and "Ask Wasl" answers with citations written by a Workers AI model
when a reader asks.

**Stack.** TypeScript on Cloudflare Workers Free, npm 11 workspaces on Node 24: `packages/text` (Arabic folding,
stemming, morphology), `packages/wiki` (shard format and ranking), `packages/news` (D1 schema, FTS5 search), `builder`
(offline Wikipedia shard builder), `ingest` (Cron plus queue consumer for feeds), `worker` (search Worker), `landing`
(About page), `eval` (test set and measurement). Biome, `tsc`, Vitest. No runtime dependencies beyond the platform.

**How to run.** `npm ci`, then `wrangler dev` in `ingest/` (8788) and `worker/` (8787) sharing one local D1
(`--persist-to ../.wrangler/nour`); build a 30-article shard sample from the test fixtures. `npm run check` for lint,
types and tests. Details in the repo's `README.md` and `docs/DEVELOPMENT.md`.

**State.** Deployed on Nour's own Cloudflare account at `search.nourengine.workers.dev` (deploy workflow gated by
`DEPLOY_ENABLED`). English Wikipedia in R2 is built but off (`WIKI_EN_ENABLED`). Sponsored results, weather and
definition answers are built and off. The code is careful about untrusted input (linear parsers, byte caps, manual
redirects, signed waitlist API) and privacy (no query in logs, no third-party requests from pages). Tests are broad
(Vitest across workspaces with a `node:sqlite` D1 fake).

**Risks.**
- Relevance numbers rest on one agent judge (`eval/judgments/codesmith.jsonl`); no human judgments yet.
- Free-tier limits are the operating envelope; only R2 is self-metered. Workers requests, D1 rows and queue
  operations are watched by hand in the dashboard.
- R2 has a card on file: the read meter is the guard (see the fixed finding below).
- Several large modules (`worker/src/ask.ts` 1,322 lines, `page.ts` 1,161, `search.ts` 1,142, `app.ts` 848) carry
  most of the logic and are slow to read.
- No licence chosen (`UNLICENSED`). A proprietary `LICENSE` is proposed in #76 (open).

## Pull requests

- SaqrCorp/NourSearch#74 "Move internal notes to the archive": 106 Markdown files moved here; `AGENTS.md`,
  `docs/ARCHITECTURE.md` and `eval/README.md` rewritten short; `README.md` added; comments that cited a moved file
  now name its archive path.
- SaqrCorp/NourSearch#75 "Handover cleanup": the fixes marked FIXED below.

Added 2026-12-13, all open, none merged or deployed:

- SaqrCorp/NourSearch#76 "Licence and cleanup": a proprietary `LICENSE` (all rights reserved, Saqr Tech) with
  `"license": "UNLICENSED"` in every workspace's `package.json`; 447 design and research files removed from the tree (captures, mockups,
  boards, `inspiration/`, `docs/research/languages-calc.py`). `docs/design/Branding.svg` stays: `brand/nour/` is
  exported from it. Nour's own images are in a zip on a release here (`docs/design/GALLERY.md`);
  `languages-calc.py` is back beside `docs/research/LANGUAGES.md`.
- SaqrCorp/NourSearch#77 "Web comparison": `eval/web-compare/`, 84 real queries (Arabic MSA and dialects, English)
  run on the live Nour and on a reference engine, each graded. Google refused the sandbox (reCAPTCHA), so the
  reference is the Brave Search API; the report says so. Headline: Nour answered 25, partly answered 28, missed 31;
  11 of its pages were empty. Arabic 13, 19, 17; English 12, 9, 14; dialect queries 2 of 14 answered. Of the
  reference engine's results, 11% (Arabic) and 0% (English) came from a source Nour holds. Kinds Nour lacks most:
  religious texts (10% of Arabic reference results), encyclopedias beyond Wikipedia (8% Arabic, 9% English), health
  (6%, 9%), dictionaries (3%, 6%), recipes (4%, 6%), official sites (6%, 7%); 6 of 10 "define" queries missed.
- SaqrCorp/NourSearch#80 "Arabic Wiktionary": the first new data source, end to end. The builder takes
  `--project wiktionary` (Arabic Wiktionary's CirrusSearch dump, 200,000 entries by popularity), the Wiki build
  publishes `wikt-ar-<date>`, the deploy packs it into `worker/public/wikt/`, and the Worker searches it as a third
  index beside Wikipedia and news (its own deadline and breaker, `collection: "dict"` in `/api/v1`, a define intent,
  CC BY-SA credit in the footer). Guard: `builder/src/assetBudget.ts` counts the static assets at every deploy, warns
  past 70% of the 20,000 files and refuses past 90%; the deploy drops the Wiktionary when it is what pushed the count
  over. Owed after the first `wikt-ar` release: the eval before and after, and CPU per search with the third index.
  `collection: "dict"` is a wire change for Wasl's `web_search`.

## Findings

### High

- **FIXED (#75)** `worker/src/api.ts:166`: `/api/v1/health` called `englishWikiStore(env.WIKI_EN)` without options to
  list breakers. Stores are cached per isolate with the options of their first creation, so when health ran while R2
  was not allowed (count unknown or at the 90% stop), the isolate kept a store with no R2 meter and no cache; later
  English searches there read R2 uncounted, around the free-tier guard. Health now creates the store with the meter.
  Test: `worker/test/index.test.ts`, "counts R2 reads after health was asked while R2 was stopped".

### Medium

- **FIXED (#75)** `worker/src/wiki.ts:181`: every meta refresh (each 5 minutes per isolate) re-read `index.bin` and
  dropped the whole-pack cache even when the build was unchanged. Now only a new root, version or format resets them.
  Test: `worker/test/packed.test.ts`, "reads the index once when the same build is read again".
- **OPEN** `worker/src/search.ts:1000` and `:1067`: when spelling replaces a zero-result query, `missing` still
  describes the first search, so an outcome whose corrected search lost an index can be stored in the result cache
  as complete (and vice versa). Suggested fix: compute `missing` from `found` after the spelling block. Not done: no
  cheap test fixture for "first search empty, corrected search times out".
- **OPEN** `worker/src/wiki.ts:55`, `worker/src/search.ts:985`, `:1059`, `:1100`: per-search read budgets subtract a
  module-level counter (`wikiFetches()`), which also counts files read by concurrent requests in the same isolate.
  Under load a search gets fewer extras, spelling reads and news subjects than its budget allows (never more).
  Suggested fix: pass a per-search counter through the loader.
- **OPEN** `ingest/src/run.ts:28`, `:158`: an unreachable robots.txt (timeout or 5xx) disables a feed for 24 hours,
  because the verdict is cached for `ROBOTS_EVERY_MS` whatever caused it. RFC 9309 asks to treat it as disallowed, not
  for how long. Suggested fix: store a shorter recheck time (for example an hour) when the verdict came from a failure.
- **OPEN** Large files: `worker/src/ask.ts`, `page.ts`, `search.ts`, `app.ts` mix several concerns (the Ask route,
  its NDJSON stream and the results page all live in `app.ts`). Suggested: move `askRoute` and `askStream` to their
  own module, and the panel and result rendering out of `page.ts`, without behaviour changes.

### Low

- **FIXED (#75)** Comments in `worker/src/app.ts:19`, `:803` and `worker/src/page.ts:49` said link mode means "no
  key"; it means no `AI` binding (`askConfig`). One dated decision note dropped in `search.ts`.
- **FIXED (#75)** `.gitignore` lacked `.env*`, `coverage/`, `*.tsbuildinfo`, `.DS_Store`.
- **FIXED (#74)** `docs/DEVELOPMENT.md` told readers to `wrangler tail nour`; the Worker is named `search`.
  `docs/DEPLOYMENT.md` listed migrations only to `0008` (there are 12) and asset-file counts from before packing.
- **OPEN** `worker/src/app.ts:528`: Ask Wasl's 6-a-minute limit is per isolate only (no Rate Limiting binding as
  searches have). The daily answer and neuron caps bound the cost. Suggested: a third `[[ratelimits]]` namespace.
- **OPEN** `worker/src/images.ts:119`: a malformed `Location` on an image redirect throws out of `fetchImage`; the
  global handler then answers an image request with a 503 HTML page. Suggested: catch and return null (a 404).
- **OPEN** About 170 exported names in `worker/src`, `builder/src`, `eval/src` are used only in their own file. No
  dead symbols or unimported modules were found. Suggested: add `knip` as Wasl does, then drop the exports.
- **OPEN** About 80 code comments still carry dated decision history ("the owner, 2026-12-11"), most in
  `worker/src/page.ts`, `ask.ts` and `home/page.ts`. Left to avoid churn on lines #74 already changed; trim when
  touching those files.
- **OPEN** `packages/news/migrations/0004_sponsors.sql` and `0007_feed_day.sql` cite moved docs by their old paths.
  Left byte-identical on purpose (applied migrations).
- **OPEN** `eval/src/cli.ts:63` writes `--out` without creating its folder; `eval/results/` exists only because it
  still holds a `.jsonl`. Suggested: `mkdir(dirname(path), { recursive: true })` first.
- **FIXED (#76, open)** `docs/design/` and `docs/research/` in the product repo held about 48 MB of captures, mockups
  and boards whose Markdown is archived here; `docs/design/inspiration/` held third-party designs marked internal
  only. #76 removes them; Nour's own images are on the release `nour-design-2026-12-13` here
  (`docs/design/GALLERY.md`); other products' captures and `inspiration/` were not copied anywhere.

## Moved, and why nothing broke

Nothing in code, tests or CI reads a Markdown file. Code and test comments cite docs, and those citations now name
`md-archive/NourSearch/...`; `nour.js` and `chat.js` (served unminified) had their citations removed instead. Kept in
the repo: `README.md`, `AGENTS.md`, `CLAUDE.md`, `docs/ARCHITECTURE.md` (short), `docs/DEVELOPMENT.md`,
`docs/DEPLOYMENT.md`, `docs/DEPENDENCIES.md`, `docs/ICON-LICENSES.md`, `eval/README.md` (short),
`.github/{SECURITY,SUPPORT,CONTRIBUTING,PULL_REQUEST_TEMPLATE}.md`.

## For the owner

- Licence: proposed in #76 (proprietary, all rights reserved). Merge it or ask for another.
- Captures under `docs/design/` and `docs/research/`: removed by #76, Nour's own kept in the release zip (above).
- A second, human judge for `eval/` before any relevance number is published.
- Merge #76, #77 and #80; nothing from 2026-12-13 is merged or deployed. After #80 merges, run the Wiki build with
  `lang` `wikt-ar` once, then the eval and the CPU check its pull request lists.
- Tanzil's Quran text (CC BY 3.0, verbatim only): 202 ayahs are longer than 300 characters. Allow an exception to
  the 300-character rule for verbatim scripture, or leave the Quran out.
- English Wiktionary: its entries are long and template-heavy; it needs its own cleaning pass in the builder before
  it is worth a build. Not started.
- Open Food Facts is ODbL (share-alike on the database): accept that before it is planned.
- CC-NEWS is left out: Common Crawl says it "cannot offer a license to the crawled page contents" and its terms
  recommend legal counsel before commercial use. The same holds for the `web-ar` plan from the main crawl
  (`.agents/memory/common-crawl-index.md`); confirm it before that work starts.
- Unchanged open items from the archived notes: native Arabic review of dialect tables and UI strings, a custom domain
  (the Cache API stores nothing on `workers.dev`, which also affects MET Norway's caching terms), and the remaining
  `[CONFIRM]` items listed in `md-archive/NourSearch/AGENTS.md`, section 7.

## Storage against free limits

Checked 2026-12-13. Live health: `wiki-ar-20261206` (200,000 articles), `wiki_en` null, `r2` null, 32 feeds.

| Store | Free limit | Nour's use | Guard |
| --- | --- | --- | --- |
| Static assets | 20,000 files a version, 25 MiB a file; no total size documented | About 7,500 files with #80 (38%): 4,825 packed Wikipedia, 2,094 packed Wiktionary, about 600 committed (512 `names/`) | `builder/src/assetBudget.ts` (#80): warn 70%, refuse 90% |
| R2 | 10 GB-month, 1M Class A, 10M Class B; card on file | Unused (English Wikipedia built, off behind `WIKI_EN_ENABLED`) | Upload refuses past 50%, reads stop at 90% (`r2_usage`) |
| D1 | 500 MB a database | News about 378 MB at 30 days (estimate, `docs/research/DATA_WIDENING.md`; not measured live) | 70% line by hand; no watcher |
| KV | 1 GB, 1,000 writes a day | Unused | n/a |

Arabic Wiktionary, measured on the 2026-12-06 dump (115,760,563 bytes, 446,549 usable entries): all of it would be
22,331 files unpacked, over the builder's `MAX_WIKI_FILES` (19,000); `--top 200000` is 11,217 files (70 MB),
packed into 2,094 (62 MB). Words still missing at 200,000 include سرمدي, حريرة, ترند, كحك.

Room past 20,000 files, all free and without a card: a second Worker with its own assets behind a service binding
(another 20,000 files; whether Workers Free's 100,000 requests a day count the second Worker is UNVERIFIED), GitHub
Releases (2 GiB a file, Range reads work, as builder input today), a private Hugging Face dataset (100 GB, Range
reads work) or a private Backblaze B2 bucket (10 GB, signed S3 reads from a Worker). D1's 100,000 writes a day makes
a bulk load of hundreds of thousands of rows take days; KV's 1,000 writes a day rules it out.

Correction to NourSearch `AGENTS.md` section 6: Wikimedia's January 2027 sunset retires six legacy XML dumps
(pages-meta-current, pages-meta-history, stub-meta-history) and says "There will be no changes to any of the other
dumps" (wikitech.wikimedia.org, "Legacy content dumps sunset"). The CirrusSearch dumps the builder reads and the
langlinks SQL dump are not on the list, so the builder's paths should not change. Remove the gotcha after checking
the page again in January.

## Next data sources

From the 2026-12-13 research (`docs/research/DATA_WIDENING.md` holds the earlier round), each cleared for a title, a
short excerpt and a link in a closed commercial product:

| Source | Language | Licence | Size | Fits |
| --- | --- | --- | --- | --- |
| Arabic Wiktionary | Arabic | CC BY-SA 4.0 | 116 MB dump | Built in #80 |
| Arabic Wikisource (Bukhari, Muslim, Abu Dawud, Tafsir Ibn Kathir, Lisan al-Arab) | Arabic | CC BY-SA 4.0 | 513 MB dump, 94,968 pages | Same builder, `--project` |
| English Wikivoyage | English | CC BY-SA 4.0 | 190 MB dump, 35,057 pages | Same builder |
| Tanzil Quran text with Pickthall's English | Both | CC BY 3.0, verbatim only; Pickthall public domain | 6,236 ayahs, about 2.5 MB | Static assets; needs the 300-character exception (above) |
| GOV.UK search API | English | OGL v3 | 720,133 documents, about 300 MB of title, description, link, date | Packed static shards; not D1 |
| MedlinePlus health topics | English | US public domain (A.D.A.M. and ASHP excluded) | 1,017 English topics, 4.7 MB zip | Static assets |
| Project Gutenberg catalogue | English | Metadata, landing-page links | 5.6 MB | Static assets |
| Global Voices Arabic feed | Arabic | CC BY | One feed | `sources/feeds.json`, the existing ingest |

Rejected on terms: Tanzil's translations (Sahih International included, non-commercial), the Quran.com API (no
indexes), sunnah.com and hadith sets scraped from it, Al-Maany, GCIDE (GPL), Hindawi, 7iber, Mada Masr, Raseef22,
WHO EMRO, Gulf government sites, CC-NEWS. Planned, each with a condition: Stack Exchange (English only; the download
asks to affirm no LLM training), Open Food Facts (ODbL), Open Library, Open English WordNet, Qabas or the Arabic
Ontology (licence to confirm in writing), NHS (registration, refresh every 7 days), Bayanat. There is no Arabic
Stack Exchange site.

## Domain and launch

Added 2026-12-13 with SaqrCorp/NourSearch#78. Nour runs at search.nourengine.workers.dev and
about.nourengine.workers.dev on its own Cloudflare account, which holds no zone.

- One place: `worker/src/identity.ts` (`SEARCH_ORIGIN`, `ABOUT_ORIGIN`, `CONTACT_EMAIL`, `TRADE_NAME`, `OPERATOR`
  EN and AR, `FAMILY`, `AGENT` for the crawler User-Agent). `worker/test/identity.test.ts` fails if a source file
  writes a public host or the email itself, and checks the hand-kept copies (`scripts/favicons.py`,
  `wiki-build.yml`, `package.json`, `.github/SECURITY.md`). Redirect switch: `CANONICAL_ORIGIN` in both
  `wrangler.toml` files, empty today; once set only `/`, `/settings`, `/home/settings`, `/waitlist` and the About
  pages 301. `/search`, `/api/v1/*`, `/img/*`, `/ask`, `/chat` keep answering on the old host.
- Legal: the About footer no longer says "Saqr Tech is a technology company"; it reads the operator value. JSON-LD
  adds `legalName` only when the operator differs from the trade name.
- Domain day: day one, free Single Redirect rules on kimo's zone send `nour.DOMAIN` and `about-nour.DOMAIN` to the
  workers.dev hosts; then set the origins in `identity.ts` and add custom domain routes once Nour's account has a
  zone; then `CANONICAL_ORIGIN`; Search Console and Bing; `CONTACT_EMAIL` after Email Routing works.
- Secrets and variables: `CANONICAL_ORIGIN`; `CLOUDFLARE_API_TOKEN` gains zone permissions; `CLOUDFLARE_ACCOUNT_ID`
  only if Nour moves.
- SUPERSEDED (see the DECIDED line below). How Nour gets a custom domain: (a) move to kimo (kimo uses 4 of its 5 Cron Triggers, Nour needs 3,
  and it reverses the 2026-12-11 own-account decision), (b) a proxy Worker on kimo (charges both accounts and hides
  the reader's address from rate limits and weather), or (c) a second domain on Nour's account (about $11.17 a
  year). The PR recommends the redirect stopgap, then (c).
- OPEN. The Cache API starts working only on the custom domain; old Sadim builds on workers.dev stay on isolate
  memory. MET Norway's terms favour serving the public home from the custom domain.
- OPEN. search.nourengine.workers.dev must keep answering at least 12 months after Sadim ships the new URLs, or for
  good. Readers' settings reset once on the new host (cookies are per host).
- OPEN. The kimo Worker `nour` (nour.sqr.workers.dev, a 301 to search.nourengine, left from 2026-12-11) has its code in
  no repository.
- OPEN. saqrcorp.github.io answers 404 "Site not found"; only the SaqrCorp org can publish there.

- Ready on 2026-12-13 for the domain: every origin in `worker/src/identity.ts`; `CANONICAL_ORIGIN` exists and is
  empty; canonical, `hreflang`, Open Graph and the sitemap follow the request's origin. What the domain unlocks: the
  Cache API (nothing is stored on workers.dev, so each new isolate asks MET Norway, exchange-api and Wikipedia again,
  and would read each English R2 object again once `WIKI_EN_ENABLED` is on), and MET Norway's caching terms. The
  2026-12-13 data work (#80) needs no domain: the Wiktionary is static assets.
- DECIDED 2026-12-13 (owner). Nour stays on its own Cloudflare account with no custom domain: free Single Redirects on kimo's zone send
  `nour.DOMAIN` and `about-nour.DOMAIN` to the workers.dev hosts. `SEARCH_ORIGIN`, `ABOUT_ORIGIN` stay workers.dev and
  `CANONICAL_ORIGIN` stays empty; no Cache API gain. A custom domain later needs a move to kimo or a second domain.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
