# Wikipedia in more languages: sizes, free-tier shares and costs (2026-12-11)

Research and arithmetic only: nothing was built, uploaded or changed in a repository. Inputs: PR #21
(`origin/iiGreenFOXYT/wiki-en`, read with `git show` in a clone), the local English sample in
a local build, the 100,000-article English sample in a local build, the Arabic release in
a local copy, Wikimedia's API and dump listings, and Cloudflare's pages, all read on 2026-12-11.
The arithmetic is in `docs/research/languages-calc.py`.


Labels: **measured** (counted here), **cited** (a page named with its date), **projected** (arithmetic from measured
numbers, the method stated), **UNVERIFIED** (neither).

## 0. The short answer

1. Storage and writes are not what limits more languages. Every one of the six languages fits R2's free storage and
   Class A operations alone, and all six fit together when trimmed (section 6). Full English alone passes the
   50% design line on storage on an upload day (54% to 85% at the peak; 28% to 44% averaged over the month).
2. Reads per search limit them. A Latin-script search on a new isolate reads up to 43 R2 objects (measured in PR #21).
   With no cache hit, 1,000 such searches a day use 12.9% of R2's 10 million free Class B reads a month; 10,000 a day
   use 129%. This does not depend on how many languages or articles there are, only on how many searches read R2.
3. The upload in PR #21 cannot finish as written. Cloudflare's REST API allows 1,200 R2 requests per five minutes per
   account (cited below); a 200,000-article build is about 15,300 to 16,600 objects, at least 64 minutes of puts at
   that rate, and the upload job's timeout is 30 minutes, with 16 requests at once and 3 tries and no backoff.
4. The current builder holds a build under 19,000 files, which allows about 250,000 articles per language at the
   present file sizes. Anything larger needs a builder change, which for full English also means memory work
   (UNVERIFIED how much).

## 1. Measured per-article numbers

Counted with `find` and `du -sb` on 2026-12-11.

| Build | Articles | Files | Bytes | Bytes per article | Files per article | Largest file |
| --- | --- | --- | --- | --- | --- | --- |
| Arabic release `wiki-ar-20261206` (a local copy) | 200,000 | 18,399 | 191,030,431 | 955 | 0.0920 | 71,032 (`x/`) |
| English sample (a local build, 1 dump file of 67) | 20,000 | 2,161 | 16,560,150 | 828 | 0.1081 | 21,646 (`t/`) |
| English sample (`wikien-data/wiki-en-100k`, same dump file) | 100,000 | 8,314 | 58,265,654 | 583 | 0.0831 | 22,733 (`t/`) |

By folder:

| Folder | Arabic 200k: files / bytes | English 20k: files / bytes | English 100k: files / bytes | How it grows |
| --- | --- | --- | --- | --- |
| `d/` documents, 20 per file | 10,000 / 95,262,936 | 1,000 / 6,267,369 | 5,000 / 28,469,258 | Linear: N / 20 files, about 285 to 313 bytes an English article |
| `t/` postings | 3,201 / 39,304,519 | 701 / 7,296,627 | 1,834 / 20,041,753 | With the vocabulary (each stem keeps at most 200 postings): English 20k to 100k fits N to the power 0.628 |
| `k/` title keys | 1,799 / 16,569,538 | 363 / 2,371,768 | 990 / 6,570,936 | English fits N to the power 0.633 |
| `s/` suggestions | 1,398 / 12,400,509 | 96 / 624,079 | 489 / 3,183,397 | About linear, 32 bytes an article; the builder caps it at 1,900 files |
| `x/` extras (Arabic only) | 2,000 / 27,492,509 | none | none | Not built for English |
| `meta.json` | 1 | 1 | 1 | |

The Worker's static assets: 18,399 shard files plus 50 other files in `worker/public` = 18,449 of the 20,000 files a
version allows (92.2%, past the 90% stop line). `AGENTS.md` on `quiet-results` still says 16,399 and 82%
(section 7); `docs/ARCHITECTURE.md` and `docs/DEPLOYMENT.md` say 18,399. Nothing more can go into static assets.

R2 objects read per Latin-script search on a new isolate (PR #21, `eval/results/2026-12-10-wiki-en.md`, measured
there): 13 to 43, mean 36 on the 100,000 sample; most are the `d/` files of the 30 rerank candidates
(`RERANK_DEPTH`). Planning number here: **43**.

### Projection method

Projected files and bytes for N articles (`calc.py`): `d/` = N / 20 files at 284.69 bytes an article; `t/` and `k/` by
the power fits above from 100,000 articles; `s/` linear (no file cap, as R2 needs none). This "central" model gives
2,124 files and 16.0 MB at 20,000 (measured 2,161 and 16.6 MB) and 8,314 files and 58.3 MB at 100,000 (the fit point).
The "upper" model is linear at the 100,000 sample's rates (583 bytes and 0.0831 files an article); it overstates `t/`
and `k/`, which grow slower than the article count. Both are projected; the other five languages use English's rates,
UNVERIFIED (accented letters take two bytes in UTF-8, so their `d/` files are probably a few per cent larger).

## 2. Article counts and dumps

Article counts from each wiki's `api.php?action=query&meta=siteinfo&siprop=statistics` at 2026-12-11 01:01 UTC (cited).
Dump sizes from the directory listings on dumps.wikimedia.org, 2026-12-11 (cited).

| Wiki | Articles | CirrusSearch dump 20261206 (what the builder reads) | Legacy `pages-articles-multistream.xml.bz2` (latest) | MediaWiki Content File Export `mediawiki_content_current` 2026-12-01 (bzip2) | Enterprise HTML (last on dumps.wikimedia.org, 20250320) |
| --- | --- | --- | --- | --- | --- |
| enwiki | 7,276,042 | 67 files, 42.19 GB | 27.13 GB (2026-12-03) | 20 files, 46.89 GB | 140.27 GB |
| frwiki | 2,793,667 | 21 files, 13.28 GB | 7.36 GB (2026-12-02) | 4 files, 10.09 GB | 47.11 GB |
| eswiki | 2,155,444 | 16 files, 8.71 GB | 5.46 GB (2026-12-02) | 3 files, 7.02 GB | 27.19 GB |
| dewiki | 3,171,150 | 20 files, 11.92 GB | 8.33 GB (2026-12-02) | 4 files, 11.67 GB | 33.05 GB |
| trwiki | 713,131 | 3 files, 2.15 GB | 1.15 GB (2026-12-01) | 1 file, 1.40 GB | 6.81 GB |
| idwiki | 807,328 | 3 files, 2.62 GB | 1.37 GB (2026-12-01) | 2 files, 1.77 GB | 8.36 GB |
| arwiki (for comparison) | 1,342,346 | 8 files, 5.71 GB | | | 27.86 GB |

What changes in January 2027 (cited: https://wikitech.wikimedia.org/wiki/Legacy_content_dumps_sunset and
https://wikitech.wikimedia.org/wiki/MediaWiki_Content_File_Exports, read 2026-12-11; the dumps front page says "These
XML dumps are deprecated and will be sunset in January 2027"):

- Six legacy dumps stop after January 2027: `pages-meta-current` (multi-file and recombined), `pages-meta-history`
  (bz2 and 7z) and `stub-meta-history` (multi-file and recombined). The page says "There will be no changes to any of
  the other dumps." `pages-articles-multistream` is not among the six.
- The replacement is the MediaWiki Content File Exports (`/other/mediawiki_content_current/<wiki>/<date>/xml/bzip2/`,
  ready when `SHA256SUMS` exists), monthly, delayed 7 to 10 days from November 2026, same XML format.
- Nour's builder reads the CirrusSearch dumps (`/other/cirrus_search_index/`, weekly: 20261115, 20261122, 20261129,
  20261206 listed), which the sunset page leaves unchanged. So the January 2027 change does not touch the builder's
  paths, as far as these two pages say. `AGENTS.md` section 7 ("the builder's download paths will change") is broader
  than the source; whether the CirrusSearch dumps continue long term is UNVERIFIED.
- Enterprise HTML dumps on dumps.wikimedia.org stop at the 20250320 run; newer ones need a Wikimedia Enterprise account
  (free, per the dumps front page). Nour does not need HTML.
- Downloads: Wikimedia enforces its User-Agent policy and caps dumps at 3 connections per IP (dumps front page,
  2026-12-11).
- Correction to PR #21: the English CirrusSearch dump has **67** data files (`enwiki_content-20261206-00000` to
  `-00066`), not 69; the listing has 69 links because it also shows `../` and `_SUCCESS`. The sample is 1 file of 67.

