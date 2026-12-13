---
name: The user's memory is shared by every chat, saved automatically with Undo
description: How save_memory and forget_memory change the user's memory, and what keeps that safe.
---
Rule: the user's memory is one list across all chats (`SyncedSettings.memory`). The model saves lasting facts
with `save_memory` and deletes them with `forget_memory`; the gateway never runs either, it emits
`memory_proposed` or `memory_forget` and the app applies the change (`apps/web/src/services/memory.ts`). With
"Save memories automatically" on (the default, `memory.auto`) the change applies at once and the card offers
Undo; off, nothing changes until the user presses Save or Forget on the card. Every change is logged in
`memory.log` (who, when, which chat) and shown in Settings, Personalization, where the user can search, add,
edit and delete memories. Temporary chats neither read nor change memory, and memory can be turned off.

Why: the owner asked for Claude/ChatGPT-style memory that learns without a click (2026-12-06), replacing the
earlier "only when the user saves" rule. What keeps it safe: both tools are offered only on the first pass,
before any tool result, so a web page cannot plant or delete a memory; `forget_memory` can only name a memory the
request sent (`matchMemory`); a save of a memory already kept changes nothing, so its Undo cannot delete it; the
user sees every change on a card and in the activity list.

How to apply: never save a memory server-side. Keep the memory tools out of later passes and task runs. New
memory features stay in the settings shape (synced, exported, deleted with the account) and log their changes.
