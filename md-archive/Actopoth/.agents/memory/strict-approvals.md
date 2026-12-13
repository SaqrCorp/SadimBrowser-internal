---
name: Strict approvals
description: Every Actopoth action asks the user before it runs, read-only ones included; risk tiers only shape the card.
---
Rule: every tool call an Actopoth agent or arm makes (reading a file, a search, a page read, a command, an edit, a
browser step, an MCP call, a git command) waits for the user to approve it on its own card. Nothing runs on its own:
no auto-run tier, no "Accept changes" or "Unattended" mode, no "Allow for this run", no remembered or batch approval,
no allow rules in the policy. Deny rules may still block an action before it reaches the user. Risk tiers (R0 Read,
R1 Change reversible, R2 Reach out, R3 Consequential) decide how the card reads (scope, undo line, wording), never
whether it appears. Model calls are not actions: they go to the provider the user chose.

Why: the owner decided on 2026-12-09 to keep Saqr Tech's rule in `SAQR_AGENT_INSTRUCTIONS.md` §4.2 ("Never
auto-execute tool calls emitted by a language model") with no exception. An earlier plan proposed running read-only
actions on their own and reversible changes in an opt-in mode; that was rejected.

How to apply: when reusing Wasl code, add the approval pause where Wasl runs tools at once (its `spawn_agents` helpers
in `router/agentLoop.ts`, `toolAccess` results `run` and `allow` in `mcp/tools.ts`, link prefetch). Schedules prepare a
run and notify; they never act unattended. One approved long-running command (a training run, a sweep script, a TRC
step) is one action (owner, 2026-12-09): its card shows the full scope and it runs to its end; a retry, a resume or any
change asks again (`docs/ARCHITECTURE.md` §21.2). Make the cards fast to answer (a queue across arms, keyboard between
cards, Enter never approves) instead of skipping them. Any change to this needs a new owner decision and a change to
§4.2.
