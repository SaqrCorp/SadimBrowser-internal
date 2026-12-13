# The status page: parts, days, incidents, a probe every five minutes

- `/status` (and `/status/history`) reads `GET /api/status`, not `/api/health`. `/api/health` stays the uptime
  monitors' endpoint (`?deep=1`); do not merge them: the page cannot report the Worker itself being down.
- One contract: `packages/core/src/status.ts` (states, parts, limits, schemas, `currentState`, `overallState`,
  `uptimeShare`, `dayLevel`, `knownParts`, `incidentText`). Parts are named for users; never put a host, provider, endpoint, account or address
  in the report or the feed.
- Parts (2026-12-09): `chat-other` ("Chat models"), `chat-backup` ("Additional models", «نماذج إضافية»; owner's name, never "Backup"), then the services. The old chat
  families and `chat-beta` are retired: stored incidents may still name them, and `knownParts` drops them on read
  (and drops any other unknown id). Do not reuse a retired id. `paused` now only means held for maintenance.
- Chat states follow what users feel: `chatState` is down only when nothing answers, backups included; `backupState`
  is working while at least half the backups answer. A whole day "slower" from one keyless or flaky backup is what
  these rules stop.
- Uptime counts slower as up (as Statuspage does); minutes slower or down are kept per day for the bar's detail.
- Probe a part the way the feature works (2026-12-09): "Reading images" is the best of every reader in
  `routing.imageReader` (`readingState`, paused counting as down), as `readImages` tries each in turn. Probing only the
  first (`imageReader`) showed an outage, opened incidents and alerted admins from 2026-12-08 while the second read
  every image.
- The probe (`server/src/status/`) runs on `STATUS_CRON` (`*/5 * * * *`), a second Cron Trigger beside the scheduled
  tasks' minute cron, sharing the Worker's `scheduled` handler; on Node an unref'd timer while there is a database.
  Keep `STATUS_CRON`, `wrangler.toml` and `STATUS_LIMITS.probeMinutes` in step. It writes at most two D1 rows per part a
  run (migration 23) and prunes past `keepDays`.
- Automatic incidents (3 failures in a row open, 2 oks resolve, dated from the first ok; no monitoring step) store no
  text in either language: the page (`status.auto.outage|degraded|recovered`, `useAutoBody`) and the feed
  (`autoUpdateText` in `feedText.ts`) write the words with the times the checks saw. Keep the two wordings the same.
  They never claim a cause or a fix. An automatic incident does not colour the part or the day (`shownState`): the
  probe already does, and counting both made one failure look like two.
- Admin writes go through `/api/admin/status/*` and call `forgetStatus` so the 60 s cache does not hide them.
- Days are UTC everywhere (bars, "Past incidents"); times are local. The page sets its own `lang` and `dir` so Arabic
  bars run right to left while `<html dir>` stays the layout direction (`rtl-layout.md`). Colour never carries a state
  alone: icon plus words, and `--warning` was added for "slower" (contrast in `docs/ARCHITECTURE.md`).
- Every row has the full 90 bars (30 on a narrow column, `nth-last-child`; the arrow keys skip hidden bars), days
  before tracking as "No data", and the uptime over tracked days with "since <date>" while the track is short.
- A day's colour is its downtime only (`dayLevel`, as Statuspage): none, under 60 minutes (`partial`), 60 or more
  (`outage`). Slow minutes and incidents show in the day's detail, never as colour: a day of a slow backup was drawn
  yellow all week. A paused day, or a started maintenance window naming the part with no downtime, is `maintenance`
  (blue). An incident an admin titles "maintenance" is still an incident: planned work belongs in the maintenance form.
- Incidents are bilingual (migration 37: `title_ar`, `body_ar`). The admin schemas require Arabic on create and edit;
  `incidentText` shows the reader's language and falls back to English for rows from before the migration. The admin
  form puts the two fields side by side and previews both cards.
- Incidents name current parts only (`affectedParts`): "All parts" when every listed part is named, retired parts
  (old chat families, payments while off) left out. Past incidents list only days that had one.
- Maintenance windows and overrides (migration 30, `store/statusHeld.ts`) hold a part: `heldState` shows a failing
  part in maintenance as `paused` and an override as its chosen state; `shownState` then ignores automatic incidents
  for a held part (admin-written ones still count). `recordProbe` writes the shown state to the day's row, skips the
  automatic-incident logic for held parts and resets their fail and ok counts, but `status_now` keeps the probed
  state so the part counts again when the hold ends. Keep the page (`features/status/Maintenance.tsx`) and the feed
  (`maintenanceTitle`, `maintenanceWhen` in `feedText.ts`) worded alike.
- Deleting an incident (`deleteIncident`, `POST /api/admin/status/incidents/:id/delete` or an alert's Remove report)
  removes it and its updates in one batch. An open automatic one must also mute its part (`status_mutes`, migration
  31), or the probe opens it again five minutes later; `recordProbe` lifts the mute when the probe itself (not the
  held state) finds the part working. Do not drop the mute on a timer: "deleted" means "do not report this failure".
- Admin alerts (`status/alerts.ts`) go out for every incident that opens; automatic ones at most once per part per
  `alertCooldownMinutes` through an `attempts` counter (`STATUS_ALERT_LIMIT`). Remove report must not call the admin
  route: the service worker has the cookie but not the 15-minute confirmation. It redeems a sealed token
  (`push/actionToken.ts`) at `POST /api/push/incident/remove`, which re-checks that the account is still a verified,
  enabled admin and records `status.delete` like /admin does.
- Backups and image readers are only the ones this gateway can call (2026-12-09): `callable` in `probe.ts` leaves out
  a server endpoint whose `apiKeyEnv` has no key, and a Workers AI model without the binding. Counting the keyless Gemini and OpenRouter backups as down held "Chat: backup" at
  slower for about 21 hours a day on 12-08 and 12-09, and the banner at "Some parts are slower than usual". Model
  chips name each model once by `shownModelName` (no "(backup)"), online if any provider of it is: GPT-OSS 20B on
  Groq and on Workers AI had drawn two chips with the same React key.
- Automatic incident wording says what the checks did, when, and that the team was alerted, nothing more ("Automatic
  checks have found {part} not working since {time}. The Wasl team has been alerted."). Admin-written texts are not checked by code: keep
  them to what happened, which parts, and what to do, with no marketing bullets.
