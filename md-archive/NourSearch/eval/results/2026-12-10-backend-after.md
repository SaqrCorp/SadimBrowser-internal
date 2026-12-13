# Nour test set report, 2026-12-10

- Server: http://127.0.0.1:8787
- Index: `wiki=wiki-ar-20261206; news=2026-12-10T02:29:13.675Z`
- Run at: 2026-12-10T19:44:23.760Z
- Judges: codesmith; 394 pages graded
- Graded by two or more: 0; same grade: 0; two or more apart: 0

| Language | Queries | Judged | nDCG@10 | MRR@10 | Good result in top 3 | Unjudged in top 10 (mean) | No results |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ar | 20 | 20 | 0.903 | 0.963 | 95% | 0.0 | none |
| en | 10 | 10 | 0.745 | 0.850 | 90% | 0.0 | none |

| Language | Top 10 in the query's language | First result in the query's language | took_ms p50 | took_ms p95 |
| --- | --- | --- | --- | --- |
| ar | 100% | 100% | 6 | 9 |
| en | 0% | 0% | 5 | 9 |

Spelling pairs with the same top 3: 12 of 12.

Server time (`took_ms`, every search in the run): p50 5 ms, p95 9 ms.
