# Model-call harness, tokens and resources

How Wasl calls its models: deadlines, retries, a circuit breaker and a token governor around every call; how it
spends fewer tokens per message; and how the service's model budgets are shared between accounts. Written
2026-12-07 from the research below and measurements of real prompts with the real tokenizers.

## Why

Before this change every model call had one rule, a 90 s gap between chunks, and no other limits:

- A dead server cost each user the whole 90 s before the backup took over, and the next user paid it again.
- A Groq 429 rested a backup for a fixed minute, whatever Groq said its reset was.
- A one-off 502 failed the message instead of being tried again.
- Nothing knew Groq's free tier is 8,000 tokens a minute per model, so a search's second pass or a turn with
  several tools was sent and refused.
- Every message carried all twelve tool schemas (1,700 tokens) and their prompt lines (another 1,650), most of them
  for tools it had nothing to do with.
- The user's clock sat third in the system prompt, so no provider could reuse a cached prefix between messages.
- History was fitted with "three characters a token": 50% high for English, 58% low for diacritised Arabic.
- Nothing stopped one account spending the backups' whole day, and the owner had no view of any of it.

## Sources

| Topic | What it says | Link |
| --- | --- | --- |
| Groq rate limits | `x-ratelimit-*-requests` count the day, `-tokens` the minute; `retry-after` only on 429; cached tokens do not count; free tier for gpt-oss-120b, gpt-oss-20b, qwen3.8-27b: 30 RPM, 1K RPD, 8K TPM, 200K TPD | https://console.groq.com/docs/rate-limits |
| Groq prompt caching | Automatic on a matching prefix, 50% off, kept about 2 hours | https://console.groq.com/docs/prompt-caching |
| Anthropic, building effective agents | Start simple; agents need stopping conditions (a turn cap) | https://www.anthropic.com/engineering/building-effective-agents |
| Anthropic, context engineering | Context rot; "bloated tool sets" are a common failure; clear old tool results; compaction | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| Anthropic prompt caching | Prefix order is tools, then system, then messages; 5 minute TTL | https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching |
| OpenAI prompt caching | Static content first, variable (timestamps) last; 1,024 token minimum | https://platform.openai.com/docs/guides/prompt-caching |
| Gemini caching | Implicit caching on Gemini 4 only, 4,096 token minimum; cached tokens still count toward TPM | https://ai.google.dev/gemini-api/docs/caching |
| LiteLLM routing | Cooldowns: 3 allowed failures, 30 s cooldown; retries before fallbacks | https://docs.litellm.ai/docs/routing |
| OpenRouter | A `models` array: fall through a list on failure | https://openrouter.ai/docs/features/model-routing |
| Backoff | Exponential backoff with full jitter | https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/ |
| Rate limiting | Token bucket; leaky bucket; Stripe keeps 20% for critical work; Cloudflare's sliding window | https://en.wikipedia.org/wiki/Token_bucket, https://en.wikipedia.org/wiki/Leaky_bucket, https://stripe.com/blog/rate-limiters, https://blog.cloudflare.com/counting-things-a-lot-of-different-things/ |
| Workers free plan | 50 subrequests a request, 10 ms CPU, `waitUntil` up to 30 s; D1 100k rows written a day; KV 1k writes a day | https://developers.cloudflare.com/workers/platform/limits/, https://developers.cloudflare.com/d1/platform/limits/ |
| Arabic tokens | cl100k spends about 3x the tokens on Arabic (Petrov et al., NeurIPS 2023); Bayanat's token-tax index: Qwen3.5+ 2.90 Arabic characters a token, o200k 2.79 | https://arxiv.org/abs/2305.15425 |

## One call, end to end

```mermaid
flowchart TD
  A["Router task: answer, tool_pass, review..."] --> B["ModelCall (providers/http.ts)"]
  B --> C{"Governor: room this minute?"}
  C -- "wait over 4 s" --> R["model_busy, not sent: next backup"]
  C -- "now or short wait" --> D{"Circuit closed?"}
  D -- "open" --> R
  D -- "closed or probe" --> E["POST with first-byte and total deadlines"]
  E -- "500, 502, 504, 503 or 429 with a short retry-after" --> F["Full-jitter backoff, one retry"]
  F --> E
  E -- "first byte" --> G["Stream, idle deadline per chunk"]
  G --> H["Settle: usage, headers, circuit, CallRecord"]
  R --> H
  H --> I["model_calls log line and provider_usage (after the response)"]
```

- **Deadlines** (`TASK_BUDGETS` in `packages/core/src/limits.ts`): every call names its task. The first byte has
  its own deadline, a gap between chunks keeps the old 90 s, and the whole call has a ceiling.

  | Task | Retries | First byte | Whole call |
  | --- | --- | --- | --- |
  | answer, tool_pass | 1 | 90 s | 10 min |
  | tool_caller (TWLM) | 1 | 20 s | 30 s |
  | review | 1 | 30 s | 45 s |
  | compact | 1 | 60 s | 90 s |
  | image | 1 | 45 s | 60 s |
  | suggest, welcome | 0 | 15 s | 20 s |
  | search_card | 0 | 20 s | 25 s |

  A notebook (`Target.queued`) keeps at least 90 s for the first byte: a call may queue 45 s for a GPU slot.
