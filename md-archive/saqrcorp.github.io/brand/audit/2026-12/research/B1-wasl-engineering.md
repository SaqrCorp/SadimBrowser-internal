# B1. Product and engineering audit: Wasl, TWLM Playground, Zaki-Chat

Division B1, independent institutional audit of Saqr Tech, December 2026.
Date of work: 2026-12-13. Auditor: research agent, read-only.

## 0. Method, scope and labels

- Repositories read at `origin/main` on 2026-12-13:
  - SaqrCorp/Wasl at `c0d3c599` (600 commits).
  - SaqrCorp/twlm-playground at `62b6bf6`.
  - SaqrCorp/Zaki-Chat at `c3176e4`.
- Live service read at https://wasl.sqr.workers.dev: `/api/info`, `/api/health`, `/api/status`, `/api/pricing` and
  `/api/models`, fetched 2026-12-13 13:37 UTC. No account was created and no load was sent.
- GitHub metadata (releases, workflow runs, pull requests) was read with read-only `gh api` calls. Nothing was posted,
  edited, committed or pushed.
- Secrets: pattern scans report file, line and type only. No value is reproduced here.
- Tests: one `vitest run` was started in `packages/core`. The file filter matched nothing, so it ran that package's
  whole suite (2,007 tests, 5.5 s, all passed). No other suite was run.
- `tokei` and `cloc` are not installed. Line counts come from `git ls-files | xargs cat | wc -l`, so they include
  comments and blank lines.

Every statement carries one label:

- **[V] Verified**: read in code, in a document or at a URL during this audit.
- **[E] Estimate**: computed from verified inputs. The method is given.
- **[O] Opinion**: the auditor's judgement.

The score scale is 1 to 5:

- 1: absent or broken.
- 3: adequate for a beta.
- 5: industry-grade.

## 1. Executive summary

- Wasl is real, deployed software [V], but no Saqr Tech model answers its users [V]. In production every answer comes
  from OpenAI's open-weight GPT-OSS models on Groq's free tier, with Workers AI as fallback (`/api/models`,
  `server/wasl.config.extra.json`). TWLM is not in the production config (`docs/DEPLOYMENT.md:208`). There is no Zaki
  endpoint.
- Wasl is very large and very new [V]. The current codebase was uploaded on 2026-12-04 (`git log`, commit `de37644a`).
  It now holds about 159,000 lines of production TypeScript, TSX and CSS, about 58,000 lines of tests, 161 API routes,
  59 database tables, 39 migrations and 21 admin sections. 597 of its 600 commits fall between 2026-12-04 and
  2026-12-13. On 2026-12-08 its own growth study recorded "6 accounts, 24 chats" (`docs/GROWTH_STUDY.md:9`).
- The engineering is careful for a project this young [V]:
  - Strict security headers and CSP.
  - `__Host-` cookies.
  - A thorough SSRF guard.
  - 58 rate-limit constants.
  - Schema-checked wire contracts.
  - A model-call harness with circuit breakers.
  - A public status page with probes.
  - Unit economics enforced in code.
  - `npm audit` reports 0 vulnerabilities.

  The main weaknesses are:
  - Proportion: feature count against users [O].
  - Bus factor of one, with most code written by agents [V].
  - Free-tier capacity [E].
  - Production account settings [V].
  - Backups [V].
  - Draft legal texts [V].
- Kaggle and Colab notebooks no longer serve users [V]. A config override turns notebooks off in production
  (`server/wasl.config.extra.json`, `"notebooks": "off"`, added in commit `68728d1c` on 2026-12-09). Payments are
  blocked in code while any notebook endpoint exists (`packages/core/src/commercialUse.ts:22`). Between 2026-12-04 and
  2026-12-09, beta models on Kaggle and Colab did answer other people's chats (`docs/DEPLOYMENT.md:268`). Kaggle's terms
  limit use to "internal, personal, non-commercial" purposes (`docs/DEPLOYMENT.md:670`). That is a closed, small,
  historical exposure [O].
- TWLM Playground builds and ships signed pre-releases [V], but nobody outside can get them [V]. The releases sit in a
  private repository. The updater URL returns 404. Across three pre-releases, one file was downloaded once.
- Zaki-Chat is a lightly rebranded fork of the GPL-3.0 app "Pocket LLM" inside a Replit scaffold [V]. It has no CI, no
  release and no Zaki model to list. Its code was last changed on 2026-09-03; the only later commit (2026-12-04) adds
  one Markdown file.

## 2. Scores

| Product | Technical quality | Security and reliability | Maintainability | Product maturity | Complexity-to-value |
| --- | --- | --- | --- | --- | --- |
| Wasl | 4 | 3 | 2 | 3 | 1 |
| TWLM Playground | 3 | 3 | 3 | 2 | 2 |
| Zaki-Chat | 2 | 2 | 1 | 1 | 3 |

**Wasl**

