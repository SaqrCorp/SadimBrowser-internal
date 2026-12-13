# Reliability

How Wasl stays up on Cloudflare's Free plan, what it promises, how each failure looks and what to do about it.
Written from the 2026-12-07 audit of the gateway, the app and the data paths; the code it names is the source of
truth. Limits live in `packages/core/src/reliability.ts` (`STREAM_LIMITS`, `FREE_TIER`, `OPS_WARN_SHARE`).

## Service level objectives

Measured over 30 days. They are targets for a one-person, $0 service, not contracts.

| Objective | Target | How it is measured |
| --- | --- | --- |
| The gateway and D1 answer | 99.5% of 5-minute checks | External monitor on `/api/health?deep=1` (`docs/DEPLOYMENT.md`, "Uptime monitor") |
| A sent message gets an answer or a clear error | 99% of `chat_run` lines without a service-fault error | `chat_run` lines in Workers Logs, `level: warn` are service faults |
| No sent message or finished answer is lost | 100% | Saves at start, end, every few seconds while streaming and when the tab hides; refund of unanswered messages |
| Answer starts streaming | p95 under 8 s on a backup, under 20 s on a beta notebook | `model_calls` lines (first byte) and `/admin`, Resources |
| Days that hit a Free plan ceiling | 0 | The hourly check (`ops_warning`) and `/admin`, Health |

Error budget: 0.5% of a month is about 3.6 hours. A day lost to a Free plan ceiling spends most of it, so the
ceilings get their own alert at 70%.

## What was fixed on 2026-12-07

| Failure | Before | Now | Where |
| --- | --- | --- | --- |
| A proxy or phone network drops an idle stream while a slow model thinks | The app waited forever on a dead connection | The gateway writes `: ping` every 15 s while a chat stream is open; the app gives up after 60 s of silence and shows the lost-connection notice with Continue | `eventStream` in `server/src/routes/chat.ts`, `watchIdle` in `apps/web/src/services/transport.ts` |
| D1 over its daily rows, overloaded or locked; too many subrequests | 500 `internal_error`, logged as a bug | 503 `service_busy` with `Retry-After: 30`, logged as `storage_busy`; the app says "Wasl is very busy right now" | `server/src/ops/storage.ts`, `onError` in `server/src/app.ts`, the Worker's migration step |
| The migration check on a cold isolate when D1 refuses | `CREATE TABLE IF NOT EXISTS` (a write) on every cold start; a refusal was a 500 | Reads first, creates only when the table is missing; a refusal is 503 | `appliedVersions` in `server/src/db/schema.ts`, `server/src/worker.ts` |
| `preflight` throws (a bad config value, a store error) | The stream ended without `error` or `done`; the app spun | `errorEvent` then `done` | `packages/core/src/router/run.ts` |
| The only server model is down and a backup is configured | "Choose another model": no backup was tried while that model counted as "online" | The failed model no longer counts, so the backups take over | `noOtherOnline` in `packages/core/src/router/guarded.ts` |
| Workers AI says its daily neurons are spent | Tried again every minute, failing each time | Rests for an hour; a provider that names its wait rests that long, 5 s to 10 minutes | `server/src/runDeps.ts` (`resting`, `SILENT_NEURONS_REST_MS`, `BUSY_REST_MS`) |
| A message whose only output was an image read or a context summary | Counted as answered, so not refunded | Read and summary steps do not count as shown; a run whose calls reported use (paid reads, summaries, TWLM) stays charged | `refundUnanswered` in `server/src/routes/chatOutcome.ts` |
| The tab is closed or hidden while an answer streams | Up to a few seconds of text lost | The answer is saved as the tab hides (`visibilitychange`, `pagehide`) | `onHide` in `apps/web/src/services/stream.ts`, `useConversation.ts` |
| IndexedDB never opens (a blocked upgrade, a stuck browser) | The app waited on the store forever | The open times out after 10 s with a `TimeoutError`, which the storage notice shows | `apps/web/src/services/localStore.ts` |
| A chunk fails to load while offline | The page reloaded into an offline error | No reload while offline; the next online load gets the chunk | `vite:preloadError` in `apps/web/src/main.tsx` |
| The session ends mid-use (401) | The sign-in screen appeared without a word and unsent drafts were wiped | "Your session has ended. Sign in again." and the drafts stay for the same account | `useAccount.tsx`, `AuthScreen.tsx` |
| One answer (a malformed chart), the sidebar or a settings tab throws while rendering | The whole app fell to the page-wide error screen | That part alone shows a notice with Try again; the rest keeps working | `apps/web/src/components/AreaBoundary.tsx` |
| A tab left open across a deploy | Old code against a newer gateway until a chunk failed | Back in view, at most every 5 minutes, the app compares its build with `/api/info` `build` and offers Reload | `apps/web/src/features/update/` |
| Housekeeping deletes ran only at sign-in | A quiet week let attempts, sessions and day counters grow | The cron prunes hourly (Workers and Node) | `server/src/ops/watch.ts` |
| Nobody would know a Free plan ceiling was near | Found out when Cloudflare refused requests | Hourly `ops_usage` line; past 70%, `ops_warning` and one alert per metric per day to the admins (2026-12-11: a bell row and a Web Push, the email only when one is set up); `daily_summary` at 00:00 UTC; `/admin`, Health | `server/src/ops/`, `GET /api/admin/health`, `HealthSection.tsx` |
| Error text told people to "choose another model" | Pointless with Auto and one model | Says to try again in a moment | `error.model_*` in `en.ts` and `ar.ts` |

