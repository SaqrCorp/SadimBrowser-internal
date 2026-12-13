---
name: Model terms for paid plans
description: Paid plans run only on models whose host and licence allow selling them; notebooks never serve the hosted service.
---
Rule:
- A model a paid plan can reach needs a host that allows a commercial product and a licence that allows it.
  `docs/LAUNCH_PAYMENTS.md`, section 8, is the table with sources; re-check it when `WASL_CONFIG.models` changes.
- Kaggle and Colab notebooks never serve the hosted service (Kaggle: personal, non-commercial, no server farming;
  Colab: no web service offerings). They are for the owner's own tests.
- Groq preview models are never the only path a paid feature takes. Groq models reach `/api/v1` only as Wasl's
  fallback; ask Groq in writing before listing one there by name.
- Using Llama 4 means showing "Built with Llama"; a model trained on Llama outputs must start its name with "Llama".

Why: owner decision 5 (2026-12-09): check the terms of every model a paid plan can reach before taking money.

How to apply: adding a model or endpoint to the hosted config, or a paid feature that calls a new provider, adds its
row and sources to section 8 first.

Update 2026-12-11: web search never reads a results page we have no licence for (DuckDuckGo, Bing, Google News): it is
Nour, Saqr Tech's own search engine, then Wikipedia's API (`freeSearch.ts`). The hosted extra carries no Gemini or
OpenRouter model, no Gemini voice, and no Qwen3.8 in `backupOrder` or `imageReader`. `backupOrder` only moves models
forward, so the extra's `override.remove` (`withoutModel` in `server/src/env.ts`) takes models the secret defines out at
load: the owner never edits the write-only secret.
