---
name: Reasoning is shown, kept, and never fed back
description: How Think (visible reasoning) works and what must stay true about it.
---
Rule:
- Think is a per-model capability (`"thinking": true` in `WASL_CONFIG`, `PublicModel.thinking`). The composer shows
  the pill only for such a model, off on every visit; guests never get it (the gateway drops `thinking` for them).
- The gateway owns the switch: every chat call to a thinking model carries `chat_template_kwargs.enable_thinking`
  (true only with `ChatRequest.thinking`; reviews always false). Notebook preset defaults only fill in what the
  gateway did not send (`with_defaults` in `wasl_relay.py`).
- Reasoning reaches the app only as `reasoning` and `reasoning_end` events, from a `reasoning_content`/`reasoning`
  field or a leading `<think>` block (`ThinkSplitter`). It passes its own leak guard (`router/reasoning.ts`); a match
  stops the run with `withheld`. Never yield reasoning as `delta`, and never let `<think>` text reach the answer.
- Without Think (`Run.think` false) reasoning is dropped in `ReasoningStream`, whatever the model sends (gpt-oss
  backups on Groq and Workers AI stream a `reasoning` field anyway). Shown, it reached guests and kids, and counted as
  something on screen, which kept a backup from taking over and the message from being given back.
- `Message.reasoning` is stored with the chat and shown on request, but `buildRequest` sends only `text` for
  assistant turns, Markdown export prints only `text`, and share snapshots have no reasoning field. Keep it so.

Why: users asked for the reasoning view ChatGPT, Claude and DeepSeek have. Sending old reasoning back would waste
the context window and change answers (Qwen3's own template drops it from history); exporting or sharing it would
publish working the user did not choose to publish.

- Reasoning markers are found by shape for every model, never by one model's flag or tag list (`reasoningText.ts`,
  2026-12-09): a delimiter pair whose name means thinking, a thinking channel, or a stray close marker (everything
  before it is reasoning), outside code. The stream cannot retract text, so the gateway holds an answer's opening
  that follows no reasoning block or field (`ANSWER_HOLD` in `providers/think.ts`, owner decision 2026-12-09: "Hold
  the first lines until clear, then drop the draft"; 300 characters or 1.2 s, the usage report, the end or a
  failure) and a stray close inside it makes the held text reasoning; past the hold the app's reducer cuts it when
  the marker arrives and `history.ts` cuts it from older answers; a finished answer written twice keeps one copy. A
  per-model `opensThink` is not the fix for a template that opens the block only sometimes. Do not end the hold early
  on Markdown or a phrase list (drafts look like answers), and keep its added first-word delay under about 0.5 s on
  the Groq backups. A draft longer than the hold (Qwen's were 158 to 620 characters in the 2026-12-09 evals) is
  shown, then the stray marker and the same answer again: after the hold `ThinkSplitter` watches `REPEAT_WATCH`
  characters for that marker and drops a repeat of what it showed, so the stream shows the answer once without
  waiting for the reducer. Do not raise the hold to catch long drafts; the watch costs no delay.

How to apply: a new provider format for reasoning goes in `streamChat` as a `reasoning` chunk. A new marker shape is
a test row in `reasoningText.test.ts`; widen the shape rule, do not add a model's tag. A new place that
reads `Message` (export, share, search, titles) leaves `reasoning` out unless the feature is about it.