- Technical quality, 4: strict types, Zod contracts on every wire shape, 2,007 core tests passing, a 0-finding audit
  and knip in CI. Held back from 5 by velocity and documentation drift [O].
- Security and reliability, 3: strong headers, cookies, SSRF guard and rate limits. Against that:
  - email verification and password reset are off in production;
  - `main` has no required checks and deploys automatically;
  - only 7 days of database history;
  - a two-day image-reading outage;
  - one free-tier provider carries all answers.
- Maintainability, 2: about 217,000 lines of code and tests written in ten days, mostly by agents. One human reviewer.
  A 1,550-line AGENTS.md and a 3,657-line ARCHITECTURE.md that already drift from the code.
- Product maturity, 3: a working public beta with accounts and a status page. Payments are off, legal pages are closed,
  there are 6 accounts, and the company's own models are absent.
- Complexity-to-value, 1: 161 routes and 21 admin sections serve single-digit users. Many subsystems have no measured
  use: planner, family links, MCP, ads, waitlist hub for three unlaunched apps, status feed and inspector guard.

**TWLM Playground**

- Technical quality, 3: a clean Tauri, React and Python layering. Typed, 141 test cases plus 29 Rust tests, CI green.
  The Python runtime dependencies are unpinned.
- Security and reliability, 3: an authenticated loopback sidecar with a host check and a tight CSP. The updater and
  downloads point at a private repository (404), and the latest release build failed on Linux.
- Maintainability, 3: about 26,000 lines, documented, small enough for one person.
- Product maturity, 2: pre-releases only, 1 download in total. The only model in its catalogue (`twlm-alpha-19m`) shows
  0 downloads.
- Complexity-to-value, 2: an arena, evals, experiments and a Wasl assistant panel, built for a 19M-parameter model that
  has no users.

**Zaki-Chat**

- Technical quality, 2: a third-party Flutter app with about 10 changed files, plus a Replit API stub. The shipped test
  still expects "Pocket LLM".
- Security and reliability, 2: on-device inference with a small attack surface. No CI, no tests of its own, no release
  process.
- Maintainability, 1: a vendored GPL fork with no upstream tracking. Replit scaffolding (mockup sandbox, 55 shadcn
  files). Untouched since September except one docs upload.
- Product maturity, 1: not shipped. No Zaki GGUF exists on Hugging Face for it to list.
- Complexity-to-value, 3: the surface is small, so the cost is small, but so is the value.

## 3. Wasl

### 3.1 Architecture

How it works [V]:

- npm workspaces: `packages/core` (shared logic), `server` (a Hono gateway), `apps/web` (React 19 and Vite),
  `apps/desktop` (a Tauri shell of 25 Rust lines) and `evals` (root `package.json`, AGENTS.md section 2).
- The gateway runs on Cloudflare Workers with D1 (SQLite), Durable Objects for notebook sockets and live sync,
  Analytics Engine for telemetry and the Workers AI binding (`server/wrangler.toml:90-107`).
- The same gateway also runs on Node with `node:sqlite` (`server/src/node.ts`).
- Model calls go through one harness: per-task deadlines, retries before the first byte, a circuit per server and a
  token bucket per model (`packages/core/src/providers/`, AGENTS.md "Model-call harness").
- The hosted service is on the Cloudflare Workers Free plan. The code is written against its limits (`FREE_TIER`,
  `packages/core/src/reliability.ts:43-63`). It works within 10 ms of CPU and 50 subrequests per invocation
  (`docs/RELIABILITY.md:74`, `server/wrangler.toml:160`).

Weaknesses [O]:

- One Worker, one D1 database and one model provider. A Groq free-tier change or a Cloudflare account problem stops
  the whole product.
- Most of the routing design (TWLM proposes a tool call, a larger model reviews it) does not run in production. It is
  maintained code with no production path.
- The Workers Free plan's 10 ms CPU limit is tight for a gateway that does PBKDF2 sign-ins, schema validation, leak
  scanning and SSE fan-out. Requests over the limit fail one by one (`docs/RELIABILITY.md:74`).
- Notebook support (`server/src/notebook/`, `notebooks/`, 1,493 lines of Python) is switched off but still built,
  tested and deployed.

### 3.2 Size, dependencies and tests

Code size [V]:

| Area | Lines |
| --- | --- |
| `packages/core/src` | 31,855 |
| `server/src` | 27,137 |
| `apps/web/src` (without the generated icons file) | 100,230 |
| `notebooks` | 1,493 |
| Production TS, TSX and CSS outside test folders | 159,228 (98,449 TS, 38,640 TSX, 22,139 CSS) |
| Test files (`packages/core/test`, `server/test`, `apps/web/test`, `notebooks/tests`) | 58,792 |
| Docs (`docs/*.md`) | 17,458 |
| `AGENTS.md` | 1,550 lines, about 228,000 characters |
| `docs/ARCHITECTURE.md` | 3,657 |
| UI string catalogue (`apps/web/src/i18n/en.ts`) | 3,511 |

Dependencies [V]:

