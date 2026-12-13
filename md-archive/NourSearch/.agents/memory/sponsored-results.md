---
name: Sponsored results
description: Nour's ads are direct-sold, contextual, labelled, one a page, counted per campaign and day, and switched off until a real campaign exists.
---

**Rule:** sponsored results are chosen on the server by the query's words, `request.cf.country` (never stored) and the
page's language; never by a profile. At most one a page, on the first page of All; above the first result only when
its keyword names at least the share of the query that result's title names (an exact title always wins). Labelled
"Sponsored" («إعلان») with "Why this ad" and "Hide ads from this sponsor". Never beside or about a topic in
`worker/src/sensitive.ts`. Counted only as impressions and clicks per campaign per UTC day (`sponsor_daily`), one
upsert per event, stopped at the campaign's daily cap; the live caps add up to at most 10,000. Clicks go through
`/ad/c/<id>` and pictures through `/img/s/<id>`, both read from the campaign's row. No ad network, pixel, third-party
script or ad cookie but the reader's own hide choice. `SPONSORS = "off"` in `worker/wrangler.toml` until the owner
approves a real, paid campaign; off means no D1 read at all.

**Why:** the owner asked on 2026-12-10 for "ads/sponsors that are not bloat or slop or annoying". Research of the
same day (`docs/research/ADS.md`) found that the products that keep ads private match by context, label plainly and
give advertisers totals; an ad network on the click path sends the reader's address to a third party.

**How to apply:** never put a fictional campaign in a migration, seed or shipped test; never read a redirect or image
address from the request; never add a column about a reader to `sponsor_daily`; keep `sponsor.css` linked only beside
an ad and the page under its 50,000-byte budget; change `docs/MONETIZATION.md` with any rule. Files:
`worker/src/sponsors.ts`, `sponsorView.ts`, `sponsorRoutes.ts`, `sensitive.ts`, `worker/public/sponsor.css`,
`packages/news/migrations/0004_sponsors.sql`, `worker/test/sponsors.test.ts`.
