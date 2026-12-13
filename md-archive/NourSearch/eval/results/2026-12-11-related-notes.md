# Related searches from the article, the results and the news (2026-12-11)

What changed: related searches come from three sources instead of one (`worker/src/related.ts`): the panel article's
lead links (the extras' `l`, `builder/src/links.ts`), titles among the matches that carry the query's main words, and
subjects the day's headlines named in two outlets or more; up to 8 after the results and, on a wide screen, the first 4
of the article's links as "See also" under the panel's facts. Ranking is not touched.

Measured on one machine shared with other work, against `iiGreenFOXYT/quiet-results` (97b7d5a) on
`http://127.0.0.1:8792`, with the same local D1 (640 stories, the newest 2026-12-10 21:28 UTC) and the
200,000-article release of 2026-12-06; after, the same release with `builder/src/addLinks.ts` run on it.

## Ranking

`node eval/src/cli.ts run` then `score`, before and after:

| | ar nDCG@10 | ar MRR@10 | en nDCG@10 | en MRR@10 |
| --- | --- | --- | --- | --- |
| Before | 0.772 | 0.887 | 0.707 | 0.864 |
| After | 0.772 | 0.887 | 0.707 | 0.864 |

The ranked addresses of all 40 queries and of the 12 spelling pairs are identical before and after.

## Page weight

Every results page of the 40 queries and of eight more (نجيب محفوظ, القاهرة, giza, غزة, محمد صلاح, الأهلي,
الإسكندرية, جمال عبد الناصر), each in both languages (94 pages), HTML plus `nour.css` (plus `answers.css` when linked):

| | Heaviest page | Change per page |
| --- | --- | --- |
| Before | 45,163 B («الذكاء الاصطناعي», ar) | |
| After | 46,102 B («جامعة القاهرة», ar) | median +1,147 B, from -758 to +1,827 |

`nour.css` grows from 23,385 to 23,645 bytes (the "See also" heading and the rule that hides its links from the list
on a wide screen). Every page stays under the 50,000-byte budget.

## CPU per search (Node, this machine)

The perf command (`2026-12-11-related-perf.md`, five runs per query) moved by up to 4 ms between two runs of the same
code on this machine, so the comparison below runs each tree's `handle` over the same shard bytes and D1 file, 11
cold runs per query, twice each, alternating:

| Cold, median of the 40 queries' medians | p50 | p95 | Max |
| --- | --- | --- | --- |
| Before (two runs) | 3.88, 3.84 | 6.00, 5.92 | 7.61, 7.30 |
| After (two runs) | 4.18, 4.27 | 6.10, 6.16 | 7.34, 7.65 |

Per query, best run after minus best run before: median +0.23 ms, p95 +0.44 ms, max +0.48 ms («نجيب محفوظ»). Warm,
51 runs: «كأس العالم 2026» 2.15 and 2.18 ms before, 2.52 and 2.39 after; «الذكاء الاصطناعي» 2.25 and 2.17 before,
2.40 and 2.59 after. The cost is the larger `x/` files (the largest 71,032 to 85,179 bytes: about 0.05 ms more to
parse each, two per search), folding the first 20 stories' headlines for news subjects (about 0.3 ms at most), and
the merge (about 0.05 ms).

«الذكاء الاصطناعي» stays the slowest cold search on both trees in the perf command: 11.55 ms before and 11.85 ms after in
its last runs, 4.45 to 4.79 ms at best over 51 cold runs; AGENTS.md section 7 already names it.

## Reads per search

Through the `ASSETS` binding, cold, over the 40 queries: 1,250 file reads before and 1,253 after; at most 45 for one
search in both. News subjects read up to 3 `k/` and 3 `d/` files (`NEWS_TRIES`), only when a candidate exists: here
+1 for «الدوري المصري» and +2 for «أسعار البنزين». D1 queries per search are unchanged (2 to 4). No outside request is
added.

## The release

`node builder/src/addLinks.ts` on the unpacked release: 180,007 of 200,000 documents get links; `x/` grows from
27,492,509 to 45,335,599 bytes, no file is added; 3 to 8 minutes on 8 cores, depending on the machine's load.
