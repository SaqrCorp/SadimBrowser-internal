# Wasl follows Saqr Tech's growth plan (2026-12-09)

- The founder adopted the growth plan on 2026-12-09 (saqrcorp.github.io `brand/GROWTH_PLAN.md`, its section 13).
  Wasl is the profit engine; the first audience is Egyptian university students and early-career professionals who
  work in Arabic and English. Home suggestions and welcome starters lead with their tasks (`FIRST_AUDIENCE`).
- Brand: "Wasl, by Saqr Tech" / «وصل من صقر تك» (`brand.endorsed`, `components/Endorsement.tsx`). Wasl keeps its own
  name; Saqr Tech endorses it.
- Plus is EGP 199 a month through Paymob, waitlist first: soft launch to 50 accounts in March 2027, public in May
  2027. Payments stay off until the legal texts and the model and service terms are cleared
  (`docs/SERVING_TERMS.md`, `docs/LAUNCH_PAYMENTS.md`). Plus first brings more messages a day and larger files
  (owner, 2026-12-09): the waitlist card names them as planned from the billing config (`plus.messagesPerDay`,
  `plus.files`, `freeFiles`), never from copy, and promises an email when Plus opens. Owner, 2026-12-13: the waitlist
  is offered on the public `/welcome#plus` (source `site`; signed out, Join goes to `/account/plan` through sign-in)
  and in Settings, Account (source `settings`) too; the site shows the planned price only as the card does, and while
  payments are live the section is the Pricing link. Owner, 2026-12-13 (later the same day): Wasl is the waitlist
  hub for every Saqr Tech app. It sends SShield's, Sadim's, Nour's and Plus's waitlist emails from
  saqrcorp@gmail.com over Gmail SMTP (`GMAIL_APP_PASSWORD`), signs its calls to the apps with Ed25519
  (`WAITLIST_SIGNING_KEY`, public key at `/.well-known/saqr-waitlist-key`), holds to `WAITLIST_DAILY_CAP` (default
  400; Gmail allows 500), sends confirm before open, never twice, and mails the owner a Monday summary. The deploy
  never writes those secrets: the owner sets them through the Cloudflare API. Plus opens with
  `WASL_CONFIG.waitlists.plusOpen`: one email (verified addresses only) and one bell notice each, every email with a
  link to leave that removes nothing on load. Never log an address. Do not add a countdown, scarcity, a referral
  scheme or any other engagement trick, or a second email to the same row.
- The Beta label stays until `RELIABILITY_BAR` is met over 30 measured days; meeting it removes nothing by itself.
  The 99% online share (a model answered in 99% of the status checks) is the owner's decision of 2026-12-09.
- Only measured numbers are published, each with its dates. `daily_counts` holds names, UTC days and counts: never an
  account, address or text. The public eval set (`evals/public/`) is published with its method and data, or not at
  all.
