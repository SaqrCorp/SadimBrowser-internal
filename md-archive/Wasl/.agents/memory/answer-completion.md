---
name: No answer ends as a silent done
description: One completion check for every answer and every model (router/completion.ts): how it ended is named, retried before words, kept with `incomplete` after them.
---
Rule: every answer ends through `finish` in `router/answer.ts`, which asks `Run.watch.verdict` how it ended
(`router/completion.ts`, `classifyEnding`) and yields error `incomplete` with its `ending` before `done` when it
was not complete. Fix the class, never one model's instance: the rules read the host's finish signal
(`streamChat`'s `onFinish`), the visible text after every filter, the stream's timing and what the request asked
for (`wantsLength`), in any script; no rule names a model or a provider. A new answer path must `begin` the watch
for a call that may be the answer, `drop` it when the pass makes a tool call, and `settle` it when the answer is
short on purpose (the live card's echo filter). Before anything of the answer is shown, an empty ending is asked
once more (lean with `brief` after `length`) and then handed to the backups (`incomplete` is in `FALLBACK_CODES`);
after words, the words stay and the app offers Continue (the existing `continueAnswer` with `CONTINUE_PROMPT`) and
Try again. The app reads a done answer with nothing to show as `incomplete` too (`asShown`, `endOfStream`).

Why (2026-12-09): an answer from the Workers AI backup (`gpt-oss-20b`, which reasons inside its `max_tokens`) ended
done with empty text after its tool steps, and another waited 64 s for its first token, wrote one line and was
stored done. Nobody noticed either: the gateway passed `[DONE]` on as a finished answer and the app showed nothing
wrong. Both were the same failure class, so the fix is one general check, not a patch for either model.

How to apply: avoid false positives above all. A model that said it stopped is believed unless the text's own
structure says it broke off (an open fence or document, a cut table or list, a heading last, a trailing comma,
colon or connector); "no full stop" alone counts only after a 30 s stall and only on a line of four words or more;
"short" needs a stall, a long request and no question back. Complete short answers ("Tokyo.", «نعم», "42"), code
blocks, emoji, links, numbers and questions must pass: add any new ending, or a complete answer wrongly flagged, to
the table in `packages/core/test/completion.test.ts` first. Refunds stay with `chatOutcome.ts` (nothing shown and
nothing spent). `chat_run` carries the ending in `detail`, so no new log field. Do not raise every always-reasoning
model's `max_tokens` to fit its reasoning: under Groq's 8,000-token minute that cuts every history; the lean retry
and `maxOutputTokens` in `WASL_CONFIG` are the knobs.
