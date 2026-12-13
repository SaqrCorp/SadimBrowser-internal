# Engine pipeline: before (origin/main, 2026-12-13)

The baseline for the engine pipeline round (`eval/results/2026-12-13-engine-after.md`). The owner asked for this
round on 2026-12-12; the runs below were made after midnight UTC, so the files carry 2026-12-13, the date the numbers
were taken.

## Method and data

- Code: `origin/main` at the start of the round, run locally with `wrangler dev` (search Worker on port 8787) and in
  Node 24 by `node eval/src/cli.ts perf` (the Worker's handler on a fresh isolate per query).
- Wikipedia: the published release `wiki-ar-20261206` (200,000 articles, format 1: 16,399 files, 164,973,134 bytes;
  this release has no `x/` extras). No English build is bound (`WIKI_EN` off), so English queries read the Arabic
  build through its English titles, as in production today.
- News: a frozen copy of the local D1 database with 970 stories (557 Arabic, 413 English); the ingest was stopped for
  every run of this round, so before and after read the same rows.
- Queries: `eval/queries.json` (90: 37 Arabic, 53 English) and the 12 spelling pairs of `eval/variants.json`, graded
  against `eval/judgments/codesmith.jsonl` (one judge).

## Relevance

| Language | Queries | nDCG@10 | MRR@10 | Good result in top 3 | took_ms p50 | took_ms p95 |
| --- | --- | --- | --- | --- | --- | --- |
| ar | 37 | 0.403 | 0.739 | 76% | 6 | 10 |
| en | 53 | 0.241 | 0.571 | 57% | 9 | 12 |

Spelling pairs with the same top 3: 12 of 12. Server time over every search of the run: p50 7 ms, p95 12 ms.

## CPU per search (Node 24, this machine, ms)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 2.09 | 4.50 | 9.50 |
| Same request, files kept | 0.97 | 2.56 | 3.27 |

One run; runs on this machine vary by about 1 ms at p95 between identical runs (see the after report, where each
configuration ran twice).

## Page weight (HTML from the local Worker, stylesheet as deployed)

`nour.css` is served minified (`scripts/minify-css.mjs`): 39,064 bytes as committed, 25,145 bytes minified.

| Path | HTML bytes | Gzip | HTML plus minified `nour.css` |
| --- | --- | --- | --- |
| `/?hl=ar` | 14,161 | 4,734 | 39,306 |
| `/?hl=en` | 13,397 | 4,323 | 38,542 |
| `/search?q=سعر الذهب اليوم&hl=ar` | 22,462 | 5,329 | 47,607 |
| `/search?q=الأهرامات&hl=ar` | 21,984 | 5,231 | 47,129 |
| `/search?q=pyramids of giza&hl=en` | 20,452 | 4,972 | 45,597 |

## Latency from this machine (`node eval/src/cli.ts latency`, wall time)

| Engine | Language | Requests | Failed | p50 ms | p95 ms |
| --- | --- | --- | --- | --- | --- |
| Nour (local) | ar | 37 | 26 | 13 | 35 |
| Nour (local) | en | 53 | 0 | 16 | 30 |
| DuckDuckGo Instant Answer API | ar | 37 | 0 | 98 | 115 |
| DuckDuckGo Instant Answer API | en | 53 | 40 | 106 | 120 |

The 26 failed Arabic requests to Nour were most likely the per-address limit (60 searches a minute) after the run's
other requests. Brave was skipped (no `BRAVE_API_KEY`). DuckDuckGo's API is not a result list, so it times only the
network path.

## News polling (simulation, every feed every 15 minutes)

From the snapshot's `published_at` over 3 days, 34 feeds with stories, 15-minute ticks: 3,264 feed polls a day, about
4,899 queue operations, a story's delay from publication to the poll that finds it mean 6.4 minutes, p50 6.2, p95
14.2, max 15. The script and every policy compared are in the after report.
