---
name: Titles and follow-ups are a separate small call that never overrides the user
description: How model-written chat titles and suggested follow-up questions are made, and who may get them.
---
Rule: titles and follow-up questions come from one call after an answer finishes, `POST /api/suggest` (core
`router/suggest.ts`), never from a trailer on the answer itself. It reads only the last exchange (cut to
`SUGGEST_LIMITS.inputChars`), runs on the smallest online beta model, else Auto, else the cheapest Groq backup (`suggestBackups`), at temperature 0 with a hard token
cap, and answers empty on any failure. A title is asked for only while the chat still has its first-message title
(`startTitle`) and applied only if the title is unchanged when the reply arrives: a rename always wins. Follow-ups
are not stored and show only under the newest answer while the composer is empty. They are the only thing an
answer's end brings (2026-12-09): never the composer's placeholder or a prefilled reply, and no tip with them
(`answerQuiet`, smart-tips.md). Guests and temporary chats get
neither; the route needs an account when accounts are required, has its own counter with the chat limits and is
never charged to the daily message budget.

Why (2026-12-05): the owner asked for ChatGPT and Gemini style titles and suggestions, cheaply. A trailer would make
the largest model write more on every answer, small and beta models follow it unreliably, and the stream, the leak
guard and Continue would have to know about it. Guests cost model time with no account behind them.

How to apply: keep the suggestion model away from the hidden system prompt (it needs none, so it cannot leak it).
Do not store follow-ups or overwrite a title that differs from the one the answer started with. A new extra that
costs a model call follows the same gates: account only, not in temporary chats, its own rate-limit counter.
