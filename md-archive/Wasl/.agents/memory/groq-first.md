# Groq answers first, the notebooks back it up

Decision (2026-12-08, owner): GPT-OSS 120B on Groq is Wasl's main model; the Kaggle and Colab notebook models only back it
up while Groq's free-tier day is spent or Groq cannot be reached.

Why: the notebooks come and go between sessions and their terms do not allow serving a public product, while Groq is
always there; GPT-OSS 120B is the strongest model Wasl can serve for free.

How to apply:

- The secret (`WASL_CONFIG`) cannot be read back, so the change is the `override` block of `WASL_CONFIG_EXTRA` in
  `server/wasl.config.extra.json` (`withOverride` in `server/src/env.ts`): `routing.default` `backup-gpt-oss-120b`, `role: null`
  on it, `role: "fallback"` on the three `beta-*` models, `routing.small` `groq-gpt-oss-20b` (since 2026-12-09: GPT-OSS 20B on Workers AI took 5 to 11 s to its first token and
  wrote weak Arabic; Groq's is the fastest model that is not a preview; a backup may be the small model, tried first
  for light turns by `withFallback`, never the default or reviewer). Qwen3.8 27B is a Groq preview ("not for
  production"): first backup and second image reader, never Auto, `routing.small` or the picker. Llama 4 Scout reads
  images first, so About shows "Built with Llama" (`modelCredits`), `fallback.guests`
  true, and `backupOrder`. The model ids stay: stored answers, cost rows and the economics name them.
- Think on a gpt-oss model is `reasoning_effort` (`high` with Think, else `medium` with `include_reasoning: false`), never
  `chat_template_kwargs`, which Groq refuses (`thinkingSwitch` in `packages/core/src/providers/openai.ts`). A brief call's
  `low` wins.
- Titles and follow-ups still go to the smallest online notebook model first, backup or not (`suggestModel`), so they
  spend no Groq tokens while a notebook is in.
- On the free tier each Groq model has 8,000 tokens a minute and 200,000 a day, which is why `maxOutputTokens` stays
  2,048: a larger answer room leaves too little input under the minute (`inputCap`). Groq's Developer plan lifts both.
- More providers (2026-12-08, owner): Gemini 3.5 Flash-Lite (`GEMINI_API_KEY`) and Gemma 4 31B `:free` on OpenRouter
  (`OPENROUTER_API_KEY`) are backups after Groq's 20B; each is skipped while its secret is missing. Their
  `rateLimits.requestsPerDay` (500, 45) is enforced by `fallbackAccess.allow` from `provider_usage` (`modelUsageToday`).
  One account per provider, never several to stretch a free tier. Gemini also reads images first (`routing.imageReader`).
- A notebook backup is tried only while a notebook serves it (2026-12-09): `usable` in `router/guarded.ts` checks
  `RunDeps.online` before `FallbackAccess.allow` for the chain, every relay and the light-turn model. Without it the
  offline `beta-*` backups were called 40 and 18 times a day for nothing, a relay to one showed "model offline", and
  its `model_offline` outcome kept "every backup is busy" from being said. Keep the order; only skip.
- `too_long` is a fallback code: Groq answers 413 when input plus `max_tokens` passes the 8,000-token minute. Preflight
  now counts every tool schema in the history budget (about 1,000 to 3,000 tokens), and a first tool pass that still
  gets 413 answers without the schemas (`plan.ts`).
- Notebook backups go after every server backup in code (`fallbackModels`, and `backupOrder` for an economising
  account), not only in `backupOrder`: a beta GPU took 20 to 50 s as a backup and is offline between Kaggle runs.
- One bad piece never drops the override (2026-12-09): production's secret had no `vision` on `backup-qwen3.8-27b`,
  so `routing.imageReader` failed validation and the whole override went, with `"notebooks": "off"`,
  `routing.default` and `backupOrder`: Auto became the offline `beta-qwen2.5-14b`, `routing.small` was unset and
  light turns took GPT-OSS 20B on Workers AI (6 to 7 s a call). `withOverride` now leaves out readers without
  vision and drops only the piece that fails (logged "ignored in part"). Check the Worker's logs for "override is
  ignored" after a deploy that changes the extra.
