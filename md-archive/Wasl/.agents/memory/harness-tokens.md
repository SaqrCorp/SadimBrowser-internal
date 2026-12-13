---
name: Model-call harness, token estimate and resource quotas
description: Why every model call names a task and an estimate, when calls retry, why tools are gated by hints, and why the clock is last in the prompt.
---
Rule: every model call passes `task` (a `TASK_BUDGETS` key) and `estimate` (prompt tokens, `messagesTokens` plus
`specsTokens`) to `streamChat`, `chatOnce` or `completeText`. Targets come from `modelTarget(config, apiKey, model,
deps.harness)`. Retries happen only with a harness and only on a server endpoint, before any byte. Estimate tokens
with `estimateTokens` (per script), never `text.length / 3`. Every new tool gets a hint in `router/toolChoice.ts`
(`GENERAL` or `SPECIALISED`; generous; short Arabic words through `arWords`): no tool is always offered, web search
being the one exception (the newest message, since the user turned it on, unless it has nothing to look up:
`nothingToLookUp`, small talk, a question about Wasl, or feelings shared without asking for facts). A call that sends no tool
specs carries `SystemPrompt.answer` (no tool section), through `withoutTools` in `router/answer.ts`; a rule an
answer needs goes in `FROM_RESULTS`, `liveAnswerLines` or a stable section, never only in a tool's line. Keep the
system prompt's per-message sections (tools, files, mode, clock) after the stable ones. A backup's daily tokens and an
account's share are read from `provider_usage` and `model_costs`; a new model call path must flush its `callLog`.

Why (2026-12-07): a dead server cost every user 90 s; a 429 rested a backup a fixed minute; Groq's free tier (8,000
tokens a minute) refused searches' second passes; twelve tool schemas plus their prompt lines cost about 3,400
tokens per call for tools most messages never use; the clock third in the prompt defeated prefix caching; three
characters a token read diacritised Arabic 58% low. Measured: a short Arabic message 6,363 to 4,475 tokens (o200k),
a search 12,747 to 9,673, five tools 31,737 to 26,827 (`docs/HARNESS.md`). 2026-12-09: production's Groq models
(8,000 tokens a minute, so a 5,952-token call) still spent 9 to 15K input tokens a turn with almost no history, the
calculator, Python, tasks and the whole tool section riding on every pass; gating the general tools and dropping the
tool section from calls without specs took a signed-in weather turn about 1,250 tokens lighter on its tool pass and
1,700 on its answer.

How to apply: the harness is one per `Settings` (`isolateHarness(current)`), so tests get a fresh one per gateway;
never make it a module singleton again (circuits leaked across tests). Scripted test fakes give one answer per call:
core tests run without a harness, so a 500 is not retried there. `[CONFIRM]` whether Groq counts `max_tokens` toward
tokens per minute (`inputCap` assumes it does). Migration 22 is `provider_usage`; renumber at merge if another
branch took 22. A 503 or 429 is busy, never a circuit failure; a 413 is `too_long`. Do not settle a call's estimate
when its response carried `x-ratelimit-remaining-tokens`: that count already includes the call. Later tool passes
stop at `inputCap` as well as `TURN_LIMITS.tokens`.
