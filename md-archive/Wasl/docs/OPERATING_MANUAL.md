# Operating manual: keeping every plan profitable

For the owner (an `accounts.admins` account). What to look at, how often, and what to change when a number moves.
The reasoning is in `docs/BUSINESS_PLAN.md`; the code is `packages/core/src/economics.ts` (formulas),
`packages/core/src/router/costRoute.ts` (routing), `server/src/store/economy.ts` (the ceiling per account) and
`server/src/store/economics.ts` (the admin view). Legal risks and their runbooks are in `docs/legal/RISK_REGISTER.md`.

## The knobs

All in `WASL_CONFIG`; a change needs a redeploy (secrets and config are read at start).

| Knob | Default | What it moves |
| --- | --- | --- |
| `billing.economics.enforce` | `true` | Off: costs are still measured and shown, but no account is slowed or paused |
| `billing.economics.usdToEgp` | 50 | Every ceiling: revenue is in pounds, model prices in dollars |
| `billing.economics.vatRate` | 0.14 | Net revenue; 0 while the company is under the VAT threshold |
| `billing.economics.paymob` | 2.75% + 300 piastres, VAT on the fee | Net revenue per payment |
| `billing.economics.targetMargin` | 0.6 | The share of net revenue kept; the ceiling is the rest |
| `billing.economics.free` | $0.05 sponsorship, $0.45 free tiers | Free's ceiling |
| `billing.economics.lean`, `brief` | 0.7, 0.9 | Where an account starts economising |
| `billing.plus`, `billing.enterprise` | EGP 199, EGP 5,000 | Price, messages a day, API requests (the promised full-model messages follow the price) |
| `routing.small` | none | The cheap model for light turns and economising accounts |
| a model's `price` | per model | List price per million tokens: `input`, `cachedInput`, `output`; `freeTier: true` when it costs nothing today |
| `accounts.limits.backupShare`, `tokensPerDay` | 0.25, off | Daily guards that still apply beside the 30-day ceiling |

## Every week

Open `/admin`, Economics, period 30 days.

1. **Alerts first.** Each one names its fix:
   - `margin_below_target`: a plan keeps less than the target. Look at its row: many accounts in `lean` or over
     means heavy use (fine, the ceiling holds it); a low margin with few economising accounts means the ceiling
     itself is too generous (`targetMargin`, `usdToEgp` or the price is stale).
   - `accounts_over`: some accounts are paused. Expected for a few heavy users. Many means the plan's allowance
     promises more than its price carries (Business plan, "What the table means").
   - `free_over_carry`: Free costs more than sponsorship and free tiers carry. Lower `accounts.limits.messagesPerDay`
     for Free, set `routing.small`, or raise `free.sponsorUsd` only if Spotlight's measured revenue supports it.
   - `unpriced_models`: calls are counted as free. Give each a `price`. For our own servers, use the GPU-hour cost
     divided by the tokens it serves in an hour.
   - `enforcement_off`: on purpose only.
2. **Billed vs at list price.** "Billed" is what the providers charge today; "at list price" is what the same calls
   would cost with no free tier. The gap is the free tiers' value. If "Billed" grows, a free tier ran out: check
   Resources for the model that hit its day's limit.
3. **Guests and other calls** is the cost no account carries. If it grows faster than accounts, lower
   `accounts.guest.messages` or turn guest backups off (`fallback.guests`).
4. **Cost by model.** The top row is where a cheaper model saves most. A large model answering many light turns
   means `routing.small` is unset or offline.

## Every month

- Update `usdToEgp` to the Central Bank's rate.
- Re-check the providers' prices (Groq's models page, Cloudflare's Workers AI pricing, DeepInfra for the notebook
  models' list price) and update each `price`. Groq changed its prices in December 2026.
- Check Paymob's fees in its dashboard (wallets and Fawry are not published).
- Compare Spotlight's real revenue per free account with `free.sponsorUsd`.

## The growth numbers and the Plus waitlist

Open `/admin`, Growth, every Monday (growth plan §10.6). Every number is measured; a dash means the window is not
over yet. Guest sessions, allowance hits and scripts are counted from the day migration 36 ran.

- **Active accounts** and **New accounts per guest session** say whether people stay and sign up.
- **Came back** on day 7 and day 30 is the retention the plan watches. Compare cohorts, not single weeks.
- **Arabic or mixed messages** checks that Wasl is used by the audience it is built for.
- **Cost per active account (list price)** next to **One Plus account nets per week** says whether Plus can carry
  its users once it opens.

Reliability holds the Beta label: keep it until every line is met over 30 measured days (99% online, a model
answering in 99% of the status checks, is the owner's decision of 2026-12-09, in `RELIABILITY_BAR`). Meeting it
removes nothing by itself.

The Plus waitlist (`/admin/waitlist`) lists the accounts first joiner first. For the soft launch, write to the
first 50 from your own mail in each account's language, then press "Mark invited" (it asks you to confirm it is you).
Wasl sends nothing. Before Plus is sold, every service it would be sold on must be cleared: `docs/SERVING_TERMS.md`.

## Before switching payments on

- Plus is EGP 199 (decided 2026-12-09, Business plan, "Why Plus is EGP 199"); revisit it on VAT registration.
- Replace the Kaggle and Colab notebook models for public traffic, or confirm with a lawyer that serving them is
  allowed (their terms suggest not).
- Replace Groq preview models (qwen3.8-27b) with production ones, or keep them only as a second try.
- The terms behind each model, with sources and options: `docs/LAUNCH_PAYMENTS.md`, section 8; every other service
  Plus would be sold on (search, voice, live data, notebooks): `docs/SERVING_TERMS.md`.
- Read the fair-use clause in the Terms ("Wasl is in beta", and "Plans and payments", Fair use) and confirm it
  matches the config.

## When something breaks

| Symptom | Likely cause | Do |
| --- | --- | --- |
| Many 429 `limit: "cost"` at once | A price was raised in config, or `usdToEgp` jumped | Check the last config change; set `enforce: false` while you decide |
| Users report short answers | Their account is in `brief` | Expected near the ceiling; the app says so above the composer |
| Shadow cost is 0 for a model | It has no `price` (alert `unpriced_models`) | Add one |
| Economics view and Costs disagree | Economics prices the period at today's `price`; Costs records the price at call time | Expected after a price change |

## What the app tells people

- Lean: "You have used most of your plan's model allowance for these 30 days, so Wasl answers with lighter models
  until {date}."
- Brief: "You are close to your plan's model allowance for these 30 days, so answers are shorter and lighter until
  {date}."
- Over: "You have used your plan's model allowance for these 30 days. You can send messages again on {date}."

The date is the day the account's 30-day sum falls back under the level, if it spends nothing more. Admins are
never economised.
