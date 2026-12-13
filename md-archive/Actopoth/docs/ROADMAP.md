# Roadmap

The job runner (J1, J2), then milestones from v0.1. Each has a result that can be shown in a few minutes, what it
costs (everything is $0 except the machines around TRC's TPUs, under the billing guard, if a TRC grant arrives;
`.agents/memory/zero-budget.md`), and its risks. TRC is not available: the application was sent on 2026-05-24 and has
had no reply, so the parts that rely on it are blocked until a grant arrives and free Colab is the only cloud compute. Nothing on this page is built. Free limits and their sources are in
`docs/RESEARCH.md` §4; the design is `docs/ARCHITECTURE.md`.

## Before v0.1: the gate

Wasl's growth study says: "Do not start Actopoth or a second product until Wasl has 20 weekly users"
(`Wasl: docs/GROWTH_STUDY.md` §11). This plan respects that by splitting the work:

- **Now, inside Wasl:** extract the shared packages, `@saqr/mcp` and `@saqr/agents` included (`docs/ARCHITECTURE.md`
  §5.1, about 2 days for those two). This tidies Wasl's code and makes nothing new for users, so it does not compete
  with Wasl's growth.
- **Now, in Actopoth: the job runner (J1 and J2 below).** Decided (owner, 2026-12-09): Saqr Tech's job runner may
  start before the gate. It brings forward only the parts of v0.1 it needs; the rest of the app waits.
- **After the gate:** the rest of the app, v0.1 onwards. `[CONFIRM]` Assumed, not confirmed: the owner kept this
  recommendation on 2026-12-09 without deciding it separately.

## The job runner (starts now)

Formerly v0.8 and v0.9. Both serve the team's model work (`docs/ARCHITECTURE.md` §21) and need no users outside
Saqr Tech.

### J1 "Jobs" (pipelines, queue, resume)

**Demo:** in a checkout of SaqrCorp/ZakiPipeline, a three-step pipeline runs on this computer: clean 40 shards of an
Arabic and English text sample, train a tokenizer on them, write a short report. Each step asks once with its full
scope (command, inputs and their sizes, outputs, estimate). Halfway through cleaning, the app is quit; on reopening,
the job shows "Stopped after shard 23" and Resume asks; cleaning continues from shard 24. The job is then run again
with one changed parameter: the cleaning step shows "Reused from job 1" and only the tokenizer and the report run.
History shows both jobs side by side.

| Scope | Notes |
| --- | --- |
| From v0.1, built first: Tauri shell, renderer with Wasl's tokens, agent sidecar, policy engine and approval card, model calls through `@saqr/harness` | v0.1, `docs/ARCHITECTURE.md` §8, §17 |
| Pipeline schema, step runner, journal, manifests and step reuse by hash | §21.1, §21.4 |
| Every step asks: one approved long-running command is one action (owner, 2026-12-09); bookkeeping named on its card | §21.2 |
| Local queue with slots for this computer; waiting reasons in words | §21.3 |
| Training checkpoints recorded, Resume | §21.4 |
| Run history with compare and JSONL or CSV export; Home, Jobs, Queue and History pages | §21.6, `docs/DESIGN.md` §3.10, §3.11 |
| Weights class per project and the deny rules; closed-weight jobs on this computer only | §21.8 |
| Model steps one at a time, on one model; the shared pool of arms comes with v0.2 | §21.5 |

