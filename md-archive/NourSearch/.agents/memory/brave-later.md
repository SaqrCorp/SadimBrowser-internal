---
name: Own index now, Brave later
description: Nour answers from its own index; the Brave Search API comes only in v0.6, as a capped fallback for queries Nour cannot answer.
---

**Rule:** Nour builds and ranks its own index (Arabic Wikipedia, news, then curated sites and a wider web index).
The Brave Search API is added in v0.6 and no earlier, only for a query with no relevant result of Nour's own, behind
`BRAVE_DAILY_CAP` (33 a day by default, inside the $5 monthly credit), with each result labelled as Brave's.

**Why:** the owner decided on 2026-12-10: "own index now, Brave Search API later". A search engine that forwards
most queries to another index is that index's front end, and every call past the free credit costs $0.005
(https://api-dashboard.search.brave.com/documentation/pricing).

**How to apply:** do not add Brave, Bing or any paid search API to the search path before v0.6
(`docs/ROADMAP.md`). Measuring against Brave and DuckDuckGo in `eval/` is allowed and expected
(`node eval/src/cli.ts latency`, at most 30 Brave calls a run). Read Brave's terms on storing results before
building v0.6.
