---
name: Backups keep their tools, and Wasl sleeps only when nothing at all would answer
description: Backup models answer with web search and the other tools when they can call them; the mark sleeps only when no model and no backup would answer.
---
Rule: a backup model answers with the request's tools (web search, calculator, time, code, page reads) whenever
it can call them (`nativeTools` not `no`; the Groq backups are `auto`, the Workers AI one `no`), without Think,
scheduled tasks or memory saving (`runBackup` in `packages/core/src/router/guarded.ts`). A backup reads as online
in `/api/models` and `/api/health` only while `fallbackAccess(...).allow` says yes (its key, its day's neurons, no
busy answer in the last minute; `modelStatus` in `server/src/runDeps.ts`). The app sleeps (`offline`) only when
`canAnswer` is false (`ChatNotices.tsx`): no model people pick is online and no backup would answer this user
(guests count backups only with `fallbackGuests`). Only a backup: `standby`. Auto online: awake.

Why: the owner asked (2026-12-06) that the backups can still search the web, and that Wasl never sleeps while any
model, backup included, can answer: sleep only when there is no notebook model and no usable backup (credits
drained).

How to apply: a new way a backup can be unusable (another provider's limit) belongs in `fallbackAccess.allow`, so
the app and the chain agree. Keep the Workers AI backup at `nativeTools: "no"` until `workersAi/chat.ts` passes
tools through.
