---
name: Backups are a chain on free tiers (Groq, then Workers AI), and the safety check runs on Workers AI
description: Backup models are tried in order (Groq's free tier, then Workers AI), only while no notebook is in; the safety check runs on Workers AI; Workers AI caps stay under 10,000 neurons a day.
---
Rule: every chat model with `"role": "fallback"` is a backup, and the backups form a chain tried in registry order
(owner's choice, 2026-12-06): Groq `openai/gpt-oss-120b`, Groq `qwen/qwen3.8-27b` (server endpoint `groq`, secret
`GROQ_API_KEY`), then Workers AI `@cf/openai/gpt-oss-20b` (bound as `AI` in `server/wrangler.toml`). Backups answer
only while no notebook is connected (owner's rule, 2026-12-06: a last resort, not a second choice; `noOtherOnline`
ignores every backup) and the chosen model fails before its first word. They never show in the picker. Each backup
is asked `FallbackAccess.allow(model)` first (Workers AI: the binding and room in `fallback.neuronsPerDay`; a
server backup: its key), and one that fails before showing anything (Groq's 429 past its free tier) hands over to
the next, silently; once anything was shown nothing is retried; when all fail, the chosen model's own error shows.
Backups keep the request's tools when they can call them (owner, 2026-12-06: "the backup models must still be
able to use web search"): the Groq ones are `nativeTools: "auto"`, the Workers AI one `"no"` (its binding takes no
tools); Think, scheduled tasks and memory saving stay off. A backup that answers busy is skipped for a minute
(`backup-busy:<id>` in attempts). `/api/models` reads a backup online only while `allow` says yes, so the app's
mark sleeps only when no model and no backup would answer (owner's rule, 2026-12-06). Only Workers AI backups
count neurons. Llama Guard moderation fails open. Keep `fallback.neuronsPerDay` and
`moderation.neuronsPerDay` together under 10,000 neurons a day (the Free plan's allowance). A missing
`GROQ_API_KEY` only warns: an endpoint that serves only backups is optional.

Why: the owner has a $0 budget and the beta notebooks are often offline; he asked for a free fallback model
(2026-12-06), then for Groq's free tier in front of it, since Groq is faster and its limits (30 requests a minute,
1,000 a day, 8,000 tokens a minute, 200,000 tokens a day per model) are counted per model, so two Groq models
double the room before the neuron-capped Workers AI one. Kaggle notebooks cannot be used commercially, so these
are the free paths that need no server. Groq's account has Zero Data Retention on, and the privacy policy names
Groq; keep both true.

How to apply: change backups in WASL_CONFIG only (order in `models`, `remoteModel`, and `neurons` from the Workers
AI pricing page for Workers AI ones); the code names no model. Check `/api/health` after a config change.
Providers retire models (Workers AI: HTTP 410, code 5028): `@cf/qwen/qwen3-30b-a3b-fp8` was retired on 2026-11-20
and silently broke the single backup of that time, since `/api/health` only sees the binding. A retired backup now
only shortens the chain; look for `backup model <id> failed` in `npx wrangler tail`, then run the id against the
provider's API. Groq rejects unknown request fields with 400 (`chat_template_kwargs` among them), which also only
reads as a failed backup.
