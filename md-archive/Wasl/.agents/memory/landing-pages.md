# Public landing and pricing pages follow the launch billing

- `/welcome` and `/pricing` came from `iiGreenFOXYT/landing` (2026-12-06), written before Paymob billing. Merged on
  2026-12-07 onto the launch branch; the merge rewrote pricing to match what checkout charges.
- One source for plans: `planOffers(billing, freeMessagesPerDay)` in `packages/core/src/pricing.ts`, used by both
  `GET /api/billing` and `GET /api/pricing`. Never add a second price list (the feature had regional USD, SAR and
  EGP defaults and yearly prices; none exist in billing, so they were dropped). EGP only, a 30-day pass, no yearly.
- `GET /api/pricing` is `no-store` and carries `payments` (`paymentsLive`, false without a database). While it is
  false the paid plans read "Coming soon" with no button and nothing on the page or in the JSON-LD offers them for
  sale; FAQ entries carry `when: 'payments' | 'soon'`. Once live, the buttons go to `/?settings=plan`, which
  `Shell` turns into Settings, Plan.
- Copy must match the terms (`features/legal/content/terms.*.md`): a pass, not a subscription; 14-day refund of the
  whole days left; mistaken charges refunded in full; Paymob by card or wallet (no Fawry at launch); prices in EGP with no VAT added, as Saqr Tech is not VAT-registered. No claims the product does not
  back (the dropped compare table promised "priority when busy" and "longer chats", which no code gives).
- Owner, 2026-12-09: /welcome says no trackers or data sales, never "no ads": without a paid plan, labelled
  Spotlight cards may show, chosen on the device; paid plans show none.
- The pages are documents like the legal pages: `.site` sets `lang` and `dir` from the locale, while `<html dir>`
  stays the app's layout direction (`rtl-layout.md`). Tests read `.site`'s `dir`, not `documentElement.dir`.
- The crawler routes mount in `createApp` only when the host passes `indexHtml` (`fileIndex` on Node with a built
  app, `ASSETS` on Workers); `serveWebApp` no longer mounts them. Keep `run_worker_first` in `wrangler.toml` in step.
- `/welcome` is not the first-run welcome (`features/welcome/`, no address) and `/api/welcome` is the home greeting.

2026-12-07: see [portals.md](portals.md). Paid plans link to `/account/plan`; while payments are off there is no Pricing link and `/pricing` redirects to `/welcome`.
