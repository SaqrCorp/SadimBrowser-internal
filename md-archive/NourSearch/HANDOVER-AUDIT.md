# NourSearch handover audit

Audited at SaqrCorp/NourSearch `main` 499a501 (13 December 2026). Line numbers refer to that commit.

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
- No licence chosen (`UNLICENSED`).

## Pull requests

- SaqrCorp/NourSearch#74 "Move internal notes to the archive": 106 Markdown files moved here; `AGENTS.md`,
  `docs/ARCHITECTURE.md` and `eval/README.md` rewritten short; `README.md` added; comments that cited a moved file
  now name its archive path.
- SaqrCorp/NourSearch#75 "Handover cleanup": the fixes marked FIXED below.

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
- **OPEN** `docs/design/` and `docs/research/` in the product repo still hold about 48 MB of captures, mockups and
  boards whose Markdown is now archived here; `docs/design/inspiration/` holds third-party designs marked internal
  only. Owner decision: delete them (git history keeps them) or publish them as a release zip as SadimBrowser did.

## Moved, and why nothing broke

Nothing in code, tests or CI reads a Markdown file. Code and test comments cite docs, and those citations now name
`md-archive/NourSearch/...`; `nour.js` and `chat.js` (served unminified) had their citations removed instead. Kept in
the repo: `README.md`, `AGENTS.md`, `CLAUDE.md`, `docs/ARCHITECTURE.md` (short), `docs/DEVELOPMENT.md`,
`docs/DEPLOYMENT.md`, `docs/DEPENDENCIES.md`, `docs/ICON-LICENSES.md`, `eval/README.md` (short),
`.github/{SECURITY,SUPPORT,CONTRIBUTING,PULL_REQUEST_TEMPLATE}.md`.

## For the owner

- Choose a licence (`package.json` says `UNLICENSED`).
- Decide on the captures under `docs/design/` and `docs/research/` (above).
- A second, human judge for `eval/` before any relevance number is published.
- Unchanged open items from the archived notes: native Arabic review of dialect tables and UI strings, a custom domain
  (the Cache API stores nothing on `workers.dev`, which also affects MET Norway's caching terms), and the remaining
  `[CONFIRM]` items listed in `md-archive/NourSearch/AGENTS.md`, section 7.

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
- OPEN [CONFIRM]. How Nour gets a custom domain: (a) move to kimo (kimo uses 4 of its 5 Cron Triggers, Nour needs 3,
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

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
