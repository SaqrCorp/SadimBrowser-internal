# Nour and other engines on the same queries

- `combined-before`: http://127.0.0.1:8811, run at 2026-12-11T04:37:34.781Z; wiki=wiki-ar-20261206; news=2026-12-10T21:28:53.668Z
- `combined-after`: http://127.0.0.1:8812, run at 2026-12-11T04:37:34.778Z; wiki=wiki-ar-20261206; news=2026-12-10T21:28:53.668Z
- `combined-review`: http://127.0.0.1:8812, run at 2026-12-11T05:35:09.263Z; wiki=wiki-ar-20261206; news=2026-12-10T21:28:53.668Z

- Judges: codesmith; 3261 pages graded, pooled from every run listed
- Answered: a results page came back (not blocked); with results: it listed at least one page
- Shared: the queries of that language every run answered with at least one result, runs that answered nothing left aside
- Query's language only: nDCG@10 with every result in another language counted as 0

| Engine | Language | Answered | With results | Judged | nDCG@10 | MRR@10 | Good result in top 3 | Shared queries | nDCG@10 shared | MRR@10 shared |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| combined-before | ar | 37 of 37 | 37 | 37 | 0.478 | 0.804 | 84% | 35 | 0.504 | 0.850 |
| combined-after | ar | 37 of 37 | 35 | 37 | 0.479 | 0.833 | 86% | 35 | 0.506 | 0.881 |
| combined-review | ar | 37 of 37 | 35 | 37 | 0.479 | 0.833 | 86% | 35 | 0.506 | 0.881 |
| combined-before | en | 53 of 53 | 53 | 53 | 0.226 | 0.522 | 53% | 51 | 0.233 | 0.542 |
| combined-after | en | 53 of 53 | 51 | 53 | 0.286 | 0.646 | 68% | 51 | 0.297 | 0.672 |
| combined-review | en | 53 of 53 | 51 | 53 | 0.284 | 0.646 | 68% | 51 | 0.296 | 0.672 |

| Engine | Language | Top 10 in the query's language | nDCG@10, query's language only |
| --- | --- | --- | --- |
| combined-before | ar | 100% | 0.478 |
| combined-after | ar | 95% | 0.479 |
| combined-review | ar | 95% | 0.479 |
| combined-before | en | 1% | 0.001 |
| combined-after | en | 1% | 0.001 |
| combined-review | en | 0% | 0.001 |
