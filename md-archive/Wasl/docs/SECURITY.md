# Security

How Wasl is protected, what the 2026-12-07 audit found and fixed, what is still open, and what to do when
something goes wrong. The control details live in `docs/ARCHITECTURE.md`, "Security"; this page is the overview
and the runbook. Report a vulnerability to saqrcorp@gmail.com (see "Responsible disclosure").

## Threat model

**Assets**, most valuable first:

1. Account data in D1: chats, memories, personalization, project instructions, shared conversations.
2. Credentials: password hashes, session and guest token hashes, TOTP secrets (stored in plain text, the server
   must compute codes), recovery and email code hashes, `wasl_` API key hashes, and connected apps' OAuth tokens
   (sealed with AES-GCM, so a dump alone names none: they reach a person's Google Calendar and Notion).
3. Worker secrets: `WASL_CONFIG`, `GROQ_API_KEY`, `PASSWORD_PEPPER`, `TURNSTILE_SECRET_KEY`, the VAPID pair,
   `WASL_NOTEBOOK_SECRET`, the Analytics token, `CONNECTIONS_KEY` with the Google and Notion client secrets, and
   (when payments are switched on) the two Paymob secrets.
4. Money and quota: Groq and Workers AI spend, Brave and Twelve Data quotas, the Cloudflare Free plan's daily
   requests and D1 rows, and paid plans once Paymob is live.
5. The hidden system prompt (confidential, guarded by `leakGuard.ts`; a leak is embarrassing, not a breach).

**Actors**: anonymous visitors and bots; guests (when `accounts.guest` is on); signed-in users, including one
attacking another; admins (`accounts.admins`, verified email); notebook hosts holding an endpoint secret; content
authors whose web pages, search results or documents reach a model (indirect prompt injection); upstream
providers (Groq, Brave, MET Norway, Paymob); and whoever holds the Cloudflare or GitHub account.

**Trust boundaries**:

- Browser to Worker: everything the app sends is untrusted and checked against the `@wasl/core` zod schemas.
- Worker to model: a model's output is untrusted. Tool calls pass the schema check and the TWLM review; side
  effects (memory, scheduled tasks, app tools, Python) need the user or a strict rule first.
- Worker to the web: `fetch_url`, live sources and search are outbound requests driven by user or model text,
  guarded against SSRF.
- Worker to notebooks: notebooks dial in with a secret and are trusted to serve a model, never to read accounts.
- Worker to connected apps: Google Calendar and Notion hold the person's data, and their contents (an event title,
  a page) are untrusted text that reaches a model. Reads only; a write is a stored proposal sent only on Confirm.
- Cloudflare account and GitHub repository: whoever holds them holds everything (see "Dashboard settings").

## How a request is served on Cloudflare

```mermaid
flowchart LR
  B[Browser] --> E[Cloudflare edge]
  E -->|static files with _headers| A[Workers Assets]
  E -->|/api/* run_worker_first| W[Worker wasl]
  W --> D[(D1 wasl)]
  W --> N[Durable Object NotebookHubObject]
  N <-->|WebSocket with secret| K[Kaggle or Colab notebook]
  W --> G[Groq and Workers AI]
  W --> L[Live sources and Brave]
  C[Cron every minute] --> W
```

- Static files come from Workers Assets with the headers in `apps/web/public/_headers` (CSP, HSTS,
  Permissions-Policy, `X-Frame-Options`, `nosniff`); `/preview/*` gets the preview page's own policy.
- `/api/*` runs the Worker (`server/src/worker.ts`), which sets the same headers through `server/src/app.ts`.
  `server/test/csp.test.ts` keeps both copies and the desktop's in step.
- D1 holds accounts and every rate-limit counter (`attempts`). The Durable Object holds only notebook sockets.
- The cron (`* * * * *`) runs scheduled tasks; its first run each hour prunes old attempts, sessions and codes
  (`server/src/ops/watch.ts`), which sign-in also does.
- The Worker has `global_fetch_strictly_public`, so `fetch()` never reaches private addresses, and
  `preview_urls = false`, so no older build is ever reachable on a version URL.
