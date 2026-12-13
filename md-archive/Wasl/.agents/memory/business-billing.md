---
name: Plans, Paymob, business API keys and the cost report
description: Free/Plus/Enterprise as prepaid 30-day passes paid through Paymob; Enterprise gets wasl_ API keys on an OpenAI-compatible /api/v1; every account's model calls are priced by provider for the owner's cost report.
---
Rule:
- Contracts in `packages/core/src/billing.ts`; plans and prices in `WASL_CONFIG.billing` (defaults EGP 199 / 5,000,
  750 / 3,000 messages a day, Enterprise 10,000 API requests a day). Migrations 17 (`checkouts`, `subscriptions`)
  and 20 (`api_keys`, `api_usage`, `model_costs`).
- A plan is a 30-day pass, not a recurring charge. Only the HMAC-signed Paymob callback (`/api/billing/paymob`,
  20 fields, SHA-512) with exactly the checkout's amount extends it, in one batch guarded by `paid_at IS NULL`.
  The secrets are `PAYMOB_SECRET_KEY` and `PAYMOB_HMAC_SECRET` (both or neither; no startup error). The reference
  travels as `special_reference` and comes back as `order.merchant_order_id`: verify with Paymob test keys first.
- Payments are off until the owner switches them on in /admin (payments-switch.md); check `livePaymob`, never
  `settings.paymob`, before selling anything.
- Refunds follow the Terms' "Refunds" (in error: in full; within 14 days: whole days left; our fault over 3 days: days
  added or refunded) and are made by hand in Paymob's dashboard. Since 2026-12-09 the signed refund or void callback
  takes back the 30 days that payment bought, once, never past now (`reverseCheckout`, matched by the signed order id
  in `paid_transactions.order_id`); a partial refund still takes the whole period. Days added by hand still go in
  `subscriptions` directly.
- A plan's cost ceiling counts only spending since the plan last changed (`subscriptions.started_at`, or the end of
  the last pass on Free): never count a pass's spending against the plan after it.
- `messageBudget(account, accounts, now, paidPlan(...))`: every caller (chat, tasks, `/api/usage`) looks up
  `subscriptionOf` first.
- API keys: SHA-256 only, `wasl_` prefix, max 10, managed only with a session; `findApiKey` is the only reader, so
  a key is never a session. `/api/v1` lives under `/api/*` on purpose (Workers `run_worker_first`, CORS, `accountsOff`).
  No web search, pages, sandbox, live data or memory for API requests.
- Costs: wrap any new account-paid run in `meterRun` (store/costs.ts). Provider comes from the endpoint (notebook =
  kaggle, groq.com = groq, workers-ai, else self); cost from the model's `price` (USD per million) at call time.

Why: owner (2026-12-06) chose "Business API keys and usage dashboard" to start earning toward an Egyptian GPU
cluster, then added a cost-per-user report from Groq and Kaggle and Plus and Enterprise plans through Paymob.

How to apply: new tables owned by an account go in `deleteUser` and, when bounded, `staleRows`; new paid
features check the plan through `subscriptionOf`, never a column on `users`.