| Workspace | Runtime dependencies |
| --- | --- |
| `packages/core` | 3 (QuickJS, Zod) |
| `server` | 5 (Hono, `ws`) |
| `apps/web` | 22 (Firebase auth, Mermaid, KaTeX, pdf.js, Pyodide, React and others) |

- 340 packages are installed in total.
- `npm audit --omit=dev`: "found 0 vulnerabilities".
- CI runs `npm audit --omit=dev --audit-level=high` (`.github/workflows/ci.yml`).
- Dependabot is configured.

Tests [V]:

| Suite | Count |
| --- | --- |
| `packages/core` | 2,007 tests, all passing (run during this audit) |
| `server` | at least 662 (69 files) |
| `apps/web` | at least 1,183 (100 files) |
| `notebooks` | 17 pytest cases |

- The server and web counts come from a regex over `it(` and `test(`. The same regex found 845 in `packages/core`
  against 2,007 actual, so it undercounts by about 2.4 times.
- Estimate [E]: about 6,000 test cases in total.

What is tested [V]:

- Server tests cover auth, sessions, two-factor, guests, billing, economics, CSP, page fetch, notebooks, status, the
  waitlist hub, SMTP, the Worker entry and migration races (names under `server/test/`).
- D1 is replaced by a fake over `node:sqlite` (`server/test/fakeD1.ts`).
- `evals/` holds answer-quality case sets (code, documents, follow-up, live) and baselines dated 2026-12-09 and
  2026-12-10.

What is not tested [V]:

- No browser end-to-end tests: no Playwright, Cypress or `.spec.` files in `git ls-files`.
- No test against real D1, Groq or Workers AI in CI.
- No load or soak test.
- The desktop shell is only compiled (`cargo check`), never exercised.
- `docs/RELIABILITY.md:321` lists what was not exercised, including throttled CPU and a real iPhone.

### 3.3 Security

Headers and CSP [V]. Every response, `/api/info` included, carries:

- `default-src 'self'`;
- `script-src 'self' 'wasm-unsafe-eval'` plus Turnstile and Google auth;
- `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`;
- HSTS, `X-Frame-Options: DENY`, COOP, CORP, `nosniff`, `no-referrer` and a restrictive Permissions-Policy.

The static app's `_headers` holds the same policy (`apps/web/public/_headers:2`), and a test keeps the two in step
(`server/test/csp.test.ts`). Code previews run in a sandboxed frame without `allow-same-origin` under their own CSP
(AGENTS.md, "Answer rendering").

Sessions and passwords [V]:

- Session cookies are `__Host-wasl_session`: HttpOnly, Secure, `Path=/`, SameSite=Lax (`server/src/auth/session.ts:14-18`).
- Guest cookies are `__Host-wasl_guest` (`server/src/auth/guest.ts:22`).
- Passwords use PBKDF2-SHA256: 100,000 iterations on Workers, 600,000 on Node, with an optional pepper
  (`server/src/auth/password.ts:18-20`).
- TOTP two-factor and recovery codes exist (`server/src/auth/totp.ts`).

SSRF guard in `fetch_url` [V]:

- `packages/core/src/tools/url/address.ts` (184 lines) refuses loopback, RFC 1918, link-local (169.254/16, the cloud
  metadata range), shared NAT, multicast, documentation and reserved IPv4 ranges. It allows only global unicast IPv6.
  It refuses `localhost`, `*.local`, `*.internal`, single-label names, URL credentials and ports other than 80 and
  443.
- Every redirect hop is checked again (`fetchPage.ts`, at most 3 redirects, 10 s, 2 MB: `fetchPage.ts:10-17`).
- On Node, DNS answers are checked at connect time (`server/src/nodePageFetch.ts`).
- On Workers, hostnames are not resolved before the fetch. Workers have no private network behind them, so this is a
  low risk [O].
- The same guard protects the MCP client, which connects to addresses users type (`server/src/routes/mcp.ts:1-6`).

Rate limits [V]: 58 limit constants in `server/src/auth/rateLimit.ts`. Examples:

- chat: 60 per account per 10 minutes (line 46);
- sign-in: 10 per email per 15 minutes (line 32);
- sandbox runs: 20 per account (line 80);
- page reads: 30 per account (line 87);
- service-wide sign-up caps.

Secrets [V]:

- Pattern scan for OpenAI, Groq, Google, GitHub, Slack, AWS, Hugging Face and Resend keys and PEM private keys:
  - `docs/archive/FIREBASE_SETUP.md:14`: a Google API key. It is a Firebase web API key, which is public by design;
    the live `/api/info` serves the same kind of key.
  - `package-lock.json:474`: false positive (an integrity hash).
- Git history (`gsk_`): two hits in commit `de37644a`, both 11-character placeholders in vendored LibreChat test files.
  Not keys.
- Runtime secrets come from Worker secrets named in config (`apiKeyEnv`, `GMAIL_APP_PASSWORD`,
  `WAITLIST_SIGNING_KEY`, `server/src/waitlist/config.ts`).

