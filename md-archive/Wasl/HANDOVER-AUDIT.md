# Wasl handover audit

Audited on 13 December 2026 at SaqrCorp/Wasl `main` (`dfcf7341`). Changes made during the handover:

- SaqrCorp/Wasl#220, "Move internal notes to the archive": 168 Markdown files moved here; AGENTS.md, README.md,
  docs/ARCHITECTURE.md, docs/DEPLOYMENT.md and docs/SECURITY.md rewritten concise (full originals in this folder).
- SaqrCorp/Wasl#221, "Handover cleanup": the code fixes below.

## Summary for an engineer

**What it is.** Wasl (وصل) is Saqr Tech's AI assistant in Arabic and English: a React 19 web app (also wrapped by a
Tauri 2 desktop shell) and a Hono gateway that routes each message to a model, runs read-only tools (web search through
Nour and Wikipedia, live data, a QuickJS sandbox, link reading), and streams the answer over SSE. Accounts, chats,
Planner, connected apps, kids accounts, a status page, an admin console and a waitlist hub for the other Saqr Tech
apps all live in the same gateway.

**Stack.** npm 11 workspaces, Node 24, TypeScript run without a compile step. Gateway on Cloudflare Workers with D1,
two Durable Objects (notebook hub, live sync), Workers AI and Analytics Engine; or on Node with SQLite. Models come from
`WASL_CONFIG` (production: Groq GPT-OSS 120B and 20B, Workers AI backups, Llama 4 Scout as image reader). CI runs Biome,
knip, typecheck, Vitest, a Wrangler dry run, `npm audit`, the notebook relay tests and a Tauri `cargo check`.

**How to run.** `npm install`, copy `server/.env.example` to `server/.env` with a one-line `WASL_CONFIG`, then
`npm run dev:server` and `npm run dev`. `npm run check` is what CI runs. Deploys go from `main` through
`.github/workflows/deploy.yml`; `docs/DEPLOYMENT.md` has setup, secrets, backups, rollback and runbooks.

**State.** Open beta on `wasl.sqr.workers.dev`, inside Cloudflare's Free plan. Payments (Paymob) are built and off.
The code is careful and heavily tested: every user query filters by `user_id`, all model HTTP goes through one
harness, SSRF checks run on every hop, and every limit lives in `@wasl/core`. The main weight for a newcomer is size
(about 800 files in the web app alone) and the density of the comments, which carry a lot of design history.

**Risks.**

1. One person holds the Cloudflare account, the GitHub org, the Groq key, the Gmail app password and the age backup
   key. Losing any one stops a part of the service; losing the age key makes every backup unreadable.
2. The Free plan ceilings (100,000 Worker requests and 5 million D1 row reads a day, 10 ms CPU per request) are the
   real capacity limit. PBKDF2 at sign-in and the QuickJS sandbox already run past 10 ms under load.
3. Production depends on Groq's free tier for answers; Workers AI is the last backup at 10,000 neurons a day.
4. `main` has no required checks (see Open, Medium).
5. The legal pages are drafts waiting for a lawyer; payments stay off until they are published.

## Findings

### High

None found.

### Medium

| # | Finding | Status |
| --- | --- | --- |
| M1 | `server/src/store/shares.ts:128` and `server/src/routes/shares.ts:130`: an adult account that became a kid account (a child request sets `users.kid_band` at once, `server/src/store/family.ts:145`) kept its existing share links public, and `PATCH /api/shares/:id` still let it publish a fresh copy, although "a kid account publishes nothing" | FIXED in #221: the public read and clone skip a kid account's links (`u.kid_band IS NULL`), PATCH answers 403 `kid_account`; test in `server/test/family.test.ts` |
| M2 | `packages/core/src/live/searchCard.ts:80`: the card refresh (`POST /api/live/search`) put web results in the prompt unfenced, so page text could read as instructions to the model | FIXED in #221: results go in an escaped `<search_results>` block and the prompt says they are data; test in `server/test/live.test.ts` |
| M3 | GitHub settings: `main` requires no passing checks (a PR with failing CI was merged on 2026-12-07), and the `production` environment needs a deployment branch rule | OPEN: owner setting. Protect `main` with the CI jobs as required checks; limit `production` to `main` |
| M4 | A password reset or Firebase link of an account whose email was never verified removes its two-step verification, so someone holding only the inbox gets in without the second factor | OPEN: config decision. Turn `accounts.emailVerification: "required"` on in production |
| M5 | Anyone who knows an email can burn its reset code with five wrong guesses at `/api/auth/reset/confirm` | OPEN: needs a design choice. Count guesses per address too, or send a link instead of a code |