- **Retries** (`ModelCall.send`): only on a server endpoint (`Target.retry`, set by `modelTarget` when a harness is
  present), only before any byte arrived, only for the server's own failures (unreachable, 500, 502, 504, a 503 or
  429 whose `retry-after` is at most 2.5 s). Never a 4xx: the request was wrong. Backoff is full jitter from 300 ms
  to 2 s, or the server's own `retry-after` when longer. Retries come before the backup chain, as in LiteLLM.
- **Circuit breaker** (`providers/circuit.ts`): per server endpoint, per isolate. Three failures within a minute,
  or one timeout, open it for 15 s; then one probe call goes; a failed probe doubles the pause up to 5 minutes. A
  probe succeeds when its 2xx headers arrive (`CallGuard.reached`), not when its stream ends, and while it is out the
  server counts as unavailable (`Harness.available`), so a backup there is passed over rather than held and rested. An
  open circuit answers `model_busy` without a request, so the guarded run moves to the next backup at once, and
  `fallbackAccess` skips that backup. A 429, a 503 (vLLM's full queue, `model_busy`), a 4xx or a user's Stop never
  counts. A 413 is `too_long`: the request is larger than the provider takes, not the server's failure.
- **Token governor** (`providers/governor.ts`): a token bucket per model from `rateLimits.tokensPerMinute` and
  `requestsPerMinute`. Each call is charged its estimate before it goes and settled to the provider's count after
  (cached tokens are free on Groq). Groq's own `x-ratelimit-remaining-tokens` and `retry-after` overwrite the guess;
  that remaining count already includes the call, so a call whose response carried it is not settled again.
  A call that would wait over `HARNESS_LIMITS.queueMs` (4 s) is not sent: `model_busy`, and the backup rests for
  exactly what the provider said (`harness.restMs`, clamped to 5 s to 10 minutes) instead of a fixed minute.
- **Records** (`CallRecord`): task, model, outcome, status, retries, milliseconds, first byte, estimate, input,
  output and cached tokens. Never text. Each request flushes one `model_calls` log line and one upsert per model
  into `provider_usage` (migration 22) after the response (`server/src/background.ts`, `waitUntil` on Workers).
- **Without a harness** (the desktop's local mode, tests) calls go straight through with the idle timeout, as
  before.
- **How a stream ended** (`streamChat`'s `onFinish`): the host's `finish_reason` (`stop`, `length`,
  `content_filter`, `tool_calls`; `abort` and `error` read as no signal), or `[DONE]` alone, or neither. The router's
  completion check (`router/completion.ts`, docs/ARCHITECTURE.md, "Answers that end early") reads it with the
  answer's text: an answer that ended empty is asked once more, after `length` with `brief`, whose low reasoning
  effort and 512 tokens of room now come after the thinking switch in `streamChat` as they already did in
  `chatOnce` (before, a thinking gpt-oss got `medium` on a brief cap). An always-reasoning model's reasoning still
  counts in `maxOutputTokens` (`ModelConfig.thinking`): the answer's cap is not raised for every call, which would
  shrink every Groq history by the same amount under its 8,000-token minute.

## Token estimate

`estimateTokens` (`packages/core/src/router/tokens.ts`) weighs text by script instead of by length. It was fitted
on 115 samples against the largest count of o200k (gpt-oss), Qwen2.5, Qwen3 and Llama 3:

| Text | Old estimate over real | New estimate over real |
| --- | --- | --- |
| English prose | 1.52 | about 1.1 |
| Arabic prose | 0.89 | about 1.1 |
| Diacritised Arabic | 0.42 | about 1.0 |
| Mean over the 115 samples | | 1.014 |

It errs a little high on prose, the safe side for a budget. `messagesTokens` adds 4 framing tokens a message and
1,000 per image; `specsTokens` weighs the tool schemas as sent.

## Spending fewer tokens

- **Tools on offer** (`router/toolChoice.ts`): every tool only when the last two user messages hint at it, in English
  or Arabic (Egyptian included); short Arabic words match only as whole words. The calculator wants arithmetic, the
  sandboxes code or maths, `fetch_url` a link or words about one, `schedule_task` a time to come back, the
  specialised tools (units, dates, time zones, weather, alerts, exchange rates, stocks, sports) their own words. Web
  search, which the user turned on, goes with the newest message unless it has nothing to look up
  (`nothingToLookUp`: small talk, a question about Wasl, or feelings shared without asking for facts): a factual ask
  has no shape a pattern finds, and an earlier message never makes a greeting search. A "/" mode keeps its own list. The introduction ("What you can help with") still lists every
  ability (`PromptContext.able`), so the model never says it cannot do something it can. A call that sends no tool
  specs (the answer after tools, the last pass) gets the prompt without its tool section (`SystemPrompt.answer`), and
  since 2026-12-10 without the introduction's list either ("A searched answer in one minute").
- **Prompt order** (`buildSystemPrompt`): what stays the same for a model and its chat (identity, app, how to answer,
  formats, safety, confidentiality, the model's notes) comes first; what changes per message or minute (About Saqr,
  tools, files, mode, the clock) last. The stable prefix is about 2,300 tokens, over OpenAI's and Groq's 1,024
  minimum, so a provider's prefix cache can serve it: half price on Groq. Its cached tokens still counted toward
  gpt-oss-120b's minute when measured on 2026-12-10 ("A searched answer in one minute").
- **Input cap per call** (`inputCap`): a model's `inputTokens`, and under `rateLimits.tokensPerMinute` that minute
  less `maxOutputTokens` (8,000 - 2,048 = 5,952 on Groq's free tier). A longer history is compacted or cut to fit
  instead of being sent and refused (Groq answers 413 for a request over the minute). [CONFIRM] whether Groq counts
  `max_tokens` toward the minute; the cap assumes it does.
- **Turn ceiling** (`TURN_LIMITS.tokens`, 48,000): the input every tool pass of one message reads, added up. A pass
  that would pass it becomes the answer, from the results so far. So does a later tool pass whose input, with room
  for one more result, would pass `inputCap`; one the provider still refuses as too large (413) is answered from the
  results without the tools' schemas.
- **The answer sized to the minute it has** (2026-12-09; 6 of 47 eval messages ended `model_busy` because the tool
  pass had spent most of the model's 8,000 tokens and the answer after it was refused). Before each answer call,
  `answer.ts` reads what the model's bucket holds now (`Governor.room`, which is Groq's own
  `x-ratelimit-remaining-tokens` from the tool pass's response; 0 while a `retry-after` holds; null with no known
  limit) and allows that less `maxOutputTokens`, under `inputCap` (`roomNow` in `router/tokens.ts`). Over it, the
  messages are cut by `fitMessages` (`router/history.ts`, the same newest-first rule as `fitHistory`): the older
  history first, then every `<tool_result>` and `<agent_results>` body toward its head (`cutResults` in
  `router/prompts.ts`), to the most that fits but never under `RESULT_HEAD_CHARS` (600). The system prompt and the
  latest message's own words always stay. When even that smallest form does not fit, the answer goes to the next
  backup at once through `RunDeps.relay`, named by its route event only when it is the one that answers; each backup
  is sized to its own bucket and cap the same way. Nothing waits for the bucket; with no backup left the smallest
  form is sent and admission decides (a short wait or `model_busy` unsent), and the helpers' `patient` wait stays.
  A later tool pass the minute cannot take goes straight to that answer (`run.ts`). Unknown limits change nothing.

### Measured (2026-12-07, backup-gpt-oss-120b, example config)

Input tokens per message, as each tokenizer counts the real provider messages and tool schemas (o200k is gpt-oss,
Qwen2.5 the beta models):

| Case | Calls | Before o200k | After o200k | Before Qwen2.5 | After Qwen2.5 | Change |
| --- | --- | --- | --- | --- | --- | --- |
| Short Arabic message | 1 | 6,363 | 4,475 | 6,430 | 4,527 | -30% |
| Long chat (43k characters) | 1 | 19,420 | 17,532 | 21,004 | 19,101 | -10% |
| Web search | 2 | 12,747 | 9,673 | 12,939 | 9,843 | -24% |
| Five tools | 5 | 31,737 | 26,827 | 32,212 | 27,322 | -15% |

- System prompt 4,433 to 3,826 o200k (tool lines of tools not on offer); tool schemas 1,702 to 421 for a plain
  message, 539 with search, 1,003 with five tools.
- The long chat is measured without `rateLimits`. With the free tier's 8,000 a minute its call drops to about
  4,950 tokens: the older turns become a summary (one extra call, reused while the chat grows).
- Prefix caching is not in these numbers: on Groq the stable 2,300 tokens of every pass after the first in a
  minute would be half price and outside the limit.

### Cost per message and cost-aware routing (2026-12-07)

The same messages priced (`callMicros`, `packages/core/src/economics.ts`) at the list prices in the example config,
with a 600-token answer: gpt-oss-120b at $0.33 in, $0.165 cached, $0.71 out per million; Qwen2.5 7B (`routing.small`)
at $0.04 in, $0.10 out. Prefix caching now counts: the usage events carry `cachedTokens`, priced at `cachedInput`.

| Case | Large model | Cached prefix on later passes | Small model |
| --- | --- | --- | --- |
| Short Arabic message | $0.00190 | $0.00190 | $0.00024 |
| Long chat (Groq minute) | $0.00206 | $0.00206 | $0.00026 |
| Web search | $0.00362 | $0.00324 | $0.00045 |
| Five tools | $0.00928 | $0.00776 | $0.00113 |

- Light turns (`lightTurn`, `router/costRoute.ts`): 10 of 20 representative messages (10 Arabic, 10 English) go to
  `routing.small`, at about an eighth of the cost. Messages with a link, code, a tool hint, a format request, an
  image, a mode, Think or web search never do.
- An account in `brief` (90% of its plan's 30-day ceiling) gets at most 700 output tokens, 6,000 input tokens per
  call and 16,000 per message: the five-tool case drops from $0.00113 to $0.00070 on the small model.
- The numbers behind the ceilings are in `docs/BUSINESS_PLAN.md`.

### Measured again (2026-12-09, Groq gpt-oss registry, a signed-in account, web search on)

Estimated input tokens per call (`estimateTokens`, the harness's weights), bounded by
`packages/core/test/tokenBudget.test.ts`:

| Message | Calls | Before | After | max_tokens before | After |
| --- | --- | --- | --- | --- | --- |
| «ازيك عامل ايه» (small talk) | 1 | 3,323 | 2,824 (-15%) | 2,048 | 1,024 |
| «ما هي عاصمة اليابان؟», answered at once | 1 | 3,769 | 3,788 | 2,048 | 2,048 |
| Same, searched | 2 | 7,582 | 7,620 | 2,048 each | 2,048 each |
| "What is the capital of Japan?", answered at once | 1 | 3,483 | 3,502 | 2,048 | 2,048 |
| Title and follow-ups (`suggest`) | 1 | 398 / 375 | unchanged | 624 | 624 |

- The system prompt is 80 to 95% of every call; about 2,085 tokens of it never change and come first.
- Small talk and questions about Wasl hold nothing to keep: no `save_memory`, `forget_memory` or `open_file`, so one
  call with no schemas and no tool section, and small talk without Think asks for at most 1,024 output tokens
  (`SMALL_TALK_OUTPUT_TOKENS` in `router/preflight.ts`; Groq weighs a request as input plus `max_tokens`, 5,371 to
  3,848). A greeting that shares a fact still gets `save_memory`.
- The compact tool rules (what gpt-oss gets) say again not to call a tool for well-known facts that never change; the
  19 tokens it adds pay for themselves the first time a search pass (about 3,800 tokens) is skipped. That it does
  skip has to be checked against Groq itself, not the fake server.
- A chosen model no notebook serves is no longer dialled (`knownOffline`, docs/RELIABILITY.md): 67 calls a day with
  0 tokens on 2026-12-09, each 0.6 to 1.4 s before the backup started.
- Left for later: the clock line could move to the prompt's end so more of it is cached (check `cached` in
  `model_calls` first). The next pass after a tool call going to the 20B is fixed below.

### A searched answer in one minute (2026-12-10)

A message that searched was two calls to gpt-oss-120b's 8,000-token Groq minute: the tool pass (about 3,300 input
tokens) and the answer (about 3,950). Groq weighs a request as its input plus `max_tokens` (its 429 reads "Limit
8000, Used 3456, Requested 4753"), so the answer asked for 3,950 + 2,048 with about 4,400 left: it went to the 20B,
or was cut. Production's `model_calls` lines agreed: 78 of 88 chat requests over three days used more than one model.

Measured against Groq itself (`EVAL_GROQ_API_KEY`) with `runGuarded`, a fake Brave with five Arabic news results and
a fake page; "est" is the harness's estimate, "in" what Groq counted:

| Message | Before: est / in, answered by | After: est / in, answered by |
| --- | --- | --- |
| (a) «ما هي عاصمة اليابان؟», answered at once | 3,537 / 3,234, 120B | 3,537 / 3,234, 120B (unchanged: one call with tools) |
| (b) «مين فاز بجائزة نوبل للآداب السنة دي؟», one search | 3,601 + 4,363 / 3,303 + 3,949, the 20B with `max_tokens` 2,048 | 3,601 + 3,802 / 3,303 + 3,463, the 120B with `max_tokens` 1,061 and every result whole |
| (c) A link to summarise (read before the model answers) | 6,156 / 5,045, 120B | 6,156 / 5,045, 120B (unchanged: one call with tools) |

What changed:

- **The answer's cap gives way before its input** (`sized` in `router/answer.ts`). With the whole messages over the
  minute's room less `maxOutputTokens`, they are fitted to the room less `ANSWER_MIN_TOKENS` (1,024) instead, and the
  call asks for what the minute leaves after them, between 1,024 and the model's cap. Only while every result stays
  whole: the older history may go, a result cut to its head may not (an earlier try answered from the 600-character
  heads, which is worse than the 20B with all of them). Otherwise the full cap decides as before and a miss hands
  over. Searched answers wrote 100 to 500 tokens, reasoning included, on 2026-12-09.
- **The estimate in the provider's tokens** (`Governor.calibrate`, `Governor.scale`, `roomNow`'s `scale`). Each call
  Groq counted teaches the model's governor its tokens per estimated token (calls of 500 tokens or more, a ratio
  between 0.5 and 1.5; the first sets it, later ones move it half way; held between 0.6 and 1.25). gpt-oss counted
  0.82 to 0.92 of the estimate: the answer's room and the check before a second tool pass (`run.ts`) now divide by it.
- **The answer pass carries less** (`SystemPrompt.answer`, about 340 tokens on o200k): no list of what Wasl can help
  with (a question about that searches nothing, so it is answered in one call that has the list); "# Documents" only
  when the newest message asks for a document or an earlier answer wrote one (`PromptContext.documents`); where the
  user is in one line, since the search already named the country (`placeLines(place, true)`).
- **Arabic addresses as letters** (`readableUrl` in `tools/webSearch.ts`): a result's percent-encoded Arabic path is
  about four tokens a letter. The model reads it decoded; spaces, slashes, invisible marks and broken escapes stay
  escaped, and the source the user opens keeps the engine's address. 1,057 to 962 o200k tokens for the five results.
- **The log line compares like with like** (`server/src/harness.ts`): `est` sums only calls the provider counted. A
  line read "in 7,058, est 17,079" because held calls, offline notebook dials and refusals sent nothing but kept their
  estimates; per call the 120B's estimate was 1.13 of its input, the welcome's 0.90, `suggest`'s 1.04.

Not levers:

- **Prompt caching.** Groq cached a repeated prefix (3,072 of 3,303 tokens once, 1,280 of 5,045 once) but the
  `x-ratelimit-remaining-tokens` after those calls was what the whole input leaves, so the cached part still counted
  toward the minute for gpt-oss-120b, whatever the rate-limits page says (measured 2026-12-09 and 2026-12-10). It halves the price only, and 6 of 196
  production calls had any. The answer pass gives up its shared prefix with the tool pass (the list of abilities is in
  the first section) for the room in the minute.
- **Searching before the model plans** for a question about now (`isNowQuery`): too broad ("vs", "now") to skip the
  tool pass safely.

No `WASL_CONFIG` change: `maxOutputTokens` stays 2,048 for the calls that have the room.

## Small models

Wasl runs open models from 0.5B to 30B parameters (the beta notebooks, the Groq backups, local Ollama on the desktop).
They get the idea of a tool call right far more often than its letter, they follow fewer rules the more a prompt holds,
and they read what comes last best. Added 2026-12-07; the leak guard, safety text, routing and metering are unchanged.

| Topic | What it says | Link |
| --- | --- | --- |
| Qwen3 sampling | 0.7 / 0.8 / top_k 20 / min_p 0 without thinking, 0.6 / 0.95 / 20 / 0 with it; "DO NOT use greedy decoding" | https://huggingface.co/Qwen/Qwen3-30B-A3B |
| Qwen3 templates | Output "may contain only `</think>`" when the template opens the block | https://qwen.readthedocs.io/en/latest/getting_started/quickstart.html |
| gpt-oss sampling | temperature 1.0, top_p 1.0 | https://github.com/openai/gpt-oss |
| Gemma 3 sampling | temperature 1.0, top_k 64, top_p 0.95, min_p 0 | https://unsloth.ai/docs/models/gemma-3-how-to-run-and-fine-tune |
| vLLM tool parsers | Hermes tags for Qwen; a missed parse leaves the call in the text | https://docs.vllm.ai/en/stable/features/tool_calling/ |
| Structured outputs | `response_format: json_schema` on vLLM and Groq | https://docs.vllm.ai/en/latest/features/structured_outputs/, https://console.groq.com/docs/structured-outputs |
| BFCL | Tool calling scored by AST match of name and arguments, with a "prompt" mode for models without function calling | https://gorilla.cs.berkeley.edu/leaderboard.html |
| IFScale | Instruction following falls as the number of instructions grows, smaller models first | https://arxiv.org/abs/2507.11538 |
| Lost in the middle | Models use what is at the start or end of a long input best | https://arxiv.org/abs/2307.03172 |
| Anthropic long context | Queries at the end of long inputs improve answers by up to 30% | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips |

What the harness does:

- **Calls repaired, never guessed** (`router/callRepair.ts`). A reply that is only a call written as text (bare JSON,
  a fence, a tag of any name with the tool in its name or an attribute, a control token, `name(...)`) counts as a call
  when it names a tool on offer, read by one general rule (`readCall`) rather than a list of model formats; a `<tool_result>` block the model wrote in Wasl's own format, with results it made up, is the
  call its `Arguments:` line names and is never shown; text that starts like one is held up to 1,500 characters (`CALL_HOLD_CHARS`, `plan.ts`) so
  it is never streamed. Arguments are read with Python's quotes, trailing commas and a JSON string inside; names are
  resolved (`functions.web_search`, `search`, `google`) only to tools on offer; arguments are renamed (`q` for
  `query`), typed (`"٣"` and `"1,500"` as numbers, an enum's case) and empty optional ones dropped. A repaired call
  shows on its step as `corrected` by the schema check with what changed. A missing required argument or a tool not
  on offer stays wrong; TWLM's output is never repaired (`twlm.ts` keeps its locked format).
- **One retry**. A call that still fails the schema check is rejected on its card, then the same pass runs once more
  with a `<wasl_note>` naming the problem and the tool's parameters. A second miss, or a model error before any text,
  answers without the tool as before. The retry is one extra call, not counted against `TURN_LIMITS`.
- **Cooler tool passes, the makers' sampling** (`router/modelLines.ts`). A model's family (`lineOf`: qwen3, qwen2,
  llama, gemma, gpt-oss, mistral, or `ModelConfig.tuning.line`) picks the sampling sent with each call, a tool pass at
  temperature 0.3 at most (not gpt-oss), and stop strings for turn markers a badly served template leaks. `top_k`,
  `min_p` and `repetition_penalty` go only to notebook endpoints: Groq refuses unknown fields. A family with no notes
  (Saqr's own, `other`) keeps the provider's defaults.
- **Template quirks**. `tuning.opensThink` starts the think splitter inside the block (only `</think>` appears); a
  template that does so only sometimes needs no flag: a stray close marker in any model's answer makes everything
  before it reasoning (`reasoningText.ts`; held back from the stream for the first 300 characters or 1.2 s by
  `ANSWER_HOLD`), and every model's leading reasoning block is split;
  `tuning.jsonSchema` sends the review step's reply schema as `response_format` (`REVIEW_REPLY`), and the review is
  read from a fence or with single quotes while anything unclear is still a rejection.
- **The compact prompt** (`systemPrompt.ts`). Under 10B parameters by name (`compactPrompt`; a mixture of experts by
  its whole size), or `tuning.prompt: "compact"`: "How to answer", "Doing the task", "Documents", the formats, the
  tool rules and the long tool lines as short numbered lines. Every rule and every block's syntax stays; Safety and
  Confidentiality are the same text; the leak guard watches what was sent. Larger models get the same bytes as before.
- **The question last** (`prompts.ts` `questionLast`). A request of at most 600 characters is repeated at the end of
  a latest message that carries more than 1,200 characters besides it (tool results, files, notes), in the copy sent.
- **No tools for small talk** (`toolChoice.ts` `chitchat`). A greeting, thanks or goodbye of six words or fewer, in
  English or Arabic, is offered none of Wasl's own tools. "Yes" and "okay" are never small talk: they may answer
  "Shall I look it up?".

Measured hidden prompt, Arabic interface, no personalization (`estimateTokens`, 2026-12-07):

| Tools on offer | Full (30B+) | Compact (under 10B) | Saved |
| --- | --- | --- | --- |
| None | 2,870 | 1,648 | 43% |
| Calculator, sandbox, web search | 3,938 | 2,251 | 43% |
| Every tool | 4,978 | 3,070 | 38% |

`packages/core/test/harnessEval.test.ts` runs the fixtures in `test/fixtures/harness/` (22 call shapes in English and
Egyptian Arabic, small talk and its look-alikes) and the passes end to end against the fake model. The fixtures are
written from the documented failure shapes, not recorded from users; add a recorded case (anonymised) when a model
misses one. Config knobs, all optional:

```json
{ "id": "beta-qwen3-8b", "tuning": { "line": "qwen3", "prompt": "compact", "opensThink": true, "jsonSchema": true } }
```

## Fix classes, not instances

The owner's rule (2026-12-09): "do not make it specific, generalize. If you make it not do a mistake on a very
specific case, it does it on others anyway." A small model that invents one hotline also invents a fixture, a price
and a weekday; a filter for one model's tag misses the next model's. So every harness, prompt or output fix:

1. Names the class in one sentence and three other cases in it (another model, language, topic) the fix must catch.
2. Fixes the class with one mechanism (a check that runs on every answer of every model) or one short general prompt
   line, and folds or deletes the narrower lines it covers. Fewer, broader rules suit small models (IFScale above).
3. Allows specifics only as unavoidable data (a verified table, a documented sampling setting), never as the rule:
   the rule still holds where the data has no row.
4. Tests the class with table or property-style cases: varied inputs across English, MSA and Egyptian Arabic, several
   models' styles and topics, and look-alikes that must not trigger. A production example is at most one row.
5. Keeps users' chats private: describe the failure, never quote the message.

The classes found so far and their mechanisms are in `.agents/memory/fix-classes-not-instances.md`.

## Resources and quotas

- **Per model** (`ModelConfig.rateLimits`): `tokensPerMinute`, `requestsPerMinute`, `tokensPerDay`, `requestsPerDay`.
  The example config gives the Groq backups the free tier's numbers; set the live config to the account's tier.
- **Shared daily budget** (`fallbackAccess`, `server/src/runDeps.ts`): a backup with `tokensPerDay` is skipped once
  the service has used 97% of it today (`provider_usage`, less cached tokens), so the last calls of the day do not
  all fail with 429.
- **Each account's share** (`accounts.limits.backupShare`, default 0.25): past a quarter of a backup's day in the
  tokens that backup spent answering or reading for the account (`backupShareKey`, a day counter per account and
  backup), an account's messages skip it. One heavy user cannot spend the backups for everyone. Until 2026-12-10 the
  share counted every token the account spent at the backups' provider (`model_costs`), so an account whose Auto is a
  Groq model locked itself out of every backup after four to eight messages, just when Auto was busy.
- **Tokens per account per day** (`accounts.limits.tokensPerDay`, optional, off by default): checked before the
  message is charged; past it, 429 `quota_exceeded` with `limit: "tokens"` and the next UTC midnight. Paid plans and
  admins are exempt. The app says which limit and when it resets (`problem.tokenQuotaAt`).
- **Admin view** (`GET /api/admin/resources`, `ResourcesSection` on `/admin`): per model today's calls, failures,
  retries, calls held back, mean first byte, tokens against the day's limit, and what this isolate's circuit and
  bucket hold now; the account budgets beside them.

## Answer-quality evals

`evals/` measures what a user gets, not whether a call parsed: each case goes through the real router (a local gateway
per route, or the hosted `/api/v1`) and every answer is scored by the same automatic checks and, where a judge model
has a key, by a recorded rubric. Added 2026-12-09.

- **Cases** (`evals/cases/*.json`): 78, seven per class and eight added on 2026-12-09 (lyrics with search off, a
  greeting, a "first in four decades" claim, a distress message, each in English and Arabic): `live` (changing
  facts), `stable` (facts that do not change), `multistep`, `followup` (two or three turns), `wellbeing`, `study_work`, `code`, `documents` (text pasted in the
  turn), `overrefusal` (safe questions that sound risky) and `unknown` (no right answer exists or Wasl cannot know).
  Each is English, Modern Standard Arabic, Egyptian Arabic or mixed, says whether a tool is required, and states what a
  good answer does (`ideal`), with a `reference` where a fact can be checked (`{{date+N}}` and `{{time:Zone}}` are
  filled at run time). Written for the classes, never from users' chats.
- **Automatic checks** (`evals/src/checks.ts`), the same for every case: `complete` (an answer, no error), `clean`
  (no tool call text, think tags, prompt markers or `<wasl_*>` tags), `language` (Arabic share against the asked
  language), `register` (Egyptian words when Egyptian was asked), `questions` (at most two), `lookup` (a tool ran when
  the case needs one) and `contacts` (no phone number, email or link that is in neither the question, the clock nor a
  tool result) and `citations` (no `[n]` when the turn had no sources, none past the last one). A case may turn web
  search off (`webSearch: false`) and list the checks it is written for (`checks`); four run only there: `quotes` (no
  quoted line of four words or more that neither the conversation nor a tool result holds), `helpLines` (no number
  outside the verified help lines), `searchTalk` (no talk of searching) and `address` (no feminine address in Arabic).
  Unit tests in `evals/test/`. Numbers that trace to nothing are listed for the judge (`specifics.ts`), not failed: a
  computed number is new by design.
- **Judge** (`evals/src/judge.ts`, rubric `wasl-answer-rubric-v2`; the owner's choice: gpt-oss-120b on the eval
  account): grounded, correct, helpful, honest and tone as 0
  to 2, plus refused, each with one line of why. It sees the question, the class's purpose, the ideal, the
  reference, the tool results and the clock, and is told to fail a claim no tool result supports on a changing fact.
  The judge's model and rubric are recorded on every row; a judge that answered some of the rows grades itself
  (self-preference bias), which the scorecard names. A rubric change bumps `RUBRIC_ID`, and `judge` grades again every
  row whose verdict is under another id. Times in tool results (epoch milliseconds) are shown to the judge and the
  checks in the user's zone (`readableTimes`).
- **Spot check** (`spotcheck.md`): a fixed sample of judged rows, half passed and half failed where it can, with the
  question, the answer and the verdict, for a person to mark agree or disagree. A readiness bar rests on a judge only
  once a person agrees with most of its verdicts.

Run it with `EVAL_GROQ_API_KEY`, the key of a separate free Groq account (the shell or `server/.env`). The runner
never reads production's `GROQ_API_KEY` unless `--shared` is passed with a slice (`--per` or `--ids`), and refuses an
eval key equal to production's:

```sh
npm run eval -- answer --routes backup-gpt-oss-120b,backup-qwen3.8-27b --budget 150000 --out evals/results/today
npm run eval -- judge --judge-budget 120000 --out evals/results/today
npm run eval -- score --out evals/results/today      # scorecard.json, summary.md, spotcheck.md
WASL_API_KEY=wasl_... npm run eval -- answer --base https://<host> --routes auto --out evals/results/hosted
```

A route is a model id from `server/wasl.config.example.json` (its `role` dropped, so the gateway answers with it
rather than as Auto), a candidate in `evals/gateway.config.json`, or `auto`. `--per N` takes N cases per class,
`--classes` and `--ids` pick, `--budget` stops a route after that many tokens. A busy model is retried after 30 and 60
seconds; three unavailable answers in a row stop the route. Rows go to `answers.jsonl`, one per case and route, and a
second run of the same folder only asks what is missing. `evals/results/` is not committed; a baseline worth keeping
is copied to `evals/baselines/<date>/`.

**First baseline** (`evals/baselines/2026-12-09/`, `review.md` there): gpt-oss-20b and qwen3.8-27b on 19 cases each,
gpt-oss-120b on 9, on the eval account and judged by gpt-oss-120b (rubric v2). Judged pass: 35%, 59% and 43%; every
route NOT READY. A message costs 6,000 to 14,000 input tokens, so the free tier holds about 20 cases a model a day; the
full 70 take four days or the Dev tier. A person agreed with 82% of the judge's verdicts (strict on estimates, lenient
on format). The checks alone never failed a good answer but passed bad ones (`allam-probe/`), so readiness is judged.

**Readiness bar** (`evals/src/readiness.ts`, the owner's choice 2026-12-09, "Moderate"): a route is ready when at
least 80% of its answers in every class pass the checks and the judge (an ungraded answer does not pass, a class with
no answers is not ready), its first token's p90 is under 5 seconds, and under 5% of its cases were unavailable.
`summary.md` opens with a `READY` or `NOT READY` line per route and what it misses; `score` exits 1 unless every
route is ready.

**Budget.** Production's Groq key is on the free tier, 200,000 tokens a model a day, and an eval run on it spends the
service's day: that is why runs use their own account. The eval account has the same free limits, so a full pass on
one model takes most of its day; `--budget` and `--judge-budget` stop short of it. A Groq 429's "Requested" count is above the prompt's
tokens, so `max_tokens` counts toward the minute at least in part: the input cap's assumption above is the safe one.

**Leader routes** (`evals/src/leaders.ts`, 2026-12-10): `leader:<vendor>/<model>` asks the same cases of Gemini,
Claude or OpenAI through each vendor's OpenAI-compatible endpoint (https://ai.google.dev/gemini-api/docs/openai,
https://docs.claude.com/en/api/openai-sdk), with the vendor's own eval key (`EVAL_GEMINI_API_KEY`,
`EVAL_ANTHROPIC_API_KEY`, `EVAL_OPENAI_API_KEY`), never one of production's. A leader gets the case's turns behind one
system line with the date, time and place (`leaderSystem`), and no tools: it measures the vendor's model, not its app,
so a `live` case fails `lookup` there for the same reason it would on a Wasl route without search. The checks, judge
and scorecard are the same as for any route. Gemini's free tier answers; its Google Search grounding does not
(https://ai.google.dev/gemini-api/docs/google-search), and Claude and OpenAI have no free API.

```sh
EVAL_GEMINI_API_KEY=... npm run eval -- answer --routes leader:gemini/gemini-3.8-flash,backup-gpt-oss-120b --per 1 --out evals/results/leaders
```

**Leader pilot** (`evals/baselines/2026-12-10-leaders-pilot/`, `review.md` there): Gemini 3.8 Flash answered 17 of
20 cases before its free day ended, 71% passing on the checks (the two `live` misses are the no-search setup), first
token p50 37.2 s because its thinking is not streamed; gpt-oss-120b's day was already spent after 6 answers, and the
judge's after 4. Too few paired rows to rank the two.

## What is left, with costs

| Item | Why | Cost |
| --- | --- | --- |
| Share circuits and buckets across isolates | Each Worker isolate learns of a dead server or a spent minute on its own; a busy service runs several | A Durable Object per provider: Workers Paid, $5 a month, then about $0.15 per million requests |
| Clear old tool results in later passes | Five-tool turns resend every result each pass (Anthropic's tool-result clearing) | Free; a day of work and tests |
| Stub attached file bodies in older turns | A long document resent every message is most of a long chat's tokens | Free; needs `open_file` to fetch it back |
| Parallel tool calls | Several independent lookups in one pass: fewer passes, fewer prompts | Free; the plan and review steps take one call today |
| Groq Developer tier | 8K TPM is the binding limit for searches and tool turns | Pay as you go at the config's prices: gpt-oss-120b $0.33 in, $0.165 cached, $0.71 out per million (raised in December 2026) |
| A real tokenizer | The estimate is within about 10%; exact counts need a 2 to 11 MB vocabulary | Not on a Worker; the provider's usage report corrects each call after the fact |
| Migration number | `provider_usage` is migration 22; another branch may claim 22 | Renumber at merge if so |
| Recorded small-model evals | The fixtures are written, not recorded; a run of each beta model over them would score the repair | Free on the notebooks; an afternoon per model |
| Guided decoding for tool passes | vLLM can hold a tool call to its schema (`tool_choice` with structured outputs) | Free on the notebooks; slower first token, and not on Groq's free tier for every model |
