# Long chats keep their facts: compaction, not silent dropping

- `packages/core/src/router/compact.ts` `fitContext` replaced `fitHistory` in `preflight.ts`. When the turns outgrow the
  room (window minus output, prompt, tool reserve, schemas, `CONTEXT_NOTE_TOKENS`; capped by a model's optional
  `inputTokens` but never below the last turn's cost), the answering model summarizes the older ones down to
  `CONTEXT_LIMITS.keepShare` (half) of the room. Half, not "just under", so it is one summarizer call every several
  messages. Do not lower keepShare to "fit exactly": every message would pay for a summary.
- The summary goes in the history (`<earlier_chat_summary>` at the head of the first kept user turn), never the system
  prompt. The system prompt only gets `contextNote`: the summary is there, or older turns are out of view, and a
  missing detail must be asked for, not invented. That note is the anti-hallucination part; keep it.
- It is a `compact_context` step (`contextNotes.ts`), reported only after it is written (`ReadSteps` `PREPARING`), so a
  failing model leaves nothing and a backup can take over; backups reuse it via `RunDeps.summaries`.
- Round trip: the app sends the newest summary on the version on screen as `ChatRequest.contextSummary`
  (`latestSummary` in `apps/web/src/services/request.ts`). `through` is the SHA-256 of `role\ntext` of the last
  turn it covers; a request whose turns do not include it treats every turn as live. Changing `turnHash` orphans
  every saved summary.
- Client tool follow-ups (`clientResult`) never compact, and the ticket hash includes `contextSummary`
  (`server/src/store/clientTickets.ts`).
- Live config: `inputTokens` is NOT set on the Groq backups (8K tokens/min would compact almost every message). It is
  there for providers where a smaller per-call cap is worth a summary.
- UI: `ContextStep.tsx` ("Summarized N earlier messages", who wrote it, why, the text). Tests: `packages/core/test/compact.test.ts`,
  `apps/web/test/contextSummary.test.tsx`.
