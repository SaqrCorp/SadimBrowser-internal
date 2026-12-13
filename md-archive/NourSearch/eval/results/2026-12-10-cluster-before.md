# Nour test set report, 2026-12-10

- Server: http://127.0.0.1:8792
- Index: `wiki=wiki-ar-20261206; news=2026-12-10T21:28:53.668Z`
- Run at: 2026-12-10T22:45:18.371Z
- Judges: codesmith; 561 pages graded
- Graded by two or more: 0; same grade: 0; two or more apart: 0

| Language | Queries | Judged | nDCG@10 | MRR@10 | Good result in top 3 | Unjudged in top 10 (mean) | No results |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ar | 27 | 26 | 0.797 | 0.870 | 88% | 0.0 | none |
| en | 13 | 13 | 0.618 | 0.773 | 69% | 0.0 | none |

| Language | Top 10 in the query's language | First result in the query's language | Most from one site other than Wikipedia (mean) | Most from one site, Wikipedia included (mean) | took_ms p50 | took_ms p95 |
| --- | --- | --- | --- | --- | --- | --- |
| ar | 100% | 100% | 2.40 | 8.59 | 13 | 28 |
| en | 1% | 0% | 1.00 | 9.92 | 17 | 23 |

Spelling pairs with the same top 3: 12 of 12.

Server time (`took_ms`, every search in the run): p50 13 ms, p95 28 ms.
