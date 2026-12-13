---
name: Live sync tells devices what changed, never the data
description: One account's tabs and devices refresh without a reload through a per-account hub; notices carry ids and versions only.
---
Rule: a write route calls `syncAfter` (`server/src/sync/link.ts`) after it stores the change; the hub
(`AccountSyncObject` on Workers, `nodeSync` on Node) sends the other devices a `SyncNotice` (ids, `at` versions,
`busy`, counts) and each reads the data again through the normal account routes. Never put a title, message, memory,
setting or share text in a notice. The writer's device (`x-wasl-sync`) is left out; `; alone` skips the publish.
Ending sessions must call `syncRevoke` (4001). The app keeps one socket per browser (Web Lock leader, BroadcastChannel);
the desktop opens none and sends no `x-wasl-sync` (its CSP and old servers' CORS), it reads everything on focus.

Why (2026-12-07, the owner's request): chats, projects, settings, memories and the bell went stale on a second device
until a reload, and an answer still streaming elsewhere showed as stopped. Sending ids only keeps a socket that outlives
its session harmless and keeps every route's checks in one place.

How to apply: a new account write route adds its `syncAfter` (and a `SyncNotice` kind in `packages/core/src/sync.ts`
if no kind fits) and a consumer of the plan on the page. Keep the heartbeat a runtime auto-response (`ping`/`pong`) so
it never wakes the Durable Object: the Free plan's 100,000 Durable Object requests a day are shared with the notebooks.
A lead in `services/sync/client.ts` must let go of the Web Lock even when stopped mid-start (React runs effects twice in
development); `liveSync.test.ts` covers it. `LIVE_SYNC=off` is the kill switch.
