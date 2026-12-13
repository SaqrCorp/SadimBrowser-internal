---
name: Logs say what happened, never what was written; saves name the version they replace
description: The gateway's structured logs and the ETag and If-Match preconditions on chats and settings.
---
Rule: the gateway logs through `server/src/log.ts` only: one JSON line, `level` and `event` plus the closed
`LogFields` list (request id, method, route pattern, status, ms, `userTag` hash, model, error, detail). Never add
a free-form field, a raw path with ids, message text, prompts, memories, passwords, codes or tokens. Every
request carries an id (`cf-ray` or a UUID) in `x-request-id`.

Chats and settings carry their `updatedAt` as an `ETag`; writes from the app send it back as `If-Match`, and the
gateway answers 409 `conflict` when the stored version differs. The app's answer to a conflict is to reload the
stored copy, never to retry the same write blindly. Settings are one conditional upsert. Chat saves keep the
unchanged message rows (`messages.hash`) and rewrite from the first difference.

Why (2026-12-05, code-quality audit): the gateway logged free-text `console.error` lines that could not be
searched or tied to a report, and could carry user data by accident. Two devices editing one chat or the memory
list silently overwrote each other (last write wins), and every chat save rewrote every message row, which on
D1 costs a write per row.

How to apply: a new log line picks an `event` name and existing fields; add a field to `LogFields` only if it
cannot hold user content. A new stored object that two devices can edit gets an ETag, If-Match and a 409 path in
the client. Keep a write without If-Match working (older clients, export import).