## Free plan limits (2026-12-11)

The hourly check (`server/src/ops/watch.ts`) and `/admin`, Health read the whole Cloudflare account in one GraphQL
Analytics query (`server/src/ops/cloudflareUsage.ts`), so every Worker and database on the account counts, not only
Wasl's. Each limit past `OPS_WARN_SHARE` (70%) is one alert per UTC day to every admin (`accounts.admins` with a
verified email): a bell row that opens `/admin/health`, a Web Push in the admin's language where it turned
notifications on, and an English email when `accounts.email` is set. The admin's "Service alerts" switch
(`notifyIncidents`, Settings, Notifications) turns the bell and the push off. Checked against Cloudflare's pages on
2026-12-11:

| Limit | Free plan | Kind | Source |
| --- | --- | --- | --- |
| Worker requests | 100,000 a day | Daily, Error 1027 past it | developers.cloudflare.com/workers/platform/limits/ |
| D1 rows read, rows written | 5,000,000 and 100,000 a day | Daily, every query refused past it | developers.cloudflare.com/d1/platform/pricing/ |
| D1 storage | 5 GB in all, 500 MB per database | Storage, writes fail past it | developers.cloudflare.com/d1/platform/limits/ |
| Durable Object requests, duration | 100,000 a day, 13,000 GB-s a day | Daily | developers.cloudflare.com/durable-objects/platform/pricing/ |
| Durable Object SQLite rows read, written | 5,000,000 and 100,000 a day | Daily | developers.cloudflare.com/durable-objects/platform/pricing/ |
| Durable Object storage | 5 GB | Storage | developers.cloudflare.com/durable-objects/platform/pricing/ |
| Queue operations | 10,000 a day | Daily | developers.cloudflare.com/queues/platform/pricing/ |
| Workers AI | 10,000 neurons a day | Daily | developers.cloudflare.com/workers-ai/platform/pricing/ |
| KV reads; writes, deletes, lists | 100,000; 1,000 each a day | Daily | developers.cloudflare.com/kv/platform/pricing/ |
| KV storage | 1 GB | Storage | developers.cloudflare.com/kv/platform/pricing/ |

Storage is the largest size Cloudflare reported today or yesterday per database or namespace, added up. Sizes are
decimal (5 GB is 5e9 bytes), the lower reading, so a warning never comes late. A Durable Object's WebSocket messages
count 20 to 1 against its request limit, but analytics count each message, so the count here can only be higher than
Cloudflare's. Not watched, on purpose:

- **Analytics Engine**: not billed yet (developers.cloudflare.com/analytics/analytics-engine/pricing/).
- **Workers Logs**, 200,000 events a day: past it Cloudflare drops log lines and the service keeps running.
- **Vectorize**: its Free limits are monthly, and Wasl does not use it.
- **CPU time (10 ms) and subrequests (50)**: limits per request, not per day; a request past one fails alone
  (`storage_busy` for subrequests, "Deliberately not done" below).

