# Research: agent products, free services and what Actopoth takes from them

What ten agent products do today, what Saqr Tech's Wasl already has for reuse (section 1.12), a feature matrix, the
free tiers Actopoth can plan on, and the decisions that follow. Every product claim cites the vendor's own page.
Pages were read on 2026-12-08 and 2026-12-09. **Verified** means the claim was seen on the cited page on those dates; **Unverified** says why not.

Vendors change names, models and plans often (three products below changed brand or retired a mode in 2026).
Re-check a row against its source before relying on it. This page is internal research: product names appear here
for analysis, and public copy never names them (`SAQR_AGENT_INSTRUCTIONS.md` §1.5).

## Contents

1. [Product teardowns](#1-product-teardowns)
2. [Feature matrix](#2-feature-matrix)
3. [The Actopoth core loop](#3-the-actopoth-core-loop)
4. [Free tiers and what they cost later](#4-free-tiers-and-what-they-cost-later)
5. [What this means for Actopoth](#5-what-this-means-for-actopoth)

## 1. Product teardowns

### 1.1 Manus

| Claim | Source | Status |
| --- | --- | --- |
| An agent "with its own computer": a sandbox VM with internet access and a file system; it can install software. It plans, executes and delivers | https://manus.im/docs/introduction/welcome.md | Verified |
| Each task runs in a temporary sandbox that closes after the task (outputs stay in the chat). The separate Cloud Computer is a persistent Ubuntu Linux VM with no graphical interface, set up when a task needs it, for active plans | https://help.manus.im/en/articles/15392111-what-is-the-cloud-computer | Verified |
| Cloud Computer runs Ubuntu 24.04 LTS | https://manus.im/features/cloud-computer | Unverified (search snippet only) |
| **Wide Research**: the main agent splits a job into independent sub-tasks, each on its own agent with a fresh context, run in parallel, then merges the results into a table, report or dataset. Tested up to 250 items; not advised under 10 items or for dependent steps | https://manus.im/docs/features/wide-research.md | Verified |
| Cloud Browser: an isolated browser per user that you can watch; you sign in inside it; CAPTCHAs and 2FA ask you to Take Over | https://manus.im/docs/features/cloud-browser.md | Verified |
| Browser Operator: an extension that works in a tab of your own browser with your logins; each session is authorised; closing the tab stops it; actions are logged | https://manus.im/docs/features/browser-operator.md | Verified |
| Automations: Schedule, Triggered task and Advanced automation (Beta), with a Test run, trigger conditions and an Updates log | https://manus.im/docs/automations.md | Verified |
| Projects: a master instruction and a knowledge base; instruction changes apply from the next message, file changes to new tasks only | https://manus.im/docs/features/projects.md | Verified |
| MCP connectors (OAuth) and custom MCP servers | https://manus.im/docs/integrations/mcp-connectors.md | Verified |
| Slides and websites with hosting and custom domains as deliverables | https://manus.im/docs/llms.txt | Verified (index descriptions only) |
| Free: 300 daily refresh credits, capped at 1,500 a month, usable with the Lite model; Pro $20 for 4,000 monthly credits; failed tasks on Manus's side are refunded | https://help.manus.im/en/articles/11711097-what-are-the-rules-for-credits-consumption-and-how-can-i-obtain-them | Verified |

### 1.2 Claude (claude.ai, Claude Code, Claude Agent SDK)

**claude.ai**

| Claim | Source | Status |
| --- | --- | --- |
| Research is orchestrator and workers: a lead agent plans, saves the plan to memory, spawns 3 to 5 subagents that search in parallel; a citation agent adds citations. Multi-agent runs used about 15 times the tokens of a chat; subagents ran synchronously | https://www.anthropic.com/engineering/multi-agent-research-system | Verified |
| Research is on paid plans only and needs web search on | https://support.claude.com/en/articles/11088861-using-research-on-claude-ai | Verified |
| Projects on all plans (Free: at most 5) | https://support.claude.com/en/articles/9517075-what-are-projects | Verified |
| Memory on by default for individual plans; searching past chats is paid | https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context | Verified |
| Artifacts on all plans, with code execution and file creation on | https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them | Verified |
| File creation (Excel, PowerPoint, Word, PDF) by running code, all plans | https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude | Verified |
| Custom connectors (remote MCP) on all plans; Free is limited to one | https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp | Verified |
| Claude in Chrome: an extension that reads, clicks and navigates; paid plans; can run scheduled tasks | https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome | Verified |
| Skills on all plans, with code execution on | https://support.claude.com/en/articles/12512180-using-skills-in-claude | Verified |
| Scheduled recurring tasks in Cowork, paid plans | https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork | Verified |
| Free plan: a session limit that resets every 5 hours; no fixed message count | https://support.claude.com/en/articles/8114491-getting-started-with-claude | Verified |

**Claude Code**

| Claim | Source | Status |
| --- | --- | --- |
| Subagents: Markdown with YAML frontmatter in `.claude/agents/`; `tools` and `disallowedTools`, `permissionMode`, `model`, `hooks`, `skills`, `isolation: worktree`, `maxTurns`; each has its own context | https://code.claude.com/docs/en/sub-agents | Verified |
| Hooks: five handler types (command, http, mcp_tool, prompt, agent; agent is experimental); events include SessionStart, UserPromptSubmit, PreToolUse, PermissionRequest, PostToolUse, PostToolUseFailure, SubagentStart, SubagentStop, Stop, PreCompact, PostCompact, SessionEnd | https://code.claude.com/docs/en/hooks | Verified |
| A hook's silence is "no decision", not approval; a hook's allow does not pass a deny or ask rule | https://code.claude.com/docs/en/permissions | Verified |
| Rules are evaluated deny, then ask, then allow; the first match wins | https://code.claude.com/docs/en/permissions | Verified |
| Permission modes: default, acceptEdits, plan, auto (a classifier reviews actions), dontAsk, bypassPermissions; deny rules apply in every mode | https://code.claude.com/docs/en/permission-modes | Verified |
| Skills: `SKILL.md`; only the description sits in context until invoked | https://code.claude.com/docs/en/skills | Verified |
| Checkpoints: one per prompt, last 100 kept; `/rewind` restores code, conversation or both, or summarises from a point; files changed only by shell commands are not tracked | https://code.claude.com/docs/en/checkpointing | Verified |
| Background tasks: Ctrl+B moves running commands and agents to the background; `/tasks` lists them | https://code.claude.com/docs/en/interactive-mode | Verified |
| Sandboxing on the open-source sandbox runtime (Seatbelt on macOS, bubblewrap on Linux); writes limited to the working directory; network through a proxy with an allowlist that starts empty; covers shell commands only | https://code.claude.com/docs/en/sandboxing | Verified |
| MCP over stdio, http, sse and ws | https://code.claude.com/docs/en/mcp | Verified |
| Plugins bundle skills, agents, hooks and MCP servers, from marketplaces | https://code.claude.com/docs/en/plugins | Verified |
| Headless mode `claude -p` with JSON or stream-JSON output | https://code.claude.com/docs/en/headless | Verified |
| Cloud sessions keep running when the laptop closes; paid plans | https://code.claude.com/docs/en/claude-code-on-the-web | Verified |
| Scheduled tasks (formerly routines), research preview: on a schedule, API call or GitHub event | https://code.claude.com/docs/en/routines | Verified |
| `CLAUDE.md` memory at managed, user, project and local levels, plus auto memory | https://code.claude.com/docs/en/memory | Verified |

**Claude Agent SDK and API**

| Claim | Source | Status |
| --- | --- | --- |
| The Claude Code SDK is now the Claude Agent SDK (`@anthropic-ai/claude-agent-sdk`, `claude-agent-sdk`) | https://code.claude.com/docs/en/agent-sdk/migration-guide | Verified |
| It provides the agent loop, tools, hooks, subagents, MCP, permissions, sessions, skills and compaction; Anthropic's Commercial Terms apply and a product may not be called "Claude Code" | https://code.claude.com/docs/en/agent-sdk/overview | Verified |
| Computer use is a stable toolset on the newest models | https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool | Verified |
| The memory tool runs client side: the app stores a `/memories` directory and must guard against path traversal | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | Verified |
| Context editing (Beta) clears old tool results and thinking | https://platform.claude.com/docs/en/build-with-claude/context-editing | Verified |
| Code execution: 1,550 free container-hours per organisation per month, then $0.05 per hour (tokens are still paid) | https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool | Verified |
| The open sandbox runtime is Apache-2.0, a research preview, using sandbox-exec on macOS, bubblewrap on Linux and a dedicated user with a filtering platform fence on Windows | https://github.com/anthropics/sandbox-runtime | Verified |

### 1.3 ChatGPT agent, Work and deep research

| Claim | Source | Status |
| --- | --- | --- |
| "ChatGPT agent mode is no longer available"; multi-step tasks go to ChatGPT Work (documents, spreadsheets, presentations, reports, Sites) | https://help.openai.com/en/articles/11752874-chatgpt-agent | Verified |
| At launch (July 2025) the agent had a visual browser, text browser, terminal and connectors on its own virtual computer, asked before consequential actions and used Watch Mode for some; the post is now labelled outdated | https://openai.com/index/introducing-chatgpt-agent/ | Verified |
| Work's cloud browser (paid plans): site access Always ask, Auto approve or Always allow, with per-site overrides; confirming consequential actions is a separate step; a secure sign-in form hides credentials from the model; takeover | https://help.openai.com/articles/20001280 | Verified |
| Scheduled tasks: 3 active on Free, 5 on Plus, up to 15 on Pro; Free runs at most daily; a task pauses when an action needs approval | https://help.openai.com/en/articles/10291617 | Verified |
| Deep research: the plan can be edited before it starts, sites can be limited, connected apps are read only; cited reports | https://help.openai.com/en/articles/10500283-deep-research-faq | Verified |

### 1.4 MiniMax Agent (now MiniMax Code)

| Claim | Source | Status |
| --- | --- | --- |
| agent.minimax.io is now MiniMax Code: Coding and Work modes on desktop, web, CLI and mobile; browser, slides, websites, reports, scheduled tasks (need the desktop app running), local-to-cloud handoff; free credits from a daily login | https://agent.minimax.io/about | Verified |
| In October 2025 the agent had Lightning and Pro modes; M2 coordinated shell, browser, a Python interpreter and MCP tools; M2 weights are open | https://www.minimax.io/news/minimax-m2 | Verified as history; the current product no longer shows the two modes |
| Interleaved thinking: the model reasons between tool calls and the full assistant message must be sent back; OpenAI- and Anthropic-compatible APIs | https://platform.minimax.io/docs/guides/text-m3-function-call | Verified |
| No free API tier is listed | https://platform.minimax.io/docs/pricing/overview | Verified |

### 1.5 DeepSeek

| Claim | Source | Status |
| --- | --- | --- |
| **DeepSeek Harness** (`dsh`) exists: an MIT-licensed agent harness in the deepseek-ai organisation, in developer preview, with a web UI, Python SDK, plugins, file edits, shell commands, delegation, plans and approvals under a permission policy | https://github.com/deepseek-ai/deepseek-harness, https://deepseek-harness.github.io/deepseek-harness/en/guide/quickstart | Verified |
| Tool calls are supported; `strict` mode is Beta | https://api-docs.deepseek.com/guides/tool_calls/ | Verified |
| Tool use in thinking mode since V3.2; `reasoning_content` must be sent back on later requests or the API answers 400 | https://api-docs.deepseek.com/guides/thinking_mode/, https://api-docs.deepseek.com/news/news251201/ | Verified |
| JSON output can return blank content and needs a retry | https://api-docs.deepseek.com/guides/json_mode/ | Verified |
| An Anthropic-compatible endpoint, with an official Claude Code setup | https://api-docs.deepseek.com/guides/anthropic_api/, https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code/ | Verified |
| Server-side web search, URL reading and safety checks as built-in tools (2026-11-13) | https://api-docs.deepseek.com/news/news261113/ | Verified |
| No free API tier is published; off-peak prices are half | https://api-docs.deepseek.com/quick_start/pricing | Verified |

### 1.6 Google Antigravity

| Claim | Source | Status |
| --- | --- | --- |
| Launched 2025-11-18 with an Agent Manager, "mission control for spawning, orchestrating, and observing multiple agents across multiple workspaces in parallel", and an editor view | https://antigravity.google/blog/introducing-google-antigravity | Verified |
| Today's docs describe Projects, each agent in Local or New worktree mode, plus Remote Agents | https://antigravity.google/docs/getting-started | Verified |
| Artifacts: task lists, implementation plans, walkthroughs, screenshots, browser recordings, code diffs, diagrams, interactive HTML | https://antigravity.google/docs/artifacts | Verified |
| Comments on artifacts steer the agent without stopping it; Plan Review Policy is Always Ask or Always Proceed; `/plan` always waits | https://antigravity.google/docs/artifact-review | Verified |
| Terminal policy presets: Request Review (sandboxed commands run, anything outside the sandbox asks), Auto (a model judges risk), Turbo (no limits) | https://antigravity.google/docs/agent-settings | Verified |
| Browser subagent in an isolated tab with Stop and take over; sites approved per domain, localhost per port; uploads always ask; sign-in and payment pages always blocked | https://antigravity.google/docs/browser | Verified |
| A Chrome extension for the browser agent | none | Unverified (today's docs describe a built-in browser or Chrome DevTools MCP) |
| Individuals: $0 a month with a weekly quota; limits scale with agent work, not prompts; bring your own Gemini key from v2.38 | https://antigravity.google/docs/plans, https://antigravity.google/pricing | Verified |

### 1.7 GitHub Copilot

| Claim | Source | Status |
| --- | --- | --- |
| Assign an issue to Copilot: it works the issue and opens a pull request for review (public preview) | https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github | Verified |
| Workflows do not run on Copilot's pushes until a person approves them | same | Verified |
| Environments: cloud sandbox (default), GitHub Actions (59-minute limit) or a remote custom environment; one pull request per task | https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github | Verified |
| `copilot-setup-steps.yml` sets up the Actions environment | https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-environment | Verified |
| A firewall with an allowlist covers processes the agent starts from its shell | https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall | Verified |
| Custom agents as Markdown with frontmatter in `.github/agents`; GitHub and Playwright MCP servers on by default | https://docs.github.com/en/copilot/reference/custom-agents-configuration | Verified |
| Instructions from `.github/copilot-instructions.md`, `AGENTS.md` and `.github/skills/`; code review with effort levels and a cost per review | https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review | Verified |
| Agent mode approvals in VS Code: Manual, Assisted (a model decides) and Allow all; saved once, per session or always | https://code.visualstudio.com/docs/agents/run/approvals.md | Verified |
| Checkpoints revert files and later turns; terminal commands and external changes stay done | https://code.visualstudio.com/docs/copilot/chat/chat-checkpoints | Verified |
| `/plan`: a Review Plan card with Implement, Approve Only, Reject and inline comments | https://code.visualstudio.com/docs/agents/run/planning.md | Verified |
| Billing in AI credits (1 credit = $0.01); Copilot Free has limited agents and an unstated credit allowance | https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing, https://docs.github.com/en/copilot/get-started/plans | Verified |

### 1.8 Cursor (now branded Grok Build)

| Claim | Source | Status |
| --- | --- | --- |
| cursor.com shows "Cursor is now Grok Build"; the pricing page resolves to grok.com | https://cursor.com/pricing | Verified |
| Cloud Agents (formerly Background Agents) in isolated VMs, started from desktop, web, mobile, Slack, GitHub, Linear or the API; environment from setup, a snapshot or `.cursor/environment.json`; not on Free | https://cursor.com/docs/cloud-agent | Verified |
| Cursor 2.0 (2025-10-29): up to 8 agents in parallel on git worktrees or remote machines; browser GA | https://cursor.com/changelog/2-0 | Verified |
| Worktrees: `/best-of-n` runs one task on several models; cleanup does not check git status | https://docs.grok.com/build/agents-window/configuration/worktrees.md | Verified |
| Plan Mode with clarifying questions and an editable plan | https://docs.grok.com/build/agents-window/agent/plan-mode.md | Verified |
| Bugbot reviews pull requests with rules from `.cursor/BUGBOT.md` and learned rules | https://cursor.com/docs/bugbot | Verified |
| Restore Checkpoint reverts files and keeps the messages | https://docs.grok.com/build/agents-window/help/ai-features/agent.md | Verified |
| Memories | none | Unverified (not in today's docs index) |
| Legacy Hobby plan is free with limited agent use, no Cloud Agents or Bugbot | https://docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans.md | Verified |

### 1.9 Devin

| Claim | Source | Status |
| --- | --- | --- |
| Each session has a shell, an IDE and a browser; side chats (`/btw`) answer without editing | https://docs.devin.ai/work-with-devin/devin-session-tools.md | Verified |
| Sessions sleep after 5 idle minutes and use no quota while asleep | https://docs.devin.ai/admin/billing/usage.md | Verified |
| Ask Devin answers with citations; its Plan mode writes a prompt and starts a session | https://docs.devin.ai/work-with-devin/ask-devin.md | Verified |
| Managed Devins: a coordinator starts child sessions, each in its own VM, can cap each child's budget, and is woken when a child finishes or needs input | https://docs.devin.ai/work-with-devin/advanced-capabilities.md | Verified |
| Blueprints build a snapshot; every session boots a fresh copy | https://docs.devin.ai/onboard-devin/environment/blueprints.md | Verified |
| Knowledge is deprecated and Playbooks move to Skills | https://docs.devin.ai/onboard-devin/knowledge-onboarding.md, https://docs.devin.ai/product-guides/creating-playbooks.md | Verified |
| MCP over stdio, SSE and HTTP | https://docs.devin.ai/work-with-devin/mcp.md | Verified |
| Free plan: "Limited Devin usage", DeepWiki and Devin Review | https://docs.devin.ai/admin/billing/self-serve.md | Verified |

### 1.10 OpenHands

| Claim | Source | Status |
| --- | --- | --- |
| The app and the Software Agent SDK are MIT | https://github.com/OpenHands/OpenHands, https://github.com/OpenHands/software-agent-sdk | Verified |
| The SDK: `openhands.sdk`, `openhands.tools`, `openhands.workspace`, `openhands.agent_server`; the same agent runs on a local, Docker or remote workspace | https://docs.openhands.dev/sdk/arch/overview.md | Verified |
| Condenser: past 120 events, keep the first 4, summarise the middle into an event that lists what was forgotten; also on a context-window error | https://docs.openhands.dev/sdk/arch/condenser.md | Verified |
| Skills follow the Agent Skills format in `.agents/skills/`, with keyword and path triggers | https://docs.openhands.dev/overview/skills.md | Verified |
| Browser tools built on browser-use | https://docs.openhands.dev/sdk/guides/agent-browser-use.md | Verified |
| MCP over SSE, streamable HTTP and stdio | https://docs.openhands.dev/overview/model-context-protocol.md | Verified |
| GitHub resolver: label an issue or mention it; it opens a pull request | https://docs.openhands.dev/openhands/usage/cloud/github-installation.md | Verified |
| V1 raised Claude Sonnet 4.5 on SWE-bench Verified from 64.6% (V0) to 72.8% in the paper's Table 4 | https://arxiv.org/html/2511.03690v2 | Verified |

### 1.11 Shared standards

| Standard | Fact | Source | Status |
| --- | --- | --- | --- |
| Agent Skills | An open format: a folder with `SKILL.md` (name and description at least), loaded by progressive disclosure: discovery, activation, execution | https://agentskills.io | Verified |
| MCP TypeScript SDK | v2 implements the 2026-07-28 MCP spec; `@modelcontextprotocol/client`; Apache-2.0 for new contributions, existing code MIT | https://github.com/modelcontextprotocol/typescript-sdk | Verified |
| `AGENTS.md` | Read by Copilot and Cursor (and OpenHands for skills) as project instructions | Copilot code review page and https://docs.grok.com/build/agents-window/rules.md | Verified |

### 1.12 Wasl (Saqr Tech, for reuse)

Read in `SaqrCorp/Wasl` at `main` 9d6f329 on 2026-12-09. Not a competitor: the code Actopoth plans to reuse
(`docs/ARCHITECTURE.md` §5).

| Claim | Source | Status |
| --- | --- | --- |
| An MCP client of its own over Streamable HTTP (spec 2025-11-25): `initialize`, `tools/list`, `tools/call`, session and protocol-version headers; reads capped at 1 MB, 15 s a request, 30 s a call; https and public addresses only; tools only, no resources, prompts, sampling, elicitation or roots | `packages/core/src/mcp/client.ts`, `wire.ts`, `mcp.ts` (`MCP_LIMITS`) | Verified |
| Not the official SDK, because its client pulls in about 300 kB (zod 3 and 4, ajv, an EventSource polyfill) for the four messages Wasl sends | `packages/core/src/mcp/client.ts` header, `docs/CONNECTIONS.md` | Verified |
| OAuth with PKCE S256 through Client ID Metadata Documents or Dynamic Client Registration (RFC 9728, 8414, 7591, 8707, 9207), or a pasted token; tokens sealed per account | `server/src/connections/mcpOAuth.ts`, `mcpAccess.ts`, `vault.ts` | Verified |
| Call access: `run` for a tool marked `readOnlyHint` or a reading tool of a listed no-sign-in server; `allow` once per chat for a reading tool of any other server; `confirm` every time for anything else, run exactly as checked | `packages/core/src/mcp/tools.ts` (`toolAccess`), `server/src/connections/mcpSink.ts` | Verified |
| At most 6 MCP tools offered per message, picked by the words of the last two messages; 10 servers an account, 40 tools a server | `packages/core/src/mcp/tools.ts` (`pickTools`), `mcp.ts` | Verified |
| Helpers (`spawn_agents`): up to 3 read-only sub-agents run at the same time, each with its own tool loop (at most 3 calls), 45 s deadline and token budget (7,000 each, 18,000 together); as many call a model at once as its minute holds at about 3,000 tokens each; the writer reads only their summaries | `packages/core/src/agents.ts` (`AGENT_LIMITS`, `agentsAtOnce`), `router/agents.ts`, `router/agentLoop.ts`, `docs/AGENTS_DESIGN.md` | Verified |
| Helpers are one level deep, not offered to guests, the OpenAI-compatible API, scheduled tasks or the desktop's local mode | `docs/AGENTS_DESIGN.md`, "What is not built" | Verified |
| Parallel tool calls within one model pass are still not built | `docs/HARNESS.md`, "What is left, with costs" | Verified |

## 2. Feature matrix

**Y** documented today, **P** partial, preview or paid only, **N** not offered, **?** not checked or not found.
Each cell traces to the section 1 tables.

| Capability | Manus | Claude | ChatGPT | MiniMax | DeepSeek | Antigravity | Copilot | Cursor | Devin | OpenHands |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Parallel sub-agents | Y (Wide Research) | Y (Research, subagents) | ? | ? | P (Harness delegation) | Y (manager, worktrees) | P (Agent HQ announced) | Y (8, worktrees) | Y (managed Devins) | ? |
| Cloud sandbox VM | Y | P (paid cloud sessions) | P (paid Work) | P (cloud handoff) | N | P (Remote Agents) | Y | P (paid) | Y | P (Cloud) |
| Runs on the user's machine | P (Browser Operator) | Y | N | Y | Y (Harness) | Y | Y | Y | N | Y |
| Browser agent | Y | P (paid extension) | P (paid) | Y | N (server search only) | Y | P (Playwright MCP) | Y | Y | Y |
| Scheduled or triggered tasks | Y | P (paid; preview in Code) | Y (3 on Free) | P (desktop must run) | ? | ? | ? | P (paid) | ? | ? |
| Plan before acting, plan review | ? | Y (plan mode) | Y (deep research plan) | ? | Y (Harness plans) | Y (Always Ask, comments) | Y (`/plan` card) | Y | Y (Ask Devin plan) | ? |
| Checkpoints and undo | ? | Y (100, rewind) | ? | ? | ? | ? | Y (VS Code) | Y (files only) | P (snapshots are environments) | ? |
| Approval levels | P (per session) | Y (6 modes, rules) | Y (site access plus confirm) | ? | Y (permission policy) | Y (3 presets, per domain) | Y (3 levels) | P (hooks, sandboxed terminal) | ? | ? |
| MCP | Y | Y | ? | P (M2, history) | P (ignored on Anthropic endpoint) | P (DevTools MCP) | Y | Y | Y | Y |
| Skills (`SKILL.md`) | ? | Y | ? | ? | ? | ? | Y | ? (rules) | Y | Y |
| Memory | P (Projects) | Y | ? | ? | ? | Y (knowledge items) | P (instruction files) | ? | P (DeepWiki) | P (condenser) |
| Artifacts and deliverables | Y (slides, sites) | Y | Y (docs, sheets, Sites) | Y | ? | Y (plans, walkthroughs, recordings) | P | P | P | ? |
| Git and pull requests | P (GitHub connector) | Y | ? | ? | ? | Y (worktrees) | Y | Y | Y | Y |
| Code review | ? | ? | ? | ? | ? | ? | Y (cost shown) | Y (Bugbot) | Y (Devin Review) | ? |
| Usage shown against limits | Y (credits) | P (5-hour limit) | P | P | N | Y (weekly quota) | Y (credits) | P | P | N |
| Free tier for agent work | Y (300 credits a day) | P (Free chat only) | P (3 tasks) | P (daily login) | N (no free API) | Y ($0 weekly quota) | P (limited) | P (legacy Hobby) | P (limited) | Y (open source) |

What the matrix shows: no single product has every row, and the rows that matter most for trust (plan review,
approval levels, honest undo, a usage meter) are spread across different products. The rows Actopoth can offer for
$0 are the ones that run on the user's machine.

## 3. The Actopoth core loop

Four stages, each borrowed from where it works best, each visible to the user as a card or artifact.

```mermaid
flowchart LR
  A[Ask] --> P[Plan]
  P -->|user approves or comments| X[Act]
  X --> V[Verify]
  V -->|failed or unclear| X
  V -->|passed| D[Deliver]
  D -->|follow-up| P
```

| Stage | What happens | Taken from |
| --- | --- | --- |
| **Plan** | The lead agent writes a plan as an artifact: steps, which steps run as parallel arms, tools each needs, the risk tier of each step, a "done when" check per step, and a budget (tokens, steps, minutes). The user approves, edits or comments; comments change the plan without stopping it. Simple requests skip to Act with a one-line plan | Antigravity artifact review, VS Code `/plan` card, OpenAI deep research plan edit, Claude Code plan mode |
| **Act** | The lead runs steps; independent steps fan out to arms (up to 8), each with a fresh context, its own tool allowlist, its own budget and, for code, its own git worktree. Every tool call passes the policy engine: deny rules first, then the user approves each remaining call, read-only ones included (owner decision, 2026-12-09, `docs/ARCHITECTURE.md` §8); every write is checkpointed | Manus Wide Research, Anthropic Research, Claude Code subagents and permissions, Cursor worktrees, managed Devins |
| **Verify** | A separate check per step against its "done when": run the tests or command, open the produced file, take a browser screenshot, re-search each cited claim. A verdict with no evidence is `unclear`, never `passed` | Wasl's Check this answer (`router/checkAnswer.ts`), Wasl's TWLM-proposes and larger-model-reviews flow (`router/plan.ts`), Antigravity walkthroughs |
| **Deliver** | The deliverables (files, a report, a diff or pull request) and a walkthrough: what was done, the evidence, what was not verified, what it cost, and how to undo it | Antigravity walkthroughs, Manus deliverables, Wasl's output cards |

## 4. Free tiers and what they cost later

The budget is $0 (`.agents/memory/zero-budget.md`). Each row says what is free, the limits, and the price after.

### 4.1 Models

| Provider | Free tier and limits | Price after | Source | Status |
| --- | --- | --- | --- | --- |
| Groq `openai/gpt-oss-120b` | 30 requests/min, 1K/day, 8K tokens/min, 200K tokens/day | $0.33 in, $0.71 out per million tokens | https://console.groq.com/docs/rate-limits, https://console.groq.com/docs/models | Verified |
| Groq `openai/gpt-oss-20b` | same limits | $0.17 in, $0.36 out | same | Verified |
| Groq `qwen/qwen3.8-27b` | same limits | $0.80 in, $4.00 out | same | Verified |
| Groq Llama 3.1 8B, 3.3 70B, Qwen3 32B, Llama 4 Scout, Kimi K2 | Deprecated in 2026; not on the free plan | Enterprise | https://console.groq.com/docs/deprecations | Verified |
| Groq policy | One account per person; multiple accounts to exceed limits are barred | n/a | https://console.groq.com/docs/legal/ai-policy (cited in Wasl's `docs/GROWTH_STUDY.md`) | Unverified today |
| Google Gemini API | Free tier on several Flash and Flash-Lite models; not on Pro or the newest models; Search grounding 500 requests/day free; per-model rates shown only in AI Studio | e.g. 2.5 Flash-Lite $0.10 in, $0.40 out; Tier 1 needs $5 prepaid | https://ai.google.dev/gemini-api/docs/pricing, https://ai.google.dev/gemini-api/docs/rate-limits | Verified (prices); the free rate numbers are Unverified |
| OpenRouter `:free` models | 20 requests/min, 50/day (1,000/day after buying 10 credits, so not $0) | Paid variants at provider rates | https://openrouter.ai/docs/api/reference/limits | Verified |
| Cloudflare Workers AI | 10,000 neurons/day | $0.011 per 1,000 neurons (Workers Paid) | https://developers.cloudflare.com/workers-ai/platform/pricing/ | Verified |
| Kaggle notebooks (Wasl's beta stream; reference only) | About 12 h a session; weekly GPU quota and T4 x2 not readable today. Terms: "your own internal, personal, non-commercial use, and not on behalf of or for the benefit of any third party", so no Saqr Tech jobs (owner, 2026-12-09) | Free; no paid tier for more | https://www.kaggle.com/docs/notebooks, https://www.kaggle.com/terms | Terms Verified 2026-12-09; quota Unverified (bot check) |
| Google Colab free | At most 12 h "depending on availability and your usage patterns"; idle timeouts; usage limits and GPU types vary and are not published. Free runtimes may not use remote control such as SSH, be driven mainly through a web UI that bypasses the notebook, offer web services, or run distributed workers; no several accounts to get around limits. Additional Terms (last modified 2026-08-13): no non-commercial clause; no sharing accounts or reselling access | Colab paid plans (price not checked) | https://research.google.com/colaboratory/faq.html, https://research.google.com/colaboratory/tos_v6.html | Verified 2026-12-09 |
| TPU Research Cloud (TRC) | Free Cloud TPU quota granted to the participant's Google Cloud project for a limited time; "other GCP services are not" free (VMs, Cloud Storage); Compute Engine only, not Vertex; participants are expected to share their TRC-supported research. Quota size and term come with the grant. Saqr Tech's status: not available; the application was sent on 2026-05-24 and has had no reply | Google Cloud list prices for VMs and storage (not checked) | https://sites.research.google/trc/faq/ | Verified 2026-12-09; quota and term Unverified |
| Google Cloud budgets | A budget sends alert emails and does not cap spending. A Pub/Sub notification can trigger a function that turns billing off, which Google says "doesn't guarantee that you won't spend more than your budget" and which stops every service in the project | n/a | https://docs.cloud.google.com/billing/docs/how-to/budgets, https://docs.cloud.google.com/billing/docs/how-to/disable-billing-with-notifications | Verified 2026-12-09 |
| Local TWLM (playground sidecar) or Ollama | Free; the user's own CPU or GPU | Hardware the user owns | `SaqrCorp/twlm-playground` `runtime/` | n/a |
| Not free: DeepSeek API, MiniMax API, Mistral API, Cerebras (30-day $5 trial), GitHub Models (retired 2026-07-30), Claude API tokens | n/a | see each | https://api-docs.deepseek.com/quick_start/pricing, https://platform.minimax.io/docs/pricing/overview, https://docs.mistral.ai/admin/billing-usage/usage-limits, https://inference-docs.cerebras.ai/support/rate-limits, https://docs.github.com/en/github-models, https://platform.claude.com/docs/en/about-claude/pricing | Verified |

**What a free day buys.** An agent step with about 5,000 input tokens and 500 output tokens is about 5,500 tokens. Groq's
free 8K tokens a minute per model allows about one such step a minute per model, and 200K tokens a day allows about
36 steps a day per model. Across the three free Groq models that is about 100 steps a day for one key, a handful of
real tasks. Anthropic measured multi-agent research at about 15 times a chat's tokens (section 1.2). Free parallel
arms are therefore limited to 2 to 4 at once in practice (Wasl's helpers run two at once on one free Groq model for the
same reason, section 1.12), and scale comes from each user bringing their own free keys and local models, never from
pooling accounts.

### 4.2 Sandboxes and compute

| Option | Free tier and limits | Price after | Source | Status |
| --- | --- | --- | --- | --- |
| The user's own machine (Tauri desktop) | Free; isolation through the sandbox runtime | n/a | https://github.com/anthropics/sandbox-runtime (Apache-2.0, research preview) | Verified |
| Pyodide in the browser or Node | Free, MPL-2.0 | n/a | https://github.com/pyodide/pyodide | Verified |
| QuickJS (Wasl's `sandbox/quickjs.ts`) | Free | n/a | Wasl `packages/core/src/sandbox/quickjs.ts` | n/a |
| WebContainers | Free for open source and prototypes; a commercial licence is needed for for-profit production use; price not published | Contact sales | https://webcontainers.io/enterprise, https://stackblitz.com/terms-of-service | Verified (terms); price Unverified |
| Cloudflare Workers | 100,000 requests/day, 10 ms CPU per invocation | $5/month Workers Paid: 10M requests, 30M CPU-ms, then $0.30/M and $0.02/M CPU-ms | https://developers.cloudflare.com/workers/platform/pricing/ | Verified |
| Cloudflare Durable Objects | SQLite-backed objects on Free: 100K requests/day, 13,000 GB-s/day, 5 GB | 1M requests then $0.15/M; $12.50/M GB-s | https://developers.cloudflare.com/workers/platform/pricing/ | Verified |
| Cloudflare Workflows | 3,000 steps/day, 100 concurrent instances, state kept 3 days | 500K steps/month then $0.80 per 100K | https://developers.cloudflare.com/workflows/reference/pricing/ | Verified |
| Cloudflare Cron Triggers | 5 per account | 1,000 on Paid | https://developers.cloudflare.com/workers/platform/limits/ | Verified |
| Cloudflare Browser Run (was Browser Rendering) | 10 browser minutes/day, 3 concurrent | 10 h/month then $0.09/h | https://developers.cloudflare.com/browser-run/pricing/ | Verified |
| Cloudflare Containers and Sandbox SDK | Not on Free | Workers Paid: 25 GiB-h memory, 375 vCPU-min, 200 GB-h disk a month, then per second | https://developers.cloudflare.com/containers/platform/pricing/, https://developers.cloudflare.com/sandbox/ | Verified |
| Cloudflare Agents SDK (MIT) | No price of its own; billed as Workers and Durable Objects | same | https://developers.cloudflare.com/agents/platform/limits/ | Verified |
| Daytona | $200 one-time credit, no card; open-source repository AGPL-3.0 and no longer maintained since June 2026 | vCPU $0.0504/h, memory $0.0162/GiB-h | https://www.daytona.io/pricing, https://github.com/daytonaio/daytona | Verified |
| E2B | Hobby: $100 one-time credit, 1-hour sessions, 10 concurrent | Pro $150/month plus usage | https://e2b.dev/pricing | Verified |

### 4.3 Tooling and distribution

| Item | Free tier | Price after | Source | Status |
| --- | --- | --- | --- | --- |
| Tauri v2 | MIT or Apache-2.0 | n/a | https://github.com/tauri-apps/tauri | Verified |
| Playwright | Apache-2.0 | n/a | https://github.com/microsoft/playwright | Verified |
| browser-use | MIT | n/a | https://github.com/browser-use/browser-use | Verified |
| MCP TypeScript SDK (fallback; the plan reuses Wasl's own client, section 1.12) | Apache-2.0 and MIT | n/a | https://github.com/modelcontextprotocol/typescript-sdk | Verified |
| Blacksmith CI runners | 3,000 free minutes a month | Ubuntu x64 from $0.004/min | https://www.blacksmith.sh/pricing | Verified |
| GitHub Actions on private repositories (GitHub Free) | $12 a month of included compute (about 2,000 standard Linux minutes) | $0.006/min standard Linux | https://docs.github.com/en/billing/concepts/product-billing/github-actions | Verified |
| Apple Developer Program (macOS signing and notarisation) | None | $99 a year | https://developer.apple.com/programs/enroll/ | Verified |
| Windows code signing | None found free | Not checked | none | Unverified |

## 5. What this means for Actopoth

1. **The free compute is the user's machine.** Every cloud sandbox above is either paid (Containers), a one-time
   credit (Daytona, E2B) or a few minutes a day (Browser Run). An agent that edits files, runs commands, drives a
   browser and uses git for $0 has to run on the user's computer. This is why the recommendation is a desktop app
   (`docs/ARCHITECTURE.md`, section 2).
2. **The free models are thin and must be shared out carefully.** About 100 agent steps a day per Groq key. The
   harness's token buckets (`Governor`), circuits and per-task budgets from Wasl are what make that usable, and the
   router has to spread arms across providers. Users bring their own keys (BYOK); Saqr Tech does not pool accounts.
3. **Trust features are the gap.** Plan review, approval tiers, honest undo and a usage meter are spread across
   products. Actopoth puts all four in the core loop from v0.1, and is stricter than every product above: every
   action asks before it runs (owner decision, 2026-12-09).
4. **Reuse Saqr Tech's own code first, then open, permissive pieces.** Wasl's MCP client and its parallel helpers
   (section 1.12) cover remote MCP servers and read-only fan-out already. Beyond them: sandbox runtime (Apache-2.0),
   Playwright (Apache-2.0), Agent Skills format (open), Pyodide (MPL-2.0), and the MCP SDK (Apache-2.0 and MIT) only
   if resources or prompts are needed. Avoid WebContainers in production without a licence, and Daytona's frozen AGPL
   code.
5. **Company jobs run on Colab and TRC, never Kaggle.** Kaggle's terms are personal and non-commercial, so Kaggle is
   reference only (owner, 2026-12-09). Colab's Additional Terms have no non-commercial clause, but its free runtimes
   must stay interactive notebooks in one person's own account. TRC's TPUs are free and the machines around them are
   not, so a billing guard comes before any VM (`docs/ARCHITECTURE.md` §21.9). TRC is not available (application
   sent 2026-05-24, no reply), so free Colab is the only cloud compute until a grant arrives. No notebook serves models to other
   people: a user may run Wasl's notebook on their own account for their own use only (Wasl's
   `docs/BUSINESS_PLAN.md`, Risks).