## 3. Cloudflare limits (read 2026-12-11)

| Limit | Workers Free | Source (page's own date) |
| --- | --- | --- |
| Workers requests | 100,000 a day, reset 00:00 UTC (error 1027) | https://developers.cloudflare.com/workers/platform/limits/ (2026-11-25) |
| CPU per invocation | 10 ms (HTTP and Cron) | same |
| Subrequests | 50 per invocation; 1,000 to internal services | same |
| Cache API calls | 50 per request, "shares the same quota as subrequests" | same |
| Static assets | 20,000 files per Worker version, 25 MiB per file; requests to assets free | same; https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ (2026-11-12) |
| Number of Workers | 100 | workers/platform/limits (2026-11-25) |
| R2 storage | 10 GB-month a month (average of each day's peak; Standard only) | https://developers.cloudflare.com/r2/pricing/ (2026-12-08) |
| R2 Class A | 1 million a month (PutObject, ListObjects, ListBuckets, PutBucket, ...) | same |
| R2 Class B | 10 million a month (GetObject, HeadObject, ...); DeleteObject free | same |
| R2 REST API | 1,200 requests per five minutes across all R2 REST operations on the account; "for high-throughput object operations, use the S3-compatible API or Workers API" | https://developers.cloudflare.com/r2/platform/limits/ (2026-12-08) |
| KV | 100,000 reads, 1,000 writes a day; 1 GB | https://developers.cloudflare.com/kv/platform/pricing/ (2026-11-24), kv/platform/limits (2026-10-30) |
| D1 | 5 million rows read and 100,000 written a day; 5 GB total, 500 MB a database, 10 databases; 50 queries per invocation | https://developers.cloudflare.com/d1/platform/pricing/ (2026-10-30), d1/platform/limits (2026-11-30) |
| Vectorize | Its page lists 30 million queried and 5 million stored dimensions a month on Free; the Workers pricing page says "Vectorize is currently only available on the Workers paid plan" (conflict unchanged). Not used by the shards | vectorize/platform/pricing (2026-12-08), workers/platform/pricing (2026-12-08) |
| Service bindings | "Requests made from your Worker to another worker via a Service Binding do not incur additional request fees" (stated for billing; whether they count against Free's 100,000 a day is UNVERIFIED) | workers/platform/pricing (2026-12-08) |
| Cache API on workers.dev | Works only on a custom domain | https://developers.cloudflare.com/workers/runtime-apis/cache/ (2026-12-04) |

Paid prices (cited, same pages): R2 Standard $0.015 per GB-month, rising to $0.0185 (new subscriptions from
2027-01-01; Nour's, started 2026-12-10, moves on 2027-03-15); Class A $4.50 and Class B $0.36 per million; usage
rounded up to the next million operations or GB-month. Workers Paid: $5 a month minimum, 10 million requests a month
included then $0.30 per million, 30 million CPU-ms included then $0.02 per million.

## 4. Each language at full size, in R2 (projected)

One build per language, rebuilt monthly, the old version deleted after the pointer moves (PR #21's design). Ranges are
central to upper. Design line 50%, warning 70%, stop 90%.

| Wiki | Articles | Files (Class A per upload) | Bytes | Class A share a month | Storage on upload day (two builds) | GB-month share | REST time to put and delete at 4 a second | Release `.tar.gz` (39% as Arabic) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| en | 7,276,042 | 441,397 to 604,930 | 2.70 to 4.24 GB | 44.1% to 60.5% (past 50% in the upper case) | 5.40 to 8.48 GB, **54% to 85%** (past 50%, upper past 70%) | 27.9% to 43.8% | 61 to 84 hours | 1.05 to 1.65 GB (GitHub allows under 2 GiB a file) |
| fr | 2,793,667 | 176,338 to 232,265 | 1.10 to 1.63 GB | 17.6% to 23.2% | 2.20 to 3.26 GB, 22% to 33% | 11.4% to 16.8% | 24 to 32 hours | 0.43 to 0.63 GB |
| es | 2,155,444 | 137,842 to 179,204 | 0.87 to 1.26 GB | 13.8% to 17.9% | 1.73 to 2.51 GB, 17% to 25% | 8.9% to 13.0% | 19 to 25 hours | 0.34 to 0.49 GB |
| de | 3,171,150 | 198,969 to 263,649 | 1.24 to 1.85 GB | 19.9% to 26.4% | 2.48 to 3.70 GB, 25% to 37% | 12.8% to 19.1% | 28 to 37 hours | 0.48 to 0.72 GB |
| tr | 713,131 | 48,876 to 59,290 | 0.32 to 0.42 GB | 4.9% to 5.9% | 0.63 to 0.83 GB, 6% to 8% | 3.3% to 4.3% | 7 to 8 hours | 0.12 to 0.16 GB |
| id | 807,328 | 54,837 to 67,121 | 0.35 to 0.47 GB | 5.5% to 6.7% | 0.71 to 0.94 GB, 7% to 9% | 3.7% to 4.9% | 8 to 9 hours | 0.14 to 0.18 GB |
| All six, full | 16,916,762 | 1,058,258 to 1,406,460 | 6.57 to 9.86 GB | **106% to 141%** (past the free tier) | 9.27 to 14.10 GB with English doubled (93% to 141%, past 90%) | 68% to 102% (one day of overlap per language) | 147 to 195 hours | |

PR #21's upload refuses a plan whose day-peak storage passes 5 GB, so full English fails its own guard though its
monthly average stays under half. Only English is affected; each other language fits every R2 line alone.

The largest English build inside the 50% design line (central to upper): Class A 8.3 million to 6.0 million articles;
day-peak storage 6.7 million to 4.3 million. So about **4.3 million English articles** is the most that passes both
lines under the upper model, if nothing else is in the bucket.

None of these full builds can be made by the current builder: it holds a release under 19,000 files
(`MAX_WIKI_FILES`), which leaves room for `t/` and `k/` at their target size (12,000 bytes) up to about 250,000
articles; at 300,000 they would be squeezed to 45% as many files, each about twice as large (more CPU per search), and
past about 340,000 the documents alone fill the cap. The Arabic 200,000 build peaked under 3 GB of memory; a
multi-million build's memory on the 8-vCPU runner is UNVERIFIED.

## 5. Per-search limits at 1,000, 10,000 and 100,000 searches a day

These depend on searches, not on languages or articles: one Wikipedia build is read per search (`pickWiki`), so a
search costs about the same in any language. "Each language alone" is the row for that language's searches a day; "all
together" is the row for their sum. Arabic searches read static assets and add nothing to the R2 rows.

| Limit (Free) | Per search | 1,000 a day | 10,000 a day | 100,000 a day | Basis |
| --- | --- | --- | --- | --- | --- |
| R2 Class B, 10M a month, no cache hit | up to 43 reads | 1.29M, **12.9%** | 12.9M, **129%** (past 90%) | 129M, **1,290%** | measured reads (PR #21) |
| R2 Class B at the measured mean | 36 reads | 10.8% | 108% (past 90%) | 1,080% | measured |
| R2 Class B if rerank read no `d/` files (about 16 reads: pointer, meta, 1 to 4 `t/`, 1 `k/`, the 10 shown `d/` files) | 16 | 4.8% | 48% | 480% | projected, UNVERIFIED until built |
| Cache hit needed to stay under 50% / 70% / 90% of Class B (43 reads) | | none needed | 61% / 46% / 30% | 96% / 95% / 93% | projected; only on a custom domain (Cache API) |
| Workers requests, 100,000 a day: searches only | 1 | 1% | 10% | **100%** (stop) | |
| Workers requests with up to 10 pictures a results page through `/img/*` | up to 11 | up to 11% | up to 110% (past 90%) | up to 1,100% | `docs/ARCHITECTURE.md` section 10, UNVERIFIED |
| CPU per invocation, 10 ms | p95 6 to 7.6 ms for a full build | 60% to 76% at p95 (past 70% in some runs) | same | same | PR #21 Node runs (an upper bound for workerd); a full English build is expected to cost about what Arabic does (its own note) |
| R2 gets per invocation | up to 43 | 4.3% of the 1,000 internal-service subrequests, or 86% of 50 if they count there (UNVERIFIED which) | same | same | |
| Cache API calls per invocation, 50 | up to 86 on a custom domain (a `match` and a `put` per cold object) | **172%** | same | same | read in `worker/src/wiki.ts`; its errors are caught, so past 50 the cache saves less rather than the search failing, UNVERIFIED on Cloudflare |
| D1 rows read, 5M a day (news search, every language) | about 1,000 | 20% | 200% | 2,000% | ARCHITECTURE section 10 estimate "to measure", UNVERIFIED |
| D1 rows written by the R2 counter, 100,000 a day | at most 1 | at most 1% | at most 10% | at most 100% | PR #21 |
| KV as a shard store instead (not planned), 100,000 reads a day | 43 | 43% | 430% | 4,300% | arithmetic; and 1,000 writes a day means 16 days to load one 200,000 build |

The one-time build (the R2 rows of section 4 aside):

| Wiki | Download at 11.9 MB/s (3 connections, Arabic's measured rate) | Scan on 8 vCPU (15.2 to 93 MB/s of bzip2, Arabic and English measured rates) | Total | Where |
| --- | --- | --- | --- | --- |
| en | 59 min | 8 to 46 min | 67 to 105 min | `wiki-build.yml` on `blacksmith-8vcpu-ubuntu-2604`, timeout 150 min |
| fr | 19 min | 2 to 15 min | 21 to 33 min | same |
| es | 12 min | 2 to 10 min | 14 to 22 min | same |
| de | 17 min | 2 to 13 min | 19 to 30 min | same |
| tr | 3 min | under 2 min | 3 to 5 min | same |
| id | 4 min | under 3 min | 4 to 7 min | same |

Cost of the build: Blacksmith gives 3,000 free minutes a month and charges $0.004 a minute for 2-vCPU Ubuntu x64
(https://www.blacksmith.sh/pricing, read 2026-12-11). The 8-vCPU price and whether free minutes count per runner
minute are not on the part read: UNVERIFIED (at four times the 2-vCPU rate, $0.016 a minute, all six languages once is
about 130 to 220 minutes, $2 to $3.50, inside the free minutes if they count per minute). Disk for a 42 GB English dump
on the runner is UNVERIFIED. GitHub limits a job on GitHub-hosted runners to 6 hours and on self-hosted runners to 5
days (docs.github.com, Actions limits, 2026-12-11); which applies to Blacksmith is UNVERIFIED.

## 6. Trims that fit

The builder already keeps the most read articles by CirrusSearch's `popularity_score` (page views), so "top N by page
views" needs no new data.

| Plan | Articles | Files (Class A a month) | Bytes | Class A share | Storage, day peak (largest build doubled) | Needs |
| --- | --- | --- | --- | --- | --- | --- |
| A: each language at 200,000 (PR #21's N, current builder) | 1.2 million | 92,091 to 99,768 | 0.63 to 0.70 GB | 9.2% to 10.0% | about 0.82 GB, 8% | A working upload (section 7, check 1) |
| B: en 1M, fr, es, de 500k each, tr and id full | 4.02 million | 276,324 to 334,261 | 1.80 to 2.34 GB | 27.6% to 33.4% | 2.93 GB, 29% | Builder without the 19,000-file cap for R2 builds; upload by the S3 API or a Worker (REST would take 38 to 46 hours of puts) |
| All six full | 16.9 million | 1.06M to 1.41M | 6.57 to 9.86 GB | 106% to 141% | up to 14.1 GB | Does not fit: needs R2 paid, or rebuilding the large ones every second or third month |

Plan B keeps every storage and Class A line under 50%. Neither plan changes the Class B rows of section 5: at
10,000 R2 searches a day both are past the free tier without a cache hit of 61% or more, or fewer reads per search.

What would be paid, and how much (prices from section 3):

| Case | R2 | Workers | Month |
| --- | --- | --- | --- |
| 1,000 R2 searches a day, plan A or B | free (12.9% of Class B) | free | $0 |
| 10,000 a day, 43 reads, no cache | 12.9M Class B: 2.9M over, billed as 3M: $1.08 | free if pictures stay under about 90,000 requests a day | about $1.08 |
| 10,000 a day, 16 reads | 4.8M: free | free | $0 |
| 100,000 a day, 43 reads, no cache | 129M: 119M over: $42.84 | past 100,000 a day: Paid $5, 3M searches plus up to 30M picture requests: up to 23M over 10M: $6.90; CPU about 21M ms, inside 30M | about $55 |
| 100,000 a day, 16 reads | 48M: 38M over: $13.68 | as above | about $26 |
| All six full, monthly rebuild | Class A 1.06M to 1.41M: billed 2M, 1M over: $4.50; storage up to about 10.2 GB-month: 1 GB over: $0.015 to $0.0185 | | about $4.52 |

D1 is not priced in this table: at an UNVERIFIED 1,000 rows read per search, 10,000 searches a day pass D1's free
5 million rows a day for news in any language (section 5), and Workers Paid includes 25 billion rows a month.

## 7. Recommendation

Order and trim (each step only after the checks below pass):

1. **English at 200,000** (PR #21 as prepared): English is first-class (owner decision 1, 2026-12-11), the build and
   the guards exist, and plan A uses about 2% of R2's storage and Class A.
2. **French at 200,000**: the next international language and the one read across the Maghreb.
3. **Spanish at 200,000, then German at 200,000.**
4. **Indonesian and Turkish**: small enough to go full (807k and 713k articles, under 7% of any R2 line each) once the
   builder can pass 19,000 files; Turkish needs its own lower-casing first (below).
5. Then grow toward plan B (English to 1 million, the three large European languages to 500,000) only when the
   measured reads per search and the cache hit rate on the deployed Worker say Class B has room.

What must be checked before building any of them (the owner's rule: do not build until the free limits are checked):

1. **The upload path.** At 1,200 R2 REST requests per five minutes, a 200,000 build needs at least 64 minutes of puts
   and as long again for the deletes; `upload` in `wiki-build.yml` has a 30-minute timeout and `r2Upload.ts` sends 16
   at once with 3 tries and no backoff, so it would fail on 429s. Move the upload to the S3-compatible API (an R2 access
   key from the dashboard) or a Worker, or throttle to 4 a second with a timeout of several hours. Whether a refused
   (429) request counts as a Class A operation is UNVERIFIED.
2. **Reads per search on Cloudflare.** Measure R2 reads per search and the Cache API hit rate on the deployed Worker
   with a custom domain (on workers.dev the Cache API stores nothing). At 43 cold reads, Class B passes 90% at about
   7,000 R2 searches a day. Consider reading only the 10 shown documents (rerank from titles held in `t/` or `k/`):
   about 16 reads, UNVERIFIED until built.
3. **The 50-call quota.** A cold search on a custom domain makes up to 86 Cache API calls against a quota of 50 shared
   with subrequests, and up to 43 R2 gets that count either against 50 or against 1,000 (the pages do not say which).
   Confirm on the deployed Worker that a cold Latin-script search still answers.
4. **One build per search, chosen by language.** `pickWiki` sends every query without an Arabic letter to English.
   French, Spanish, German, Turkish and Indonesian are Latin script too, so routing needs the page language
   (`hl`, Accept-Language) or query language identification; searching two builds per query doubles reads and CPU.
5. **Text analysis per language.** `@nour/text` has stemmers for Arabic and English only. Each new language needs a
   light stemmer and stop words; Turkish needs Turkish lower-casing (I and İ, ı and i) before `fold`; German compounds
   are a known recall gap. Measure each on an eval set before shipping.
6. **D1 rows read per search** (an estimate of about 1,000, never measured). It limits search volume in every language.
7. **The builder for more than about 250,000 articles**: lift `MAX_WIKI_FILES` for R2 builds, keep `t/` and `k/` at
   their target size, and measure memory (Arabic 200,000 used under 3 GB).
8. **The alternative to R2 reads**, UNVERIFIED and worth one test: a language's shards as the static assets of a
   separate Worker (up to 20,000 files each, 100 Workers on Free), read through a service binding. Asset requests are
   free and unlimited, and service-binding requests carry no request fee on Paid; if they also do not count against
   Free's 100,000 a day, and an assets-only Worker can be a binding target, this removes Class B from the picture. Plan
   A would be six such Workers.
9. **Static assets are full.** The Arabic Worker is at 18,449 of 20,000 files (92.2%, past the 90% stop line).
   `AGENTS.md` section 7 still says 16,399 and 82%.
10. **R2's price** rises to $0.0185 per GB-month for Nour's subscription on 2027-03-15; nothing above depends on it
    while Nour stays inside the free tier.

## 8. Sources read on 2026-12-11

- Wikipedia statistics: `https://{en,fr,es,de,tr,id,ar}.wikipedia.org/w/api.php?action=query&meta=siteinfo&siprop=statistics&format=json`
- Dumps: https://dumps.wikimedia.org/ ; https://dumps.wikimedia.org/other/cirrus_search_index/20261206/ ;
  https://dumps.wikimedia.org/{wiki}/latest/ ; https://dumps.wikimedia.org/other/mediawiki_content_current/{wiki}/2026-12-01/xml/bzip2/ ;
  https://dumps.wikimedia.org/other/enterprise_html/runs/20250320/
- https://wikitech.wikimedia.org/wiki/Legacy_content_dumps_sunset ; https://wikitech.wikimedia.org/wiki/MediaWiki_Content_File_Exports
- Cloudflare: workers/platform/limits, workers/platform/pricing, workers/static-assets/billing-and-limitations,
  workers/runtime-apis/cache, r2/pricing, r2/platform/limits, kv/platform/pricing, kv/platform/limits, d1/platform/pricing,
  d1/platform/limits, vectorize/platform/pricing (all under https://developers.cloudflare.com/, dates in section 3)
- https://www.blacksmith.sh/pricing ; GitHub Docs, "About releases" (assets under 2 GiB) and Actions limits
- PR #21 (`origin/iiGreenFOXYT/wiki-en`): `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/ROADMAP.md`,
  `eval/results/2026-12-10-wiki-en.md`, `builder/src/{main,shards,r2Upload}.ts`, `worker/src/wiki.ts`,
  `packages/wiki/src/{r2,search}.ts`, `.github/workflows/wiki-build.yml`; `docs/SPIKE_WIKI.md`
