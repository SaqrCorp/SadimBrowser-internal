---
name: Regenerating and editing keep the old version
description: How answer and edit versions are stored and which messages leave the device.
---
Rule: a chat's `messages` is one flat list of every message in the order it was written; a message may name the
message it follows (`parentId`, absent = the message before it in the list, `null` = a first message) and the
chat names the last message on screen (`leafId`, absent = the last message). Regenerate and Edit append a sibling
and move the leaf; they never drop or rewrite what came before. Only `activePath` (packages/core/src/branches.ts)
is drawn, sent to the model, exported as Markdown and shared; JSON export, import and guest import keep every
version. Switching versions changes only `leafId`, never `updatedAt`. `CHAT_LIMITS.messagesPerChat` counts every
version. The switch's end buttons are `aria-disabled`, not `disabled`, and the message components are keyed by
the message they follow, so focus stays on the switch while the version changes.

Why (2026-12-05): the owner asked for ChatGPT and Claude's "‹ 2/3 ›" switcher; until then regenerate and edit
deleted the old answer and every turn after it. A flat list with parent links let old chats load unchanged,
kept the gateway's append-only saves (`messages.hash`) working because new versions go at the end, and needed
one column (`chats.leaf_id`, migration 9) instead of a new table.

How to apply: read `parentId` and `leafId` only through `branches.ts` (never index `messages` as if it were the
conversation: use `visibleMessages` or `activePath`). Anything new that sends, shows or publishes a chat takes the
active path. Never insert a version in the middle of the list, or every save after it rewrites the tail.
