# Audit for logic and maturity, 2026-12-07

A full-stack audit (streaming and state, storage and sync, routing and operations) followed by a comparison with
frontier chat apps (`docs/FRONTIER_GAP.md`). This note covers the decisions that are easy to undo by accident.

## Fixed, and how not to regress it

- **Refund what no model answered.** `refundUnanswered` (`server/src/routes/chatOutcome.ts`) wraps the event stream in
  `/api/chat` and gives the message back when the first non-quiet event is an error in `REFUNDED`:
  `model_offline`, `model_busy`, `model_unreachable`, `model_error`, `too_long`, `vision_unsupported`,
  `unknown_model`, `bad_request`.
  - `withheld`, `moderated` and `aborted` stay charged. Those are the user's doing, or the safety check working.
  - Accounts use `refundMessage` (`store/usage.ts`). Guests use `release` (`auth/rateLimit.ts`), which only takes
    off a counter inside the window it was charged in.
  - A redeemed client-tool ticket is never refunded, because nothing was charged.
  - A run where any model call reported use (a `usage` event with tokens: an image read, a summary, TWLM) is never
    refunded: those calls are paid, and a refund let a client repeat them for free.
- **One `chat_run` line per answer.** It records the model, the backup, the error code and the duration, and never
  any text (`logOutcome`). Keep it below the refund wrapper, so it also sees refunded runs.
- **Tasks go through `runGuarded`.** `tasks/runner.ts` called `runChat` directly, which skipped the backups and
  the safety check, so every task failed between notebook runs. Every failed attempt is refunded.
- **The unverified prune keeps paying accounts.** `staleUnverified` must keep an account that has subscriptions,
  checkouts, API keys, tasks, push subscriptions or shared feedback, in addition to chats, settings, shares and
  TOTP. Add any new per-account table to that list.
- **A 409 save rebases instead of reloading.** On a conflict `useChats` takes the stored copy and puts this device's
  messages back beside it as versions (`rebaseChat`). Before, the question just sent and the answer streaming to it
  were lost. A queued save writes the latest copy, never the one captured when it was queued.
- **Import skips a chat the server refuses on its own** (400, or 413 other than `storage_full`). A full account
  still stops the import. Export uses `Promise.allSettled` and says how many chats it missed
  (`settings.exportMissed`).
- **`useConversation` follows the active path.** Python files come from `activePath`, and the first title counts
  the path, not every version. A throw after the answer finished keeps the answer (`afterThrow` in
  `services/stream.ts`).
- **The draft is cleared when a message is sent**, so the text does not come back after a reload.
- **A temporary chat left mid-answer is discarded** once its answer ends (`Shell`, `leftTemporary`).
- **The suggest counter is deleted with the account** (`suggestUserKey` in `userCounterKeys`).
- **Errors inside a model's stream.** An `{"error": ...}` chunk in an OpenAI-style stream now throws
  `model_error` (`providers/openai.ts`) after the text read before it. Before, it ended the answer quietly as if it
  were complete, and a failure before the first word never reached a backup.
- **`/api/v1` never reports a broken-off answer as complete.** The non-streamed answer gets the error status, and
  the stream sends the error chunk with no `stop`. A withheld or moderated stream ends with `content_filter`.
- **Auto and images.** When images need vision, the preferred model must have `vision` too (`autoModel`).
- **Nested dialogs.** React passes a `<dialog>`'s `close` and `cancel` events up its component tree, so confirming
  a dialog inside Settings also closed Settings. `Dialog` now acts only on events whose target is itself.

## Added for frontier parity

- "Keep chat" in a temporary chat's header (`useChatActions.keep`), not offered while an answer streams, because
  the stream's own writes carry `temporary: true`.
- `DELETE /api/shares` and "Delete all links" in Settings, Data (shown with two or more links, after a confirm).

## Found and not fixed (next)

- Ollama config cached forever.
- `PATCH` (rename, pin, archive) does not bump `updatedAt`, so a stale full save can overwrite it.
- Overlapping settings PUTs conflict with each other.
- A lost save response leaves a stale version.
- Guest import can lose a project.
- `noOtherOnline` treats models that are not on a notebook as online.
- Offline detection uses only `navigator.onLine`.
- Suggestions: the title can shift, and Groq is not marked busy after a 429.
- A deleted chat comes back from a stale save on another device (no tombstones).
- D1 Free's per-invocation query budget for 2,000-message saves.
- `listChats` does not validate rows.
- A task that misses the budget skips that occurrence.
- The busy retry is not applied to client-tool follow-ups.
