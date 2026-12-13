# B2: Product and engineering audit of Nour, SShield, Sadim and Saqr Icons

Division B2 of the December 2026 institutional audit of Saqr Tech. Research only: no product repository was changed,
no comment was posted, no secret was read or printed.

- Date of the work: 2026-12-13, between about 13:30 and 14:30 UTC.
- Code read: `origin/main` of each repository at that time. NourSearch `24a63a8`, SShield-Extended `3ec3ca9`,
  SadimBrowser `e595a54`, SadimBrowser-internal `a273594`, icons.saqrtech.github.io `c305bdc`.
- Live pages fetched with curl: https://search.nourengine.workers.dev, https://secure.sshield.workers.dev,
  https://sadim-shield.sqr.workers.dev/manifest.json, https://sadimbrowser.sqr.workers.dev, https://icons.sqr.workers.dev.
  One request each, no load.
- Labels. **Verified**: I ran the command or read the line myself. **Reported**: the repository or a pull request says
  it, and I did not reproduce it. **Estimate**: my arithmetic from verified numbers. **Opinion**: my judgment.
- Legal readings below are an engineer's reading of licence texts, not legal advice.

## 0. Corrections to the facts given to this division

1. **Sadim now has MAR update signing.** Verified. `updates/certs/release_primary.der` and `release_secondary.der` are
   real 4096-bit certificates (subject "Sadim MAR primary", valid 2026-12-12 to 2036-12-09, committed in `6f8f0b1`).
   The published beta's Windows MAR starts `4d 41 52 31` (MAR1) and declares one signature, algorithm 2
   (RSA-PKCS1-SHA384), 512 bytes (first 64 bytes of
   `releases/download/v153.9.0.1b1/sadim-153.9.0.1b1.en-US.win64.complete.mar`, read by range request).
2. **Sadim still has no Windows code signing.** Verified. The PE optional header of
   `sadim-153.9.0.1b1.en-US.win64.installer.exe` has a certificate table of offset 0 and size 0, so there is no
   Authenticode signature. `docs/RELEASE_ENGINEERING.md:195-196` says the same.
3. **A public beta exists.** Verified. Release `v153.9.0.1b1` was published 2026-12-13 11:44 UTC, built by
   `release.yml` run 49073081175, and the download page https://sadimbrowser.sqr.workers.dev/en/ links its installer
   and tarball.
4. **The SShield signing bug is real, but only in the new repository.** Verified. SShield-Extended's
   `Publish SShield bundle` workflow failed on 2026-12-12 19:44 and 2026-12-13 13:33 UTC with
   `Error: error:1E08010C:DECODER routines::unsupported` at `createPrivateKey`, which is `tools/sign.mjs:100`. The
   older copy of the pipeline in SadimBrowser (`.github/workflows/shield-publish.yml`) still publishes: the live
   manifest at https://sadim-shield.sqr.workers.dev/manifest.json verifies against the pinned key
   (`lib/rules.mjs:47`) with `node tools/sign.mjs verify`, serial 1797147361, issued 2026-12-13T07:36:01Z, 13 lists.
5. **Nour is deployed.** Verified. https://search.nourengine.workers.dev answers, and `/api/v1/health` reports
   `wiki-ar-20261206` with 200,000 documents and 36 news feeds last run at 2026-12-13T13:30Z. Nour's own `AGENTS.md:24`
   still says "nothing is deployed". That line is stale.
6. **Nour's eval judgments are not empty, but they come from one AI judge.** Verified. `eval/judgments/codesmith.jsonl`
   has 3,261 lines, all from the agent "codesmith" (`eval/README.md:19-24`: "Two people still have to grade them").

## 1. Code size and activity

