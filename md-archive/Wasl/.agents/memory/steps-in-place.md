---
name: Longer tool chains, notes between steps, and every model knows the card formats
description: Up to 6 tool calls per message with short notes between them shown in place; every prompt lists the card formats; models that cannot call tools get a search run for them.
---
Rule: a model that calls tools may make up to `MAX_TOOL_CALLS` (6) calls for one message. The first call's preamble
is dropped; a short note between later calls is shown, and the app draws each step where it began in the answer
(`Step.at`, `answerFlow.ts`). Notes are optional: the prompt says to write them only when a long or multi-step task
needs them. After several calls the model checks that results agree before answering (`verifying` face). Every
system prompt lists the card formats in a line each (`FORMATS`), says never to draw charts in ASCII or invent sample
data, and tells the model to fetch current data at once instead of asking. A model with `nativeTools: "no"` gets a
web search run for it first when web search is on (`searchFirst`).

Why: the owner (2026-12-06) asked for a better chain of tool calls where the model can talk between steps "if
necessary, not a rule", and showed a screenshot where a Groq backup offered options instead of searching and the
Workers AI backup drew an ASCII chart of made-up USD/EGP rates: the models did not know the new features.

How to apply: a new card format gets a line in `FORMATS` as well as its fuller note; keep each line short, the list
costs every prompt about 350 tokens.
