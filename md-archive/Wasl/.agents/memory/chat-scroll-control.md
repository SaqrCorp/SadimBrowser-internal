---
name: One scroll control in the chat
description: PromptNav is the only way up and down a long chat; there is no separate centred jump-to-latest button.
---
Rule: `PromptNav.tsx` is the chat's only scroll control. Up goes to your previous message, down to your next one,
and past the last one down becomes "Jump to latest" (`onLatest` in MessageList, which also resumes following). The
"N new lines" count (`jump.ts`) is a pill beside it. It shows when the chat scrolls and you have two messages, or
whenever you are reading back; on a touch screen only while reading back. Every jump scrolls only the chat with
`scrollWithin` (promptNav.ts; also FindBar, MessageList reveal, files/reveal.ts). Prompt tops are measured from where
a jump lands them (`promptTops` subtracts `scroll-margin-block-start`), and "next" needs room left to
scroll (`canStep`).

Why: the owner reported (2026-12-06) the down chevron did nothing and asked why a second down-arrow button existed.
The bug: `.message--user` has a 16px scroll margin and `promptIndex` had 8px slack, so after a jump the same prompt
was "next" forever. Then (same day) down slid the whole app up with a black gap below: `scrollIntoView` scrolls
every ancestor (html with overflow hidden is still scrollable by script) when the chat cannot lift the last prompt
to the top.

On a touch screen (`pointer: coarse`, `chat.css`) the up button is hidden and down is one round button centred over
the message box, as in the ChatGPT app: the pair at the side covered the answer's lines on a phone.

How to apply: do not add another floating scroll button; extend PromptNav. Keep the scroll margin and the measurement
in step (any offset that changes where a jump lands must be subtracted in `promptTops`). Never use `scrollIntoView` for anything inside the chat; use `scrollWithin`.