Open security findings, from the project's own list (`docs/SECURITY.md:185-210`) and checked live where possible:

- **Medium [V]:** `/api/info` shows `"emailVerification":false,"passwordReset":false`. Under that setting, linking a
  Firebase sign-in to an account whose email was never proved clears its two-step verification. Someone who holds only
  the inbox can get in without the second factor (`docs/SECURITY.md`, open findings row 2).
- **Medium [V], from the document:** `main` requires no passing checks, and the `production` environment that holds
  the Cloudflare token has no branch rule. Branch protection could not be read independently (HTTP 403). The deploy
  workflow runs on every push to `main`: 153 runs in total, 62 successful deploys among the last 100 runs since
  2026-12-06 (`gh api .../deploy.yml/runs`).
- **Low [V]:** PBKDF2 at 100,000 iterations is below OWASP's 600,000 (`docs/SECURITY.md`).
- **Low [V]:** minting a `wasl_` API key needs only a session.
- **Low [V]:** some routes have no per-address limit (`/api/v1/*` key lookups, notebook connects).

The project also runs an "inspector guard" [V]. It is a `debugger` timing trap that blanks the app when developer
tools look open (`docs/SECURITY.md:212-236`). The document itself calls it "a deterrent, not a control". For a beta
with six accounts it is complexity with no security value [O].

### 3.4 Data model and migrations

- [V] One schema file, `server/src/db/schema.ts` (899 lines), with a `MIGRATIONS` array (line 26) applied in order.
  Migrations run up to number 39 (the waitlist hub, line 845), and 39 were added since 2026-12-04.
- [V] 59 tables. Every store query filters by user id (AGENTS.md, `server/src/store/` contract). 37
  `ON DELETE CASCADE` clauses.
- [V] Rows read back are validated against the core Zod schemas (`server/src/store/validate.ts`).
- [V] FTS5 full-text search over message text (`server/src/db/searchIndex.ts`, migrations 11 and 13).
- [V] Backups: D1 Time Travel only, "any minute of the last 7 days" (`docs/DEPLOYMENT.md:949`). An off-Cloudflare copy
  needs `wrangler d1 export`, which refuses databases with virtual tables. FTS5 is a virtual table, so the export
  fails unless the index is dropped first (`docs/DEPLOYMENT.md:958`).
- [O] No routine off-platform backup exists. A Cloudflare account suspension or a mistake noticed after 7 days loses
  every account and chat.

### 3.5 Observability

- [V] Logs are one JSON line per event with a closed field list: route, status, duration, request id, a hash of the
  user id, model and error. Message content is never logged (`server/src/log.ts`, AGENTS.md "Observability").
- [V] One `chat_run` line per answer.
- [V] One `model_calls` record per request, plus a per-model daily `provider_usage` table (migration 22).
- [V] Workers Analytics Engine holds consented usage events.
- [V] `/admin` Health shows today's Cloudflare usage against the Free plan. An hourly cron emails admins past 70% of
  any limit (`server/src/ops/watch.ts`).
- [V] The public status page probes every 5 minutes and opens and closes incidents automatically
  (`server/src/status/report.ts`). The live data shows:
  - an image-reading outage on 2026-12-08 (250 failed probes of 288) and 2026-12-09 (166 of 288);
  - backup chat degraded for about 21 to 22 hours on each of those days;
  - all other components with zero failures from 2026-12-10 to 2026-12-13 (`/api/status`).
- [O] There is no external error tracker and no paging. Alerts are email to the owner's Gmail.

### 3.6 Reliability

- [V] Streams send `: ping` every 15 s. The client drops a stream that is silent for 60 s
  (`packages/core/src/reliability.ts:17-21`).
- [V] D1 overload returns 503 with `Retry-After` (`server/src/ops/storage.ts`).
- [V] A failed model hands over to backups in a fixed order: GPT-OSS 120B (Groq), GPT-OSS 20B (Groq), GPT-OSS 20B
  (Workers AI), Llama 4 Scout (Workers AI) (`server/wasl.config.extra.json`, `backupOrder`).
- [V] The status history starts on 2026-12-07, so there is less than one week of record.
- [E] Free-tier capacity is the main reliability limit.
  - Inputs: each Groq model gets 200,000 tokens and 1,000 requests per day (`server/wasl.config.example.json`,
    `rateLimits`; `docs/DEPLOYMENT.md:268`). A typical message is about 5,000 input and 600 output tokens
    (`ECONOMY_LIMITS.mix`, `packages/core/src/economics.ts:47`).
  - Result: about 35 typical messages a day per Groq model before prompt caching, perhaps 2 to 4 times more with
    cached prefixes, which do not count.
  - Workers AI fallback is capped at 6,000 neurons a day in the example config, about 35 more messages.
  - Total: roughly 100 to 350 full answers a day for the whole service.
  - Each free account is allowed 150 messages a day (`/api/pricing`). Two or three active users could spend the day's
    capacity.
  - The production secret was not readable, so these are the example values.