- Free plan ceilings: 100,000 Worker requests a day, 10 ms CPU per invocation, 50 subrequests per request; D1
  100,000 rows written and 5 million read a day, 500 MB per database
  ([Workers limits](https://developers.cloudflare.com/workers/platform/limits/),
  [D1 limits](https://developers.cloudflare.com/d1/platform/limits/)). On 2026-12-06 the Worker served about
  31,000 requests and D1 wrote 4,444 rows and read 56,916, well inside them. The CPU p99 was about 37 ms (PBKDF2 at
  sign-in, the QuickJS sandbox), over the Free limit; Cloudflare allows bursts, but sustained heavy requests would
  start failing with error 1102 before any security control does.

## Controls

| Area | Control | Where |
| --- | --- | --- |
| Cross-site requests | CORS allow-list; `Origin` and `Sec-Fetch-Site` checks on every change made with a cookie (bearer requests and the cookieless Connect Sadim code trade skip them); JSON bodies only (415) | `server/src/app.ts`, `auth/middleware.ts` |
| Body size | 12 MB chat, 16 MB stored chat, smaller per route; read with a cap before parsing | `limitBody`, `CHAT_LIMITS` |
| Sessions | Random tokens, SHA-256 stored; `__Host-wasl_session` (Secure, HttpOnly, SameSite=Lax, no Domain) over https; 90-day hard end; sign out other devices | `auth/session.ts` |
| Passwords | PBKDF2-SHA256 (100,000 iterations on Workers) peppered by HMAC with `PASSWORD_PEPPER`; 10 characters minimum; per-email backoff | `auth/password.ts`, `auth/accountGuards.ts` |
| Second factor | RFC 6238 TOTP, replay guard, hashed recovery codes, guess budget per 15 minutes and per day | `auth/totp.ts`, `store/security.ts` |
| Connect Sadim | The add-on signs in through the website, never with a password: Allow needs the cookie session (Origin check; a bearer session is refused, so a token cannot mint the next) and a verified email; the code is 32 random bytes, SHA-256 at rest, bound to the account, the client and a PKCE S256 challenge, 5 minutes, deleted as it is read and spent by a wrong verifier, one `invalid_code` for wrong, used or expired; it travels only in `/connect/done`'s fragment, which that page never sends; the trade route alone skips the Origin check because it reads no cookie; per-account and per-address limits | `routes/connect.ts`, `store/connectCodes.ts`, `auth/middleware.ts` (`NO_COOKIE_PATHS`) |
| Bots | Turnstile on sign-up, sign-in, reset and guest sessions, failing closed; service-wide sign-up caps | `auth/turnstile.ts` |
| Rate limits | D1 counters per account, address, IPv6 /64 and /48, and day caps; 429 with `Retry-After` and `resetsAt` | `auth/rateLimit.ts`, `store/usage.ts` |
| Access control | Every user-data query filters by `user_id`; admin routes 404 for anyone else | `store/*`, `auth/admin.ts` |
| Admin console | `/api/admin/*` answers `no-store` and `x-robots-tag: noindex, nofollow`, `/admin` is `noindex`; 300 admin requests and 60 changes per account per 10 minutes; every change needs the session to have confirmed its owner in the last 15 minutes (a sign-in, or the password, an authenticator code or a fresh Firebase sign-in to `POST /api/admin/reauth`), else 403 `admin_reauth`; every change that goes through leaves an `admin_action` line and a row in `admin_actions` (who, which action, the record id; never what was written), kept a year and shown in /admin, Admin activity | `auth/admin.ts`, `auth/adminAudit.ts`, `store/adminActivity.ts` |
| SQL | Bound parameters only; FTS5 queries quoted and folded | `store/search.ts` |
| SSRF | `checkUrl` on every hop (http and https, default ports, public unicast only, no local names), 3 redirects, 10 s, 2 MB; Node checks DNS at connect time; Workers fetch strictly public; keyed sources never follow redirects | `tools/url/`, `nodePageFetch.ts`, `live/access.ts` |
| Prompt injection | Tool results fenced in `<tool_result>` blocks and cut; side effects need confirmation (`save_memory`, app tools) or a rule (scheduled tasks may name only links the user wrote); leak guard on every streamed string | `router/`, `leakGuard.ts` |
| Rendering | Markdown without raw HTML; images become links; only http, https and mailto links | `features/chat/Markdown.tsx` |
| Code execution | QuickJS with no host access and hard caps; Python in a guarded browser worker, one workspace per chat with the uploads read-only; previews in an opaque-origin sandboxed frame whose CSP allows scripts, styles and fonts only from `PREVIEW_CDNS` and Google Fonts, with no `connect-src` or remote images; drawings (```canvas, animated SVG) run in the same frame inline in the answer without a click, and what they post back is read only from their own frame, field by field, PNG and WebM Blobs under a size cap | `sandbox/quickjs.ts`, `services/python/`, `features/workspace/`, `features/artifacts/drawingFrame.ts`, `server/src/app.ts` |
| Python wheels | The CSP's `connect-src` allows `https://files.pythonhosted.org/packages/` so the worker can install the document libraries; it fetches only the exact URLs pinned in `packages.ts` and unpacks a wheel only if its SHA-256 matches. The program's own `fetch` still reaches only Pyodide's version-pinned paths, so it cannot download anything from PyPI or send data there | `services/python/packages.ts`, `sandboxGuard.ts`, `docs/CODE_ENVIRONMENT.md` |
| Uploads | Images re-encoded in the browser to fit 1.5 MB; documents read to text on the device, never uploaded | `features/composer/` |
| API keys | `wasl_` keys stored as SHA-256, never a session, Enterprise plan only | `store/apiKeys.ts`, `routes/openai.ts` |
| Payments | Paymob HMAC on every callback; amount must match the checkout; one transaction pays one checkout; off until the owner switches it on | `payments/paymob.ts`, `store/billing.ts` |
| Card pictures | Fetched only when HMAC-signed for the account as the answer streamed; raster types only, `nosniff` | `live/imageSig.ts` |
| Topic pictures | The model names a subject, never a link; the gateway finds the Wikipedia picture itself and `GET /api/live/topic-image` reads only `upload.wikimedia.org` paths (`isUploadPath`), raster types only, behind the live counters; free licences only, credited | `live/topicImage.ts`, `routes/live.ts` |
| Link prefetch | Only links the user wrote in the newest message (at most 2), through `fetch_url`'s checks and counters; a page condensed by `routing.linkReader` stays inside its `<tool_result>` block | `router/prefetch.ts`, `router/linkReader.ts` |
| Connected apps | OAuth code flow with PKCE (S256), a one-time state hashed at rest and bound to the account, app and session, one redirect URI per app (mix-up), least scope per access and the granted scopes checked; tokens sealed with AES-256-GCM (HKDF from `CONNECTIONS_KEY`, account, app and field as associated data, key rotation); revoked at the provider on Remove and account deletion; writes only from the stored proposal on Confirm, no attendees or notifications, Undo only for what Wasl made; never kids, guests or temporary chats; tokens and codes never logged; the callback answers with `referrer-policy: no-referrer` | `server/src/connections/`, `routes/connections.ts` |
| MCP servers and calendar feeds | Addresses a user adds pass `checkServerUrl` (https, public names, default port) and are fetched with the page fetch that refuses private addresses at connect time; every address a server names for sign-in (protected resource and authorization server metadata, registration, authorize and token endpoints) is checked the same way; addresses, tokens, OAuth clients and feed addresses sealed like the connected apps' tokens, a row showing only the address without its query or a feed's host; OAuth with PKCE S256 required, a one-time state bound to the account and session, `resource` on every request and `iss` checked; responses capped at 1 MB (feeds 5 MB) and timed; server text (names, descriptions, schemas, results) cleaned, cut and framed for the model as data, never instructions; a tool that may change something runs only from the stored call on Confirm; never kids, guests or temporary chats. Which reads run unasked (`mcp/tools.ts` `toolAccess`): a tool the server marks `readOnlyHint: true`, and the reading tools of Wasl's own no-sign-in picks (`mcp/catalog.ts` `trustedServer`: public documentation search). A server reached with no token acts for no one but still receives the arguments, and the model can put the user's private words in them (memories, files, earlier messages), steered there by a page, a search result or a tool description (prompt injection). So a reading tool of any server the user typed in waits for the user's first Allow in each chat, on a card with the arguments the gateway checked (`McpCard.first`); only then do that server's reads run unasked in that chat (`store/mcp.ts` `allowedServers`, kept with the chat's cards for 14 days). A server the user adds can still return text written to steer the model: results are framed as data, and the add dialog says to add only servers you trust | `server/src/connections/mcp*.ts`, `connections/feeds.ts`, `@wasl/core` `mcp/`, `ics/` |
| Notebooks | Endpoint secrets of 32+ characters compared in constant time; per-call byte caps | `notebook/link.ts` |
| Logging | One JSON line per event from a closed field list; no message content, prompts, memories or secrets; users as a hash | `server/src/log.ts` |
| Errors | Upstream errors logged, never shown; users get `internal_error` or a plain message | `app.ts`, `routes/live.ts` |
| Status page | `GET /api/status` and the Atom feed carry no host, provider, endpoint, account or address, only part names, states and counts; incidents, maintenance windows and overrides are written only by admins (`/api/admin/status/*`: 404 for anyone else, Origin check, JSON only, schema-checked, a recent confirmation, an `admin_action` line and an activity row each; a window at most 72 hours, an override expiring within 72) or by the probe, whose own incidents have no text; admin text is plain, shown with `dir="auto"` and escaped in the feed. The probe sends HEAD requests with no credentials except each model's own key to its own endpoint | `routes/status.ts`, `routes/adminStatus.ts`, `status/` |
| Share links and chat addresses | A copy is built on the gateway from the sharer's choices (defaults: text and sources) and never carries the account's id or email, the chat id, reasoning, memories, tasks, checks or developer details; another account's link or chat is 404 like a missing one; the public copy is `no-store`, `x-robots-tag: noindex, nofollow` and limited per address; clones are charged before the lookup; owner data routes answer `no-store`; `/s/` pages carry a noindex meta and `/c/` and `/s/` are disallowed in `robots.txt` | `@wasl/core` `share.ts`, `routes/shares.ts`, `app.ts` (`OWNER_DATA`), `site/routes.ts`, `features/share/` |
| Supply chain | Actions pinned by commit, Dependabot weekly, `npm audit` and knip in CI | `.github/` |

## Fixed in the 2026-12-07 audit

Ordered by severity. Each has a test.

| Severity | Finding | Fix |
| --- | --- | --- |
| High | Paymob signs the transaction but not `merchant_order_id`, so one paid transaction could be replayed with the reference of every new checkout and buy unlimited plan time | A transaction id already recorded on any checkout buys nothing (`transaction_used`); the batch repeats the check so two racing callbacks cannot both pass (`store/billing.ts`) |
| Medium | `schedule_task` had no confirmation and ran later as a user message with link reading, so an injected page could plant a daily task that sends chat data to an attacker's URL | A task may name only links the user wrote in this chat, exactly (`router/run.ts`, `unwrittenLink`) |
| Medium | `/api/suggest` and `/api/live/search` had only 10-minute windows: one account could make thousands of uncounted model and search calls a day | Day caps of 1,000 suggestions and 300 search-card refreshes per account (`SUGGEST_DAY_LIMIT`, `LIVE_SEARCH_DAY_LIMIT`) |
| Medium | A request with `x-wasl-resume` skipped every limit before its 12 MB body was read and checked | 360 such requests per owner per 10 minutes, counted before the body (`RESUME_LIMIT`) |
| Low | The og:image scan used a backtracking regex, quadratic on a page of unclosed `<meta` tags | A linear scan by `indexOf` (`live/image.ts`) |
| Low | Requests carrying an API key (Twelve Data, football APIs, Brave) followed redirects, which could hand the key to another host | Keyed requests use `redirect: 'manual'` and fail on a 3xx (`live/access.ts`, `tools/webSearch.ts`) |
| Low | `/api/live` 502 answers carried the provider's error text | A fixed message; the detail stays in the log (`routes/live.ts`) |
| Low | Over https the guest cookie was also read under its plain name, which a sibling subdomain could plant | Only `__Host-wasl_guest` over https (`auth/guest.ts`) |
| Low | Deleting one chat or all chats had no limit | The chat-save limit applies (`routes/chats.ts`) |
| Low | Paymob fields sent as strings (`"true"`, `"false"`) could be read differently by the signature and by the success check | Both read the same text form (`payments/paymob.ts`) |
| Low | Version URLs were enabled on the Worker (inert with a Durable Object, but one config change from exposing old builds against production data) | `preview_urls = false` in `server/wrangler.toml` |

## Fixed in the full audit (2026-12-07, second pass)

A review of auth, billing, outbound fetching, data access, the notebook socket, the web client, production headers and
CI, against OWASP Top 10:2025, OWASP Top 10 for LLM Applications 2025 and this year's incidents (npm worms, the
tj-actions compromise, markdown-image exfiltration such as EchoLeak, the ChatGPT and Grok share-link indexing).

| Severity | Finding | Fix |
| --- | --- | --- |
| High | The Paymob replay guard lived on the paying account's `checkouts` row, which deleting the account removes: a deleted account's signed callback could then pay for another account's checkout, again and again | Every paid transaction is kept in `paid_transactions` (migration 28, no user column, outlives the account) and claimed in the same batch that extends the plan (`store/billing.ts`) |
| High | A browser that loaded the app during a deploy's rollout could keep the app's page in place of its scripts (service worker `cache.add`, and the HTTP cache under the assets' immutable header), leaving a blank page | The worker never keeps HTML as an asset and drops one it finds (`wasl-shell-v2`); `boot.js` and `main.tsx` refetch the failed files with `cache: 'reload'` and reload once |
| Medium | `/?fork=<id>` copied a shared chat into a signed-in account on page load: one link planted someone else's messages, which reach the model as context | Signed in, a dialog asks first (`useForkShare.tsx`) |
| Medium | Chat search joined every FTS hit of the account before its limit, so a common two-letter prefix over a full account read hundreds of thousands of rows per search | The best 500 hits are taken from the index first (`SEARCH_SCAN`, `store/search.ts`) |
| Medium | A finished answer could be lost after a 409: the rebase kept the other device's empty, stopped copy of the same message | `rebaseChat` keeps the copy that is further along (`services/chatStore.ts`) |
| Low | Paymob: an authorisation not yet captured, or a child transaction (capture, void, refund), counted as paid | Both are refused (`payments/paymob.ts`) |
| Low | A password change or reset kept every `wasl_` API key, which outlives sessions | Both revoke the account's keys |
| Low | Taking over an account whose email nobody proved kept the squatter's API keys, share links, shared feedback conversations and project instructions | Removed with the rest (`firebaseUsers.ts`, `routes/verification.ts`) |
| Low | Eight notebooks could buffer 32 MB each in one 128 MB Durable Object | Also capped at 48 MB across connections (`notebook/calls.ts`) |
| Low | Python and code-project downloads of HTML, XML, JS and SVG got their real type, so "open in new tab" would render model-written markup on this origin; `x.constructor` read the prototype | Saved as text; own-key lookups |
| Low | `robots.txt` disallowed `/s/`, so crawlers never read a shared page's noindex and could still list a posted link by address | `/s/` is fetched and refused by `X-Robots-Tag` (`public/_headers`, also `/c/*`) |
| Low | Several owner-data routes (`/api/keys`, `/api/billing`, `/api/usage`, `/api/notifications`, `/api/guest/*`, `/api/welcome`) had no `cache-control` | Added to `OWNER_DATA` (`no-store`) |
| Low | CI and deploy checkouts left the job token in `.git/config` for any dependency script to read | `persist-credentials: false` |
| Low | An unreadable `app_settings` row or a failed read silently fell back to defaults (payments could read as off during a D1 outage) | Logged as `app_setting_unreadable` / `app_setting_read_failed` |

Checked and sound in this pass: sessions and cookies, the Origin check and CORS, Paymob's signature, API key hashing,
Firebase token checks, email codes, TOTP, rate limits and IP bucketing, admin gating, settings mass assignment, client
tool tickets, SSRF defences (`checkUrl`, manual redirects, `global_fetch_strictly_public`, the signed image proxy),
every owner query, FTS quoting, share expiry, the notebook secret, Markdown and Mermaid rendering, KaTeX, `safeHref`,
the preview and Python sandboxes, CSP parity, and the production headers. `npm audit` reports nothing.

## Fixed in the full audit (2026-12-09)

| Severity | Finding | Fix |
| --- | --- | --- |
| Medium | Turning two-step verification on, or an owner disabling an account, ended its sessions but left their live sync sockets open, still told of every change for up to an hour | Both close the sockets (`syncRevoke`, `routes/twoFactor.ts`, `routes/adminAccounts.ts`) |
| Medium | A connected app's or MCP server's OAuth flow was read, then deleted: two callbacks racing on one state could both use it | Taken in one statement, `DELETE ... RETURNING` (`store/connections.ts`, `store/mcp.ts`) |
| Medium | `fetch_url` and MCP addresses in 2001::/23, 3fff::/20, 192.31.196.0/24, 192.52.193.0/24 and 192.175.48.0/24 (IANA special-purpose) were allowed | Refused (`tools/url/address.ts`) |
| Medium | Deeply nested lists in a fetched page, nested call tags in a model's text and many reasoning markers each took quadratic time, and a deep or huge value in `run_javascript` could exhaust memory | List indent capped (`MAX_LIST_INDENT`), tag nesting capped (`MAX_DEPTH`), markers scanned once, a 256 KB sandbox stack and arrays past 100,000 items shown by length |
| Low | A host's mid-stream error message (which may echo the prompt or a key) was copied into `ModelError.detail` and so into the logs | Only the error type is kept |
| Low | `ipBucket` treated `1.2.3.4:80`, `[::1]` and `::ffff:0102:0304` as addresses of their own, so a proxy's formatting gave one client several rate limit buckets | Normalised first; text that is no address shares one bucket (`clientIp.ts`) |
| Low | On Node, `/s/*` and `/c/*` lacked the `X-Robots-Tag` Workers Assets sends | Sent by `webApp.ts` |
| Low | A scheduled task ran with no account for the backups' share, so one account's tasks could spend everyone's | `guardDeps` gets the task's account |
| Low | Email, family notification, moderation budget and unreadable-connection failures went to `console` or nowhere | Structured `log()` lines (`email_failed`, `family_notification_failed`, `moderation_budget_failed`, `connection_unreadable`, `stored_row_invalid`) |
| Low | A feed redirect whose `Location` was no URL threw out of the request | `bad_address` |
| Low | CI jobs had no timeout and the notebook tests took whatever httpx and websockets were newest; a deploy of an older commit could land after a newer one | `timeout-minutes`, pinned versions, and the deploy skips a commit `main` has moved past |

## Share links and chat addresses review (2026-12-07)

What a link can expose, and what stops it:

| Risk | Control |
| --- | --- |
| A sharer publishes more than they meant (a picture, a file, their name, a search's words) | Each is a separate setting, off by default except sources; the dialog's preview is drawn by the same `buildSnapshot` the gateway publishes with, so what is shown is what is sent; nothing is published before Create link |
| Private context leaks through steps | Steps share only the tool name and a search's words or a read link; `save_memory`, `forget_memory`, `schedule_task`, `open_file`, `read_image`, `compact_context` and app tools never go |
| A shared live card republishes a source whose terms are per viewer | `cards` (on by default, off for old links) copies a step's card only for an ok result from `shareableCard` sources: weather (MET Norway), alerts (GDACS, USGS), currency (exchange-api), OpenLigaDB football; stock (Twelve Data) and keyed football (API-Football, football-data.org) never go; a shared card never refreshes (`LiveApiContext` is null on the page), so a reader spends no lookups |
| A link outlives the sharer's intent | Expiry (1, 7, 30 days); Remove in the dialog and Settings, Data; deleting the chat or the account takes its links down |
| Readers learn who shared | Only the display name, only with "Show my name"; never the email or account id |
| A guessed link id or chat id says whether it exists | 404 for missing, expired, taken down and other accounts' links and chats alike; `/c/<id>` of another account shows the same "not available" page as an id that never existed |
| Enumeration or scraping of public copies | Random ids, `SHARE_READ_IP_LIMIT` per address, `SHARE_CLONE_LIMIT` charged before the lookup |
| Search engines or shared caches keep a copy | `x-robots-tag: noindex, nofollow` and `no-store` on the public copy, `X-Robots-Tag` and a noindex meta on `/s/:id` (left crawlable so the noindex is read), `/c/` disallowed in `robots.txt`, `no-store` on owner data routes |
| Continue in my chat ties the reader to the sharer | The copy has fresh ids and keeps only the shared text, pictures and files; no link back to the share, its chat or the sharer |

## Open findings

Ordered by severity, each with what fixing it would take.

| Severity | Finding | Next step |
| --- | --- | --- |
| Medium | GitHub settings: the `production` environment holding `CLOUDFLARE_API_TOKEN` has no deployment branch rule, and `main` requires no passing checks (a PR with failing CI was merged on 2026-12-07; deploy stayed gated on CI) | Owner: Settings, Environments, production, Deployment branches "Selected: main"; narrow the token to Workers Scripts and D1 on this account; require CI before merging where the plan allows |
| Medium | A reset (or Firebase link) of an account whose email was never proved deletes its two-step verification and settings; with verification off that is every password account, so someone holding only the inbox gets in without the second factor | Turn `emailVerification: "required"` on in production, or keep `totp` when the account had real use before the reset |
| Low | Passwords on Workers use PBKDF2-SHA256 at 100,000 iterations, the Workers maximum, below OWASP's 600,000 | Keep `PASSWORD_PEPPER` set (it is the mitigation); passkeys (WebAuthn, SimpleWebAuthn runs on Workers) would remove passwords for most sign-ins |
| Low | Minting a `wasl_` API key needs only a session | Ask for the password (or a fresh Firebase sign-in) in `POST /api/keys`, with the developer portal's dialog |
| Low | The per-email sign-in backoff is first-come after 20 failures, so a script can keep an owner locked out; password change and deletion share it | Exempt callers with a valid session from it in `checkPassword`; key the backoff by email and /48 with a looser global cap |
| Low | Sign-ups with a taken email spend the service-wide sign-up cap | Refund it, weighing the notice emails it would no longer bound |
| Low | The Firebase web API key is public by design; since Gemini, an unrestricted Google API key can run paid models | Owner: in Google Cloud, restrict the key to the Identity Toolkit and Token Service APIs and to the app's referrers; keep the Generative Language API off in that project |
| Medium | Anyone who knows an email can burn its reset code with five wrong guesses at `/api/auth/reset/confirm`, blocking that reset | Count guesses per address too and keep a code alive for its owner (or send a link instead of a code); sign-in area, coordinate with whoever owns it |
| Low | `GET /api/shares/:id/public` parses up to 1.9 MB per hit; since 2026-12-07 it is limited to 300 reads per address per 10 minutes (`SHARE_READ_IP_LIMIT`), but a botnet can still spend CPU on a known link | A short cache (Cache API, keyed by share id and `updated_at`); free |
| Low | The Paymob callback does not check `integration_id` (refunds and voids take the plan back since 2026-12-09, `reverseCheckout`) | Compare the integration id with the configured ones before payments go live |
| Low | Turnstile accepts tokens from `localhost` and `tauri.localhost` on the hosted service | Only for desktop builds; drop them from the hosted config once the desktop uses its own site key |
| Low | `/api/v1/*` key lookups, the Paymob callback, notebook connects and the share, feedback-sample and revoke-all deletes have no per-address limit | Add counters in `rateLimit.ts`; free |
| Low | The per-address sign-in limit counts successful sign-ins, so a large NAT can lock itself out | Count failures only, as the per-email backoff does |
| Low | The `console` email provider sends nothing but prints codes; on Node without `NODE_ENV=production` it is accepted silently | Refuse it unless `NODE_ENV=development` |
| Low | Some files still log with `console` (client addresses in `notebook/link.ts`; the email and family paths moved to `log.ts` on 2026-12-09); Node trusts a client-sent `cf-ray` as the request id | Move them to `log.ts`; ignore `cf-ray` on Node |
| Low | Twelve Data errors are cached like answers, and one account can spend the shared quota | Skip caching errors; a per-account stock counter |
| Low | Search-card refresh sends search text to the model without the `<tool_result>` fence | Fence it like other tool output |
| Low | Admin routes answer 401 or 403 to signed-out or unverified callers before their 404; the Paymob callback answers 404 or 401 by whether payments are configured | Answer 404 first everywhere |
| Low | Changing the password keeps the session that made the change but not its token | Rotate the current session's token on a password change |
| Low | Chat search sends its words as `?q=`; Workers Logs keep full request URLs with `redact_query_string` off | Turn redaction on (below), or move search to a POST body |

## Inspector guard

`features/guard/` (see `docs/ARCHITECTURE.md`, "Inspector guard") swallows the developer-tools keys and turns the
page into a warning while the tools look open, for visitors who are not admins. The owner asked for it to discourage
casual poking and "paste this into the console" scams. It is a deterrent, not a control: nothing that must stay
secret or must not happen may rely on it. What it cannot do:

- The app's code is public. Every script, style and source the browser runs can be downloaded with `curl`, saved
  from the browser's menu, or read through a proxy; the API answers the same requests without the page.
- The tools open from the browser's own menu bar, from a native context menu (Shift+right-click, text fields and
  links keep it, by design), or before the page loads, and the Network panel keeps the requests it saw first.
- Detection relies on side effects. Deactivating breakpoints (Ctrl+F8 in Chrome) or undocking the panel defeats it;
  devtools-detect, whose size check this borrows, was archived in 2026 for the same reasons. Its size check also
  fires for every browser with a side panel, so here it never opens the wall: only two timed pauses in a row do, and
  the size gap only speeds up noticing that the tools closed. Turning JavaScript off,
  setting `wasl.devtools` in localStorage, or a user script removes the guard altogether.
- The console-formatting timing trick was left out: it also fires for Puppeteer and Playwright over CDP, so automated
  testing and some accessibility tooling would be blocked. Screen readers and browser extensions are not affected.
- When it trips, an answer streaming at that moment is aborted and its last save may be lost. Service workers and
  push notifications run outside the page and continue.
- Public pages (`/s/:id`, `/terms`, `/privacy`, `/acceptable-use`) are not guarded, and neither is the desktop app,
  whose release builds have no inspector (`apps/desktop/src-tauri/Cargo.toml`).

Real protection stays on the gateway: authentication, per-account limits, schema checks, the leak guard and the CSP.

## Dashboard settings (Free plan)

Nothing here costs money. In order of value:

1. **Turn on two-factor authentication for the Cloudflare account** (My Profile, Authentication) and enforce it
   for every member (Manage Account, Members). The account is the whole service: Worker code, D1 and secrets.
   Do the same for the GitHub organization.
2. **Observability**: in Workers, `wasl`, Settings, Observability, turn on query-string redaction, so search
   words and signed image links never sit in Workers Logs.
3. **Watch usage**: check the Workers and D1 metrics (requests, CPU, rows written) weekly, and add the usage
   notifications the plan offers, so a flood is seen before the daily Free limits stop the service.
4. **A custom domain** (about $10 a year at Cloudflare Registrar) is the one paid step worth taking first: a
   workers.dev hostname has no zone, so WAF managed rules, Bot Fight Mode, Super Bot Fight Mode's free tier, and
   the one free rate-limiting rule cannot apply to it. With a zone, point the free rule at `/api/auth/*` (for
   example 20 requests per 10 seconds per address), turn on Bot Fight Mode for everything but `/api/*` (it can
   challenge the app's own fetches), and use Turnstile pre-clearance so a solved challenge also counts at the WAF
   ([Turnstile](https://developers.cloudflare.com/turnstile/)). Then set `workers_dev = false`.
5. **Workers Rate Limiting binding** (free, in Workers): a counter that runs before any D1 read, useful as a cheap
   first shield on `/api/auth/*` and `/api/chat` if D1 writes from rejected requests ever matter
   ([docs](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)). Its counts are per
   location and approximate, so it complements the D1 limits rather than replacing them.

## Friendly limits

When a limit is reached, the app should read like ChatGPT, Claude and Gemini do:

- Say when it comes back, in local time. ChatGPT names the reset time
  ([free tier FAQ](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq),
  [usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits)); Claude
  shows when the session limit resets
  ([usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work));
  Gemini asks to wait a few minutes and try again ([help](https://support.google.com/gemini/answer/18647528)).
  Wasl's `quota_exceeded` and `guest_limit` carry `resetsAt` and `too_many_requests` carries `Retry-After` for this.
- Be generous to signed-in people and strict with anonymous traffic. Every cap added in this audit sits far above
  what the daily message budget leads to, so a person never meets it; past the suggestion cap the app keeps its own
  titles and follow-ups without an error.
- Never blame the user, never show a status code, and keep what they typed.

## Incident response

1. **Contain.** Turn off what is abused: the `WEB_SEARCH=off` or `LIVE_DATA=off` variables, guest messages to 0 in
   `WASL_CONFIG` (`wrangler secret put WASL_CONFIG` from `server/`, which redeploys at once), payments off in
   `/admin`. For
   a flood, add a WAF rule if a zone exists, else ship a route guard.
2. **Rotate.** `wrangler secret put <NAME>` for any exposed secret, then revoke it at the provider (Groq, Brave,
   Paymob, Analytics token). Notebook secrets rotate by listing the old and new together, then dropping the old
   (`docs/DEPLOYMENT.md`, "Rotating notebook secrets"). Never change `PASSWORD_PEPPER`: every peppered hash stops
   verifying.
3. **End sessions.** For one account: `DELETE FROM sessions WHERE user_id = ?` with `wrangler d1 execute wasl
   --remote`. For everyone: `DELETE FROM sessions` and `DELETE FROM guest_sessions`.
4. **Restore.** D1 Time Travel restores the database to any minute in the last 7 days on the Free plan (30 on
   Paid): `wrangler d1 time-travel restore wasl --timestamp <unix seconds>`. Note the current bookmark first
   (`wrangler d1 time-travel info wasl`) so the restore can be undone. Older than that, or with the Cloudflare
   account itself lost: the weekly encrypted backup (`.github/workflows/backup.yml`, kept 35 days), restored into a
   new database with the owner's offline age key (`docs/DEPLOYMENT.md`, "Backups, releases and rollback").
5. **Look.** Workers Logs (request id, route, status, user hash) and D1 `attempts` show who hit what. Logs hold no
   message content by design.
6. **Tell.** Post the incident on `/status` from `/admin`, Status page, and update it until resolved (the probe opens
   its own for an outage it sees). Users whose data was exposed, within the time the Egyptian Personal Data Protection Law (Law 151 of
   2020) requires, and the reporter, when the fix ships.

## Responsible disclosure

Report to saqrcorp@gmail.com, as `/.well-known/security.txt` says (RFC 9116, expires 2027-12-05). Please do not
read other people's data, degrade the service or test against accounts that are not yours, and give us reasonable
time before telling others. We aim to reply within a few days, and credit reporters who want it.

In scope: the Worker at wasl.sqr.workers.dev, the web and desktop apps, and the notebooks. Out of scope, as in
OpenAI's and Anthropic's programmes: getting a model to say something it should not (jailbreaks) unless it crosses
an account boundary, reveals a secret or runs a tool without the user; volumetric denial of service; findings that
need a compromised device. See OpenAI's [coordinated vulnerability disclosure
policy](https://openai.com/policies/coordinated-vulnerability-disclosure-policy/) and [Bugcrowd
programme](https://bugcrowd.com/openai), and Anthropic's [responsible disclosure
policy](https://www.anthropic.com/responsible-disclosure-policy) and [HackerOne
programme](https://hackerone.com/anthropic). The LLM-specific risks Wasl designs against are those of the
[OWASP Top 10 for LLM applications, 2025](https://owasp.github.io/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf).

## Paid upgrades, later

| Upgrade | Cost | What it buys |
| --- | --- | --- |
| Custom domain | about $10 a year | A zone: WAF managed free rules, Bot Fight Mode, one free rate-limiting rule, a real hostname for Turnstile and Firebase |
| Workers Paid | $5 a month | No 100,000-request daily cap, CPU limit raised from 10 ms (30 s default), D1 25 billion rows read and 50 million written a month, D1 Time Travel 30 days, Email Service to any address |
| Pro plan on the zone | about $20 to $25 a month | OWASP managed ruleset and more WAF and rate-limiting rules |
| Resend | free tier, then paid | Verification and reset emails without onboarding Email Service |
