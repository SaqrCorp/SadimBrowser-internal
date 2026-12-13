---
name: Helpers read, the chat model answers
description: spawn_agents hands independent parts of one message to at most three read-only helpers; only their short findings reach the answering model.
---
Rule: helpers (`spawn_agents`, `packages/core/src/agents.ts`, `router/agents.ts`, `router/agentLoop.ts`) get only
`helperTools` (the run's `effect: 'read'` tools less `AGENT_DENIED_TOOLS`), never spawn helpers, never answer the
user, and hand back a summary of five lines at most with their sources. The chat model reads one `<agent_results>`
block (`AGENT_LIMITS.resultsChars`), never a helper's pages, and writes the only answer. Every string a helper card
shows passes the leak guard. Offer the tool only with `RunDeps.agents`, a lookup tool, a self-calling model, room for
it (`helpersFit`: the smaller of the context window and `inputCap` at least `AGENT_LIMITS.minInputTokens`, 20,000)
and `wantsAgents`; a busy helper relays only to a model that fits too. Tests never set `RunDeps.agents`, so other
prompts stay byte for byte the same; the helpers' tests use a 32K window.

Why the floor (2026-12-09, the owner's call): on Groq's free tier a call carries about 5,952 tokens, so the prompt,
the schemas and the helpers' findings left the chat no history and the answer relayed or waited.

Why (2026-12-08, the owner's request): parallel lookups in their own small contexts keep the answering pass small on
Groq's 8,000-token minute, as Anthropic's research system and Manus's Wide Research do. Read-only helpers and one
writer answer Cognition's case against multi-agents (parallel agents making conflicting decisions). Research and
citations: `docs/AGENTS_DESIGN.md`.

How to apply: keep `AGENT_LIMITS.parallel` at 3 or below (Workers' 6 open connections) and check a worst-case message
against Workers' 50 subrequests before raising `agents` or `steps`. Helpers start as many at once as the model's
minute holds (`agentsAtOnce`) and queue the rest; keep that rather than firing all three. Name the title language
outright in `agentsNote`: asked for "the user's language", gpt-oss-20b wrote Arabic titles for English messages. A
helper's wrap-up pass sometimes repeats its query or writes a call; `pass` and `runHelper` drop those for what it
found. The worker mascot (`WaslWorker.tsx`) is Wasl's own bubble and eyes in a hard hat, drawn once per block in its
header and only while the helpers work.

Redesign (2026-12-08, the owner found the cards busy): the block is the trail's style, not cards. One mascot, one
header ("Working on 3 parts · 12s", then folded to "Used 3 helpers · 14s · 9 sources" once the answer starts), a line
per helper with what it does now, a summary only when a finished line is opened, state words only for a helper that
did not finish, and the status row under the answer hidden while helpers run. Do not bring back per-helper mascots,
state icons or a second "Using helpers" row (`docs/AGENTS_DESIGN.md`, "How it looks").

After review (2026-12-08): a helper's prompt quotes the user's message (`helperMessages`) and tells it to keep the
user's names and do only its part, with the goal alone as its turn: the chat model once split "جدة" into "Algiers",
and helpers given the whole message in their turn looked up the other cities too. Even with the message moved to the
system prompt, a live Arabic run had two helpers look up each other's city, so the turn now ends with
`ONLY_YOUR_PART`. A live tool gives its credits on its card, which a helper drops, so `helperSources` turns them into
sources; without that the folded line and the answer's [n] had nothing to count. The answer after helpers is `patient` (one
wait for the soonest retry-after, at most `AGENT_LIMITS.answerWaitMs`), and Try again sends finished helpers back
(`agentResults`, `agentReuseOf`, `reuseAgents`) so a busy answer never costs the lookups twice. Keep reuse to fresh
results (`freshReuse`, 10 minutes) on a message that still gets helpers, and pass every reused string through the
leak guard: they come from the client.
