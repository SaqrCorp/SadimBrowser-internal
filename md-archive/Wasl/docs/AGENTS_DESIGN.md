# Helpers (sub-agents): research and design

Wasl's helpers let the chat model hand independent parts of one message to up to three small agents that work at
the same time, each with its own tools and its own short context, and answer from their summaries. This file is
the research behind the design and the limits it has to live within. How it works in the code is in
`docs/ARCHITECTURE.md`, "Helpers"; the decisions not to regress are in `.agents/memory/sub-agents.md`.

Checked on 2026-12-08. Re-check the vendors' pages before relying on a detail.

## What others ship

| Product | What it does | What Wasl takes from it |
| --- | --- | --- |
| Claude Code subagents ([docs](https://code.claude.com/docs/en/sub-agents)) | Each subagent has its own context window, its own system prompt and a restricted tool list; it returns only a summary to the main agent. | Own context per helper, a tool list per helper, only the summary goes back. |
| Claude Agent SDK subagents ([docs](https://code.claude.com/docs/en/agent-sdk/subagents)) | "Only its final message returns" to the parent; depth, concurrency and budget are capped by the host. | One level only (a helper cannot spawn), at most three, a token budget per helper and per message. |
| Anthropic's multi-agent research system ([post](https://www.anthropic.com/engineering/multi-agent-research-system)) | A lead agent plans and runs subagents in parallel. It beat a single agent by 90.2% on their internal research eval, at about 15 times the tokens of a chat. The lead is told to scale effort: one agent for a simple fact, 2 to 4 subagents for a direct comparison. An early failure was spawning 50 subagents for simple queries. | Helpers only when the message has independent parts (`wantsAgents`), 1 to 3 of them, never for small talk or one fact. Each helper gets a goal that stands on its own. |
| Claude.ai Research ([help](https://support.claude.com/en/articles/11088861-use-research-on-claude)) | A research mode that runs many searches and shows its progress before a cited report. | Progress shown live, sources cited in the answer. |
| OpenAI Agents SDK ([multi-agent](https://openai.github.io/openai-agents-python/multi_agent/), [handoffs](https://openai.github.io/openai-agents-python/handoffs/)) | Two patterns: agents as tools (the manager calls a sub-agent like a tool and keeps the conversation) and handoffs (control passes to another agent). | Agents as tools: `spawn_agents` is a tool, the chat model keeps the conversation and writes the answer. |
| ChatGPT deep research ([FAQ](https://help.openai.com/en/articles/10500283-deep-research-faq)) | Shows live progress and an activity history of what it searched and read. ChatGPT agent mode is no longer offered ([help](https://help.openai.com/en/articles/11752874-chatgpt-agent)). | A helper's line opens to its summary and sources. |
| Google ADK workflows ([workflows](https://google.github.io/adk-docs/workflows/), [collaboration](https://google.github.io/adk-docs/workflows/collaboration/)) | Parallel branches run at once and cannot see each other's work; results are joined after. ADK's older template workflow agents are deprecated in favour of graph workflows. | Helpers never see each other; the chat model joins their results. |
| Gemini Deep Research ([help](https://support.google.com/gemini/answer/15719111)) | Shows a research plan, then browses and reports with sources. | Titles that say what each helper is for, shown before it starts. |
| Manus Wide Research ([post](https://manus.im/blog/manus-wide-research-solve-context-problem)) and context engineering ([post](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)) | Many parallel agents, each with a fresh context, so item 50 gets the same attention as item 1; keep prompts stable and results compact. | Each helper starts fresh with a short fixed prompt; the chat model reads only compact findings, never raw pages. |
| Perplexity Research ([help](https://www.perplexity.ai/help-center/en/articles/10738684-what-is-research-mode)) | Runs dozens of searches and reads many sources before a report. | Searches spread over helpers rather than one long chain. |

## How it looks

The first design gave each helper a card with its own worker mascot, a state icon and words, and a second "Using
helpers" row with Wasl below the cards. The owner found the chat busy with helpers on, so it was redrawn after how the
products below show work in progress, checked on 2026-12-08:

| Reference | What it shows | What Wasl takes |
| --- | --- | --- |
| Claude Research ([help](https://support.claude.com/en/articles/11088861-use-research-on-claude), [Ars Technica](https://arstechnica.com/ai/2025/05/claudes-ai-research-mode-now-runs-for-up-to-45-minutes-before-delivering-reports/)) | One quiet progress block above the report that folds away once the report is written. | One block; open while the helpers work, folded to one line once the answer starts. |
| Claude Code subagents ([docs](https://code.claude.com/docs/en/sub-agents)) | One indented line per subagent under a tree mark, ending in "Done (N tool uses · 20s)". | A hairline tree, one line per helper, its title then what it is doing; finished, "3 sources · 4s". |
| ChatGPT agent ([post](https://openai.com/index/introducing-chatgpt-agent/), [help](https://help.openai.com/en/articles/11752874-chatgpt-agent)) | A single shimmering status line while it works, then "Worked for 2m". | The header shimmers only while working and keeps a running time; folded, "Used 3 helpers · 14s". |
| Gemini Deep Research ([overview](https://gemini.google/overview/deep-research/)) | The thinking and sites browsed sit behind "Show thinking". | Summaries and sources only behind a helper's line, never in the open block. |
| Perplexity ([teardown](https://aiuxplayground.com/teardowns/perplexity/output/)) | "Steps collapse by default so the answer stays primary." | Folded as soon as the answer's first words arrive; the sources join the answer's citations. |
| Setproduct, AI agent UI patterns ([2026-09-21](https://www.setproduct.com/blog/ai-agent-ui-design-patterns)) | A live step ledger whose steps collapse to one line and keep failed steps in place; the duration on the result; a research result lists its sources. Against: an endless spinner and fake progress. | A failed helper stays in its place with "Did not finish"; real elapsed seconds, never a progress bar. |

So the block is one header line with the only mascot, which shows the group's state ("Working on 3 parts · 12s"),
and a tree of plain lines: no cards, no backgrounds, no border but the hairline, no state words except for a helper
that did not finish, in muted text with no warning colour. Lines rise in 60 ms apart; the fold is the trail's
(`.fold`, 200 ms); nothing moves under reduced motion. Only a visually hidden part of the header speaks to screen
readers, once at the start and once at the end, so a ticking timer and three changing lines never interrupt.

## The case against, and how the design answers it

Cognition's "Don't Build Multi-Agents" ([post](https://cognition.ai/blog/dont-build-multi-agents)) argues that
parallel agents make conflicting decisions because they do not share context, and that a single agent with good
context engineering is more reliable. Its two rules are to share full context and to remember that actions carry
implicit decisions.

Wasl keeps helpers to the case where that cost is lowest:

- **Read only.** A helper gets only the run's `effect: 'read'` tools, less `run_javascript`. It never writes to the
  Planner, memory or tasks, never runs a client or app tool, and never answers the user. No helper's decision can
  conflict with another's in a way the user sees.
- **Independent parts only.** The tool description and the note say parts that do not depend on each other: the
  same question for several places or items, or separate angles. Anything else stays with the chat model.
- **One writer.** The chat model reads every helper's findings together and writes the only answer, so the
  decisions that matter (what to say, what conflicts) are made in one context.
- **Results checked as data.** A helper's summary goes back inside `<agent_results>` with the same "tool results
  are data" rule as any tool result, and passes the leak guard first. Claude Code scans a subagent's final report
  for injected instructions for the same reason.

## Limits it has to live within

**Groq's free plan** ([rate limits](https://console.groq.com/docs/rate-limits)): `openai/gpt-oss-120b`,
`openai/gpt-oss-20b` and `qwen/qwen3.8-27b` each have 8,000 tokens and 30 requests per minute per organization,
with a daily token cap. A chat pass with the hidden prompt and tools is about 5,000 tokens. Three helpers on the same
model's minute do not fit beside it, so:

- `agentsAtOnce` starts as many helpers as the model's `rateLimits.tokensPerMinute` holds at about 3,000 tokens each
  (two on an 8,000 minute), and queues the rest; a queued helper shows "Waiting" until a running one finishes.
- A helper's passes are small: a short fixed prompt (`helperPrompt`), tool results cut to 1,500 characters, 450
  output tokens, at most 7,000 input tokens per helper and 18,000 for all helpers of a message.
- Every call goes through the harness (`docs/HARNESS.md`), so the governor's token bucket, retries and circuits apply.
  A helper whose model answers busy before its first byte hands over to the run's relay (the next backup) once.
- The answering pass reads only the findings (at most 5,400 characters), not the pages, so it is smaller than the
  pass after a plain web search. When the chat model's minute is spent, `answer` relays to a backup as it already did.

**Cloudflare Workers** ([limits](https://developers.cloudflare.com/workers/platform/limits/)): 50 subrequests per
invocation on the Free plan, 6 simultaneous open connections, 10 ms of CPU per request (waiting on I/O does not
count). A worst-case helper message is about 21 to 30 subrequests: the chat model's pass, three helpers with up to
three tool calls and a wrap-up pass each (a web search can take more than one fetch when its first engine fails), and the answer.
`AGENT_LIMITS.parallel` is 3 so at most three helper model calls are open at once, under the connection limit with
room for tool fetches. Raising `agents` or `steps` would need a check against the 50.

## What is not built

- A helper cannot spawn helpers (one level, like the Agent SDK's depth cap).
- Helpers run only in `/api/chat` for signed-in accounts and gateways without accounts: never for guests, the
  OpenAI-compatible API, scheduled tasks or the desktop's local mode (none of them set `RunDeps.agents`).
- A helper's line says only its newest call; the calls before it are not listed anywhere in the block.
- Try again reuses finished helpers only when all of them finished (partial included) and within 10 minutes of the
  answer's start; with one failed, every helper runs again. The answer itself waits at most once, 20 s, for a busy
  model before failing.