### 3.7 Which models answer users, and the Kaggle and Colab question

- [V] Live `/api/models` on 2026-12-13 lists one model people can pick: `backup-gpt-oss-120b`, "OpenAI's open model on
  Groq". It is the `autoModel`. Fallbacks are `groq-gpt-oss-20b`, `backup-gpt-oss-20b` (Workers AI) and
  `backup-llama-4-scout` (Workers AI). The response carries `"credits":["Built with Llama"]`.
- [V] `/api/health` lists the same four models, all online. No Zaki, TWLM or beta model appears.
- [V] `server/wasl.config.example.json` still names `zaki` as `routing.default`, on a placeholder endpoint
  (`https://models.example.com/v1`), with `twlm-50m` as `toolCaller`. Production overrides both
  (`server/wasl.config.extra.json`, `override.routing`).
- [V] Production has no TWLM model and no TWLM call in `provider_usage` (checked by the project on 2026-12-09,
  `docs/DEPLOYMENT.md:208-212`).
- [V] Kaggle and Colab: `notebooks/wasl_beta_host.ipynb` serves Qwen 2.5 and Qwen 3 models on Kaggle's free T4 GPUs
  and dials out to the gateway (`docs/DEPLOYMENT.md:791-830`). Status of that path:
  - Production removes every notebook endpoint at load (`"notebooks": "off"`, from commit `68728d1c`, 2026-12-09).
  - `commercialBlockers` refuses to turn payments on while a notebook endpoint or a preview model is in a primary role
    (`packages/core/src/commercialUse.ts:22`, `docs/DEPLOYMENT.md:664-704`).
  - Before 2026-12-09 the beta models answered users, and still served as backups on 2026-12-08
    (`docs/DEPLOYMENT.md:268`).
- [O] Terms risk:
  - Kaggle's terms ("internal, personal, non-commercial use", quoted at `docs/DEPLOYMENT.md:670`) and Colab's
    restriction on "web service offerings" (`docs/DEPLOYMENT.md:668`) were not met while the notebooks served other
    people's chats, even free of charge.
  - With six accounts and about five days, the exposure is small, and it ended on 2026-12-09.
  - The dormant code path and the `WASL_NOTEBOOK_SECRET` instructions remain. The fix is to delete the secret and
    retire the code.

### 3.8 Economics code

- [V] `packages/core/src/economics.ts` prices every call twice:
  - real cost, which is $0 on Groq's free tier and inside Workers AI's free neurons;
  - shadow cost, at list price.
- [V] Each plan's 30-day ceiling is net revenue (after Paymob's 2.75% plus EGP 3, and 14% VAT on the fee) times
  (1 - target margin 0.6). Free's ceiling is `sponsorUsd * 0.4 + freeTierUsd` (lines 141-165).
- [V] Enforcement on shadow cost: from 70% of the ceiling the account is moved to the small model, from 90% answers are
  capped at 700 tokens, and at 100% it gets HTTP 429 (`economyOf`, lines 178-187; `server/src/store/economy.ts`).
- [V] Ceilings from `docs/BUSINESS_PLAN.md:60-64`:

| Plan | Price | Net | Ceiling per 30 days | Messages promised at full strength |
| --- | --- | --- | --- | --- |
| Free | 0 | 0 | $0.47 | about 300 |
| Plus | EGP 199 | $3.79 | $1.51 | about 950 |
| Enterprise | EGP 5,000 | $96.80 | $38.72 | about 25,300 |

- [E] I recomputed Plus by hand from the code: 199 × 0.0275 + 3 = EGP 8.47; times 1.14 = EGP 9.66; net EGP 189.34;
  divided by 50 = $3.79; times 0.4 = $1.51. The code is consistent with the plan document.
- [O] The design is sound in one respect: ceilings track list price, so a free tier ending does not create a loss.
  It has gaps:
  - It manages cost per account, but the binding constraint today is total free-tier capacity (section 3.6), which
    the ceilings do not model.
  - The daily allowance (Free 150 a day, Plus 750 a day in `/api/pricing`) is far above what the 30-day ceilings fund.
    The plan document says so itself (`docs/BUSINESS_PLAN.md:102`).
  - Payments are off (`"payments":false`), so no revenue exists to test any of it.

### 3.9 Waitlist hub over Gmail SMTP

- [V] Added on 2026-12-13 (commit `ef1839b9`). Wasl sends waitlist mail for SShield, Sadim, Nour and Wasl Plus from the
  owner's own Gmail (`packages/core/src/waitlists.ts:1-5`, `WAITLIST_APPS` at lines 37-41).
- [V] It uses a hand-written SMTP client to `smtp.gmail.com:465` with an app password (`server/src/email/smtp.ts:30`,
  288 lines). The sender is `saqrcorp@gmail.com` (`server/src/waitlist/config.ts`, `WAITLIST_SENDER`).
