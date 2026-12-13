# Nour test set report, 2026-12-11

- Server: http://127.0.0.1:8803
- Index: `wiki=wiki-ar-20261206; news=2026-12-10T21:28:53.668Z`
- Run at: 2026-12-11T00:49:50.519Z
- Judges: codesmith; 604 pages graded
- Graded by two or more: 0; same grade: 0; two or more apart: 0

| Language | Queries | Judged | nDCG@10 | MRR@10 | Good result in top 3 | Unjudged in top 10 (mean) | No results |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ar | 27 | 26 | 0.772 | 0.887 | 92% | 0.0 | ar-026, ar-027 |
| en | 13 | 13 | 0.593 | 0.792 | 77% | 0.0 | en-013 |

| Language | Top 10 in the query's language | First result in the query's language | Most from one site other than Wikipedia (mean) | Most from one site, Wikipedia included (mean) | took_ms p50 | took_ms p95 |
| --- | --- | --- | --- | --- | --- | --- |
| ar | 93% | 93% | 2.27 | 7.20 | 11 | 18 |
| en | 6% | 0% | 1.00 | 7.50 | 10 | 18 |

Spelling pairs with the same top 3: 12 of 12.

Server time (`took_ms`, every search in the run): p50 9 ms, p95 16 ms.
