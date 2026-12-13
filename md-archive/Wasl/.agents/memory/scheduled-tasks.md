---
name: Scheduled tasks and notifications
description: How schedule_task, the cron runner and Web Push fit together, and the rules that keep them safe.
---
Rule: `schedule_task` is offered only to signed-in accounts (RunDeps.tasks from routes/chat.ts) and never inside a
task's own run. Due tasks run from the Worker's cron trigger through `server/src/tasks/runner.ts`, are claimed
with a lease, count against the daily message budget, and write their answer into the task's own chat before a
notification is stored and pushed. Web Push is hand-written on WebCrypto (`server/src/push/webPush.ts`) and
verified against RFC 8291's test vector; endpoints are limited to known push services. The app opens chats
from `/?chat=<id>`.

Why: the owner asked that the model can "sleep" and notify the user when a task is done (December 2026), with
free services only, so there is no queue product or paid push provider.

How to apply: anything that runs a model without the user present goes through the runner's deps (no tasks
dep, budget charged). Never put task text in logs. Keep the VAPID keys stable once users subscribed.
