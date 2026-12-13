---
name: The chat shows what Wasl is doing, from the events
description: How the live status line, folded steps, pacer and character states are derived, and where.
---
Rule: the live status line, the folded step summary and the character state are all derived in the app from the
streamed ChatEvents and app phases (`features/chat/live/activity.ts`), not from extra model output. Tool
arguments give the context (search query, page host, document title). Streamed text goes through the pacer
(`live/pacer.ts`, `usePacedText.ts`): adaptive speed, whole words, never more than about a second behind, and the
full text the moment the stream ends. Warm-up wording for beta models is staged by elapsed time and never says
"GPU".

Why: the owner asked for a Claude-like interface that changes with the model's calls and context, and found the
"Waiting for a free GPU" counter off-putting (2026-12-06).

How to apply: a new tool or event gets a line in `activity.ts` (status, summary phrase, Wasl state) and en/ar
strings under `live.*`. Keep animations reduced-motion safe. Do not let the pacer hold text after done/stop/error.