### Low

| # | Finding | Status |
| --- | --- | --- |
| L1 | Doc comments sitting above the wrong declaration: `server/src/app.ts:138` (the `WEB_CSP` comment above `OWNER_DATA`), `packages/core/src/limits.ts:133` (image reader above `CONTEXT_LIMITS`), `packages/core/src/router/answer.ts:32` (`CALL_AS_TEXT_NOTE` above `relayable`), `server/src/auth/rateLimit.ts:105` (search limit above the connections limit); split or doubled comments in `apps/web/src/hooks/useChats.ts:55`, `packages/core/src/live/cards.ts:363`, `server/src/routes/chat.ts:578` | FIXED in #221 |
| L2 | Orphaned comments describing nothing: `server/src/store/chats.ts:214`, `apps/web/src/features/sidebar/Sidebar.tsx:47` | FIXED in #221 |
| L3 | Comments narrating dated owner decisions ("owner, 2026-12-09: ...") in `packages/core/src/{limits,growth,commercialUse,waitlists}.ts`, `apps/web/src/features/{chat/ChatNotices,plus/PlusWaitlist}.tsx` | FIXED in #221: the reason stays, the date and the decider go. About 80 other dated references remain in comments; they are factual measurements more than decisions and were left |
| L4 | About 110 code comments, two UI strings and one test cited Markdown files that are now archived | FIXED in #220: citations dropped; the admin health notice and the usage alert email point at "Runbooks" in `docs/DEPLOYMENT.md` (`apps/web/src/i18n/{en,ar}.ts`, `server/src/ops/watch.ts:105`, `server/test/reliability.test.ts:387`) |
| L5 | `.gitignore` carried `node_modules_broken/` and `.next/` from earlier stacks; `.gitattributes` only set union merges for the agent logs | FIXED: `.gitignore` in #221, `.gitattributes` removed in #220 |
| L6 | `packages/core/src/router/checkAnswer.ts:105`: "Check this answer" sends search results unfenced (the prompt does say they are data) | OPEN: fence them the way #221 does for the card refresh |
| L7 | `server/src/store/shares.ts:128`: a disabled account's share links still answer publicly | OPEN: add `u.disabled_at IS NULL` to `loadShare` if disabling should take an account's links down |
| L8 | `server/src/store/chats.ts:242`: a chat's `projectId` is not checked against the account's projects; a client can store a dangling id | OPEN: harmless today (projects are read per account); validate in `routes/chats.ts` if projects grow rules |
| L9 | `server/src/routes/account.ts:40`: changing the password keeps the current session's token | OPEN: rotate the token on change; needs the desktop client to take a new bearer token |
| L10 | `server/src/routes/apiKeys.ts:52`: minting a `wasl_` API key needs only a session | OPEN: ask for the password or a fresh sign-in |
| L11 | `server/src/routes/billing.ts:81`: the Paymob callback does not compare `integration_id` with the configured ids | OPEN: add before payments go live |
| L12 | `server/src/notebook/link.ts:112` logs client addresses with `console`; `server/src/log.ts:102` trusts a client-sent `cf-ray` on Node | OPEN: move to `log()` without the address; ignore `cf-ray` on Node |
| L13 | `server/src/auth/session.ts:23`: the legacy `wasl_session` cookie is still read | OPEN: drop it from the read after 2027-03-05, as its comment says |
| L14 | `server/src/app.ts:154`: the CSP names the hosted Firebase project's authDomain, so another deployment must edit two files | OPEN: acceptable; documented in docs/DEPLOYMENT.md |
| L15 | `assets/Brand/WaslLogo*-Transp*.png` are unused and misspelt | OPEN: brand source files; rename or remove with the owner |
| L16 | knip counts tests as users (`knip.json`), so exports used only by tests do not show as dead | OPEN: run knip once with tests excluded and prune what only tests import |

## Markdown triage

