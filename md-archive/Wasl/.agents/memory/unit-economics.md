---
name: Unit economics, cost ceilings and cost-aware routing
description: Why every model call is priced twice, why ceilings use the shadow cost, how economy levels work, and what was deliberately left out.
---
Rule: every model call is priced with `callMicros` (`packages/core/src/economics.ts`) as real cost (what is billed:
nothing on `price.freeTier` or Workers AI) and shadow cost (list price, `cachedInput` for cached tokens, else
`neurons × NEURON_USD`). Both go to `model_costs` (migration 25). An account's 30-day shadow cost is held against its
plan's ceiling (`ceilingUsd`: net revenue after `vatRate` (0 while not VAT-registered) and Paymob's 2.75% + EGP 3
with 14% VAT on the fee (`PAYMOB_FEE_VAT`, owed either way), times
`1 - targetMargin`; Free from `economics.free`). Levels: `lean` at 70% (Auto picks `routing.small`, backups cheapest
first), `brief` at 90% (700 output tokens, 6,000 input per call, 16,000 per message, `BRIEF_NOTE`), `over` at 100%
(429 `quota_exceeded` `limit: "cost"` with the day it frees up). Admins and `enforce: false` are always `normal`.
Light turns (`lightTurn`) go to `routing.small` for everyone.

Why (2026-12-07): free tiers and notebooks hide the real price, so a real-cost ceiling would be met only after the
free tier ends and the bill arrives. Measured (`docs/BUSINESS_PLAN.md`): Plus nets 12,261 piastres ($2.45), ceiling
$0.98 a month; Enterprise $33.81; Free $0.47. A short Arabic message costs $0.0019 on the large model and $0.00024 on
the small one; 10 of 20 representative messages are light. Plus's ceiling holds about 515 large-model messages a
month against an allowance of 750 a day: the owner must choose a price, a margin or the small model's share.
2026-12-09: the owner chose to raise Plus within EGP 199 to 249 and to promise only what the ceiling holds. Plus is
EGP 199 (not VAT-registered: net $3.79, ceiling $1.51), the lowest price whose full-model messages (`fullMessages`:
70% of the ceiling at `typicalMessageUsd` $0.00107, rounded down to 50) cover a 30-a-day user: about 950. Never
promise a number by hand: plans show `PlanOffer.fullMessages`, which follows the price and the config.

How to apply: `backupOrder` reorders backups cheapest first only for `lean` and `brief`; light turns keep registry
order (reordering moved load off the free tiers and broke the Workers AI tests). Config defaults are functions
(`.default(() => ...)`) so one parsed config never shares objects with another. A new model call path must go
through `meterRun` or `meterCall` with the account's plan. Not built on purpose: a response cache (answers are
personal), cohort reports, counting the safety check per account, and a replacement for Kaggle and Colab hosting
(their terms appear to forbid serving a public product; see `docs/OPERATING_MANUAL.md`). Migration 25 (23 is the
status page, 24 Contact us).
