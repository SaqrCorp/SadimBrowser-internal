---
name: Payments switch
description: Payments stay off, and plans, API keys and payment terms stay hidden, until the owner switches them on in /admin after setting up Paymob.
---
Rule:
- One JSON row in `app_settings` (migration 21, key `payments`): `{ enabled, publicKey, integrations: { card?,
  wallet?, kiosk? } }`, read and written by `server/src/store/payments.ts` (30 s cache per database).
  `WASL_CONFIG.billing.paymob` is only the default for the key and integration ids. Secrets stay Worker secrets.
- Live = switched on and nothing in `PAYMENT_NEEDS` missing, `legal` included: the `legal_pages` switch must be on
  (2026-12-09), because a buyer accepts the Terms; turning the legal pages off stops new checkouts. Sell only through `livePaymob`; the Paymob callback
  uses `settings.paymob` alone so a payment from before a switch-off still lands.
- `commercialModels` (owner, 2026-12-09): missing while the running config (`settings.config`, read on every resolve)
  has any notebook endpoint, or a model with `use` (`preview`, `noncommercial`) in a primary role: `routing.default`,
  `small`, `toolCaller`, `reviewer`, or a model people can pick (`commercialBlockers`, core `commercialUse.ts`). A backup
  or a reader alone is allowed. Kaggle's and Colab's terms forbid serving notebooks as a commercial service, and a
  provider's preview model is not for production. Never sell around it; a new preview or non-commercial model gets
  its `use` mark before it takes a primary role.
- `/api/info` `payments` drives the web app: Settings, Plan and API keys show only when true or to an admin; the
  legal Markdown's `::: payments` / `::: no-payments` blocks are filtered by it (`parseLegal(md, { payments })`).
- Legal sections are `## #. Title`, numbered at render; refer to sections by name, never by number.

Why: owner (2026-12-06): "disable payments and hide their text in terms and policies until I enable them from
/admin after linking Paymob (bank account, payment methods)".

How to apply: any new paid feature or text about plans, prices, refunds or API keys goes behind `livePaymob` /
`info.payments` in code and inside `::: payments` in the legal pages, in both languages.

2026-12-09 (owner): launch with cards and mobile wallets only. The kiosk (Fawry) code and its admin field stay,
with a hint to leave it empty, until its pending flow is tested. Saqr Tech is not VAT-registered: pricing, the plan
page and the terms say no VAT is added (`plan.noVat`, `pricing.currency`), natively in both languages.

2026-12-07: see [portals.md](portals.md). Plans moved to `/account/plan`, API keys to `/developers/keys`; `?billing=done` is forwarded there.