| Product | Repository | Own code (lines, no docs, no tests) | Tests | Docs (Markdown lines) | Commits | Runtime dependencies |
| --- | --- | --- | --- | --- | --- | --- |
| Nour | NourSearch (private) | 26,478 TS/JS/SQL; `worker/src` alone 15,993 | 42 `*.test.ts` files | 17,989 | 223 (175 codesmith-bot) | 0 npm runtime packages; dev: Biome, TypeScript, Vitest, Wrangler (`package.json`) |
| SShield | SShield-Extended (public) | about 15,200 JS/Rust (18,072 with tests) | 2,845 lines in `test/` plus `engine/src/tests.rs` 939 | 2,286 | 33 (5 codesmith-bot; most authored through the founder's account) | adblock-rust 0.12.1 and sha2 0.10.8, both the copies Firefox vendors (`docs/DEPENDENCIES.md`); playwright-core for the crawler |
| Sadim | SadimBrowser (public, history starts 2026-12-12) | 59,322 lines of own code plus 88 patches (4,678 lines) | 72 test files, 14,991 lines | 8,889 | 34 public, 107 internal | Firefox ESR 153.9.0 source; tor expert bundle; wireproxy; uBlock-derived lists via SShield |
| Saqr Icons | icons.saqrtech.github.io (public) | 3,026 lines of scripts and packages, 2,055 SVG files | 1 file, 2 tests (`tests/icons.test.mjs:8`, `:30`) | small | 21 | build-time only |

All Verified with `git ls-files | xargs wc -l` and `git shortlog -sne HEAD`. The founder is the only human committer in
all four. Public repositories have 0 stars and 0 forks (`gh repo view`, Verified).

## 2. Nour (search engine)

### 2.1 Architecture

Verified from `AGENTS.md` section 3 and the code. Two Cloudflare Workers on the free plan:

- `ingest/`: a Cron Trigger every 15 minutes puts feeds on a queue; the consumer checks robots.txt, fetches RSS or
  Atom, and writes headline, a 300-character summary, link and date to D1 with an FTS5 index.
- `worker/`: folds and stems the query (`packages/text`, Lucene's Arabic light stemmer), reads Wikipedia shards as
  static assets through the `ASSETS` binding and news from D1, and fuses both by reciprocal rank (k = 60). Pages are
  server rendered.
- `builder/`: an offline builder that turns the Arabic Wikipedia CirrusSearch dump into JSON shards, monthly, published
  as a GitHub release (`wiki-ar-20261206`, Verified with `gh release list`).

Strengths (Verified): zero runtime npm dependencies; Arabic folding shared with Wasl and checked by a parity test
(`packages/text/test/parity.test.ts`, 14 tests passed in 114 ms when I ran it); an internal audit
(`docs/AUDIT-2026-12.md`) with fixes and tests for S-1 to S-9 and S-14; per-location rate limiting through Cloudflare's
binding (`worker/wrangler.toml:45`, `:50`); the deploy checks the shard release before unpacking it (S-4).

### 2.2 Index size and freshness

- Wikipedia: 200,000 most-read Arabic articles, dump of 2026-12-06, 7 days old at audit time (`/api/v1/health`,
  Verified). English Wikipedia is not indexed: `wiki_en: null` (Verified).
- News: 36 feeds (`sources/feeds.json`, Verified). The health page lists 21 of 36 feeds that are slow, quiet or
  failing: `arabnews` answers 403 with 24 quiet runs, `cnn-arabic` has no status, the six The Conversation feeds have
  newest items 15 to 65 hours old (Verified, health JSON at 13:40 UTC).
- Web index from Common Crawl (v0.1.5): planned only. Spike 1 measured 0.79% Arabic pages in CC-MAIN-2026-47
  (`docs/ROADMAP.md:46-50`); no `webindex/` exists and R2 is `null` in health (Verified).
- Estimate: the searchable corpus is about 200,000 Wikipedia leads plus at most 30 days of headlines. That is a
  vertical Arabic reference and news search, not a web search engine.

### 2.3 Quality: measured, but not independently

- Verified: the main set has 90 queries (37 Arabic, 53 English). On it, the 2026-12-13 baseline is Arabic nDCG@10
  0.403 and English 0.241, good result in top 3 76% and 57% (`eval/results/2026-12-13-engine-before.md:21-24`).
- Verified: the higher figures the repository quotes (Arabic 0.79 to 0.90) come from a 30-query set
  (`eval/results/2026-12-10-v2-after.md:9-12`).
- Verified: every grade comes from one judge, the same AI agent that tunes the ranking (`eval/README.md:19-24`;
  "Graded by two or more: 0" in the v2 report). The vision asks for 200 Arabic and 100 English queries with two human
  judges (`AGENTS.md` section 5).
- Verified live: English is not served. `climate change` returned Arabic Wikipedia first; `python tutorial` returned
  10 of 10 results from ar.wikipedia.org with `took_ms` 2,641; `weather cairo` returned Arabic news (one curl each to
  `/api/v1/search`).
- Opinion: the numbers are honest about their method, but they are self-graded and cannot support any public quality
  claim. Nour is Sadim's default engine for English and Arabic (`search/nour.json`, SadimBrowser-internal `AGENTS.md`
  section 4), so an English Sadim user gets Arabic results today.

### 2.4 Latency and Cloudflare free limits

- Verified live: `server-timing` showed `retrieve` 316 to 355 ms on cache misses, and one English query took 2,641 ms.
  The local benchmark says p50 7 ms and p95 12 ms (`eval/results/2026-12-13-engine-before.md:26`). The local number
  does not describe production, because production reads shard files over the network on a cold isolate.
- Reported open P1 findings in `docs/AUDIT-2026-12.md:82-83`: a cold search read 52 to 59 shard files, so 58 to 67
  subrequests against the 50 of Workers Free if `ASSETS` reads count (S-10); a new isolate's first request costs 22 to
  27 ms of CPU against the 10 ms limit (S-11).
- 20,000 static asset files a version: Verified that the limit no longer binds. The deploy now packs shards
  (`CHANGELOG.md:135`, 2026-12-13: 16,399 files to 4,825), and the live `/wiki/meta.json` shows `"pack": {"files":
  4823}`. `AGENTS.md` section 7 (75%) and `docs/DEPLOYMENT.md:187` (95%) are stale. Packing should also cut S-10's
  file reads; not re-measured on production (Estimate).
- D1: the audit cut rows read per search from 2,463 to 42 on average (S-9, Reported with tests). At the planned
  3,000 searches a day that is about 126,000 rows of the 5 million free (`docs/DEPLOYMENT.md:188`).
- CI: "December 2026's [Blacksmith minutes] are already used" (`docs/ROADMAP.md:63`, Verified line). CI ran green on
  every recent run (`gh run list`, 55 of 55 CI runs successful, Verified).

### 2.5 Licensing

- Wikipedia CC BY-SA 4.0: compliant on the page. The results page for «مصر» carries "CC BY-SA 4.0" twice and links each
  article (Verified, curl). The publicly reachable shard metadata `/wiki/meta.json` names the licence (Verified).
- News feeds (Verified from `sources/feeds.json`): 4 feeds carry their own `[CONFIRM]` warnings that their terms forbid
  what Nour does or require permission: BBC Arabic business use needs permission (line 6), France 24 "forbids
  collecting or storing its content" (line 16), DW requires a partner agreement that forbids shortening (line 38),
  Al Jazeera English "storing or distributing its content ... need Al Jazeera's written permission" (line 137). 22
  feeds have no licence review at all. 10 feeds are CC or public domain and fine with credit.
- Opinion: storing 300-character summaries of outlets that forbid storage is the most concrete legal exposure in
  Nour. It is small while Nour has no revenue, and it grows the day sponsored results (`docs/MONETIZATION.md`) or a
  paid API go live.
- Common Crawl: the repository records that Common Crawl's terms recommend legal advice before commercial use and
  blocks public listing of `web-ar` until a lawyer reads them (`docs/ROADMAP.md:67-70`, Verified line). Nothing is
  built, so there is no exposure yet.
- Nour's own licence: none chosen, repository private, no `LICENSE` file (Verified). Fine for a proprietary service.

### 2.6 Other security notes (Reported, `docs/AUDIT-2026-12.md`)

- S-28: `/api/v1/search` defaults to SafeSearch off with `access-control-allow-origin: *`.
- S-15: the ingest has no private-address check of its own.
- S-33: a Bing session id is committed 32 times in eval files.
- S-19: no Dependabot.

### 2.7 Usage evidence

None found. Verified: no analytics code in `worker/src` or `ingest/src` (grep for Analytics Engine, `writeDataPoint`,
Plausible, gtag). The result cache in health showed 0 entries and 0 hits, which only describes one isolate.

### 2.8 Maturity

**Functional prototype** (Opinion, evidence above): deployed and stable for Arabic reference and news queries, no
English, quality self-graded, no users measured.

## 3. SShield (content blocker)

### 3.1 Architecture

Verified from `README.md`, `NOTICE` and the code. SShield is four parts:

- An engine over Brave's adblock-rust 0.12.1, the copy Firefox ESR 153 already vendors, plus a dangerous-site lookup
  by host and SHA-256 of the link (`engine/src/lib.rs`, `engine/src/danger.rs`).
- A signed bundle format: an Ed25519 envelope over a JSON manifest that names each list by sha256
  (`lib/rules.mjs`, `tools/sign.mjs`). Pinned production key at `lib/rules.mjs:47`.
- Publishing tools that fetch 13 third-party lists, clean the two Phishing.Database lists, build, sign and deploy to a
  Worker every six hours (`tools/`).
- A crawler that renders suspicious hosts in headless Chromium, from Certificate Transparency and Phishing.Database
  leads, on Cloudflare's free Browser Run (10 minutes a day, `docs/DEPENDENCIES.md`).

The integration point is Sadim: patch `0160` and `components/sadimshield/` in SadimBrowser, which also vendors the
whole publishing side at SShield-Extended commit `f822dc9` (`shield/upstream.json`, Verified).

### 3.2 What is live

Verified with the live manifest: 13 lists, 1.19 million rules in total. EasyList 83,452, EasyPrivacy 57,050,
Liste AR 1,604, nine uAssets lists, Phishing.Database domains 378,235 and links 557,631. The two phishing lists are
10.5 MB and 10.0 MB of the roughly 27 MB bundle. Expires 2027-01-12.

Not live: no crawler-verdict list is in the manifest, although `NOTICE:26` lists "SShield crawler verdicts". The
crawler's own output does not yet reach users (Verified).

### 3.3 Reliability problems

- `server.json:3` points every client at `https://sadim-shield.sshield.workers.dev/`, which answers 404 with
  Cloudflare error 1042 (Verified). The working host is `https://sadim-shield.sqr.workers.dev/`, used by Sadim's
  vendored `shield/server.json`. A third party following the README's "Download manifest.json from the server in
  server.json" gets nothing.
- The new repository's publish job fails on key decoding (`tools/sign.mjs:100`, section 0 item 4). Likely cause
  (Opinion): the secret is stored as raw base64 or a PEM with lost line breaks, and `createPrivateKey` is given only
  PEM text.
- The working pipeline in SadimBrowser is scheduled four times a day (`shield-publish.yml:20`, `17 0,6,12,18 * * *`)
  but ran only three times in 37 hours (2026-12-12 00:13, 14:50, 2026-12-13 07:35 UTC, Verified). README line 8's
  "published every six hours" is not what happens. Sadim's release gate wants a list issued in the last 7 days
  (`scripts/check-protection.mjs`), so missed runs are not yet dangerous.
- Two copies of the same code (SShield-Extended and SadimBrowser `shield/`) will drift (Opinion). The rules file was
  identical at the pin; nothing enforces it later.

### 3.4 Filter list licences and the product licence

Verified from `sources.json`, `NOTICE` and the live manifest:

| List | Licence | Shipped as |
| --- | --- | --- |
| EasyList, EasyPrivacy | GPL-3.0-or-later, dual CC BY-SA 3.0 | separate text files in the bundle, licence name and URL in the manifest |
| Liste AR | CC BY-SA 3.0 | same |
| uAssets (9 lists) | GPL-3.0 | same |
| Phishing.Database | MIT | cleaned, with the MIT notice at the top of each file |
| uBlock Origin resources (scriptlets) | GPL-3.0 | named in `NOTICE`; not present in the live manifest |

Opinion on compatibility:

- SShield's code is MPL-2.0 and the lists are not compiled into it; they travel as separate data files. That is
  "aggregation" under GPL-3.0 section 5 and CC BY-SA allows redistribution with attribution, so shipping them beside
  MPL code is compatible in principle. Every serious blocker (uBlock Origin, Brave) ships the same lists.
- Two gaps. First, the manifest carries only a licence name and URL. GPL-3.0 section 4 asks for a copy of the licence
  with each copy, and CC BY-SA 3.0 asks for the licence URI and notices. Sadim's `about:license`
  (`licenses/sadim-licenses.html:148`) names EasyList with its terms link; a third party consuming bundles gets no
  licence text. Second, `COMMERCIAL.md:27-29` makes the free bundle conditional on showing a badge and not reselling
  "the hosted lists". `COMMERCIAL.md:34` says nothing adds conditions to third-party lists, but the bundle is mostly
  third-party GPL and CC BY-SA content, so the badge and no-resale terms in practice attach to it. GPL-3.0 section 10
  forbids further restrictions on recipients. Opinion: medium risk; fix by placing the badge terms only on SShield's
  own data and the service level.
- SShield deliberately refuses abuse.ch, OpenPhish and Google Safe Browsing hosts and dropped URLhaus because of
  non-commercial terms (`NOTICE`, `docs/DEPENDENCIES.md`). Verified and correct.
- `docs/DEPENDENCIES.md:22` records Saqr Icons as "CC BY 4.0" only, omitting the ISC layer (Verified). Consumer-side
  licence drift.

### 3.5 Tests

Verified: `node --test test/rules.test.mjs` passed 19 of 19 in 116 ms. SShield-Extended's `SShield tests` workflow
passed 15 of 15 recent runs. There is no end-to-end test of a client fetching and applying a live bundle outside Sadim
(`tests/shield/smoke.py` in Sadim is run by hand, internal `AGENTS.md` section 3).

### 3.6 Commercial plans

`COMMERCIAL.md` and `TRADEMARK.md` are drafts "pending legal review" with Business and Enterprise tiers and a waitlist
(Verified). Opinion: the value SShield adds over free uBlock Origin is packaging and signing for Sadim; selling hourly
updates of lists that are free upstream is weak until the crawler's own verdicts ship and are measured.

### 3.7 Maturity

**Functional** (Opinion): a signed bundle is live and the Sadim beta uses it. The stand-alone repository's publishing
is broken and points at a dead host; the crawler adds nothing to users yet.

## 4. Sadim (Firefox ESR fork)

### 4.1 Architecture

Verified from SadimBrowser-internal `AGENTS.md` section 4 and the public tree. `scripts/fetch-source.sh` downloads
Firefox ESR 153.9.0 and checks Mozilla's signatures and sha256; `scripts/apply.sh` applies patches, branding,
preferences, Fluent overlays, theme files and Sadim's own components; `./mach` builds on GitHub's free
`ubuntu-24.04` runners because the repository is public. Features layered on top: Wasl sidebar add-on, Nour as default
engine, two tab layouts, Arc importer, a private window over a bundled tor, a VPN handler with wireproxy, SShield,
memory and energy savers, a sponsored shortcut (off), crash reporting to a Worker, and Firefox's updater pointed at
GitHub Releases.

### 4.2 Divergence from Firefox ESR

| Measure | Value | Source |
| --- | --- | --- |
| Patches | 88 (public `patches/`); 74 in the internal repository a day earlier | `ls patches`, Verified |
| Patch lines | 4,678; +1,498 / -532 changed lines | Verified |
| Firefox files touched by patches | 122 distinct | `grep '^+++'`, Verified |
| Firefox files replaced (theme) | 269 files under `theme/` | Verified |
| String overlays | 71 files under `l10n/` replacing Firefox Fluent ids | Verified |
| Preferences | 211 defaults, 33 locked | `settings/prefs.js`, `settings/locked-prefs.js`, Verified |
| In-tree JavaScript on Firefox internals | about 24,500 lines in components, tabs, features, vpn, homepage, arcimport, privacy, sponsored, international, extensions | Verified |
| C++ and Rust | 3,036 lines | Verified |

Opinion: the patch set is disciplined (each patch has a reason, `scripts/check-patches.py`, a rebase dry run in
`upstream-check.yml`), but patch count understates the burden. The 24,500 lines of chrome JavaScript call Firefox
internals (tab browser, URL bar providers, about:welcome, migration, search service) that change across major
versions. Overlays fail loudly on a missing id, which is good; but every missing id is work.

### 4.3 Rebase burden and the "two days after Mozilla" claim

- Claim: "Within two days of Mozilla" (`docs/RELEASING.md:14`, also `docs/ARCHITECTURE.md:38`).
- Cadence: ESR gets a point release every two weeks and the ESR 153 to 175 rebase window is 2027-06-29 to 2027-09-21
  (internal `AGENTS.md` section 7, Reported). Mozilla's product-details shows `FIREFOX_ESR` 153.9.0esr and next release
  date 2027-01-08 (https://product-details.mozilla.org/1.0/firefox_versions.json, Verified).
- The claim has never been exercised. No ESR point release has come out since the fork began (Verified above).
- Build cost: the only successful `release.yml` run took 4 h 37 min end to end; its Linux PGO and LTO job took 3 h
  52 min on a free runner, whose job limit is 6 hours; Windows took 1 h 53 min; signing waited 40 minutes for the
  owner's approval (`gh run view 49073081175`, Verified).
- Reliability: 2 of the last 11 `release.yml` runs succeeded (5 cancelled, 3 failed, 1 startup failure) between
  2026-12-12 00:17 and 2026-12-13 05:43 UTC (Verified).
- The internal audit lists as P0 that nothing alarms when a Mozilla security release waits (U2) and as P1 that an ESR
  bump is proposed without a build or smoke test (U5) and that patches apply with fuzz, which put the Arc migrator in
  twice on Firefox 162 (U4) (`SadimBrowser-internal/docs/AUDIT-2026-12.md:32-50`, Reported).
- Estimate: one point release is about 1 hour of rebase checks and fixes if nothing breaks, 4 to 5 hours of build,
  manual smoke tests on built browsers (several are by hand), 48 hours of beta (`docs/RELEASING-UPDATES.md:195`)
  unless the release holds only Mozilla's fixes, then sign and publish. At 26 point releases a year that is a
  standing half to one day of the founder's attention every two weeks, before any feature work, plus a multi-week
  major rebase in mid 2027.
- Opinion: two days is plausible for a clean point release with today's automation, if a release build succeeds the
  first time. With a 2 in 11 success record and a single approver, it is not yet credible. The claim should not
  appear publicly until three consecutive point releases have met it, with dates published.

### 4.4 Update and installer signing

- MAR signing: present and working (section 0 item 1). Keys are made offline by `scripts/make-mar-keys.sh` and the
  signing job runs in a protected `release` environment (internal `AGENTS.md` section 2, Reported).
- Windows code signing: absent (section 0 item 2). `docs/ARCHITECTURE.md:525` notes SmartScreen warns on every new
  version and plans SignPath Foundation; `docs/RELEASING.md:32-47` lists the steps and the risk that SignPath may
  object to a fork talking to a proprietary service.
- Source integrity: Firefox and tor sources are checked against pinned signing keys (`scripts/fetch-source.sh`,
  `scripts/gpg-status.sh`, Reported in `AGENTS.md`; the key files exist, Verified).

### 4.5 Mozilla trademark compliance

- Policy (fetched https://www.mozilla.org/en-US/foundation/trademarks/policy/): a modified build must not use a
  Mozilla mark in its user-facing name or branding, may say in words that it is based on Mozilla code, and must then
  say equally prominently that it is "not officially associated with Mozilla or its products".
- What is right (Verified): every `brand.ftl` value is "Sadim"; `trademarkInfo` reads "Sadim is based on Mozilla
  Firefox source code. Saqr Tech and Sadim are not officially associated with Mozilla or its products."
  (`branding/sadim/locales/en-US/brand.ftl:18`); `README.md:102` and the download page carry the statement.
- What shipped wrong (Reported, open pull request #54 body, 2026-12-13): in beta 1, `sadim.exe` version information
  said "Mozilla Corporation" and "Firefox is a Trademark of The Mozilla Foundation", 22 libraries said "Mozilla
  Foundation", the uninstall entry's publisher was "Mozilla", file types read "Firefox HTML Document", Firefox
  illustrations and the fox appeared in Settings, error pages and about pages, and `sadim.exe` had no application
  manifest at all. The PR's new package check found 359 problems on b1. Verified that the PR is open and unmerged,
  and that b1 is published and linked from the download page.
- The user agent keeps the `Firefox/153.0` token (`patches/0010-ua-name.patch`). Opinion: industry practice, low risk.
- macOS `Assets.car` and `dsstore` are still Mozilla's (public `AGENTS.md` section 7, Reported). macOS is not built.
- Opinion: the intent is compliant and the fix is ready, but a public download currently shows Mozilla's name as the
  publisher of Sadim. That is the one item here Mozilla could reasonably object to.

### 4.6 Security surface for one person

Opinion: Sadim ships a tor bundle (pin and signature checks, `scripts/check-tor.sh`), a VPN handler with a downloaded
Go binary, a content blocker with its own lists and crawler, crash collection, an updater, an ad system and an AI
panel. Each is a separate stream of security updates. Brave and Tor Browser run these with dedicated teams. The
internal audit counts 61 findings, 49 open, 3 open P0 (`SadimBrowser-internal/docs/AUDIT-2026-12.md:25-31`,
Reported; written before MAR keys existed, so U3 is partly fixed).

### 4.7 Tests and CI

- 72 test files, 14,991 lines (Verified). `node --test tests/shield/protection.test.mjs` passed 4 of 4 (Verified).
- The internal repository's CI fails every job on GitHub billing (2026-12-13 02:25 UTC, all eight workflows failed,
  Verified). The public repository runs free.
- Built-browser checks (`tests/shield/smoke.py`, `tabs/tests/check_browser.py`, `tests/performance/test_performance.py`)
  are run by hand (internal `AGENTS.md` section 2, Reported).

### 4.8 Usage evidence

Verified with `gh api repos/SaqrCorp/SadimBrowser/releases`: on `v153.9.0.1b1`, the English Windows installer 3
downloads, the zip 3, the Arabic installer 2, the Linux tarball 2, each MAR 1, `SHA256SUMS` 2. The `updates` release's
beta update files were fetched 3 and 4 times. Draft test builds show 0. Opinion: these are the founder's and the
agents' own tests; there are no external users yet.

### 4.9 Maturity

**Functional public beta, prototype in operations** (Opinion): it builds, installs, updates with signed MARs and has a
download page, but the installer is unsigned, b1 carries Mozilla branding, and the security-release process is
untested.

## 5. Saqr Icons

### 5.1 What it is

Verified: 2,055 outline SVGs (24 grid, stroke 1.75, square caps, miter joins), metadata, a CSS icon font, React and
Svelte packages, and a site at https://icons.sqr.workers.dev. Packages are not on npm (`npm view @saqr-tech/icons`
returns 404, Verified).

### 5.2 Provenance

- Verified: `icons/outline/house.svg` has the same geometry as Lucide's `icons/house.svg`
  (https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/house.svg, fetched): arcs rewritten as cubic
  curves, stroke width 2 to 1.75, round to square caps and miter joins. Opinion: the change is a mechanical restyle.
- Verified history: the first release (`dd43249`, 2026-12-01) said "Original Saqr icon artwork (icons/**) is licensed
  under ... CC BY 4.0" with no Lucide credit. Commit `f56d298` (2026-12-04, "Credit Lucide as the source of the icon
  artwork") added `LICENSE-LUCIDE` with Lucide's ISC notice and Feather's MIT notice for 115 icons, and rewrote
  `NOTICE` to say Saqr's modifications are CC BY 4.0 and the underlying artwork stays ISC and MIT.
- Verified: `LICENSE-LUCIDE` matches upstream's current header ("Copyright (c) 2026 Lucide Icons and Contributors",
  https://raw.githubusercontent.com/lucide-icons/lucide/main/LICENSE, fetched). All three packages list
  `LICENSE-LUCIDE` and `NOTICE` in `files` and declare `MIT AND CC-BY-4.0 AND ISC`.

### 5.3 Is the CC BY 4.0 relicensing sound?

Opinion:

- ISC allows anyone to "use, copy, modify, and/or distribute" for any purpose, on condition that the copyright notice
  and permission notice appear in all copies. It does not forbid adding terms to one's own changes. So the current
  layered model (Lucide artwork under ISC, Saqr's changes under CC BY 4.0, both notices kept) is legally sound in form.
- What is not sound is presenting the set as "2,055 interface icons under CC BY 4.0" (site hero,
  `website/src/i18n/en.ts:110`, and meta description line 98, Verified on the live page). A recipient reading that
  would think CC BY 4.0 is the whole grant. The site footer does credit Lucide (line 169).
- Changing stroke width, caps and joins is likely too thin to be an independently copyrightable contribution, so the
  CC BY 4.0 layer may cover little. It adds attribution duties for users without adding much protection for Saqr.
- From 2026-12-01 to 2026-12-04 the set was distributed without the ISC notice, which ISC requires. That is cured
  going forward; copies taken in those three days (the Saqr website synced on 2026-12-01 per its `AGENTS.md`) needed
  the notice too. The Saqr website's `docs/ICON-LICENSES.md` now keeps the notices (its `AGENTS.md` section 3.2).
- Downstream: Sadim's `about:license` credits Lucide and Feather properly (`licenses/sadim-licenses.html:24`, `:51-60`,
  Verified). SShield's `docs/DEPENDENCIES.md:22` says CC BY 4.0 only (Verified).

### 5.4 Maturity

**Production-ready as an internal asset; not a commercial product** (Opinion). It is consistent, used by four
products, and cheap to keep. It has no npm release, two tests, and no automated way to take new Lucide icons, since it
was extracted from a design sheet (`scripts/extraction/extract-from-sheet.mjs`, Verified).

## 6. Scores

Scale: 1 absent or broken, 3 adequate for a beta, 5 industry grade. All scores are Opinion based on the evidence
above.

| Product | Technical quality | Security and reliability | Maintainability (one person) | Product maturity | Complexity to value |
| --- | --- | --- | --- | --- | --- |
| Nour | 3 | 3 | 3 | 2 | 2 |
| SShield | 3 | 3 | 2 | 3 | 3 |
| Sadim | 3 | 2 | 2 | 2 | 2 |
| Saqr Icons | 4 | 4 | 3 | 3 | 4 |

One line each:

- Nour technical 3: clean TypeScript, zero runtime dependencies, Arabic folding with a parity test; English absent.
- Nour security 3: a real internal audit with tests for nine fixes; S-10, S-11 and SafeSearch-off still open.
- Nour maintainability 3: well documented and dependency-free, but 26,000 lines and 18,000 doc lines with drift, and
  CI minutes for the month already spent.
- Nour maturity 2: deployed and fresh, but a 200,000-article Arabic reference plus headlines, with self-graded quality
  of nDCG 0.40 Arabic and 0.24 English on 90 queries.
- Nour complexity to value 2: images, Ask Wasl, sponsors and calendars were built before English results or human
  judgments existed.
- SShield technical 3: reuses Firefox's vendored adblock-rust and a sound signed-bundle design; two copies of the
  pipeline.
- SShield security 3: Ed25519 with a pinned key, verified live; the stand-alone publish fails and its default host
  is dead.
- SShield maintainability 2: a crawler, two pipelines, 13 upstream lists and a commercial layer for one person.
- SShield maturity 3: signed lists live and consumed by Sadim's beta.
- SShield complexity to value 3: the core is a thin, sensible wrapper; the crawler and paid tiers are premature.
- Sadim technical 3: careful patch tooling, verified sources and signed MARs; b1 shipped with 359 branding faults and
  no exe manifest.
- Sadim security 2: unsigned installer, wide feature surface, 2 of 11 release runs succeeded, the security-release
  rule never exercised.
- Sadim maintainability 2: 88 patches, 269 replaced files and 24,500 lines on Firefox internals against a two-week ESR
  cadence; only the automation keeps it above 1.
- Sadim maturity 2: a public beta with about three downloads per asset, all likely internal.
- Sadim complexity to value 2: Tor, VPN, ads, Arc import and two tab layouts before one on-time security release.
- Icons technical 4: consistent geometry, font and framework packages; only two tests.
- Icons security 4: static assets and MIT code with little attack surface.
- Icons maintainability 3: cheap, but no upstream sync and a licensing layer to keep straight.
- Icons maturity 3: live site and packages, not published to npm.
- Icons complexity to value 4: small effort, used across every product.

## 7. Top 10 problems, ranked by severity

1. **Sadim beta 1 is public with Mozilla's name and art in it.** `sadim.exe` names Mozilla Corporation and the Firefox
   trademark, the uninstall entry says publisher Mozilla, and fox illustrations remain (PR #54, Reported; b1 published,
   Verified). Fix: merge #54, ship b2 at once, make `scripts/check-package-names.py` a blocking job in `release.yml`,
   and pull b1 from the download page until b2 exists.
2. **Sadim's security-release promise is untested and the build is fragile.** 2 of 11 release runs succeeded; the Linux
   job takes 3 h 52 min of a 6 h limit; no ESR point release has passed through yet; the internal audit's U2 and U5
   remain open (Verified and Reported). Fix: rehearse a full point release on a branch before 2027-01-08; add a deadline
   alarm issue when Mozilla publishes; remove the "two days" line from public pages until three releases meet it.
3. **Sadim's scope exceeds what one person can keep patched.** Tor, VPN, blocker, crawler, crash intake, updater, ads,
   Arc import (section 4.6, Opinion). Fix: freeze features; ship Tor, VPN and sponsored as off-by-default or remove them
   until the release process is boring.
4. **Sadim's Windows installer is unsigned.** Certificate table empty (Verified). Fix: apply to SignPath Foundation now
   that b1 exists (`docs/RELEASING.md:32-47`); until then show the SmartScreen warning and SHA256SUMS on the download
   page.
5. **Nour returns Arabic results to English queries while being Sadim's English default.** `python tutorial` gave 10 of
   10 ar.wikipedia.org in 2.6 s (Verified). Fix: make DuckDuckGo Sadim's default for English until English Wikipedia
   is indexed; index English leads through R2 (`docs/ROADMAP.md:130`).
6. **Nour's quality figures are graded by the agent that tunes the ranking.** One AI judge, 90 queries, nDCG 0.40 and
   0.24 (Verified). Fix: freeze a held-out set of 300 queries, have two people grade it, and quote only those numbers.
7. **Nour stores summaries from outlets whose terms forbid it.** France 24, Al Jazeera English, DW and BBC business
   use (Verified); 22 feeds unreviewed. Fix: drop or ask permission for the four flagged feeds, review the 22 before
   any sponsored result or paid API goes live.
8. **SShield's stand-alone repository cannot publish and points clients at a dead host.** `tools/sign.mjs:100`
   DECODER error; `server.json:3` host answers 404 (Verified). Fix: accept a raw base64 or newline-stripped PKCS #8
   key in `sign.mjs` (or store the secret as PEM with real newlines), set `server.json` to the live host or deploy the
   new one, and retire one of the two pipeline copies.
9. **SShield's bundle and free terms do not carry the third-party licences properly.** Only names and URLs for
   GPL-3.0 and CC BY-SA lists; badge and no-resale conditions attach to a mostly GPL feed (Verified texts, Opinion on
   effect). Fix: put the GPL-3.0 and CC BY-SA 3.0 texts in every bundle; limit badge terms to SShield's own data and
   the service level.
10. **Saqr Icons overstates its licence.** "2,055 interface icons under CC BY 4.0" on a set that is Lucide's geometry
    restyled; the first release omitted Lucide's ISC notice for three days; SShield's dependency record repeats
    CC BY 4.0 only (Verified). Fix: headline "based on Lucide (ISC); Saqr Tech's changes CC BY 4.0", fix downstream
    records, or relicense Saqr's changes under ISC to make the set one licence.

Also worth fixing (documentation drift, all Verified): Nour `AGENTS.md:24` says nothing is deployed; Nour's file-limit
figures (75% and 95%) predate packing; SShield `README.md:8` says every six hours; the internal Sadim `docs/RELEASING.md`
still says nothing is released. With most text written by agents, stale documents mislead the next agent.

## 8. What works well

- Sadim verifies Mozilla's and Tor's signatures before building, pins every action by commit, and signs MARs with
  offline-made 4096-bit keys behind an approval step (Verified headers and files). Many forks skip one of these.
- Sadim's patch discipline is tooled: every patch has a reason, `check-patches.py` and `rebase-check.py` run on each
  pull request, and overlays fail loudly when Firefox moves a string (Verified files, upstream check green).
- Sadim's trademark statement and brand strings are right in the source; the fix for the binaries is written and has a
  regression check (PR #54).
- Nour has zero runtime dependencies, attributes Wikipedia correctly, and its internal audit found and fixed real
  resource-exhaustion bugs with tests (S-1, S-3, S-9).
- Nour's eval tooling is honest about its own limits and keeps every run and report in the repository.
- SShield chose list sources by licence and refused non-commercial ones, signs with a pinned Ed25519 key, and reuses
  the blocker engine Firefox already vendors instead of adding a crate.
- Saqr Icons now ships the Lucide and Feather notices in every package and is consistent enough that four products
  share it without friction.

## 9. Method notes and limits

- I did not build Sadim, run the Rust tests, or test the crawler.
- I did not read D1 contents, Cloudflare dashboards or secrets, so Nour and SShield usage cannot be measured beyond
  public signals.
- Pull request #54's findings are the agent's own report; I verified that b1 is public and the PR open, not each of
  the 359 items.
- The internal Sadim audit predates the MAR keys and the public repository; its counts are cited as a snapshot.