- [V] Sending limits: a default cap of 400 a day and a maximum of 500, "Gmail's own day for a personal account, shared
  with the owner's own mail". 25 emails per cron run (`waitlists.ts:59-64`).
- [V] Good practice is present: List-Unsubscribe with one-click POST (RFC 8058), Ed25519-signed calls to the apps,
  and no address in logs.
- [O] Risks:
  - The same Gmail address is the company's only contact address: system prompt, user agents, legal contact and
    security contact. If Google flags automated bulk sending, or the app password is revoked, the company's inbox and
    every product's mail stop together.
  - Consumer Gmail is built for personal mail. Google's sender guidelines and abuse systems do not treat
    `gmail.com` senders as bulk senders with their own domain authentication.
  - The 500 a day is shared with the owner's own mail.
  - A Cloudflare Email Service or Resend sender on a cheap domain, which the code already supports
    (`packages/core/src/config.ts:252-258`), removes all of these risks.

### 3.10 Complexity against value

- [V] Feature surface:
  - 161 route registrations in `server/src` across 49 route files.
  - 21 admin sections (`apps/web/src/features/admin/AdminPage.tsx:100-145`): overview, usage, growth, accounts,
    ratings, conversations, contact, waitlist, exports, economics, costs, payments, spotlight, resources, health,
    reliability, system, status, guard, legal, activity.
  - 59 tables, including planner (6 tables), MCP, OAuth connections, family links, push, scheduled tasks, sponsored
    "Spotlight" ads, billing, API keys, status (8 tables) and the waitlist hub.
  - 125 files of agent memory in `.agents/memory/`.
- [V] Users: "6 accounts, 24 chats" on 2026-12-08 (`docs/GROWTH_STUDY.md:9`). The same study says not to start a
  second product before Wasl has 20 weekly users (line 169).
- [O] The surface is far out of proportion to use. Every feature adds tests, migrations, docs and agent context that
  one person must review. The waitlist hub for three apps that are not launched, an ads system with no advertisers,
  an OpenAI-compatible API with payments off, and a family-accounts system are the clearest cases.

### 3.11 Documentation accuracy: five spot checks of AGENTS.md

| # | Claim | Code | Result |
| --- | --- | --- | --- |
| 1 | "TWLM proposes tool calls, a larger model checks them" (`AGENTS.md:9-10`, also `README.md:4`) | Production has no `toolCaller` (`docs/DEPLOYMENT.md:208`) | **Inaccurate for production** [V] |
| 2 | QuickJS sandbox "3 s, 32 MB, 512 KB stack, 20,000 output characters" (`AGENTS.md:252`) | `SANDBOX_LIMITS` 3000 ms, 32 MB, 20,000 (`packages/core/src/sandbox/quickjs.ts:30`); `STACK_BYTES = 256 * 1024` (line 35) | **Stack size wrong**: 256 KB, not 512 KB [V] |
| 3 | Image reader "production: the Groq backup `qwen/qwen3.8-27b`" (`AGENTS.md:366`) | Production removes it; Llama 4 Scout reads images (`server/wasl.config.extra.json`, `override.remove` and `routing.imageReader`) | **Outdated** [V] |
| 4 | `fetch_url`: 3 redirects, 10 s, 2 MB, 20,000 characters | `PAGE_LIMITS` (`fetchPage.ts:10-17`) | Accurate [V] |
| 5 | Leak guard holds back 56 normalised characters; streams ping every 15 s, idle 60 s | `HOLD_BACK = FINGERPRINT + 8` with `FINGERPRINT = 48` (`leakGuard.ts:17,23`); `STREAM_LIMITS` (`reliability.ts:17-21`) | Accurate [V] |

Result: 2 of 5 accurate, 3 drifted. The drift is concentrated in what production actually does [O].

### 3.12 Maturity

[O] Functional beta. Evidence:

- live since early December, with probes and incidents;
- accounts, two-factor, guest mode and Turnstile;
- CI on every push, with automated deploys.

It is not yet production-ready or commercially viable:

