# How Wasl earns money

Status: proposal, December 2026. No paid plan, billing or usage limit is built yet. v1 is free. Accounts exist:
the hosted service needs a sign-in (email and password) and keeps each user's chats and settings in their
account on Saqr Tech servers; the desktop app with local Ollama, and a self-hosted gateway with accounts off,
keep chats on the device. This plan replaces the pricing in `docs/business/WASL_BUSINESS_MODEL.md` where they
differ.

## Principles that constrain the plan

- **No ads, no engagement tricks.** Saqr Tech's principles rule out building for engagement, and ads on a chat
  product mean either reading conversations or pushing attention metrics. The older plan's "contextual ads"
  stream is dropped.
- **Private by default.** Paid plans sell compute and features, never data. Using chats to improve models is a
  separate, opt-in switch with its own explanation, off by default.
- **Price for the region first.** Most early users pay in EGP and other MENA currencies; a dollar price copied
  from US products excludes them.

## What people already pay for (researched December 2026)

| Product | Paid features users value | Price signal |
| --- | --- | --- |
| ChatGPT | Higher limits, better models, image generation, deep research, projects, memory | Go tier priced locally (EGP 249.99/month in Egypt, ₹399 in India); Plus $20 |
| Claude | Projects, artifacts, memory, web search, higher limits | Pro about $20 |
| Gemini | Gems, Canvas, Deep Research, Live voice | Bundled with Google One storage |
| Kimi | Agent that builds slides and websites, Researcher | Free core, paid agent quota |

Two lessons: a **low, local-currency tier** exists because $20 is out of reach in many markets, and the features
that justify paying are **limits, better models, and long-running work** (research, agents, file generation),
not the chat box itself.

## Why Wasl's costs can be lower

Wasl serves Saqr Tech's own models, so there is no per-token margin paid to another company. The router sends
tool selection to TWLM (50M parameters) and only escalates to the large model where needed; LMSYS measured this
kind of routing at over 40% cheaper for similar quality (RouteLLM, https://lmsys.org/blog/2024-07-01-routellm/,
arXiv 2406.18665). Local mode costs Saqr Tech nothing per message.

## Plans

| Plan | Who | What | Price (proposal) |
| --- | --- | --- | --- |
| **Free** | Everyone | Zaki with a daily message allowance, TWLM tools, web search, chats in the account on every device, share links, local models without limits | Free |
| **Wasl Plus** | Regular users | First (owner, 2026-12-09): 5x the messages a day and larger files (`docs/BUSINESS_PLAN.md`); later perhaps priority at peak and larger context | EGP 199 per 30 days in Egypt; local equivalents via purchasing-power tiers; $6.99 elsewhere |
| **Wasl Pro** | Heavy users, students in technical fields, freelancers | Highest allowance, Sidra models first, deep research, image and voice generation as they ship, longer file uploads | EGP 399/month; $16.99 elsewhere |
| **Wasl Enterprise** | Companies, universities, government | API keys for their own systems (OpenAI-compatible, 10,000 requests a day by default) with a usage dashboard, 3,000 messages a day in the apps, data kept in Egypt as the cluster arrives | EGP 5,000/month to start; EGP 5k to 20k as seats and volume grow |
| **Wasl for Teams** | Companies, universities, government | Shared projects, admin controls, invoices, data residency options, SSO | Per seat, annual, quoted |
| **API** | Developers | The same models through the gateway, pay per million tokens, prepaid credits | Usage based |

Built in December 2026: Free, Plus (EGP 199, about 950 messages every 30 days with the full models, up to 750 a day,
files up to 64 MB and 2,000,000 characters, 40 on one message) and Enterprise (EGP 5,000, API keys) as 30-day
passes paid through Paymob, and a cost report per account by provider (Groq, Kaggle) on the admin page, so each
price can be checked against what the account costs to serve. Prices and allowances are `billing` in
`WASL_CONFIG`. The Terms (sections 4 to 6) state the plan, refund and API rules;
change them in the Markdown files described in `docs/legal/README.md`.

Each plan's ceiling, the cost of a message and the margin per plan are in `docs/BUSINESS_PLAN.md`; the gateway
holds every account under its plan's ceiling (`packages/core/src/economics.ts`), and `docs/OPERATING_MANUAL.md` says
what to check each week.

Prices are starting points to test, not commitments. Annual plans at two months free. Student discount through
university email verification.

Chat sync was listed under Plus in an earlier draft. It moved to Free because the hosted service already keeps
every signed-in user's chats in their account; charging for it would mean taking away something that works
today.

### Why these numbers

- Plus sits below ChatGPT Go in Egypt so it is the obvious first paid AI subscription, and it is funded by
  cheaper inference (own models, routing).
- Pro sits below $20 abroad while including what usually needs a $20 plan.
- Allowances are stated in messages, not tokens, because non-technical users cannot reason about tokens. The
  gateway already reports usage per model (`usage` events), which is what metering needs.

## Payments

| Need | Provider | Why |
| --- | --- | --- |
| International cards, tax handling | **Paddle** (merchant of record) | Paddle sells for us and handles VAT and sales tax in each country; it supports SaaS sellers based in Egypt. |
| Egyptian cards and mobile wallets | **Paymob** | Local methods matter more than cards in Egypt; Paymob covers cards, wallets and subscriptions in EGP. Launch takes cards and wallets only; Fawry kiosks stay off until tested (owner, 2026-12-09). |

Dodo Payments was checked and does not accept sellers based in Egypt.

## Phases

1. **Now (v1):** free. Measure retention and which features people use (privacy-respecting, aggregate counts
   only, opt-in).
2. **Accounts and sync:** built in December 2026. Email and password sign-in, sessions, chats, settings, share
   links and feedback per account (`node:sqlite` or Cloudflare D1). Still to do: passkey sign-in, email
   verification and password reset, and encryption of stored chats beyond what the database host provides.
3. **Plus launch in Egypt with Paymob,** then Paddle for other countries. Metering from `usage` events, limits
   enforced in the gateway.
4. **Pro** once deep research and image generation ship (the features that justify it).
5. **Teams and API** once the models and gateway have a public status page and an uptime record.

## What has to be built for this

- Accounts, sessions and a database in the gateway: done (SQLite through `node:sqlite` on Node, D1 on Workers;
  see `docs/ARCHITECTURE.md`).
- Per-user rate limits and allowances in `server/` (the gateway is the only place that sees every request).
  Today only sign-in and sign-up are rate limited; `/api/chat` has no per-user limit yet.
- Billing webhooks for Paddle and Paymob, mapped to one internal entitlement table. Paymob is done (`subscriptions`,
  see `docs/ARCHITECTURE.md`); Paddle and recurring charges are still to do.
- A plan page and an upgrade prompt that appears only when a limit is reached, never as a nag.
