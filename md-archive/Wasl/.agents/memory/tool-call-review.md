---
name: Tool calls are proposed, checked, then run
description: The order and the gates a model's tool call passes before anything runs.
---
Rule: a tool call from any model runs only after (1) it matches the tool's JSON schema and (2) the reviewer
approved or corrected it (TWLM path), or (1) alone for the chat model's own native calls. An unreadable review,
or a reviewer that cannot be reached, is a rejection. Every built-in tool that runs is read-only, including the
code sandbox. `save_memory` and `forget_memory` are the side-effect pattern: never run on the gateway, only reported to the
app, which changes the user's memory (with Undo, or after the user confirms). Client
tools (`run_python`) pass the same gates on the gateway before the app sees them as `client_tool`; the app's
follow-up result is checked against the offered tool's schema again and never starts another call.

Why: Saqr Tech's rule is never to auto-execute model tool calls with side effects, and TWLM is a 50M model that
will make mistakes. The UI shows each gate so users can see who proposed and who checked.

How to apply: a new tool with side effects (sending, writing, buying) needs a user confirmation step in the UI,
like the memory card (`memory_proposed`), and must not be in `toolsFor`. Never loosen
`parseReview` to accept free text.
