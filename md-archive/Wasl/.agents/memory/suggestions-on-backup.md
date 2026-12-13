---
name: Suggestions fall back to the cheapest Groq backup
description: Why titles, follow-ups and the welcome may run on a paid backup, and how to keep gpt-oss from returning nothing.
---
Rule: `suggestModel` tries the smallest online beta model, then Auto, then the cheapest backup on a server endpoint
(`suggestBackups`: by `price` for a typical call, then size; never Workers AI, whose free allowance is for answers),
only while `modelStatus` says that backup may answer. Every account's call is metered (`meterCall`). Calls pass
`brief: true` to `chatOnce`, which gives gpt-oss `reasoning_effort: "low"`, `include_reasoning: false` and
`BRIEF_REASONING_TOKENS` more room.

Why (2026-12-06): production showed only the app's fixed follow-ups and first-message titles because beta notebooks
are offline most of the day and nothing else was allowed to suggest. On Groq, gpt-oss-120b with `max_tokens: 112`
spent every token reasoning and returned empty text.

Candidates, not one choice (2026-12-09): `suggestModels` yields every online one in that order, none twice, and
`suggest` and `writeWelcome` go through `withSuggestModel`, which tries the next on `model_busy`, `model_unreachable`,
`model_offline`, `model_error` or `too_long`, stops on `aborted` and throws the last failure. Production's Auto (Groq's
GPT-OSS 120B, not a backup) was held back for hours by its spent token bucket on 2026-12-08, and every title, follow-up
and welcome failed with it while the other Groq models were free. Meter inside the call, so only the model that
answered is counted. Do not go back to one `suggestModel` for these calls.

How to apply: do not drop the backup step to save cost (a call is a fraction of a cent) or the reasoning headroom.
A new brief model call (a short label, a classification) should pass `brief` too and be metered.
