# Entity anchors: English names from Wikidata, 2026-12-11

Invention 10 of `docs/ENGINE.md` (PR #43, rank 1), measured alone on top of PR #30 (`iiGreenFOXYT/cross-language`).
One judge ([code]smith); no claim against any other engine.

## What changed

An English query is read in Arabic through Wikidata's English labels and aliases as well as Arabic Wikipedia's
language links (`worker/src/crossLang.ts`, `worker/src/entities.ts`): "wimbledon" now names «بطولة ويمبلدون», "nba"
names «إن بي إيه», "james webb space telescope" (four words, past the three-word runs of the title keys) names
«مقراب جيمس ويب الفضائي». When one name is the whole query, its article ranks as an exact title and the reading keeps
only results that carry every word of the name. The table holds 72,931 English names of the 70,000 most read
articles (`builder/src/entities.ts`, from `builder/src/names.ts`'s fetch of 199,799 items on 2026-12-11).

## Method

- Before: `origin/iiGreenFOXYT/cross-language` at `a41f142` on port 8842. After: this branch on port 8841. Same
  shards (`wiki-ar-20261206`), same local D1 (`news=2026-12-10T21:28:53.668Z`), same machine, runs a few minutes apart.
- World set: PR #39's 90 queries and 2,673 grades plus PR #30's 43 grades (2,716 pages), copied outside the branch.
  40-query set: this branch's `eval/queries.json` and `eval/judgments/codesmith.jsonl` (604 grades).
- Grades added: none. Every page the change brings into a top 10 was already graded.

## Relevance

| Set | Language | nDCG@10 before | after | MRR@10 before | after | Good result in top 3 before | after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| World (90) | Arabic (37) | 0.474 | 0.474 | 0.815 | 0.815 | 86% | 86% |
| World (90) | English (53) | 0.251 | 0.257 | 0.574 | 0.590 | 57% | 58% |
| 40 queries | Arabic (27) | 0.772 | 0.772 | 0.887 | 0.887 | 92% | 92% |
| 40 queries | English (13) | 0.760 | 0.760 | 0.938 | 0.938 | 85% | 85% |

| Segment | Queries | nDCG@10 before | after | MRR@10 before | after | Good in top 3 before | after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| English, Egyptian people and places (`docs/ENGINE.md` section 1: en-001, 002, 003, 007, 008, 009) | 6 | 0.441 | 0.441 | 1.000 | 1.000 | 6 | 6 |
| English queries the names read differently (en-020, en-022, en-037) | 3 | 0.415 | 0.520 | 0.722 | 1.000 | 2 | 3 |

Per query, only en-037 "wimbledon" changes its score: 0.425 to 0.727, the Championships' article from rank 6 to 1
(before, the reading had no name for the word, and articles whose English titles carry it came first: AFC
Wimbledon, the district, three years of the Championships). en-020 and
en-022 now read their whole four-word name in one run and keep the same score. The six Egyptian people and places
were already read through their English titles (PR #30), so the names add nothing there. The English gain rests on
one query: a segment of English entity queries named by an alias (not their English title) is what would measure it.

## Cost

| | Before | After |
| --- | --- | --- |
| CPU per search, 90 queries, new isolate, median of 5 runs (Node) | p50 4.23 ms, p95 8.43 ms, max 14.57 ms | p50 4.26 ms, p95 7.92 ms, max 14.02 ms |
| CPU per search, 40 queries, new isolate, median of 5 runs (Node) | p50 4.32 ms, p95 6.74 ms, max 9.63 ms | p50 4.31 ms, p95 7.68 ms, max 10.21 ms |
| Same, files kept, 90 queries | p50 1.75 ms, p95 2.96 ms | p50 1.72 ms, p95 3.09 ms |
| Reads per search (assets and D1), 90 queries, most | 58 ("gold price egypt" on PR #30) | 58 |
| Reads, the queries that changed | wimbledon 15, james webb space telescope 50, united nations general assembly 50, how to do cpr 43 | 21, 53, 52, 54 |
| Bundle (`wrangler deploy --dry-run`) | 220.92 KiB, 65.79 KiB gzipped | 6,428.48 KiB, 1,111.55 KiB gzipped |
| Table (`worker/src/entities.data.ts`) | none | 3,117,274 bytes, 925,390 gzipped |
| Script compile once per isolate (Node `vm.Script`) | 2.4 ms | 17 ms |
| Static asset files | 18,449 | 18,449 |
| Heaviest results page with its stylesheet | 44,687 bytes | unchanged (no page change) |

The 40 queries return the same lists before and after, so their p95 difference is the machine and the garbage
collector, not the names: the runs swing by about a millisecond either way (each run's p95: before 6.21 to 7.07 ms,
after 7.43 to 7.95 ms; on the 90 queries before 7.64 to 8.60 ms, after 7.41 to 8.04 ms). "gold price today" is over
10 ms before and after (PR #30's cost). The esbuild bundle writes each Arabic letter as a `\u` escape, which is why
the bundle grows twice the table's bytes; the 3 MB gzipped limit of Workers Free is not near.

## What it does not do

The reverse direction (an Arabic query finding an English page about its subject) is not built: on this base the
only English documents are 116 news stories, and none of them names the subjects of the Arabic queries with fewer
than ten results (المتحف المصري الكبير, الخوارزمي, the how-to queries); the English Wikipedia index is PR #21's. PR #30
already links an Arabic query's article to its English Wikipedia article.
