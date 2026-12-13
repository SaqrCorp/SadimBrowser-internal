---
name: Security audit, 2026-12-07
description: The second audit's fixes (Paymob replay, task links, day caps, resume pre-limit, keyed redirects) and the rules that keep them holding; open findings live in docs/SECURITY.md.
---
Rule: anything a payment provider does not sign is attacker-controlled; bind a payment to the signed transaction id,
once. A tool that acts later without a confirmation (scheduled tasks) may carry only links the user wrote. Every
route that makes a model or search call gets a day cap per account as well as its 10-minute window. A request that
skips the pre-body charge (x-wasl-resume) still gets a pre-body counter. A request carrying an API key never follows
a redirect. Error text from a provider never reaches the client.

Why: Paymob's HMAC covers the transaction but not `merchant_order_id`, so one paid transaction could be replayed
against every new checkout; an injected page could plant a daily task that reads a link carrying chat data;
`/api/suggest` and `/api/live/search` allowed thousands of uncounted model calls a day; the resume header bought
unlimited 12 MB body reads past every limit.

How to apply: new limits go in `server/src/auth/rateLimit.ts` and `userCounterKeys`; day windows use `DAY_PREFIX`.
`docs/SECURITY.md` holds the threat model, the controls table, the open findings ordered by severity, the free
Cloudflare dashboard steps (account 2FA, query-string redaction, a custom domain for WAF and Bot Fight Mode) and the
incident runbook; move a finding from Open to Fixed there when it ships. `server/wrangler.toml` keeps
`preview_urls = false`.

Second pass (same day, full audit): a replay marker must outlive whatever the user can delete, so paid transactions
live in `paid_transactions` with no user column. A link must never change account data on load (`/?fork` asks first).
A search must bound its scan before grouping (`SEARCH_SCAN`). The service worker and the HTTP cache must never keep
HTML at an asset address. Credential changes revoke API keys. Shared pages stay crawlable so their noindex is read.
