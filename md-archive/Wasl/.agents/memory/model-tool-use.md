---
name: Chat models call tools themselves, and are told how
description: Why the system prompt spells out when and how to call tools, and the native-pass rules that make Qwen's calls land.
---
Rule: when no TWLM tool caller is configured, the chat model calls tools through function calling, and the
"# Tools" section of the system prompt (`OWN_TOOLS` in `systemPrompt.ts`) must say so: calling is the model's job,
when to call and when not to, the call is the whole reply with no text before it, and how to use and cite
results. Every tool line and schema description says when to use it. Keep the TWLM wording (`PLANNED_TOOLS`) only
for `routing.toolCaller`. In `plan.ts`, the first 120 characters are held so a "Let me search" preamble cannot
cost the call, and `<tool_call>` text is parsed as a call. `run.ts` lets the model chain up to 3 server calls.

Why: in December 2026 the owner saw Qwen2.5 14B never search or use tools. The prompt told it "Wasl may run one
tool for the message", so it treated tools as someone else's job, and a call after a shown preamble was dropped.

How to apply: when adding a tool, add its "when to use" line in `toolLines` and a schema description that says
when to call it; never tell a self-calling model that Wasl decides.

Update (2026-12-05): Qwen also writes `<tool_call>` blocks after an intro and promises "let me search again"
without calling. `router/callText.ts` filters such blocks from every pass (native passes run them, the final
answer drops them), a call after shown text now runs, and the last pass is told no more tools can run. Free
search drops results that mention no query word and asks Bing News RSS first for news queries. The prompt's
"# Doing the task" section makes the model write the finished piece (a document, not an outline).
