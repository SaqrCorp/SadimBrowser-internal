---
name: Fail one part, never the page; a refusing database is busy, not broken
description: The 2026-12-07 reliability pass: stream keepalive and idle watchdog, service_busy, the hourly ops check, area boundaries, the version check.
---
Rule: a chat stream always carries a keepalive (`STREAM_LIMITS.keepaliveMs`) and the app always watches it
(`watchIdle`, `idleMs`); never add a stream route or a client reader without both. A database or platform refusal
(`isStorageBusy`: D1 limits, overloaded, locked, too many subrequests) answers 503 `service_busy` with Retry-After,
never 500. A new part of the page that renders model output or loads lazily sits behind `AreaBoundary`. The cron's
hourly check (`server/src/ops/watch.ts`) never throws and keeps only counts; a new Free plan ceiling goes in
`FREE_TIER` and `OPS_METRICS`. A server model that fails no longer counts as "another model online", so the
backups take over even when it was the only one.

Why (2026-12-07, reliability audit): a dropped connection left the app waiting forever; D1 past its daily rows
looked like a bug (500) and nobody was warned before it; a throwing preflight ended a stream with no `done`; one
malformed chart took the whole app down; a lone server model that was down said "choose another model"
instead of using the backup; Workers AI out of neurons was retried every minute; housekeeping ran only at sign-in.

How to apply: before adding a route that reads or writes D1 on every request, estimate its rows against
`FREE_TIER` and check `/admin`, Health after deploying. Keep the daily summary in the log, not email. The free retry
of an unfinished answer (`x-wasl-answer`) is designed in docs/RELIABILITY.md, "Deliberately not done", and needs
the charge moved after the body parse first.