Moved here (168 files): `AGENTS.md` body (full copy kept), `CHANGELOG.md` (agent rows), `SAQR_AGENT_INSTRUCTIONS.md`,
`.agents/memory/` (125 files), 22 files under `docs/` (studies, plans, principles, harness and reliability notes,
serving terms), `docs/archive/`, `docs/business/`, `docs/research/`, `docs/legal/RISK_REGISTER.md` and
`docs/legal/WASL_LEGAL_LICENSING.md`. Full originals of the five rewritten docs are here too.

Kept in the product repo: README, AGENTS (short), docs ARCHITECTURE, DEPLOYMENT, SECURITY (concise), DEPENDENCIES,
ICON-LICENSES, `docs/legal/README.md` (a test names it), the shipped legal pages
(`apps/web/src/features/legal/content/*.md`, imported by `content.ts`), `evals/public/README.md` and the eval
baselines' generated `summary.md` and `review.md`.

No moved file was read by code, tests or CI; only comments and two strings cited them.

## Domain and launch

Added 2026-12-13 with SaqrCorp/Wasl#222. The company is not registered and has no domain; Wasl runs at
wasl.sqr.workers.dev on the kimo account.

- One place: `packages/core/src/saqr.ts` (`SAQR`: trade name, operator EN and AR, contact, privacy and security
  emails, origins of Wasl, the website, Nour, Sadim, SShield and icons). Redirect switch: `CANONICAL_ORIGIN` in
  `server/wrangler.toml` `[vars]`, empty today; once set, only public pages (`/welcome`, `/pricing`, `/help`,
  `/policies`, legal pages, `robots.txt`, `sitemap.xml`) answer 301. `/api/*`, sockets, `/.well-known/*` and the app
  never redirect.
- Legal: the terms, privacy and AUP pages (EN and AR) no longer name "Saqr Tech for Software and Technology
  Development" or «شركة صقر تك لتطوير البرمجيات والتكنولوجيا»; they read `{{operator}}` and `{{email}}` placeholders
  from `SAQR`, showing "Saqr Tech" / «صقر تك» today. `docs/SECURITY.md` no longer says to turn `workers_dev` off.
- Domain day: custom domain `wasl.DOMAIN` (keep `workers_dev = true`, D1 unchanged); Turnstile "Wasl web" gains
  `wasl.DOMAIN`, `DOMAIN`, `www.DOMAIN`; `allowedOrigins` gains the website's new origins; Firebase Authorized
  domains gains `wasl.DOMAIN`; Resend on `mail.DOMAIN` with SPF, DKIM and DMARC; edit `SAQR`, `security.txt`,
  `docs/SECURITY.md`, README and the tests that hold today's values; desktop builds with `VITE_WASL_SERVER_URL`;
  Paymob callback `https://wasl.DOMAIN/api/billing/paymob` when payments turn on.
- Secrets and variables: `WASL_CONFIG` (`allowedOrigins`, `accounts.email`), `RESEND_API_KEY` (new),
  `CANONICAL_ORIGIN`, `VITE_WASL_SERVER_URL`, `CLOUDFLARE_API_TOKEN` (routes on the zone).
- OPEN. The waitlist hub sends from the Gmail account (`WAITLIST_SENDER`); moving it to a domain address needs a code
  change or Gmail "Send mail as".
- OPEN. App pages are not redirected: the session cookie and guest chats belong to each host, so moving users signs
  them out. Decide whether to show an in-app notice first.
- OPEN (owner, 2026-12-13: decided at first publish, also whether it says Saqr Tech or Saqr Corp). The desktop app id `tech.saqr.wasl` assumes a domain Saqr Tech does not own; changing it moves every user's
  data folder. Decide before a store listing.
- OPEN. How long wasl.sqr.workers.dev keeps answering: proposed at least 12 months after the last release that uses
  it and 30 days with no `/api/*` traffic, or for good (it is free). Installed twlm-playground copies follow no
  redirects.
- OPEN. An own Firebase authDomain needs a `/__/auth/*` proxy that is not built; the pop-up sign-in works without it.
- OPEN. Bot Fight Mode may challenge the desktop clients; test before turning it on.
- DECIDED 2026-12-13 (owner). `SAQR.origins.nour` and `.sshield` stay on workers.dev (Nour and SShield stay on their own accounts
  behind free redirects). App id unchanged in code until the desktop app is published.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
