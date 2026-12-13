---
name: small-models
description: How the harness drives 0.5B to 30B models: call repair, one retry, sampling per family, the compact prompt
metadata:
  type: decision
---

Decided 2026-12-07 (docs/HARNESS.md, "Small models").

- Near-miss tool calls are repaired in `router/callRepair.ts`, never guessed: a name resolves only to a tool on
  offer, a missing required argument stays missing, TWLM output is never repaired (`twlm.ts` and `parseAnswer` keep
  their locked format). A repaired call is a `corrected` step by `schema-check` with what changed.
- A reply that is only a call written as text counts as a call (`bareCall`); a JSON object with `name` and other
  keys but no arguments key is not one (`{"name": "Sara", "age": 30}`), and a call inside a longer answer never is.
- A `<tool_result tool="...">` block the model writes itself (it copies the format of a result it was given, with
  made-up numbers, instead of calling) is a call too: the tool and its `Arguments:` line run for real, and the block
  is never shown or sent back (`callText.ts`, `readCallText`). Never show it as an answer.
- Call-shaped text is recognised by one general rule, never a list of one model's tags (`readCall`, 2026-12-09):
  a tool name on offer (tag name exactly, `<x=tool>`, a name-like attribute or JSON key, `name(...)`) plus
  arguments, inside any tag or control token; a block that labels itself (`{"name", "arguments"}`, `Arguments:`)
  counts even for a tool not on offer. Untagged blocks count only as essentially the whole reply (120 before, 40
  after), so requested JSON stays. A final answer that was only a call gets one retry (`CALL_AS_TEXT_NOTE`). Add
  a new model's shape as a test row, not as a case in the code.
- One retry per pass (`NativePass.retried`), with a `<wasl_note>`; its error before any text means the answer without
  tools, after text the error stands.
- Sampling per family in `router/modelLines.ts`: `other` (Saqr's own and test models) gets nothing, so its bodies are
  unchanged. `top_k`, `min_p`, `repetition_penalty` only to notebook endpoints (Groq refuses unknown fields). Tool
  passes at most 0.3, except gpt-oss.
- The compact prompt is for models under 10B by name, models whose calls carry under 12,000 tokens of input
  (`COMPACT_INPUT_BELOW`: Groq's free minute), or `tuning.prompt` (an override may set it); the full prompt must stay byte-identical for
  larger ones (prefix caching, existing tests). Safety and Confidentiality are the same text in both; `guarded` uses
  what was sent. Every block's syntax stays in the compact formats.
- `questionLast` changes only the copy sent; `answer()` keeps `given === run.base` for its relay check.
- `chitchat` never counts yes, okay or "how much" as small talk.