### Getting the alerts on a phone

The live gateway has no email sender (no `RESEND_API_KEY`, no `EMAIL` binding), so the push is the channel that
reaches the owner. Once, on each phone or computer that should ring:

1. Sign in to Wasl with the email listed in `accounts.admins`, verified.
2. Settings, Notifications: turn notifications on and allow them when the browser asks (on an iPhone, add Wasl to
   the home screen first).
3. Keep "Service alerts" on, then press Send test: a notification should arrive.

A limit alert then reads, for example, "Database rows read at 72% of the free limit" and opens `/admin/health`.

## Failure modes

| Failure | What users see | Signal | Runbook |
| --- | --- | --- | --- |
| Groq down, rate limited or key revoked | Answers from Workers AI, or "could not reach the model" | `chat_run` with `model_unreachable`, `/admin` Resources circuits open | Provider down |
| Auto's Groq model held back for hours (its day's tokens spent), 2026-12-09 | Titles, follow-ups and the welcome come from the next model (before: none, about 45 failed calls a day) | `suggest_failed` or `welcome_failed` with `held back`, now only when every candidate failed | None: `withSuggestModel` in `router/suggest.ts` |
| Workers AI neurons spent (10,000 a day) | Backup answers stop until 00:00 UTC | `busy` on the Workers AI backup, a 1 h rest | Provider down |
| A tool pass spends most of a Groq model's minute (8,000 tokens), 2026-12-09 | The answer still comes: cut to what the minute holds (older history, then the results' tails), or from the next backup at once when even the smallest form does not fit (before: `model_busy` after the steps were shown, 6 of 47 eval messages) | `<model> has room for N input tokens now` warnings; `chat_run` `model_busy` only when no backup is left | None: `sized` in `router/answer.ts` (docs/HARNESS.md, "The answer sized to the minute it has") |
| Every beta notebook offline | Auto falls to the backups; a picked beta model is marked offline | `/api/health` `online: false` for beta models | None: by design |
| A picked or Auto model no notebook serves (2026-12-09) | The backups answer and the answer names the backup that wrote it; "offline" only when every backup failed (before: 2 messages a day ended `model_offline` with no backup tried while Groq's default was online, and 67 calls a day dialled offline `beta-*` models for nothing, 0.6 to 1.4 s each) | `chat_run` `model_offline`; `provider_usage` calls with 0 tokens for a `beta-*` model should stay at 0 | None: `knownOffline` in `router/preflight.ts` (no call, Auto, a pick, the TWLM tool caller and the reviewer alike), the `model_offline` exception in `withFallback` (`router/guarded.ts`) |
| A notebook backup is offline (2026-12-09) | Nothing: it is skipped before its allowance is asked, never called or relayed to (before: "model offline" from a relay, 2 to 5 s lost per message, "busy" not said when the online backups were all busy) | `provider_usage` calls with 0 tokens for a `beta-*` model; `chat_run` `model_offline` with `backup` | None: `usable` in `router/guarded.ts` |
| The model list said working while every call to the model failed (2026-12-09) | The status page shows it within 30 minutes; an automatic incident opens after three failing probes in a row | `chat-other` and `chat-backup` in `status_daily`; the model's `provider_usage` row | None: `completionStates` in `server/src/status/probe.ts` sends one 8-token completion per chat part every `COMPLETION_EVERY_MINUTES` (30), within `PROBE_DAY_SHARE` (10%) of the model's day, and on each probe while it is down |
| D1 daily rows spent | 503 `service_busy` on every account route until 00:00 UTC | `storage_busy` lines, `ops_warning` before it, the deep health check failing | D1 limit |
| Worker requests spent (100,000 a day) | Cloudflare's Error 1027 page until 00:00 UTC | `ops_warning` at 70%, the uptime monitor | Worker request limit |
| A storage limit reached (D1 5 GB or 500 MB per database, Durable Objects 5 GB, KV 1 GB) | Saves fail until data is deleted; nothing resets at midnight | `ops_warning` at 70% with "until data is deleted" | Storage limit |
| A message asked again after it went unanswered (2026-12-11): the app's automatic retry 3.4 s after `model_busy`, the website's Ask Wasl panel's retry after 3 s, or Try again | Nothing new: the same message, sent again | Counted once: the gateway keeps a mark for 2 minutes per owner and request when an answer ends unanswered, the same request in that time counts `retry:unanswered`, and `/admin/reliability` takes one unanswered off per retry (before: one busy message counted as two unanswered; 6 of 36 on 2026-12-09 were 3 messages) | None: `store/askedAgain.ts`, `countRun` in `routes/chatOutcome.ts` |
| A bad deploy | 500s, a blank page or a broken feature | Uptime monitor, `unhandled_error` lines, users | Bad deploy |
| A leaked secret | Abuse of the key's quota, sessions or webhooks | Provider dashboard, unusual `chat_run` volume | Leaked key |
| The cron stopped | Scheduled emails late, no hourly prune or alerts | `/admin`, Health: tasks late; no `ops_usage` line for over an hour | Cron stuck |
| The first image reader is down, a later one works (2026-12-09) | Images are read; the status page now says so (before: "Reading images: outage", automatic incidents and admin alerts) | `image-reading` in `status_daily`; `read_image` steps in answers | None: `readingState` in `server/src/status/probe.ts` takes the best reader |
| A connection dropped mid-answer | "Connection lost" with Continue; the text so far kept | `chat_run` with `aborted` | None |
| A model ends without a complete answer (empty, cut by its cap, no finish signal, broken off, one line after a stall) | Before any words: asked once more, then the backups; after words: "The answer stopped before it was finished" with Continue and Try again, the words kept | `chat_run` with `incomplete`, the ending in `detail` | Answers that end early |
| A rendering bug in one answer | That answer alone shows a notice | Browser console | Fix forward |

## Runbooks

### Provider down

1. `/admin`, Resources: which model's circuit is open, which backup rests and until when.
2. Check the provider's status page (Groq: groqstatus.com; Cloudflare: cloudflarestatus.com).
3. A revoked or expired Groq key: `npx wrangler secret put GROQ_API_KEY` in `server/`. Nothing else restarts.
4. If every model is down, say so on the status page. Unanswered messages are refunded automatically.

### D1 limit

1. Confirm: `storage_busy` lines in `npx wrangler tail`, `/admin`, Health over 100% on rows read or written.
2. Nothing can be done for today on the Free plan: queries are refused until 00:00 UTC. Users see "Wasl is very busy
   right now"; their unsent text stays in the composer.
3. Find what read or wrote so much: Cloudflare dashboard, D1, the database, Metrics and the slow-query list.
   Usual causes: a scan without an index, a client in a save loop, an abusive account.
4. Fix the cause, or move to Workers Paid ($5 a month: 25 billion rows read, 50 million written).

### Worker request limit

1. Confirm in the Cloudflare dashboard, Workers, the Worker's Metrics. Past 100,000, Cloudflare answers Error 1027
   to everyone until 00:00 UTC.
2. Look for a bot or a client loop: Security, Events, and the top paths in the Worker's logs.
3. Block it with a free WAF custom rule, or move to Workers Paid. Static assets do not count as Worker requests;
   only paths listed in `run_worker_first` and `/api/*` do.

### Storage limit

1. `/admin`, Health: which store is past 70% (all databases, the largest database, Durable Objects or KV).
2. Find what grew: Cloudflare dashboard, D1 (or Durable Objects, or KV), the database or namespace, Metrics.
   `npx wrangler d1 info wasl` gives the database's size.
3. The hourly prune already deletes expired rows. Anything more is the owner's decision: never delete user data to
   make room without it. Workers Paid ($5 a month) raises D1 to 10 GB per database.

### Bad deploy

1. `npx wrangler rollback` in `server/` puts the previous version back at once; `npx wrangler versions list` for a
   specific id. The static app rolls back with the Worker.
2. Migrations only add, so an older Worker works on the newer schema. Never undo a migration by hand.
3. Open tabs on the bad build offer Reload once the rolled-back build is live.
4. Fix forward on a branch, then deploy through CI.

### Leaked key

1. Rotate at the source first (Groq console, Resend, Paymob, Cloudflare API token), then
   `npx wrangler secret put <NAME>`. Notebook secrets: `docs/DEPLOYMENT.md`, "Rotating notebook secrets".
2. `PASSWORD_PEPPER` cannot be rotated without every user resetting their password; treat a leak as an incident.
3. Sessions: a leaked session token is ended by "Sign out other devices" or by deleting its row in `sessions`.
4. Note it in `docs/SECURITY.md`, incident runbook.

### Cron stuck

1. `/admin`, Health shows tasks late or retrying. `npx wrangler tail` should show `scheduled` runs each minute.
2. Cloudflare dashboard, Workers, the Worker, Settings, Triggers: the cron `* * * * *` must be listed. A deploy that
   dropped `[triggers]` from `wrangler.toml` removes it.
3. A task that fails every time keeps retrying with backoff; its error is in the `task_attempt_failed` and
   `task_run_failed` lines. A whole pass that throws logs `scheduled_tasks_failed`.

### Answers that end early

The completion check (`packages/core/src/router/completion.ts`, docs/ARCHITECTURE.md, "Answers that end early")
names every ending that is not complete; the gateway never stores one as done.

1. Workers Logs: `chat_run` lines with `error: "incomplete"`, grouped by `model` and `detail` (`empty`,
   `truncated`, `interrupted`, `unfinished`, `short`, after `backup` when a backup answered). The gateway's own
   warning `answer from <model> incomplete: <ending> (finish <signal>)` says which finish signal came with it.
2. `empty` or `truncated` from one model, often after tool steps: it spends its `maxOutputTokens` reasoning (gpt-oss
   counts reasoning in the cap). The one retry already reasons `low`; if it keeps happening, raise that model's
   `maxOutputTokens` in `WASL_CONFIG` (and check `rateLimits.tokensPerMinute`, which the cap is taken from).
3. `interrupted` from a notebook model: the notebook or its relay closed the stream early (`docs/ARCHITECTURE.md`,
   "Beta stream"); from a server model, the provider's own status page.
4. `short` after stalls: a model that is slow to start on long requests (a busy notebook queue); compare the
   `model_calls` first-byte times.
5. A rise right after a deploy that changed `completion.ts`: a false positive on complete answers. The table in
   `packages/core/test/completion.test.ts` is where a new ending, or a complete one wrongly flagged, goes first.

## Weekly checklist

- `/admin`, Health: no warnings, tasks on time, database under 50 ms.
- `/admin`, Resources: no model failing more than 5% of calls; backups well inside their day.
- Workers Logs: count of `level: error` and `storage_busy` lines against last week.
- The uptime monitor's report: any downtime explained.
- `npm audit` and Dependabot's PRs: merge patches after CI.
- `npx wrangler d1 time-travel info wasl`: note the bookmark before any risky change.
- Actions, Backup: Monday's run passed, and its summary's row counts grew as expected (`docs/DEPLOYMENT.md`,
  "Backups, releases and rollback").
- Renew `security.txt` `Expires` before 2027-12-05.

## Alerts to set up once

- **Uptime monitor** on `/api/health?deep=1` (`docs/DEPLOYMENT.md`).
- **Analytics** secrets `ANALYTICS_ACCOUNT_ID` and `ANALYTICS_API_TOKEN` (Account Analytics: Read), which the
  hourly check and `/admin`, Health read. Without them both show "not configured".
- **Push** on the owner's devices ("Free plan limits", "Getting the alerts on a phone"), and `accounts.admins`, so
  warnings reach someone. **Email** (`accounts.email`) adds a copy when a sender is set up.
- **Cloudflare notifications** (dashboard, Notifications, Add): "Usage Based Billing" is for paid plans; on the
  Free plan add the Workers and D1 notifications the dashboard offers for your account, and "Health Checks" or
  "Incident alerts" for Cloudflare outages. [CONFIRM] which usage notifications the Free plan lists.

## Deliberately not done

- **A free retry of the same answer.** The design: the app names the answer it writes (`x-wasl-answer`), and a
  retry or Continue of an unfinished answer is not charged again, twice at most within an hour. Not built because
  the day's budget is charged before the body is read: an id alone could be reused across different questions.
  Binding it to the content needs the charge moved after the body parse. Today the refund of an unanswered message
  covers the common case.
- **`navigator.storage.persist()`.** Firefox asks the user with a permission prompt; account chats are on the
  server anyway.
- **A per-request subrequest counter.** The 50-subrequest ceiling is reported as `storage_busy` when hit; no counter
  shows how close a request came.
- **The daily summary by email.** It is logged only (`daily_summary`): a daily mail would be ignored. Email goes out
  only for warnings.
- **Open audit items**, each small and safe to leave for now:
  - Deleting an account leaves its Firebase user, `model_costs` rows, `app_settings.updated_by`, `api:key:` counters
    and the device's localStorage.
  - An idle tab polls notifications and models every 60 s.
  - A new chat started offline skips the offline queue.
  - `setItem` in `services/platform.ts` is unguarded (throws in a full or blocked storage).
  - `React.lazy` keeps a failed Settings chunk, so Try again fails until a reload.
- **No migration.** Everything here uses existing tables (`attempts` for the hourly key and alert keys).

## Long chats on screen (2026-12-08)

A chat of 600 messages took 2.3 s to open with 93,507 DOM nodes, and every streamed word restyled the whole page
(about 5 s of style recalculation per answer) because of `html:has(.app)`. Now only the messages near the view are
drawn (`features/chat/window/`), the frame rules key on `html[data-frame="app"]`, and the path is worked out once
per frame (`visibleMessages` cached). Measured on a production build in headless Chromium:

| Measure | 600 messages, before | after | 1,000 messages, before | after |
| --- | --- | --- | --- | --- |
| Open | 2,268 ms | 225 ms | 4,219 ms | 231 ms |
| DOM nodes | 93,507 | 2,243 | 155,698 | 2,771 |
| Heap after open | 64.4 MB | 15.2 MB | 99 MB | 17.3 MB |
| Scroll frames p95 / max | 38 / 269 ms | 19 / 23 ms | 71 / 341 ms | 20 / 31 ms |
| Streaming frames p95 | 146 to 159 ms | 17 ms | about 240 ms | 18 ms |
| Style work per streamed answer | about 5.1 s | 0.08 s | about 5.3 s | 0.11 s |

## To confirm

- [CONFIRM] the GraphQL variable types (`string!`, `Time!`, `Date!`) against a live account; the query is in
  `server/src/ops/cloudflareUsage.ts`.
- [CONFIRM] the exact error text D1 gives past the Free plan's daily rows; `isStorageBusy` matches any D1 message
  naming a limit, `exceeded` or `overloaded`.

## Coordination

The public status page (`/status`, `features/status/`) and its migration and cron belong to another change. It
reads `/api/health`, which this change leaves as it was; `/api/admin/health` is separate and admin-only.

## Hands-on audit (2026-12-08)

Wasl run locally (gateway, web app, accounts required, guest chat on) against a fake OpenAI-compatible model that
can cut its stream at piece 60, answer 500 or 429, hang, stream 1,200 words, or cite three sources, with the real
Groq backups behind it. Driven by hand and by Playwright scripts in English and Arabic, light and dark, at 1280 px
and 390 px, and checked against the stored chats after each step.

### Method and sources

- Chartered sessions after Session-Based Test Management (Jonathan and James Bach,
  https://www.satisfice.us/articles/sbtm.pdf), with charters in Hendrickson's form ("Explore *target* with
  *resources* to discover *information*", https://guides.kenst.com/exploration/writing_exploratory_charters).
- Coverage from the Heuristic Test Strategy Model, SFDIPOT (James Bach, https://www.developsense.com/resource/htsm.pdf)
  and the Test Heuristics Cheat Sheet (Hendrickson, Lyndsay and Emery,
  https://huibschoots.nl/assets/files/testheuristicscheatsheetv1.pdf): Back, refresh, double clicks, two tabs, long
  and mixed-direction input. Oracles named after FEW HICCUPPS (Michael Bolton,
  https://developsense.com/blog/2012/07/few-hiccupps).
- Nielsen's heuristics, visibility of system status and error recovery (https://www.nngroup.com/articles/ten-usability-heuristics/).
- Chaos: a steady state ("a sent message always ends answered, or failed with its text kept and a way to try
  again") and real-world faults (https://principlesofchaos.org/); Playwright's network control
  (https://playwright.dev/docs/network); 429 and `Retry-After` (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429).
- What users of other chat apps report: answers cut off with "network error"
  (https://community.openai.com/t/chatgpt-always-network-error-or-stop-during-the-output-serious-issue/716994,
  https://github.com/LibreChat-AI/LibreChat/discussions/2641), lost history
  (https://community.openai.com/t/chat-history-permanently-gone/1401492,
  https://support.google.com/gemini/thread/391938314/chat-history-keeps-disappearing?hl=en), regenerate that does
  not work (https://community.openai.com/t/regenerate-response-not-working/1102533), and Arabic shown out of order
  (https://community.openai.com/t/bug-report-incorrect-arabic-rtl-text-rendering-in-chatgpt/1412192,
  https://github.com/open-webui/open-webui/issues/31827).

### Findings

| # | Severity | Steps | Expected | Actual (before) | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | High | Two tabs on one chat; send from tab B while tab A is still answering | Both turns kept | Tab A's finished answer was saved over B's question and answer: gone from the account. Live sync's list (and B's read, set aside while A streamed) moved A's save version, so the save was not refused with 409 | `accountChatStore` moves a chat's version only with a copy the page takes (`get` with `peek`, `adopt`) |
| 2 | High | Same, after fix 1 | B's turn on screen | B asked on from A's answer; the rebase kept A's leaf, so B's turn hung under it where no version switch reaches it | `rebaseChat` runs the leaf on with `newestLeaf` |
| 3 | Medium | A long answer, then a quick follow-up while every Groq backup is rate-limited | "Busy, trying again" and one retry | "This model is offline right now" and no retry | `withFallback` answers `model_busy` when every backup tried was only busy |
| 4 | Medium | An answer fails before any word; press Try again | The failure replaced | The empty failure stayed as version 1/2 | `withoutEmptyFailure` before regenerating |
| 5 | Medium | Queue a message while Wasl answers, then reload, go Back past the app or close the tab | Asked first | Gone without a word | The browser asks while a message waits (`useMessageQueue`) |
| 6 | Medium | Another device ends this session ("Sign out other devices", or it expires) on a server with guest chat | Told, asked to sign in | An empty guest home, the chats gone from the sidebar, no word why | Sign-in opens with "Your session has ended" (`authAfterExpiry`); Back still chats as a guest |
| 7 | Low | Any answer citing `[1]` | "time¹." | "time ¹ ." in both directions; in Arabic "[1][2]" read 2 then 1 | No space before the marker, the pill's padding trimmed, each citation isolated (`unicode-bidi: isolate`) |

### Passed

Whitespace-only messages are not sent; a double click on Sign up or Send sends once; five Ctrl+Enter presses send
one message; a message typed while streaming queues; a stream cut at piece 60 keeps its words with Try again; the
browser offline before sending keeps the message with a plain "connection dropped" and Try again; Back and Forward
mid-answer keep the chat; pasted `<img onerror>` and `<script>` stay text (nothing ran); emoji, a right-to-left
override and mixed Arabic and English show as typed; a citation marker never wraps away from its word at 300 to
420 px.

### Left for later

- A first message sent offline from the new-chat page goes out and fails at once; in an open chat it queues until
  the browser is back online. Neither retries by itself once online.
- Leaving mid-answer stops the answer with the page: the chat keeps it as Stopped with Continue. ChatGPT finishes it
  on the server; Wasl would need the gateway to save answers itself.
- The ended-session notice on the sign-in screen carries a check mark.
- On the desktop the token re-check may read as loading before sign-in opens after a lost session. [CONFIRM]
- In Arabic answers Sora's full stop sits a hairline away from the word or pill before it (its glyph's side
  bearing), as at any Arabic sentence end.
- Not exercised here: attachments, Python, voice, throttled CPU, keyboard-only use and 200% zoom, a real iPhone
  keyboard. Long chats were measured in "Long chats on screen" above.
