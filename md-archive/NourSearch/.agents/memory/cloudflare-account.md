---
name: Nour deploys on its own Cloudflare account
description: Nour's Workers, D1, queue and R2 live on their own account (workers.dev nourengine), apart from Wasl's account kimo, so Nour's traffic can never stop Wasl.
---

**Rule:** Nour deploys on its own Cloudflare account, workers.dev subdomain `nourengine`. The search Worker is `search`
(`https://search.nourengine.workers.dev`), About Nour is `about` (`https://about.nourengine.workers.dev`), the ingest Worker and queue `nour-ingest`, the D1 database `nour-news`, the
R2 bucket `nour-wiki`. Wasl, the Saqr Tech website and Saqr Icons stay on kimo (workers.dev `sqr`). The account id
stays out of the repository: the deploy reads the variable `CLOUDFLARE_ACCOUNT_ID`.

**Why:** Cloudflare's free limits are per account (https://developers.cloudflare.com/workers/platform/limits/). Past
100,000 Worker requests a day every Worker on an account answers error 1027, so on kimo a busy day on Nour would have
stopped Wasl. R2 is also already enabled on this account (2026-12-10), which English Wikipedia needs. The owner
decided it on 2026-12-11, reversing the same day's move to kimo and restoring the decision of 2026-12-09. One product
per account: never spread one product over several accounts to stretch the free limits.

**How to apply:** estimate free-limit use against Nour's account alone. `https://nour.sqr.workers.dev` (kimo) is a
301 to the same path here; Wasl reaches Nour over HTTPS (no service binding across accounts).