- payments off (`"payments":false`);
- legal texts are drafts "pending legal review" and the policies switch is closed (`"legal":false`; AGENTS.md "Legal
  pages");
- email verification off;
- 7-day backups;
- no own model;
- free-tier capacity;
- 6 accounts.

## 4. TWLM Playground

- **Architecture [V].** A Tauri v2 Rust host (3,579 lines), a React 19 renderer (20,372 lines) and a Python inference
  sidecar (1,842 lines) over loopback HTTP (AGENTS.md summary).
  - The sidecar binds to 127.0.0.1 and requires a bearer token compared in constant time. An empty token rejects every
    request. Host headers are checked against DNS rebinding (`runtime/inference_server.py:24-89`).
  - The CSP limits `connect-src` to `self` and IPC (`src-tauri/tauri.conf.json:26`).
  - Models are listed from Hugging Face `SaqrCorp/twlm-*` repositories and pinned by revision
    (`src-tauri/src/models/catalog.rs:10-13`).
- **Tests [V].** 16 test files with 141 TypeScript, React and Python cases, plus 29 Rust `#[test]` functions. CI
  succeeded on `main` on 2026-12-12.
- **Dependencies [V].**
  - npm: 12 runtime and 18 dev. `npm audit --omit=dev`: 0 vulnerabilities.
  - Python: `runtime/requirements.txt` lists `torch`, `safetensors`, `sentencepiece` and `numpy` with no versions.
    That is a reproducibility and supply-chain gap [O].
- **Secrets [V].** No key patterns in `src`, `src-tauri/src` or `runtime`. Updater private keys are git-ignored
  (`.gitignore`).
- **Is it shipped? [V]** Three signed pre-releases exist (`v0.1.0-dev.510f124`, `e45187b` and `62b6bf6`, 2026-12-10 to
  2026-12-12). Download counts across all assets total 1: one Windows setup file (`gh api .../releases`).
  - The repository is private. `https://github.com/SaqrCorp/twlm-playground` returns 404 to the public.
  - The updater endpoint `https://github.com/SaqrCorp/twlm-playground/releases/latest/download/latest.json`
    (`src-tauri/tauri.conf.json:86`) returns 404.
  - The public releases repository the docs describe (`RELEASES_REPO`, `docs/RELEASING.md:103`) does not exist
    (`SaqrCorp/twlm-playground-releases`: 404).
  - The latest "Desktop Release" run failed on 2026-12-12 in its Linux build, so that release has no AppImage.
- **Does anyone use it? [V]** The only public TWLM model on Hugging Face is `SaqrCorp/twlm-alpha-19m`, with 0
  downloads (`huggingface.co/api/models?author=SaqrCorp`). The v2 model is "verified on CPU only"
  (twlm-model-dev AGENTS.md section 7).
- **Maintained? [V]** Yes, actively: 35 pull requests, the latest merged on 2026-12-12. All human pull requests come
  from one account.
- **Maturity [O].** Prototype moving to functional. It builds, but it does not reach users.

## 5. Zaki-Chat

- **What it is [V].** A pnpm and Replit workspace (`.replit`, `run = "pnpm run flutter:run"`) holding:
  - `vendor/pocket_llm`: 252 files and about 10,151 Dart lines. This is "Pocket LLM", an on-device llama.cpp chat app
    under GNU GPL v3 (`vendor/pocket_llm/LICENSE`, `README.md`).
  - About 3,728 lines of Replit-generated TypeScript: an Express API server whose `zaki.ts` route lists Hugging Face
    `SaqrCorp` models with GGUF files, OpenAPI and Zod codegen, an Expo preview and a shadcn mockup sandbox.
- **How much is Saqr Tech's own [V].** The Zaki changes to the fork touch about 10 files: the title, a system prompt,
  memory keys and settings (commits `deab134` and `d8b574c`; grep finds "Zaki" in 6 Dart files).
- **Licence [V].** The root `package.json` says `"license": "MIT"`, while the app it builds is GPL-3.0. Any
  distributed Zaki build must ship under GPL-3.0 with its source [O].
- **Tests and CI [V].**
  - No `.github`, no workflow runs, no releases and no pull requests.
  - The one Flutter test, `vendor/pocket_llm/test/widget_test.dart`, expects the text "Pocket LLM", but the app title
    is now "Zaki" (`lib/app.dart:18`). Estimate [E]: it fails if run. Flutter is not installed in the sandbox, so this
    was not confirmed.
- **Secrets [V].** Two `hf_` pattern hits are cache-key string names (`hugging_face_model_discovery_service.dart:12`,
  `hugging_face_model_capability_service.dart:8`), not tokens.
- **Shipped and used? [V]** No. There is no release, and Hugging Face has no `SaqrCorp/zaki*` GGUF for it to list, so
  its model list is empty.
- **Maintained? [V]** Code last changed 2026-09-03. The 2026-12-04 commit only adds `SAQR_AGENT_INSTRUCTIONS.md`.
  Five of ten commits are by "Replit Agent" (`git log`).
- **Maturity [O].** Abandoned prototype.

## 6. Top 10 problems, ranked by severity

1. **No Saqr Tech model reaches users, while the core docs say it does.** [V] Production answers with GPT-OSS on Groq
   and Workers AI (`/api/models`). AGENTS.md and README describe TWLM routing, and the example config names Zaki as
   the default. *Fix:* state plainly, in product copy and docs, that Wasl runs third-party open models today. Remove
   the TWLM and Zaki defaults from the example config until an endpoint exists. Decide whether Wasl is a product on
   its own or a showcase for the models.
2. **One free tier carries the whole service.** [E] Roughly 100 to 350 full answers a day service-wide (section 3.6),
   against 150 messages a day promised per free account. *Fix:* measure the real daily token use in
   `provider_usage`. Lower the free daily allowance to what capacity holds. Budget a paid Groq tier before any growth
   campaign, and keep Groq's one-account rule (`docs/GROWTH_STUDY.md:76`).
3. **Scope out of proportion, with a bus factor of one.** [V] About 159,000 production lines in ten days, 161 routes,
   21 admin sections and 59 tables, for 6 accounts, reviewed by one person. *Fix:* freeze features. Switch off and
   then delete subsystems with no measured use (waitlist hub for unlaunched apps, Spotlight ads, family links, planner,
   inspector guard, notebook relay). Track weekly active users as the gate.
4. **Production account security settings.** [V] Email verification and password reset are off (`/api/info`), which
   opens the documented Firebase-link bypass of two-factor. `main` has no required checks and deploys automatically
   (`docs/SECURITY.md`). *Fix:* set `emailVerification: "required"` (Firebase already sends mail). Add branch
   protection with required CI. Restrict the `production` environment to `main`. Narrow the Cloudflare token.
5. **Backups.** [V] Only 7 days of D1 Time Travel, and the export path is blocked by FTS5 (`docs/DEPLOYMENT.md:949-958`).
   *Fix:* a scheduled job that copies the database without the FTS tables (or rebuilds them after export) to storage
   outside Cloudflare, weekly at least. Test one restore.
6. **Legal readiness.** [V] Terms and privacy texts are drafts pending legal review, and the policies switch is closed
   (`"legal":false`), while accounts, chats, consented telemetry and contact messages are stored. The beta notebook
   period sent other people's chats through Kaggle and Colab. *Fix:* legal review before any public campaign. Delete
   `WASL_NOTEBOOK_SECRET` and retire `server/src/notebook/` and `notebooks/` from the deployed path.
7. **Company mail depends on one consumer Gmail account.** [V] The waitlist hub sends for four products through
   `smtp.gmail.com` with an app password from `saqrcorp@gmail.com`, which is also every contact address. *Fix:* buy a
   domain. Send through Cloudflare Email Service or Resend (both already supported in `config.ts:252-258`). Keep Gmail
   for human mail only.
8. **TWLM Playground cannot be downloaded or updated by the public.** [V] Releases sit in a private repository, the
   updater URL is 404, there is 1 download in total, and the last release build failed on Linux. *Fix:* create the
   public releases repository and set `RELEASES_REPO`, or stop publishing download links until a model worth running
   exists. Pin the Python runtime versions.
9. **Documentation drift in agent-facing files.** [V] 3 of 5 spot checks failed (section 3.11). Agents write most of
   the code from these files, so drift turns into wrong code. *Fix:* generate the production model summary from the
   running config (`/api/models`) in CI. Shorten AGENTS.md to a map. Add a check that fails on stale constants.
10. **Zaki-Chat is an unlabelled GPL fork that is no longer maintained.** [V] GPL-3.0 code under a root MIT label, no
    CI, a failing test, no models to list. *Fix:* archive the repository, or keep it explicitly GPL-3.0 with
    attribution and a working test before any build is shared.

Also noted, lower severity:

- The Workers Free plan's 10 ms CPU limit per request [V] (`docs/RELIABILITY.md:74`).
- PBKDF2 at 100,000 iterations [V].
- No browser end-to-end tests [V].
- Less than one week of status history [V].

## 7. Things that work well

- **Security headers and CSP [V].** Strict, identical on the API and static assets, kept in step by a test
  (`server/test/csp.test.ts`).
- **SSRF guard [V].** Thorough address classes, a check on every redirect, and connect-time DNS checks on Node
  (`packages/core/src/tools/url/address.ts`).
- **Cookies and sessions [V].** `__Host-` prefixes, HttpOnly cookies, guest sessions stored only as hashes.
- **Secret hygiene [V].** No real credentials found in the three repositories, current or historical (pattern scan).
- **Supply chain [V].** 0 audit findings, CI audit gate, actions pinned by commit, Dependabot, knip for unused code.
- **Contracts [V].** Every request, event and stored row is checked against shared Zod schemas
  (`packages/core/src/contracts.ts`, `server/src/store/validate.ts`).
- **Model-call harness [V].** Retries before the first byte, circuit breakers, token buckets driven by provider
  headers, and an ordered fallback chain (`packages/core/src/providers/`).
- **Honest operating documents [V].** `docs/SERVING_TERMS.md` checks every provider's terms with fetched sources, and
  `docs/SECURITY.md` keeps a ranked list of open findings.
- **Terms enforced in code [V].** Payments refuse to start while notebook or preview models hold a primary role
  (`commercialUse.ts`).
- **Unit economics as code [V].** Ceilings on list price, economy levels shown to the user, an admin view of margins.
- **Privacy-aware logging [V].** A closed field list, hashed user ids, no message content, consent switches checked on
  every admin read (`server/src/log.ts`, `server/src/insights/consent.ts`).
- **Status page [V].** Automatic probes and incidents, public JSON and an Atom feed. It recorded its own outage
  honestly.
- **Playground sidecar isolation [V].** Loopback only, token and host checks, no filesystem access from the renderer.
