# Architecture (proposed)

How Actopoth is planned to work, and which parts of Wasl and TWLM Playground it reuses, by module name. Nothing here
is built yet. Paths starting `Wasl:` are in `SaqrCorp/Wasl`; paths starting `Playground:` are in
`SaqrCorp/twlm-playground`. Product research and free-tier sources are in `docs/RESEARCH.md`. Items marked
`[CONFIRM]` need the owner's decision.

## Contents

1. [Summary](#1-summary)
2. [Platform: desktop](#2-platform-desktop)
3. [Components](#3-components)
4. [Repository layout](#4-repository-layout)
5. [What to extract from Wasl, what to copy](#5-what-to-extract-from-wasl-what-to-copy)
6. [The run: plan, act, verify, deliver](#6-the-run-plan-act-verify-deliver)
7. [Arms: parallel sub-agents](#7-arms-parallel-sub-agents)
8. [Policy, approvals and risk tiers](#8-policy-approvals-and-risk-tiers)
9. [Sandbox](#9-sandbox)
10. [Browser agent and computer use](#10-browser-agent-and-computer-use)
11. [Long-running and scheduled tasks](#11-long-running-and-scheduled-tasks)
12. [Checkpoints and undo](#12-checkpoints-and-undo)
13. [MCP and skills](#13-mcp-and-skills)
14. [Memory](#14-memory)
15. [Artifacts and deliverables](#15-artifacts-and-deliverables)
16. [Git and code review](#16-git-and-code-review)
17. [Cost and token budgets](#17-cost-and-token-budgets)
18. [Model routing](#18-model-routing)
19. [Storage, privacy and security boundaries](#19-storage-privacy-and-security-boundaries)
20. [Gaps: what neither Wasl nor the playground has](#20-gaps-what-neither-wasl-nor-the-playground-has)
21. [Workflow engine for Saqr Tech's own work](#21-workflow-engine-for-saqr-techs-own-work)

## 1. Summary

Actopoth is planned as a Tauri v2 desktop app. A React renderer (Wasl's design system) shows the run; a Node
sidecar on loopback runs the agent loop and its tools on the user's machine; an optional Python sidecar (the
playground's) serves local TWLM models. Model calls go through Wasl's harness (retries, circuits, token buckets, task
budgets, cost records), extracted into a shared package, as are Wasl's MCP client and its parallel helpers
(`spawn_agents`), which become the starting point for MCP and arms. Every tool call passes one policy engine with
four risk tiers, and every write to the workspace is checkpointed so it can be undone. The same engine runs Saqr
Tech's own long jobs (data cleaning, tokenizer training, evaluation sweeps, notebook runs) from a queue, with
resumable steps, a run history and a free-tier quota ledger (section 21). It shares code with Wasl and is its own
product (`docs/DESIGN.md` §1).

## 2. Platform: desktop

**Recommendation: desktop (Tauri v2) for every milestone up to v1.0. Keep the renderer web-capable, but ship no
hosted web agent until there is money for sandboxes.** `[CONFIRM]` Assumed, not confirmed: the owner kept this
recommendation on 2026-12-09 without deciding it separately.

| Question | Desktop | Web |
| --- | --- | --- |
| Where do commands, files, git and the browser run for $0? | The user's machine | A paid container, or a one-time credit (`docs/RESEARCH.md` §4.2) |
| Local models (TWLM, Ollama) | Yes, the playground's sidecar | No |
| Private by default (`brand/SAQR_TECH.md` §3) | Files never leave the device unless a tool sends them | Files go to a server |
| Model keys | The user's own, in the OS keychain | Held by Saqr Tech, pooled, against Groq's policy |
| Proven in Saqr Tech code | Playground: Tauri v2, sidecar, loopback, per-launch token; Wasl: Tauri shell | Wasl: Workers, D1 |
| Weakness | Installers, updates and signing (macOS signing is $99 a year) | Runs anywhere with no install |

A web build can come later as a run viewer and for light research runs on Workers Free (section 11). Both use the
same renderer and `@actopoth/core`.

## 3. Components

```mermaid
flowchart TB
  subgraph Desktop["Actopoth desktop (Tauri v2)"]
    R["Renderer: React 19, Vite<br/>run view, plan, arms, approvals, artifacts"]
    H["Rust host<br/>windows, keychain, sidecar supervision, file dialogs"]
    A["Agent sidecar: Node 24, loopback<br/>orchestrator, arms, policy, tools, checkpoints, SQLite"]
    T["TWLM sidecar: Python, loopback<br/>Playground runtime/"]
  end
  R -- "Tauri commands and channels" --> H
  H -- "spawns, per-launch token" --> A
  H -- "spawns, per-launch token" --> T
  A -- "HTTPS through the harness" --> M["Model providers<br/>Groq, Gemini, OpenRouter free, Workers AI"]
  A -- "loopback" --> T
  A -- "loopback" --> O["Ollama (optional)"]
  A -- "sandboxed processes" --> S["Shell, git, Playwright browser, MCP servers"]
  A -. "optional, Workers Free" .-> G["Actopoth gateway<br/>notebook hub, cloud schedules later"]
  N["The person's own notebook, personal use<br/>Wasl notebooks/wasl_relay.py"] -. "dials out" .-> G
  A -. "gcloud, after the billing guard" .-> P["TPU Research Cloud<br/>TPU VMs for Saqr Tech's jobs"]
```

| Part | Owns | Never does |
| --- | --- | --- |
| Renderer | Drawing the run, collecting approvals and comments, i18n | Touches files, processes or keys (Playground rule: "The renderer has no filesystem, shell or Python access") |
| Rust host | Windows, the OS keychain, file and folder pickers, starting and stopping sidecars, updates | Runs the agent loop |
| Agent sidecar | The loop, tools, policy, checkpoints, the local database | Listens beyond `127.0.0.1`; accepts a call without the per-launch token |
| TWLM sidecar | Local inference for TWLM models | Anything else (Playground `runtime/inference_server.py` as is) |
| Gateway (optional) | The notebook hub and, later, cloud schedules | Holds user files |

Why a Node sidecar and not the renderer: Playwright, the MCP TypeScript SDK, the sandbox runtime and `git` all need
a process with OS access, and the Playground's rule keeps that out of the renderer. Wasl's core is runtime-neutral
TypeScript, so it runs in Node unchanged. The sidecar is built into a single binary and shipped as a Tauri sidecar
the way the playground ships `twlm-inference` (`Playground: src-tauri/tauri.bundle.conf.json`). How to build the
single binary (Node single-executable or another packer) is decided in v0.1 and recorded in `docs/DEPENDENCIES.md`.

## 4. Repository layout

Proposed, following Wasl's npm workspaces (`npm@11`, Node 24) and `SAQR_AGENT_INSTRUCTIONS.md` §3.

| Path | Contents |
| --- | --- |
| `packages/core` (`@actopoth/core`) | Wire contracts (zod): run, plan, step, arm, tool call, approval, artifact, checkpoint, event; the orchestrator; the policy engine; budgets. Runtime-neutral |
| `apps/desktop/src` | Renderer: `app/` shell, `features/*` (run, plan, arms, approvals, artifacts, checkpoints, settings), `services/`, `i18n/` (`en.ts`, `ar.ts`) |
| `apps/desktop/src-tauri` | Rust host: commands, keychain, sidecar supervision, capabilities |
| `sidecars/agent` | Node sidecar: HTTP and WebSocket on loopback, tools, sandbox, browser, MCP client (`@saqr/mcp` plus stdio), checkpoints, SQLite |
| `sidecars/twlm` | The playground's Python runtime, vendored or as a git submodule `[CONFIRM]` |
| `gateway` | Optional Hono Worker: notebook hub (later) |
| `vendor/saqr` | Shared modules copied from Wasl at a pinned commit (section 5) |
| `scripts/sync-shared.mjs` | Copies `vendor/saqr` from a pinned Wasl commit and fails on drift, like Wasl's `scripts/sync-icons.mjs` |

## 5. What to extract from Wasl, what to copy

`@wasl/core` is workspace-only and unpublished: `private: true`, `exports` pointing at `./src/index.ts`, no build
step (Wasl `packages/core/package.json`). Sharing it needs a mechanism.

**Decided (owner, 2026-12-09): a vendored copy at a pinned commit.** Move the generic modules into their own
workspace packages inside Wasl, with no imports from Wasl-specific files, and copy them into Actopoth's `vendor/saqr`
at a pinned Wasl commit with `scripts/sync-shared.mjs` (the pattern Wasl already uses for Saqr Icons). Publish a real
package only when a third product needs it. A git dependency and GitHub Packages were not chosen
(`.agents/memory/vendored-shared-code.md`).

### 5.1 Extract into shared packages (one source, kept in sync)

| Proposed package | Wasl modules | Why shared |
| --- | --- | --- |
| `@saqr/harness` | `Wasl: packages/core/src/providers/` `http.ts` (`ModelCall`, `ModelError`, `Target`, `Usage`), `openai.ts` (`chatOnce`, `streamChat`), `sse.ts`, `think.ts` (`ThinkSplitter`), `rateLimits.ts` (`readRateLimits`, `backoffMs`), `circuit.ts` (`Circuit`), `governor.ts` (`Governor`), `harness.ts` (`Harness`, `forRequest`, `CallRecord`); `router/tokens.ts` (`estimateTokens`, `inputCap`); the pricing half of `economics.ts` (`callMicros`, `listPrice`); `errors.ts` (`errMessage`); `record.ts` (`isRecord`); `HARNESS_LIMITS` from `limits.ts` | Fixes to retries and rate limits should land in both products at once. `TASK_BUDGETS` stays per product: the package takes a task table as a parameter |
| `@saqr/tool-calls` | `router/callText.ts` (`CallTextFilter`, `withoutCalls`), `router/callRepair.ts` (`readCallText`, `repairCall`), `router/leakGuard.ts` (`LeakGuard`), `twlm.ts` (`buildPrompt`, `parseAnswer`) | Small-model call repair and the TWLM format must match training "byte for byte" (Wasl `twlm.ts` header); one copy only |
| `@saqr/web-tools` | `tools/url/` (`address.ts`: `checkUrl`, `blockedAddress`; `fetchPage.ts`: `PAGE_LIMITS`; `readable.ts`; `entities.ts`), `tools/readBody.ts`, `tools/webSearch.ts`, `tools/freeSearch.ts` (`ENGINE_MS`, `HEDGE_MS`), `server/src/nodePageFetch.ts` | SSRF checks are security code |
| `@saqr/sandbox` | `sandbox/quickjs.ts` (`createSandbox`, `SANDBOX_LIMITS`), `codeEnvironment.ts` (`CodeBackend`, `CodeRun`, `CodeRunResult`) | Same limits and interface across products |
| `@saqr/i18n` | `locales.ts` (`LOCALES`, `LOCALE_INFO`, `matchLocale`, `localized`), the translator's `isolateLtr` and `typingDir` (`Wasl: apps/web/src/i18n/index.tsx`) | One reading of direction and bidi isolation |
| `@saqr/ui` | `Wasl: apps/web/src/styles/tokens.css`, `components/Icon.tsx` with `scripts/sync-icons.mjs`, `Dialog`, `ConfirmDialog`, `Menu`, `Toast`, `Skeleton`, `controls.tsx`, `motion.ts` (`usePresence`), `flip.ts` (`useFlip`), `useLeavingRows.ts`, `AreaBoundary` | The owner asked for Wasl's polish; one token file keeps the products one family |
| `@saqr/notebook-protocol` | `Wasl: server/src/notebook/protocol.ts` (frames, `CLOSE`, `MAX_FRAME_CHARS`) | Must match `notebooks/wasl_relay.py`; Actopoth's gateway reuses the same notebook |
| `@saqr/mcp` | `Wasl: packages/core/src/mcp/` `client.ts` (`McpSession`, `withSession`, `checkServerUrl`, `bearerChallenge`, `McpAuthRequired`, `PROTOCOL_VERSION`), `wire.ts` (`readResponse`, `McpError`, `timeout`), `schema.ts` (`inputSpec`, `argsProblem`), `text.ts` (`cleanText`, `resultText`), `tools.ts` (`toolInfo`, `toolAccess`, `modelToolName`, `toolSpecOf`, `pickTools`); `mcp.ts` (`MCP_LIMITS`, `McpToolInfoSchema`, `mcpSlug`, `mcpNameParts`); `tools/mcp.ts` (`mcpTools`, the `UNTRUSTED` result note); and the OAuth half of `Wasl: server/src/connections/mcpOAuth.ts` (`discover`, `clientMetadata`, `mcpAuthorizeUrl`, `mcpExchange`, `mcpRefresh`), which depends only on a fetch and `checkServerUrl` | Server text, schemas and results from strangers are security code; one hardened client (capped reads, timeouts, bidi and control characters stripped, schemas narrowed) is better than two (section 13) |
| `@saqr/agents` | `Wasl: packages/core/src/agents.ts`: `AgentEvent` and its schemas (`agent_started`, `agent_step`, `agent_done`, `agent_failed`), `AGENT_FAILURES`, `AgentSource`, `AgentTask`, `readAgentTasks`, `spawnAgentsSpec`, `helperTools`, `agentsAtOnce`, `AgentReuseSchema`, `freshReuse`; `AgentBudget` from `router/agentLoop.ts` | The fan-out contract and the "how many fit a model's minute" rule are the same in both products. `AGENT_LIMITS` stays per product: the package takes the limits as a parameter, as `@saqr/harness` takes `TASK_BUDGETS` |

### 5.2 Copy and adapt (forked on purpose)

| From | Becomes in Actopoth | Why not shared |
| --- | --- | --- |
| `Wasl: router/run.ts` (`runChat`), `router/plan.ts` (`planTool`, `nativeToolPass`), `router/review.ts` | `@actopoth/core` orchestrator | A chat turn and a multi-step run differ; the TWLM-proposes, reviewer-checks pattern is kept |
| `Wasl: router/agents.ts` (`runAgents`, `reuseAgents`) and `router/agentLoop.ts` (`runHelper`, `helperMessages`, `helperSources`, `stepDetail`) | The lead's fan-out and the arm loop (section 7) | Wasl's helpers are bound to a chat `Run` and are read-only, one level, at most 3 tool calls in 45 s; arms add write tools, worktrees, longer budgets and the verifier. The loop's shape is kept: fresh context per helper, every call through the harness, a busy model relayed once to the next backup, a partial result on deadline or budget, every shown string through the leak guard |
| `Wasl: server/src/connections/mcpAccess.ts` (`withServer`, token refresh a minute early, `NeedsAuth`, `ServerFailed`), `mcpAdd.ts` (`listServerTools`, `addServer`: a server is stored only after it answered `tools/list`), `mcpSink.ts` (a proposed call stored with its checked arguments and run exactly as checked on Confirm) | The sidecar's MCP server store and the approval path | Wasl seals tokens in D1 per account; Actopoth keeps them in the OS keychain and stores servers in the local database |
| `Wasl: apps/web/src/features/chat/agents/AgentGroup.tsx`, `agentText.ts`; `features/connections/McpCard.tsx`, `AddServerDialog.tsx`, `McpSection.tsx` | The arms strip and the MCP settings and approval cards (`docs/DESIGN.md` §3.3 and §3.4) | Arms show more (tokens, worktree, Take over); the look and the folding rules are kept |
| `Wasl: router/compact.ts` (`fitContext`) | A condenser in the OpenHands style: keep the first events and the recent ones, summarise the middle into an event listing what was dropped (`docs/RESEARCH.md` §1.10) | Agent histories are event lists, not chats |
| `Wasl: tools/types.ts` (`Tool { spec, effect, run }`, `ToolContext`, `ToolOutput`) | `Tool` with `risk`, `reversible` and `scope` added (section 8) | The policy needs more than read or write |
| `Wasl: apps/web/src/services/python/` (Pyodide worker, `sandboxGuard.ts`, `packages.ts` wheels, `pythonHelpers.ts`, `waslChart.ts`) | A Python tool for machines without Python, and the document wheels for deliverables | Workspace paths and helpers differ |
| `Wasl: planner.ts` card states (`applied`, `proposed`, `undone`, `discarded`) and `server/src/store/plannerCards.ts` (`cardAction`) | The write card for every agent change | Same Undo semantics, different store |
| `Wasl: router/run.ts` `proposeMemory`, `tools/memory.ts` (`SAVE_MEMORY`), `MEMORY_LIMITS` | Proposed memories (section 14) | Storage is local |
| `Wasl: router/skills.ts`, `skillSets.ts` (`skillsCombine`, `MAX_SKILLS`) | Built-in skills beside `SKILL.md` skills | The "/" modes become skills |
| `Wasl: server/src/tasks/collect.ts` (`collectRun`), `tasks/runner.ts` (lease, retries) | Scheduled runs (section 11) | D1 and accounts are Wasl's |
| `Wasl: server/src/notebook/` hub (`NotebookHub`, `SlotQueue`, `NotebookHubObject`) | The optional gateway | Bound to Wasl's model config and secrets |
| `Playground: src-tauri/src/sidecar.rs` (`SidecarManager`, `generate_auth_token`, the `TWLM_INFERENCE_URL=` handshake, restart, log rotation) | Supervision of both sidecars | Rust, per app |
| `Playground: src-tauri/src/models/` (`store.rs`: `validate_model_id`, `safe_child_path`; `download.rs`: SHA-256, `MAX_DOWNLOAD_BYTES`) | Local model downloads | Rust, per app |
| `Playground: runtime/` (`inference_server.py`, `twlm_runtime.py`) | `sidecars/twlm` | Used as is |
| `Playground: src/services/outputParser.ts` (`valid`, `parse_error`, `unparseable`, `error`) | Honest labels for raw model output in the run log | The labels are a Saqr Tech rule |
| `Wasl: apps/web/src/components/WaslMark.tsx`, `waslLayers.ts`, `styles/character.css` | The Actopoth mark's layers (body, gaze, eyes, blink, badge) | Different body; same motion rules |

### 5.3 Not taken

Accounts, sessions, billing and Paymob, Spotlight, kids accounts, the D1 store, chat schema (`contracts.ts`
`ChatRequest`), live sync, the Wasl prompt text. Actopoth starts without accounts: everything is on the device.

### 5.4 Effort, rough

Focused working days for one developer with a coding agent, read from the size of the Wasl code each item reuses
(checked at Wasl `main` 9d6f329, 2026-12-09). These are planning numbers, not commitments. `[CONFIRM]`

| Work | If written new | Reusing Wasl | What is left to write |
| --- | --- | --- | --- |
| Extract `@saqr/mcp` and `@saqr/agents` inside Wasl (in addition to the packages above) | n/a | 2 | Move files, cut imports of Wasl-specific code, keep Wasl's tests passing |
| MCP client: Streamable HTTP, OAuth with PKCE, schema narrowing, tool picking, approvals | 10 | 3 | A stdio transport for local servers (newline-delimited JSON-RPC on the same `readResponse` rules), a loopback address rule for `localhost` servers the user adds, a loopback redirect for desktop sign-in (RFC 8252), keychain storage |
| Sub-agents (arms): fan-out, per-arm loop, budgets, how many at once, events, Try again reuse | 10 | 5 | Write tools under the policy, a worktree per code arm, up to 8 arms, longer deadlines, the verifier, the lead woken when an arm finishes |
| Arms strip, approval queue and MCP cards in the UI | 5 | 3 | Tokens and time per arm, Take over, the tier wording, a queue of approval cards across arms (every action asks, section 8) |
| Parallel tool calls within one model pass | 2 | 2 | Not built in Wasl (`Wasl: docs/HARNESS.md`, "What is left"); optional, since arms already run in parallel |

Total: about 27 days written new, about 15 with reuse, extraction included, so about 12 days of the v0.2 and v0.5
work move from new code to reuse. The strict approval rule (section 8) adds about a day to the UI row and removes the
mode switch and the unattended path.

## 6. The run: plan, act, verify, deliver

```mermaid
sequenceDiagram
  participant U as User
  participant R as Renderer
  participant L as Lead agent
  participant P as Policy
  participant Arm as Arms (1 to 8)
  participant V as Verifier
  U->>R: Ask, with a folder
  R->>L: run.start
  L->>R: Plan artifact (steps, arms, risk, budget, done-when)
  U->>R: Approve, edit or comment
  R->>L: plan.approved
  loop each step
    L->>Arm: assign (objective, tools, budget, worktree)
    Arm->>P: tool call
    P-->>U: approval card when the tier asks
    P->>Arm: allow or deny
    Arm->>L: summary and artifacts
    L->>V: check against done-when
    V->>L: passed, failed or unclear, with evidence
  end
  L->>R: Deliverables and walkthrough
```

**Contracts.** A `Run` has a `Plan` (ordered `Step`s, each with `doneWhen`, `risk`, `arm` hint and a budget), a list of
`Arm`s, an append-only list of `Event`s and a list of `Artifact`s. Events are the one source of truth: the renderer
folds them like Wasl's `applyEvent` folds `ChatEvent`s, and the run log, checkpoints and cost meter are derived from
them. Shapes are zod schemas in `@actopoth/core`, validated on both sides (`SAQR_AGENT_INSTRUCTIONS.md` §3.2).

**Lifecycle events (hooks).** Fixed points a user's hook or a built-in rule can attach to: `RunStart`, `PromptSubmit`,
`PlanReady`, `PreToolUse`, `PostToolUse`, `ArmStart`, `ArmStop`, `PreCompact`, `VerifyDone`, `RunStop`. As in Claude
Code, a hook may deny; silence is no decision, never approval (`docs/RESEARCH.md` §1.2).

**Verify.** Each step's `doneWhen` names a check: a command and its expected exit code, a file that must exist and
open, a page that must show a text, or claims that must each have a cited source. The verifier is a separate model
call with only the step, the evidence and the check (Wasl's reviewer pattern in `router/plan.ts`). Wasl's rule
carries over: a verdict that cites no evidence is `unclear` (`Wasl: router/checkAnswer.ts`). Failed or unclear steps go
back to Act at most twice, then to the user.

**Deliver.** A walkthrough artifact: what was done, each step's evidence, what was not verified, the cost (real and at
list price), and the checkpoint to return to.

## 7. Arms: parallel sub-agents

An arm is a sub-agent with its own context window, its own tool allowlist, its own budget and its own working copy.
The lead decides how many from the plan: one for a simple step, more only for independent items, as Manus advises
against fanning out under about ten items (`docs/RESEARCH.md` §1.1).

| Rule | Value | Source of the idea |
| --- | --- | --- |
| Most arms at once | 8 (the octopus); default 3 on free models, and as many call a model at once as its minute holds (Wasl's `agentsAtOnce`) | Cursor runs up to 8; Wasl's helpers (3); free Groq limits (`docs/RESEARCH.md` §4.1) |
| Context | Fresh per arm; it gets the objective, the output format and its boundaries, not the whole history | Anthropic Research, Manus Wide Research |
| Tools | An allowlist per arm; a research arm is read-only | Claude Code subagent `tools` |
| Working copy | A git worktree per code arm; read-only arms share the folder | Cursor, Antigravity, Claude Code `isolation: worktree` |
| Budget | Tokens, steps and minutes per arm; the lead is woken when an arm finishes, fails or needs the user | Managed Devins |
| Result | A summary and artifacts; the full arm log stays inspectable but out of the lead's context | Claude Code subagents |
| Cleanup | A worktree with uncommitted changes is never deleted silently | The gap noted in Cursor's docs |

Parallel calls share the model limits through the harness: each arm's calls go through the same `Harness` so
`Governor` token buckets queue them instead of tripping provider limits, and the router spreads arms across
providers (section 18).

**Built on Wasl's helpers.** Wasl's `spawn_agents` (`Wasl: packages/core/src/agents.ts`, `router/agents.ts`,
`router/agentLoop.ts`, `docs/AGENTS_DESIGN.md`) already does the read-only half of this: the chat model hands up to 3
independent parts to helpers that run at the same time, each with its own small tool loop, deadline (`agentMs` 45 s)
and token budget (`agentTokens` 7,000, `turnTokens` 18,000 for all of them), as many at once as the model's minute
holds (`agentsAtOnce`: about 3,000 tokens a helper, so two on Groq's free 8,000), the rest queued. The writer reads
only their summaries (at most 5,400 characters) inside `<agent_results>`, as data. Actopoth takes the contract and the
budget rule as `@saqr/agents` and adapts the loop (section 5): a v0.2 research arm is a Wasl helper with Actopoth's
limits; code and file arms add write tools under the policy and a worktree. One change to the loop is required: Wasl's
helpers run their read tools at once, and an Actopoth arm stops at every tool call until the user answers its
approval card (section 8). An arm waiting for the user holds no model call and spends no tokens. Wasl's open items
carry over as decisions: a helper cannot start helpers (Actopoth keeps one level), and Try again reuses finished
helpers only when all of them finished.

## 8. Policy, approvals and risk tiers

**Decided (owner, 2026-12-09): strict. Every action asks before it runs, read-only ones included.** No tier runs on
its own, there is no "Accept changes" or "Unattended" mode, and no approval is remembered for the rest of a run. This
follows `SAQR_AGENT_INSTRUCTIONS.md` §4.2 ("Never auto-execute tool calls emitted by a language model") with no
exception (`.agents/memory/strict-approvals.md`).

An action is any tool call: reading a file, a search, a page read, a command, an edit, a browser step, an MCP call, a
git command. Model calls are not actions: the run's prompts go to the provider the user chose in Settings, and the
app says which. Writing the plan uses model calls only; any file or page the lead wants to read while planning asks.

The policy engine evaluates **deny rules first** (a denied action never reaches the user; first match wins, Claude
Code's order), then asks the user for everything else. There are no allow rules. Every tool still declares a risk
tier and whether its effect is reversible; **the tier decides how the approval card reads, not whether it appears**:

| Tier | Meaning | Examples | Approval card |
| --- | --- | --- | --- |
| **R0 Read** | Reads inside the workspace or the public web | Read files, list folders, web search, `fetch_url`, an MCP tool marked read-only | Short: what it reads, where the text goes (to the model) |
| **R1 Change, reversible** | Writes inside the workspace, all checkpointed; sandboxed commands with no network | Edit or create files, run tests in the sandbox, Python in Pyodide | The change, and "This can be undone from the checkpoint" |
| **R2 Reach out** | Leaves the workspace or the machine, or cannot be fully undone | Commands with network, installing packages, typing into a web form, MCP write tools, `git push` to a branch | The full scope (command, domain, recipient), and what cannot be undone |
| **R3 Consequential** | Acts for the user outside the device or cannot be undone at all | Sending a message or email, publishing, merging, payments, deleting outside the workspace, force push | A confirmation that names the consequence; sign-in and payment pages are blocked for the browser arm |

**Approving one browser visit is not approving what follows** (ChatGPT Work separates site access from actions,
`docs/RESEARCH.md` §1.3): visiting a page asks, and submitting a form on it asks again.

**What strict costs.** A research run with 3 arms and a dozen searches and page reads asks a few dozen times. The
design keeps that usable without skipping any card: cards queue in the arms strip in the order the arms ask, each arm
waits on its own card while the others continue, and the keyboard moves between cards (`docs/DESIGN.md` §3.4). Batch
approval (one press for several queued cards) and remembered approvals are not planned; either would need a new
owner decision and a change to §4.2.

## 9. Sandbox

| Where | What runs | Free | Limits and notes |
| --- | --- | --- | --- |
| The user's machine, sandboxed | Shell commands, test runners, package managers, MCP servers started by Actopoth | Yes | The sandbox runtime (`@anthropic-ai/sandbox-runtime`, Apache-2.0, research preview): writes only in the workspace and temp, network through a proxy with an allowlist that starts empty, reads of `~/.ssh` and similar denied. macOS Seatbelt, Linux bubblewrap, Windows a dedicated user and filtering fence (https://github.com/anthropics/sandbox-runtime). It does not cover Actopoth's own file tools, which enforce the workspace root themselves |
| In process | JavaScript snippets | Yes | Wasl's QuickJS (`createSandbox`: 3 s, 32 MB, 20,000 output characters) |
| In a worker | Python when the machine has none | Yes | Wasl's Pyodide worker (`PYTHON_LIMITS`: 60 s run, 1 GiB, outputs in `WORKSPACE.outputs`) |
| Docker, if installed | Untrusted projects | Yes (the user's Docker) | Optional backend behind the same `CodeBackend` interface |
| Cloud | Later, when paid | No | Cloudflare Containers or Sandbox SDK ($5/month Workers Paid and usage), E2B or Daytona after their one-time credits (`docs/RESEARCH.md` §4.2). Wasl's designed container backend (`Wasl: docs/CODE_ENVIRONMENT.md`) is the plan to reuse |

WebContainers are left out: a commercial, for-profit production use needs a licence with no published price.

## 10. Browser agent and computer use

- **Browser arm:** Playwright (Apache-2.0) in the agent sidecar, driving a separate Chromium profile owned by
  Actopoth, never the user's main profile. The page is shown live in the artifacts pane with **Stop** and **Take
  over**. Every step asks, visits included (section 8); an upload names the file on its card; sign-in and payment
  pages are blocked, and passwords are typed by the user, never by the model (Antigravity and ChatGPT Work,
  `docs/RESEARCH.md` §1.3 and §1.6).
- **Evidence:** a screenshot per step and an optional recording, saved as artifacts for the walkthrough.
- **Reading pages without a browser:** Wasl's `fetch_url` path (`checkUrl`, `PAGE_LIMITS`, HTML to Markdown) is
  cheaper and is tried before opening a browser.
- **Computer use beyond the browser** (driving other desktop apps) is not planned before v1.0: it needs a vision
  model on every step, which the free tiers cannot sustain (`docs/RESEARCH.md` §4.1). `[CONFIRM]`

## 11. Long-running and scheduled tasks

- **Long runs on the desktop:** a run continues while the app is open, including minimised to the tray. Runs are
  journaled to the local database after every event, so a crash or restart resumes from the last event; an arm whose
  model call was cut is retried by the harness's rules (retries only before any byte, `Wasl: providers/http.ts`).
- **Background:** like Claude Code's Ctrl+B, any run or arm can be sent to the background and listed in a Tasks view.
- **Scheduled runs:** a schedule stores a prompt, a folder and a repeat (`once`, `daily`, `weekly`, Wasl's
  `TASK_REPEATS`). Under the strict rule (section 8) a schedule cannot act on its own: at its time the desktop app
  (while it is open, as MiniMax Code does, `docs/RESEARCH.md` §1.4) starts the run, writes the plan with model calls
  only, and notifies the user, who approves each action as in any run. A schedule is a prepared run, not an unattended
  one. A lease and up to 3 attempts 10 minutes apart cover the model calls (Wasl's `TASK_LIMITS` and
  `tasks/runner.ts`). A missed run is reported, not run silently later. Each schedule has a run log (Manus
  Automations).
- **Long jobs:** pipelines of many steps, a queue across them, manifests and training checkpoints for resuming,
  and notebook targets are section 21.
- **Cloud schedules:** dropped from the plan. With every action asking, a run in the cloud would only wait for a
  person at a desktop, so it adds a server and nothing a desktop schedule cannot do.

## 12. Checkpoints and undo

- **Files:** after every approved R1 or R2 action, the sidecar commits the workspace to a **shadow git repository**
  kept in the app's data folder (`GIT_DIR` there, `GIT_WORK_TREE` the workspace), so the user's own `.git` is never
  touched. It respects `.gitignore`, skips files over a size cap, and keeps the last 100 checkpoints per workspace
  (Claude Code keeps 100).
- **Conversation:** each user prompt is a checkpoint of the run's event list.
- **Restore:** code only, conversation only, or both, from any checkpoint in a timeline (Claude Code `/rewind`). Each
  change card in the run uses Wasl's Planner card states (`applied`, `proposed`, `undone`, `discarded`) with Undo.
- **Honest limits, said at the moment of undo:** changes outside the workspace, installed packages outside it,
  network requests, messages sent, pushes and anything done in a browser are not undone (VS Code and Claude Code
  document the same limits). Steps that cannot be undone are marked before they run, in the approval card.
- **Arms** in worktrees checkpoint their own worktree; merging an arm's work back is a reviewed diff, never automatic.

## 13. MCP and skills

- **MCP:** Wasl has its own MCP client (`Wasl: packages/core/src/mcp/`, `docs/CONNECTIONS.md`), and Actopoth reuses
  it as `@saqr/mcp` (section 5.1) instead of the official SDK. It speaks Streamable HTTP (spec 2025-11-25:
  `initialize`, `tools/list`, `tools/call`, the session and protocol headers), caps every read (`responseBytes` 1 MB)
  and times every request (15 s, 30 s a call), signs in by OAuth with PKCE through Client ID Metadata Documents or
  Dynamic Client Registration, or takes a pasted token. Wasl chose not to use `@modelcontextprotocol/sdk` because its
  client pulls in about 300 kB (zod 3 and 4, ajv, an EventSource polyfill) for four messages; the same reasoning holds
  for a sidecar binary.
- **What Wasl's client does not do, and Actopoth adds:** stdio servers (local servers run inside the sandbox
  runtime), `localhost` servers (Wasl's `checkServerUrl` refuses private addresses and plain http; the desktop allows
  loopback only, per server, after the user adds it), resources, prompts, and server requests (sampling, elicitation,
  roots: Wasl declares none of them). If Actopoth later needs resources or prompts, the official TypeScript SDK v2
  (`@modelcontextprotocol/client`, Apache-2.0 and MIT) is the fallback. Wasl's client targets spec 2025-11-25 while
  SDK v2 implements 2026-07-28 (`docs/RESEARCH.md` §1.11); what changed between them is to be checked in v0.5.
  `[CONFIRM]`
- **Every MCP call asks.** Wasl's `toolAccess` lets some reading tools run at once (`run`) or after one approval per
  chat (`allow`); Actopoth does not use those two outcomes (section 8). It keeps the rest of Wasl's path: a call is
  stored with its checked arguments and runs exactly as checked when the user confirms (`mcpSink.ts`). `toolAccess`
  and the server's `readOnlyHint` decide only the card's tier: read-only tools read as R0, others as R2 until the user
  sets a tool's tier. A result is data, read under Wasl's `UNTRUSTED` note.
- **Small prompts.** `pickTools` offers at most `toolsPerTurn` (6) tools a message, those whose words the request
  shares, so a server with 40 tools costs nothing until it is needed (DeepSeek defers tool loading the same way,
  `docs/RESEARCH.md` §1.5).
- **Skills:** the open Agent Skills format (`SKILL.md` with name and description; body loaded on activation;
  scripts and references on use) from `~/.actopoth/skills/` and the workspace's `.agents/skills/` (the folder
  OpenHands uses). Scripts in a skill run through the same policy and sandbox as any command. Wasl's "/" modes
  (`SKILL_IDS`: translate, summarize, explain, quiz, chart, rewrite, email, code, learn, weigh) ship as built-in
  skills, and `skillSets.ts` decides which combine.
- **Custom agents:** an arm definition is a Markdown file with frontmatter (name, description, tools, model,
  budget), as Claude Code and Copilot do, in `.agents/arms/`. `[CONFIRM]` the folder name.

## 14. Memory

| Kind | Where | Who writes it |
| --- | --- | --- |
| Project instructions | `AGENTS.md` in the workspace (read by Copilot and Cursor too), plus an optional `.actopoth/` note | The user |
| Personal memories | Local database, 100 items of 500 characters (Wasl's `MEMORY_LIMITS`) | Proposed by the model, saved only when the user presses Save (Wasl's `memory_proposed` flow) |
| Run memory | The plan artifact and the event list; the lead writes its plan there before fanning out (Anthropic Research) | The lead agent |
| Context management | Condenser events (section 5.2) | The harness |

Memory tools are offered only before any web page or file content enters the context, as Wasl does, so a page cannot
plant a memory. Memories are never sent to a model provider in a scheduled cloud run unless the user allowed it.

## 15. Artifacts and deliverables

Artifacts are typed files the run produces and the user can open, comment on and download:

| Type | Built from |
| --- | --- |
| Plan, task list, walkthrough | `@actopoth/core`; comments on them steer the run (Antigravity) |
| Documents: `.docx`, `.xlsx`, `.pptx`, `.pdf`, `.csv`, Markdown | Wasl's pinned wheels (`packages.ts`: openpyxl, python-docx, python-pptx, xlsxwriter, fpdf2, pypdf) with `from wasl import ar, rtl, FONT` for Arabic, or the machine's own Python |
| Charts | Wasl's `waslChart.ts` style |
| Web pages and apps | Wasl's workspace preview (`features/workspace/`: `bundle.ts`, sandboxed frame rules), shown in the artifacts pane |
| Screenshots and recordings | The browser arm |
| Diffs and pull requests | Section 16 |

Outputs land in the workspace's `outputs/` folder (Wasl's `WORKSPACE.outputs` idea) and are listed in the walkthrough.

## 16. Git and code review

- System `git` through the agent sidecar; commits use the user's own configured identity; Actopoth never changes
  `user.name` or `user.email`.
- A worktree per code arm; the lead merges reviewed diffs.
- Pull requests through the GitHub CLI if installed, or the GitHub REST API with a token the user grants (device
  flow), stored in the OS keychain. Pushing is R2; merging is R3.
- **Review arm:** reads a diff with the repository's rules (`AGENTS.md`, a `.actopoth/review.md`), returns findings
  ordered by severity with file and line, and a summary of what it could not check. It uses a different model from the
  author arm where one is available (Wasl's reviewer idea).

## 17. Cost and token budgets

Built on Wasl's harness (`@saqr/harness`, section 5.1):

- **Task budgets:** Actopoth's own `TASK_BUDGETS` table, the same shape as Wasl's (`retries`, `firstByteMs`,
  `totalMs`): `plan`, `arm_step`, `verify`, `review`, `condense`, `title`.
- **Run budget:** the plan carries a ceiling of tokens, steps, minutes and arms; each arm gets a share. At 80% the run
  shows it; at 100% the lead stops new work, finishes the step in hand and asks.
- **Rate limits:** one `Governor` token bucket per model and one `Circuit` per endpoint, shared by all arms, so
  parallel arms queue instead of tripping a provider's 429 (`Wasl: docs/HARNESS.md`).
- **Records:** a `CallRecord` per call (task, model, outcome, retries, tokens, cached tokens; never text) in the local
  database, rolled up per run and per day like Wasl's `provider_usage`.
- **Cost meter:** `callMicros` gives each call a real cost (usually $0 on free tiers) and a shadow cost at list price.
  The run shows both: "$0.00 spent, $0.42 at list price". The day view shows each free tier's use against its limit
  and when it resets (Wasl's `UsageMeter` idea, `docs/VOICE.md` of Wasl: "Say when it ends").

## 18. Model routing

| Role | Default | Fallbacks | Notes |
| --- | --- | --- | --- |
| Lead and verifier | Groq `openai/gpt-oss-120b` (user's key) | Gemini free Flash model (user's key), OpenRouter `:free` | 200K tokens a day per Groq model on the free plan |
| Arms | Groq `openai/gpt-oss-20b` and `qwen/qwen3.8-27b` spread across arms | Local Ollama model, Workers AI (gateway only) | Spread so arms do not share one bucket |
| Tool-call proposer for small steps | Local TWLM through the playground sidecar | The arm's model | Wasl's TWLM-proposes, larger-model-checks flow; TWLM output is never repaired |
| Notebook models | Wasl's beta stream, the user's own Kaggle or Colab notebook | none | Personal use only (`docs/RESEARCH.md` §5); Saqr Tech's jobs use section 21.9 |
| Reading images | The first vision model available (`qwen/qwen3.8-27b` on Groq) | none | Wasl's image reader (`router/imageReader.ts`) |

Routing is a table in the user's settings validated by a schema like Wasl's `config.ts`; models that need reasoning
sent back between tool calls (DeepSeek, MiniMax) are marked so the harness keeps it. Keys are the user's own (BYOK)
and live in the OS keychain. `[CONFIRM]` Assumed, not confirmed: users bring their own keys plus local models; the
owner kept this recommendation on 2026-12-09 without deciding it separately. Hosted keys from Saqr Tech are not
planned.

## 19. Storage, privacy and security boundaries

- **Local first:** runs, events, checkpoints, memories, schedules and call records live in one SQLite database in the
  app's data folder (Node's `node:sqlite`, as Wasl's `server/src/db/sqlite.ts` uses). Nothing is uploaded except
  model calls and the tools the user approved.
- **Loopback only:** both sidecars bind `127.0.0.1` on an ephemeral port, require a per-launch bearer token from the
  Rust host, and check the `Host` header (Playground `inference_server.py`, `SAQR_AGENT_INSTRUCTIONS.md` §5.1).
- **Renderer:** no filesystem, shell or network beyond IPC; a strict CSP; folder access only through the host's
  picker (Playground `capabilities/default.json`).
- **Workspace root:** file tools refuse paths outside the chosen folder (Playground `safe_child_path` logic).
- **Secrets:** model keys and tokens in the OS keychain, never in the database, logs or prompts. Logs follow Wasl's
  `server/src/log.ts` rule: no message content, prompts or secrets.
- **Prompt injection:** text from pages, files and MCP results is data. It cannot raise a tool's tier, approve a step
  or write memory; Wasl's `LeakGuard` checks outputs for the hidden prompt. MCP results carry Wasl's `UNTRUSTED`
  note and server text passes `cleanText` (control and bidi-override characters removed); an arm's summary reaches
  the lead inside `<agent_results>` as data, as Wasl's helpers' do.
- **Updates:** the playground's updater with a pinned Ed25519 key (`plugins.updater.pubkey`).

## 20. Gaps: what neither Wasl nor the playground has

Found by reading both repositories on 2026-12-09 (Wasl at `main` 9d6f329, after its MCP client and helpers merged):

| Capability | State | Plan |
| --- | --- | --- |
| MCP stdio, localhost servers, resources, prompts | Wasl's client (`packages/core/src/mcp/`) covers remote Streamable HTTP servers and tools only | Added on top of `@saqr/mcp` (section 13) |
| Sub-agents that write, or more than 3 | Wasl's `spawn_agents` helpers are read-only, at most 3, one level | Arms adapt Wasl's loop (section 7) |
| Parallel tool calls within one model pass | Listed as not built in `Wasl: docs/HARNESS.md`; Wasl's helpers do run in parallel, each with its own loop | Optional, through the shared harness |
| A circuit or token bucket shared across processes | Per isolate in Wasl | One sidecar process per machine, so per process is enough |
| Container code backend | Designed in `Wasl: docs/CODE_ENVIRONMENT.md`, refused at startup | Later, when paid |
| Pipelines, a job queue, step reuse by hash, a quota ledger, notebook targets | Neither has them; Wasl has scheduled tasks with leases and the notebook relay for serving | Section 21 |

## 21. Workflow engine for Saqr Tech's own work

The owner asked on 2026-12-09 for Actopoth to be planned as the workflow engine for Saqr Tech's own work, the Zaki
models included: long, multi-step jobs (data cleaning, tokenizer training, evaluation sweeps, notebook runs), a
queue, resumable runs with checkpoints, many arms across jobs, a run history, cost and quota tracking for free tiers,
and an approval card for every action. Everything here is planned.

Later the same day the owner decided four more things: company jobs leave Kaggle for Google Colab and TPU Research
Cloud (section 21.9); TPU Research Cloud needs a spending cap first; ArabicMMLU and MadinahQA scores stay internal
(section 21.6); one approved long-running command is one action (section 21.2). The job runner may also start before
Wasl's gate, while the rest of the app waits (`docs/ROADMAP.md`, J1 and J2). TPU Research Cloud is not available: the
application was sent on 2026-05-24 and has had no reply (December 2026 audit), so the TRC target below is blocked
until a grant arrives and free Colab is the only cloud compute.

The repositories it would serve hold no pipeline code yet (checked 2026-12-09): SaqrCorp/ZakiPipeline (seeded
2026-12-08), SaqrCorp/CGS-Research and SaqrCorp/D-MoE-Research (seeded 2026-12-09) contain the shared Saqr Tech docs
only. The steps below are therefore examples of the kinds of work named, not a description of existing scripts.

### 21.1 Terms

| Term | Meaning |
| --- | --- |
| Pipeline («سلسلة عمليات») | A file in the project's repository listing steps, their inputs, outputs, targets and checks. Validated by a zod schema in `@actopoth/core`; the file format is decided in J1 (YAML needs a dependency record) `[CONFIRM]` |
| Job («عملية») | One execution of a pipeline with given parameters |
| Step | One unit of a job: a command (a script, a training run) or a model task (judge a data sample, read eval failures, write a report) |
| Attempt | One try of a step; a retry or a resume is a new attempt |
| Target | Where a step runs: this computer (CPU or its GPU), a Colab notebook, a TPU VM on TPU Research Cloud, or a model provider (section 21.9) |
| Artifact | A file a step produces, stored by its SHA-256 with a manifest |

A Zaki example, for illustration: `clean` (normalise and deduplicate an Arabic and English corpus in shards) →
`tokenizer` (train a tokenizer on the cleaned shards) → `tokenize` → `eval-sweep` (several checkpoints against several
benchmarks) → `report` (a model step that reads the metrics and writes a bilingual summary).

### 21.2 Every step asks

The strict rule (section 8) holds for jobs with no exception. What counts as one action in a long job:

- **A command step is one action.** Its card shows the command in full, the target, the inputs (paths, sizes,
  hashes), the outputs and where they go, network destinations, the weights class (section 21.8), the estimate
  (time, GPU hours, tokens) against the quota left, what can be undone, and the checkpoint it would resume from. Once
  approved, the process runs to its end, even for hours: the work inside one approved process is not a new tool call.
- **The engine's own bookkeeping inside an approved step is part of it, and named on its card:** writing the job
  journal, recording checkpoints the process writes in the job folder, reading its log, polling a TPU VM's status,
  downloading the outputs the card lists. Anything not on the card asks.
- **A model step works like any run:** each tool call the model proposes asks.
- **Retry, resume, a changed parameter or a changed input asks again.** There is no "approve the whole pipeline" and
  no remembered approval.
- **Sweeps:** a sweep written as one command (a script that loops over the configurations) is one action, its card
  listing every configuration; a sweep the engine expands into separate steps is one action per step. Pipelines for
  large sweeps should use the first form.

The next step's card appears as soon as its inputs exist, so a job moves at the speed of the person's answers at
step boundaries, and a long step can run overnight once approved.

**Decided (owner, 2026-12-09): one approved long-running command is one action.** The card shows its full scope and
the command runs to its end. A retry, a resume or any change to it asks again.

### 21.3 Queue

- **One local queue** in the sidecar's SQLite database, in the order the person sets (Move up, Move down, Pause,
  Remove; `docs/DESIGN.md` §3.11).
- **Slots per target:** this computer runs one GPU step and a set number of CPU steps at once (from its cores); a
  Colab step takes one session in the person's own Colab account, one at a time, and Actopoth never spreads a job
  across accounts (section 21.9); TPU Research Cloud, if a grant arrives (none so far), runs as many TPU VMs as the
  project's grant allows (read from the grant, `[CONFIRM]` the numbers); model providers are limited by the harness's `Governor` buckets (section 17). A
  step waits until its target has a slot and enough quota, and says what it waits for and when that ends.
- **An approved step that waits for a slot keeps its approval** unless its inputs, command or target change before
  it starts; then it asks again.
- **Leases and attempts** reuse Wasl's runner (`Wasl: server/src/tasks/runner.ts`: a lease, up to 3 attempts 10
  minutes apart), as section 11 does for schedules. A step that ends without its outputs is not retried
  automatically: Try again is an action and asks.

### 21.4 Resumable runs and checkpoints

- **Journal:** every job event is written to the database as it happens (section 11), so a crash, a closed laptop or
  a restart resumes from the last event.
- **Manifests and reuse:** each finished step writes a manifest: the hashes of its inputs, its parameters, the commit
  of the code it ran, the hashes of its outputs. Rerunning a job skips a step whose manifest still matches, the way
  `make` or DVC do, and shows "Reused from job 41" instead of running it. Skipping runs nothing, so it does not ask.
- **Training checkpoints:** a step declares its checkpoint folder and how to resume from it (for example
  `--resume-from {latest}`). The engine records each checkpoint the process writes; after a crash or a quota stop the
  job shows "Stopped at the checkpoint of 14:02, step 4,000" and Resume asks.
- **Colab sessions end:** a free Colab notebook runs "for at most 12 hours, depending on availability and your usage
  patterns", idle runtimes time out, and Colab does not publish its usage limits or GPU types (`docs/RESEARCH.md`
  §4). The plan therefore treats a Colab step as at most 3 hours of work with a checkpoint every 30 minutes, copied
  to the person's Google Drive. Both numbers are planning assumptions until the quota ledger (section 21.7) has real
  sessions. `[CONFIRM]` A 12-hour training run becomes four Colab steps of 3 hours, each resuming from the last.
- **TPU VMs have no session limit,** but TRC quota is temporary. A TRC step copies its checkpoints to the project's
  Cloud Storage bucket every 30 minutes, and the card lists downloading the newest one to this computer. When the
  billing guard fires, Google may delete the project's resources for good (section 21.9), so the bucket is never the
  only copy of a checkpoint that matters.
- **Undo for data:** shadow-git checkpoints (section 12) cover the workspace's files, not large datasets or weights.
  Artifacts are kept by hash until the person deletes them, so an earlier version stays available; the job page
  shows the disk they use.

### 21.5 Arms across jobs

The app has one pool of 8 arms, shared by every run and job (the mascot's eight arms, `docs/DESIGN.md` §4.2), 3 by
default on free models (section 7). Model steps take arms from the pool: judging a sample of cleaned data, reading
eval failures, writing a report. Command steps take a slot on their target, not an arm. When the pool is full, model
steps wait in the queue like any other. On Home the mascot shows the pool: one arm per sub-agent working anywhere.

### 21.6 Run history

Every job keeps its pipeline version, parameters, manifests, artifacts, metrics, attempts, time, tokens, quota used and
outcome. A step reports metrics by writing a `metrics.json` in its outputs (name, value, step), so the history can
compare jobs without parsing logs. History filters and compares (`docs/DESIGN.md` §3.11) and exports JSONL and CSV.
Like Wasl's call records, the history never stores prompt or message text, only counts, hashes and metrics.

**Internal-only scores. Decided (owner, 2026-12-09):** ArabicMMLU and MadinahQA are licensed CC BY-NC 4.0 (their
Hugging Face dataset cards, `MBZUAI/ArabicMMLU` and `MBZUAI/MadinahQA`, checked 2026-12-09). Saqr Tech runs them
internally. Their scores go to a separate internal table, labelled "Internal" («داخلي»), and are left out of every
public report, model card and export for publishing until a legal reading says otherwise. In the pipeline file each
benchmark names its licence; any non-commercial licence sends its scores to the internal table, and the release
checklist (section 21.8) refuses a model card that contains them. The rule is in
`.agents/memory/noncommercial-benchmarks.md`.

### 21.7 Cost and quota tracking

- **Quota ledger:** one row per free tier the person uses: its limit, its period, when it resets, and what has been
  used, measured from Actopoth's own records (`CallRecord` tokens per model, GPU hours per Colab step and TPU hours
  per TRC step from their start and end). Limits come from `docs/RESEARCH.md` §4 with their date; an unverified limit
  says so. Colab publishes no limits, so its row shows observed use and when sessions were cut short, never a limit.
  Once a TRC grant exists, the TRC row shows the grant's TPU quota, the days left in the grant, and spending against
  the budget; until then it shows that TRC is not available.
- **Before:** each step's card shows its estimate against what is left. A step that would go past a limit waits in
  the queue until the reset, with the time.
- **After:** actual use is recorded per step, per job and per day, next to the estimate, so estimates improve.
- **Money:** every target is free except the Google Cloud services that drive TRC's TPUs ("Cloud TPUs are free to
  use for TRC participants, other GCP services are not", TRC FAQ). The owner allowed that spending (2026-12-09)
  only under the billing guard (section 21.9), and only if a TRC grant arrives (none so far). Nothing else paid is used without a cost line, its price
  and the owner's approval (`.agents/memory/zero-budget.md`). Every job shows what it spent ("$0.00 spent" on free
  targets) and, for model calls, the list-price amount; a TRC card shows its estimated cost against the budget left.

### 21.8 Weights boundary

**Decided (owner, 2026-12-09): Zaki models may be released as open weights; CGS and Sidra models may not.**
**D-MoE (owner, 2026-12-09): decided per model.** A D-MoE model built on Zaki may be open weight; one built on Sidra
or CGS, or on anything made from them, is always closed. D-MoE artifacts are closed by default until the owner marks
a model open.

- Each project has a weights class, set by the owner in Actopoth's settings for that repository: open or closed.
  D-MoE-Research is closed at the project level, and the owner can mark a single D-MoE model open; Actopoth refuses
  that mark if any of the model's inputs is closed (a Sidra or CGS base, or anything derived from one).
  Every artifact inherits the class of its inputs, and closed wins: anything derived from a closed input (data,
  tokenizer, checkpoint, weights, eval outputs) is closed.
- **Deny rules, checked before any card is shown:** a closed artifact never goes to a public Hugging Face repository,
  a public Kaggle dataset, model or notebook, a shared Colab notebook or Drive folder, a public Cloud Storage bucket,
  a public git remote, or a third-party inference API. Closed jobs may run on this computer, in a private Colab
  notebook, or on TRC if a grant arrives (owner, 2026-12-09).
- **Private Colab for closed work. Decided (owner, 2026-12-09): allowed.** The notebook and its Drive folder stay
  private to the person's own account; sharing either is denied (above).
- **Closed work on TRC. Decided (owner, 2026-12-09): allowed, with a public write-up and no weights released,** once
  a TRC grant arrives (none so far). TRC
  expects participants to "share their TRC-supported research with the world" (TRC FAQ). For a closed CGS, Sidra or
  D-MoE job on TRC, Saqr Tech publishes a write-up of the research (method and findings) and never the weights or
  any other closed artifact (data, tokenizer, checkpoint, eval outputs). The write-up leaves out ArabicMMLU and
  MadinahQA scores (section 21.6). Publishing it is an R3 action whose card names the destination. The TRC VM and
  bucket stay private to the project.
- **Sidra on Hugging Face. Decided (owner, 2026-12-09):** the `KarimSaqr/Sidra-300m` repository stays private. Making
  it public, or pushing Sidra weights to any public place, is denied.
- **Releasing Zaki weights** is an R3 action: the card names the destination and requires the release checklist
  (model card, licence, the evaluation and its method, per `brand/SAQR_TECH.md` §5). The licence is not chosen.
  `[CONFIRM]`
- The rule is recorded in `.agents/memory/model-weights-boundary.md`.

### 21.9 Compute targets

**Decided (owner, 2026-12-09): Saqr Tech's jobs do not run on Kaggle.** Kaggle's terms say: "You will only use the
Services for your own internal, personal, non-commercial use, and not on behalf of or for the benefit of any third
party" (https://www.kaggle.com/terms). Company jobs run on this computer, Google Colab and TPU Research Cloud (TRC).
**TRC is not available:** the application was sent on 2026-05-24 and has had no reply (December 2026 audit). The TRC
target is blocked until a grant arrives, and free Colab is the only cloud compute.
Kaggle's figures in `docs/RESEARCH.md` §4 stay as reference only. A person may still use their own Kaggle notebook
for personal work through Wasl's beta stream (section 18); Actopoth never sends a Saqr Tech job there.

| Target | Jobs | How Actopoth drives it | Limits | Money |
| --- | --- | --- | --- | --- |
| This computer | Open and closed | A sandboxed process (section 9) | The machine | $0 |
| Google Colab, free tier | Open and closed; closed only in a private notebook (section 21.8) | A manual step (below) | At most 12 hours a session, idle timeouts; usage limits and GPU types not published `[CONFIRM]` | $0 |
| TPU Research Cloud (blocked: no grant) | Open and closed; closed with a public write-up and no weights released (section 21.8) | `gcloud` with the person's own sign-in, only after the billing guard | None today: the application was sent on 2026-05-24 and has had no reply. With a grant: its TPU quota, for a limited time; the numbers and the term come with the grant `[CONFIRM]` | TPUs free; VMs and storage paid, under the $1 cap |

- **Colab terms.** Colab's Additional Terms (last modified 2026-08-13,
  https://research.google.com/colaboratory/tos_v6.html) have no non-commercial clause. They forbid sharing access
  to an account, using someone else's, and selling or providing access to Colab to a third party. The FAQ
  (https://research.google.com/colaboratory/faq.html) forbids using several accounts to get around limits, and on
  free runtimes forbids remote control such as SSH, "bypassing the notebook UI to interact primarily via a web UI",
  web service offerings not related to interactive compute, and distributed computing workers. So a Colab step runs
  in one person's own account; Actopoth never stores a Google password, never splits a job across accounts for more
  GPU time, and never drives a free runtime from outside the notebook.
- **Colab steps are manual.** There is no official way to start a free Colab run from outside a browser. Actopoth
  writes the notebook; the card says "Open in Colab and run all" and lists what the notebook will read, write and
  download; the step waits until the person points it to the outputs. An eval step runs the model inside the notebook
  and writes `metrics.json`; for company jobs a notebook never serves a model to the gateway.
- **TRC (blocked until a grant arrives).** TRC grants free Cloud TPU quota to the person's Google Cloud project for a limited time; "other GCP
  services are not" free, and the FAQ expects small VMs and Cloud Storage buckets to drive the TPUs
  (https://sites.research.google/trc/faq/). TRC quota works with Compute Engine, not Vertex. A TRC step is one action
  (R3, because it can spend money): its card lists creating the TPU VM (type and zone), copying the listed inputs,
  the command, copying the outputs and checkpoints back, and deleting the VM when the command ends, fails or is
  stopped, so a VM is never left running while a card waits. Actopoth uses `gcloud compute tpus tpu-vm create`,
  `scp`, `ssh --command` and `delete`. Which charges a TPU VM adds beyond the TPU is checked on the first bill.
  `[CONFIRM]`
- **The billing guard comes first. Decided (owner, 2026-12-09):** before any VM or storage is created in the TRC
  project, the owner sets up and tests the following. It stays the precondition if a TRC grant arrives:
  1. a Google Cloud project used only for TRC, not locked to its billing account (a locked project cannot have
     billing turned off);
  2. a budget of $1 scoped to that project, with alert emails to the owner at 50%, 90% and 100%
     (https://docs.cloud.google.com/billing/docs/how-to/budgets);
  3. the budget's Pub/Sub notification wired to a function that turns billing off for the project when cost passes
     the budget (https://docs.cloud.google.com/billing/docs/how-to/disable-billing-with-notifications), tested first
     in Google's simulation mode, then with a test budget.

  **The cap is $1. Decided (owner, 2026-12-09):** a hard cap (the billing-off function) plus the billing alert, both
  in place before any TRC use. Before every TRC card, Actopoth reads the project's budgets and
  refuses the step if the budget or its Pub/Sub link is missing; that read is part of the card. Google budgets alert
  and do not cap by themselves, and Google says the billing-off function "doesn't guarantee that you won't spend
  more than your budget", because cost data arrives late. Turning billing off stops every service in the project and
  may delete resources for good. So spending can pass $1 by whatever arrives late, and checkpoints that matter are
  downloaded (section 21.4).

### 21.10 Reuse and effort, rough

| Part | Reused from | New work | Days, rough |
| --- | --- | --- | --- |
| Pipeline schema, step runner, journal | Section 11's journal; Wasl's lease and attempts (`tasks/runner.ts`) | The pipeline format, manifests, step reuse by hash | 4 |
| Queue and targets | The harness's `Governor` for model providers | Slots for this computer, Colab and TRC, waiting reasons | 3 |
| Artifact store and resume | Shadow-git checkpoints for workspace files (section 12) | Content-addressed store, training checkpoint records, Resume | 3 |
| Colab steps, TRC target, billing guard check | Wasl's notebook work as a pattern only | Notebooks written for "run all", the `gcloud` wrapper for TPU VMs, the guard check, output download | 3 |
| Quota ledger | `CallRecord` and `provider_usage` roll-ups (section 17) | GPU and TPU hours, Colab's observed use, TRC days and spending, estimates against actuals | 2 |
| History, compare, sweep table | Wasl's admin tables (`Section.tsx`, `DataTable`) as a pattern only | The pages in `docs/DESIGN.md` §3.11, the internal score table | 3 |
| Weights boundary | The policy engine's deny rules (section 8) | Project classes, inheritance, the deny list | 1 |

About 19 working days, plus the parts of v0.1 the job runner needs (the shell, the sidecar, the policy engine and
the approval card), which are built first because the runner starts before the rest of the app (`docs/ROADMAP.md`,
J1). These are planning numbers, not commitments. `[CONFIRM]`