**Free:** yes (the team's own machines).
**Effort, rough:** about 11 of the 19 days in `docs/ARCHITECTURE.md` §21.10, plus the v0.1 parts in the first row.
**Risks:** ZakiPipeline has no pipeline code yet (2026-12-09), so the demo needs its first scripts; with every step
asking, a pipeline advances only as fast as someone answers at step boundaries; large datasets fill a laptop's disk.

### J2 "Sweeps and notebooks" (Colab, TPU Research Cloud, evaluation sweeps, quota ledger)

**Status of the TRC parts: blocked until a TRC grant arrives.** The application was sent on 2026-05-24 and has had no
reply. The Colab step, the sweep table, the internal score table and the weights rule do not need TRC; the TPU VM
sweep below waits for a grant.

**First, the billing guard (owner step, decided 2026-12-09):** before any VM or storage exists in the TRC project, a
$1 budget scoped to the project, alert emails to the owner, and a function that turns billing off when the budget is
passed, tested in simulation and then with a test budget (`docs/ARCHITECTURE.md` §21.9). The cap is $1, a hard cap
plus the billing alert, set before any TRC use (owner, 2026-12-09).

**Demo:** an evaluation sweep of 3 Zaki checkpoints against 4 benchmarks, ArabicMMLU and MadinahQA among them,
written as one sweep command for a TPU VM on TRC. Its card lists all 12 configurations, the VM's type and zone, its
deletion at the end, the estimate in TPU hours and the estimated cost against the budget left; Actopoth has checked
that the budget and its billing-off link exist. The job page shows the step's progress; the outputs come back into
the job folder; the VM is deleted. History shows the sweep as one sortable table, with the ArabicMMLU and MadinahQA
rows in the separate table marked "Internal", and "Export for publishing" leaves them out. Then a tokenizer run on
Colab: Actopoth writes the notebook, the card says "Open in Colab and run all", the run checkpoints to Drive every 30
minutes, and the outputs come back when the person points the step to them. Last, a CGS job tries to push its
tokenizer to a public Hugging Face repository and is refused by the weights rule before any card appears.

| Scope | Notes |
| --- | --- |
| The billing guard check before every TRC card; refuse without a budget and its Pub/Sub link | §21.9 |
| TPU Research Cloud target through `gcloud` with the person's own sign-in; the VM deleted when the step ends | §21.9 |
| Colab as a manual step in one person's own account, checkpoints every 30 minutes | §21.4, §21.9 |
| Sweep as one action listing every configuration; sweep table in History | §21.2, `docs/DESIGN.md` §3.11 |
| Internal score table for non-commercial benchmarks (ArabicMMLU, MadinahQA), left out of every export for publishing | §21.6 |
| Quota ledger: Colab's observed use, TRC's quota, days left and spending, estimates against actuals | §21.7 |

**Free:** Colab's free tier and TRC's TPUs are $0. The VMs and storage that drive the TPUs are not; they are the one
paid item before v1.0, allowed by the owner on 2026-12-09 under the billing guard and its $1 cap, and only if a TRC
grant arrives (none so far).
**Effort, rough:** about 8 of the 19 days in §21.10.
**Timeline on free Colab:** Colab publishes no usage limits, so a Colab step is planned as at most 3 hours of work
with a checkpoint every 30 minutes; a 12-hour training run is four steps, and each asks. These are assumptions until
the quota ledger has real sessions. `[CONFIRM]`
**Closed work (owner, 2026-12-09):** closed Sidra and CGS jobs may run on TRC if a grant arrives, with a public write-up of the research
and no weights released, and in private Colab notebooks (`docs/ARCHITECTURE.md` §21.8). `KarimSaqr/Sidra-300m` on
Hugging Face stays private.
**Risks:** Colab can end a session early or refuse a GPU; TRC has not answered the 2026-05-24 application, and a
grant, if one comes, is for a limited time (term and size come with it, `[CONFIRM]`); a write-up for closed work must describe the research without leaking closed
artifacts; the billing guard reacts to late cost data
and may stop and delete the project's resources, so checkpoints are downloaded; non-commercial scores must never
reach a public report.

## Milestones (after the gate)

### v0.1 "One arm" (desktop, single agent)

**Demo:** pick a folder with a CSV of sales figures and ask, in Arabic, for a two-page report in Arabic and English.
Actopoth shows a plan card with three steps, their risk tier and a "done when" each; the user presses Start; it asks
to read the CSV, then to write a `.docx` with a chart, then to open the file to check that it has two pages and both
languages, and the user allows each; it delivers the file with a walkthrough. The user presses Undo on the run and
the folder is back as it was.

| Scope | Notes |
| --- | --- |
| Tauri v2 shell, renderer with Wasl's tokens and icons, English and Arabic with right-to-left | `@saqr/ui`, `@saqr/i18n` |
| Agent sidecar on loopback with a per-launch token | Playground `sidecar.rs` pattern |
| Plan, act, verify, deliver with one agent | `docs/ARCHITECTURE.md` §6 |
| Tools: read, write and list files in the workspace; sandboxed shell on macOS and Linux; web search; `fetch_url`; Python via the machine or Pyodide | `@saqr/web-tools`, sandbox runtime |
| Policy: deny rules, then an approval card for every action; R0 to R3 set the card's wording | §8 |
| Shadow-git checkpoints, change cards with Undo | §12 |
| Models: the user's Groq key (BYOK) and local Ollama, through `@saqr/harness` | §17, §18 |
| Run budget and the cost meter (real and list price) | §17 |

**Free:** all of it. Groq free plan (200K tokens a day per model), Ollama and the user's machine, Blacksmith CI
(3,000 free minutes a month), unsigned builds.
**Risks:** the sandbox runtime is a research preview and may change; Windows sandboxing is newer than the macOS and
Linux paths, so Windows may ship with sandboxed shell off and every command asking; unsigned macOS builds show a
warning until the $99 a year Apple Developer Program is paid.

### v0.2 "Arms" (parallel sub-agents)

**Demo:** "Compare the published savings rates of 12 banks in Egypt in a table, with a source for each number." The
plan shows the lead and 3 arms; each search and page read asks, and the cards queue in the arms strip, which shows
each arm's current step, tokens and time; the table arrives with a citation per cell, and every claim the verifier
could not match to its source is marked unclear.

| Scope | Notes |
| --- | --- |
| Orchestrator with up to 8 arms (3 by default on free models), fresh context, tool allowlists, per-arm budgets, adapted from Wasl's `spawn_agents` helpers (`@saqr/agents`, the loop in `router/agentLoop.ts`) | §7 |
| Router across Groq models and a Gemini free key; harness buckets shared by all arms | §18 |
| Verifier per claim with search (Wasl's `checkAnswer` approach) | §6 |
| Background runs and a Tasks view; a run waiting for approval says so in the Tasks view and notifies | §11 |
| One pool of 8 arms shared by runs and the job runner's model steps (J1, J2) | §21.5 |

**Free:** yes, within about 100 agent steps a day per Groq key (`docs/RESEARCH.md` §4.1).
**Effort, rough:** about 5 days for arms with reuse, against about 10 written new (`docs/ARCHITECTURE.md` §5.4).
Research arms are Wasl's read-only helpers with Actopoth's limits and an approval pause before each tool call, so
this demo needs no write tools.
**Risks:** free limits make wide fan-outs slow; the demo must say how long it took and how many tokens it used. Bank
pages may block automated reading; the plan must show what could not be read. With every action asking, 12 banks
mean a few dozen approvals; if that is too slow in practice, the fix is a smaller plan, never skipped cards
(`.agents/memory/strict-approvals.md`).

### v0.3 "Hands on the web" (browser arm)

**Demo:** "Find three flats under a given rent near a metro station on two listing sites and put them in a sheet."
The browser arm opens in the artifacts pane; the user approves each visit and each search on the sites; Actopoth
stops at a sign-in wall and asks the user to take over; screenshots of each listing are kept as evidence.

| Scope | Notes |
| --- | --- |
| Playwright in its own Chromium profile, live view, Stop and Take over | §10 |
| Every browser step asks; a visit approved is not a form approved; uploads name the file; sign-in and payment pages blocked | §8, §10 |
| Screenshots and recordings as artifacts | §15 |

**Free:** yes (Playwright Apache-2.0, the user's machine).
**Risks:** site terms and bot checks; page content as prompt injection (data, never instructions, §19); Chromium
download size for the installer.

### v0.4 "Code" (git, worktrees, review)

**Demo:** open a small repository, ask for a fix to an open issue. Two arms try different approaches in their own
worktrees; the review arm reads both diffs and recommends one; the user picks it, Actopoth runs the tests, commits
with the user's identity and opens a pull request after the user approves the push.

| Scope | Notes |
| --- | --- |
| Git tools, a worktree per arm, diff review, merge of an arm's work as a reviewed diff | §16 |
| Review arm with severity-ordered findings | §16 |
| Pull requests through the GitHub CLI or a user token in the keychain | §16 |

**Free:** yes (git, GitHub free for public and private repositories, the GitHub CLI).
**Risks:** large repositories exceed free model context; worktree cleanup must never drop uncommitted work.

### v0.5 "Connections" (MCP, skills, memory)

**Demo:** connect a local MCP server (for example a filesystem or a notes server) and a `SKILL.md` that formats
weekly reports; ask for this week's report; the skill loads only when the request matches it; the model proposes
remembering the report's recipient and the user presses Save.

| Scope | Notes |
| --- | --- |
| MCP client: Wasl's Streamable HTTP client and OAuth (`@saqr/mcp`) plus a new stdio transport and loopback servers; local servers inside the sandbox; risk tiers from Wasl's `toolAccess` | §13 |
| Agent Skills (`SKILL.md`), Wasl's "/" modes as built-in skills, custom arm files | §13 |
| `AGENTS.md` as project instructions, proposed memories | §14 |

**Free:** yes (Saqr Tech's own client; the MCP SDK, Apache-2.0 and MIT, only as a fallback).
**Effort, rough:** about 3 days for MCP with reuse, against about 10 written new (`docs/ARCHITECTURE.md` §5.4).
**Risks:** third-party MCP servers are code from strangers; installing one is R2 and it runs sandboxed.

### v0.6 "Later" (schedules and more models)

**Demo:** schedule "every Sunday at 9, summarise the new issues in this repository and draft replies"; on Sunday,
with the app open in the tray, Actopoth writes the plan and sends a notification; the user opens it and approves each
read of the issues and each draft; posting a reply asks again; the run log keeps every step.

| Scope | Notes |
| --- | --- |
| Schedules on the desktop that prepare a run and notify (lease, 3 attempts, missed runs reported); no unattended mode | §11 |
| Local TWLM through the playground sidecar as the small-step tool-call proposer | §18 |
| The user's own Kaggle or Colab notebook through Wasl's beta stream (personal use only; never Saqr Tech's jobs) | §18, §21.9 |

**Free:** yes on the desktop. The optional gateway for notebooks runs on Workers Free (Durable Objects with SQLite are
on the Free plan).
**Risks:** Kaggle's terms allow only personal, non-commercial use and free Colab allows no web services, so this row
stays personal; schedules do not run when the computer is off, and the app must say so.

### v0.7 "Web companion" (optional) `[CONFIRM]`

**Demo:** open a run from a phone browser, read its walkthrough, and answer its waiting approval cards. Runs still
execute on the desktop: with every action asking (owner decision, 2026-12-09), a cloud run would only wait for a
person, so cloud runs are dropped.

**Free:** within Workers Free (100,000 requests a day, 10 ms CPU per invocation) and Durable Objects with SQLite.
**Risks:** the first time any user data leaves the device; it needs accounts, a privacy policy and a security review,
which Wasl already has and Actopoth would reuse. An approval answered from a phone must show the same full scope as
the desktop card.

### v1.0 "Release"

**Demo:** signed installers for Windows, macOS and Linux with automatic updates; a public page with an evaluation of
the core loop (tasks, pass rate of the verifier against human checks, tokens per task) and its method, in English and
Arabic.

**Free:** Linux builds and updates. **Costs later:** macOS signing and notarisation, $99 a year; a Windows signing
certificate (price not checked).
**Risks:** the proof rule (`brand/SAQR_TECH.md` §5): no public claim before the evaluation is published with its
method. ArabicMMLU and MadinahQA scores stay out of it (`.agents/memory/noncommercial-benchmarks.md`).

## After v1.0 (not scheduled)

Cloud sandboxes when there is revenue (Cloudflare Containers from $5 a month plus usage), computer use beyond the
browser, team features. Each needs a cost line in this page before it starts. Any approval mode that lets an action
run without asking is ruled out by the owner's decision of 2026-12-09 and `SAQR_AGENT_INSTRUCTIONS.md` §4.2.
