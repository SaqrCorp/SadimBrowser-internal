# AGENTS.md: Actopoth

Entry point for coding agents (and humans) working in this repository. Read it
before changing anything. Then read
[SAQR_AGENT_INSTRUCTIONS.md](SAQR_AGENT_INSTRUCTIONS.md) (the Saqr Tech brand,
voice, UI and engineering rules every repository follows),
[brand/SAQR_TECH.md](brand/SAQR_TECH.md) (who Saqr Tech is; wins on conflict)
and [.agents/memory/](.agents/memory/MEMORY.md).

This file is a map and a contract, not a mirror of the code. It follows the
template in SAQR_AGENT_INSTRUCTIONS.md §7.2. Update it in the same commit as
every change (section 8).

## 1. 30-second summary

**Status: planning. No application code exists.** Actopoth (أكتوبوث) is a
planned agentic app by Saqr Tech: a person describes a goal, Actopoth writes a
plan, carries it out with tools on the person's own computer using a lead agent
and up to 8 parallel arms, asking before every action, checks the result
against the plan, and delivers files with a walkthrough and Undo for every
change. Planned for people who work in Arabic and English, starting with the
Saqr Tech team (`docs/VISION.md`).

Owner decisions, 2026-12-09: every action asks (no auto-run), the Arabic name
«أكتوبوث», mark concept A with a four-arm small version, Wasl's rounded UI,
and shared code vendored from Wasl at a pinned commit (`.agents/memory/`).
Also: Actopoth is its own product, not a Wasl skin (`docs/DESIGN.md` §1); the
octopus is its mascot, with a full state system (`docs/DESIGN.md` §4,
`brand/mascot/`); it is planned as the workflow engine for Saqr Tech's own
model jobs, Zaki included (`docs/ARCHITECTURE.md` §21); Zaki may be open
weight, CGS and Sidra may not (`.agents/memory/model-weights-boundary.md`).
Later the same day: company jobs run on Google Colab and TPU Research Cloud,
never Kaggle, and TRC only after a $1 hard cap and billing alert
(`.agents/memory/company-compute.md`). TRC is not available: the application
was sent on 2026-05-24 and has had no reply, so the TRC target is blocked
until a grant arrives and free Colab is the only cloud compute; ArabicMMLU and MadinahQA scores stay
internal (`.agents/memory/noncommercial-benchmarks.md`); one approved
long-running command is one action; the job runner starts before Wasl's gate.

Proposed stack: a Tauri v2 desktop app (desktop through v1.0 is assumed, not
confirmed `[CONFIRM]`), a React 19 and Vite
renderer on Wasl's design system, a Node 24 agent sidecar on loopback, and the
TWLM Playground's Python sidecar for local models. It reuses Wasl's harness,
tool-call parsing, web tools, sandbox, MCP client and parallel helpers through
shared packages (`docs/ARCHITECTURE.md`). Budget: $0 (`.agents/memory/zero-budget.md`),
except the machines around TRC's free TPUs, under a $1 billing guard, if a
TRC grant arrives (none so far).

The job runner for Saqr Tech's model work (`docs/ROADMAP.md`, J1 and J2) may
start now (owner, 2026-12-09). The rest of the app waits for Wasl's gate: 20
weekly users (Wasl `docs/GROWTH_STUDY.md` §11). That wait is assumed, not
confirmed `[CONFIRM]`; so are users bringing their own model keys plus local
models.

## 2. Fast facts

| | |
| --- | --- |
| Package manager | Proposed: npm 11 workspaces, Node 24, as in Wasl `[CONFIRM]`. Nothing to install yet |
| Dev / build / lint / test | None yet (docs only) |
| Deploy | Proposed: signed desktop installers from v1.0; no hosted service before then (`docs/ROADMAP.md`) `[CONFIRM]` |
| CI | None yet. New workflows run on Blacksmith runners (`blacksmith-4vcpu-ubuntu-2604` unless a job needs more), with actions pinned by commit. |
| Licence | `[CONFIRM]` Not chosen. The repository is private; add a `LICENSE` once decided. |
| Branches | `main`; feature branches `<github-login>/<slug>` |

## 3. Repository map

| Path | Purpose | Contract |
| --- | --- | --- |
| `AGENTS.md` | This map | Update with every change |
| `CLAUDE.md` | Points agents that read `CLAUDE.md` here | Keep it a pointer |
| `CHANGELOG.md` | Every change, one row each | Append a row with every change |
| `SAQR_AGENT_INSTRUCTIONS.md` | Org-wide brand, voice, UI and engineering rules, copied from SaqrCorp/Wasl | Shared across repositories; change it upstream first |
| `brand/SAQR_TECH.md` | Source of truth for who Saqr Tech is, copied from SaqrCorp/saqrcorp.github.io | Wins on conflict; `[CONFIRM]` items need a founder decision |
| `brand/concepts/` | Mark sketches in Wasl's line language, described in `README.md`: `a-mantle.svg` (chosen), `a-mantle-small.svg` (its four-arm version under 32 px), `b-bubble-kin.svg` and `c-hub.svg` (not chosen) | A is the mark (owner, 2026-12-09); final artwork still needs the size and contrast checks in `README.md` |
| `docs/VISION.md` | What Actopoth is, how it differs from Wasl, who it is for, why, the name, principles, honest limits, the Wasl gate and the job runner that starts before it | Status stays "planning" until code exists |
| `docs/RESEARCH.md` | Teardowns of 10 agent products, what Wasl already has for reuse, a feature matrix, the core loop, free tiers with limits, prices and URLs (checked 2026-12-08 and 2026-12-09) | Re-check a vendor's page before relying on a row; every row has a source |
| `docs/ARCHITECTURE.md` | Proposed design: platform, components, layout, what to extract from Wasl and the playground (with rough effort), the run, arms, risk tiers, sandbox, browser, schedules, checkpoints, MCP, skills, memory, artifacts, git, budgets, routing, security, gaps, and the workflow engine for Saqr Tech's model jobs (§21) | Describes plans, not code; update when a decision lands |
| `docs/ROADMAP.md` | The job runner first (J1 Jobs, J2 Sweeps and notebooks, before Wasl's gate), then milestones v0.1 to v1.0, each with a demo, what is free and its risks | Every paid item has its price and `[CONFIRM]` |
| `docs/DESIGN.md` | What makes Actopoth not Wasl (shared pieces, own colours, layout and voice), the not-allowed list, agent surfaces (plan, arms, approvals, checkpoints, artifacts, budget), the mascot's state system (§4), voice, EN and AR terms | Check every UI change against it and Wasl `docs/UI_PRINCIPLES.md` |
| `.agents/memory/` | Durable decisions that are easy to regress, indexed in `MEMORY.md` | One file per decision |
| `.agents/memory/zero-budget.md` | The $0 rule: free limits, later price and source URL for every service | Applies to every dependency and service |
| `.agents/memory/strict-approvals.md` | Every action asks before it runs; tiers set the card's wording only | Owner decision, 2026-12-09 |
| `.agents/memory/brand-identity.md` | The name «أكتوبوث», mark A with its four-arm small version, Wasl's rounded UI | Owner decision, 2026-12-09 |
| `brand/mascot/` | Sketches of the mascot's states (19 at 96 px, 6 small poses for 16 and 24 px), described in `README.md` | Spec in `docs/DESIGN.md` §4; sketches until checked at size |
| `.agents/memory/model-weights-boundary.md` | Zaki may be open weight; CGS and Sidra weights and anything derived stay closed | Owner decision, 2026-12-09 |
| `.agents/memory/company-compute.md` | Company jobs on this computer, Colab and TPU Research Cloud, never Kaggle; TRC only after the billing guard; TRC not available (applied 2026-05-24, no reply) | Owner decision, 2026-12-09; TRC status from the December 2026 audit |
| `.agents/memory/noncommercial-benchmarks.md` | ArabicMMLU and MadinahQA (CC BY-NC 4.0) run internally; their scores never reach a public report | Owner decision, 2026-12-09 |
| `.agents/memory/vendored-shared-code.md` | Wasl's shared packages vendored into `vendor/saqr` at a pinned commit | Owner decision, 2026-12-09 |
| `.github/` | Code of conduct, contributing, governance, security, support, CODEOWNERS, issue and pull request templates (from twlm-playground, made general) | Keep links pointing at this repository |
| `.editorconfig`, `.gitattributes` | Editor settings and line endings | |

## 4. How the system actually works

Nothing is built. The planned flow, in one paragraph (details in
`docs/ARCHITECTURE.md` §3 and §6): the renderer sends a request and a folder to
the agent sidecar through the Rust host; the lead agent writes a plan (steps,
risk tier, budget, "done when"); the user approves or edits it; arms carry out
steps, each tool call passing one policy engine (deny rules, then an approval
card for every action; tiers R0 to R3 set the card's wording); every change is
checkpointed in a shadow git repository; a
separate verifier checks each step against its "done when"; the run ends with
deliverables and a walkthrough. Model calls go through Wasl's harness to the
user's own keys or local models. Replace this section with the real flow when
the first code lands.

## 5. Invariants

- English and Arabic are equal. Every user-facing string exists in both;
  Arabic is written natively, never machine-translated; layouts work
  right-to-left.
- Every public claim points to something that exists (the proof rule). Docs
  describe Actopoth as planned until it is built.
- No hype words. See SAQR_AGENT_INSTRUCTIONS.md §1.5 and brand/SAQR_TECH.md.
- $0 budget: every service states its free limits, later price and source URL
  (`.agents/memory/zero-budget.md`).
- Every action asks before it runs, read-only ones included; no approval is
  remembered and there is no mode that skips the card. Risk tiers set how the
  card reads, never whether it appears (owner, 2026-12-09;
  `.agents/memory/strict-approvals.md`, `docs/ARCHITECTURE.md` §8).
- Every dependency gets a one-line reason in a dependency record
  (`docs/DEPENDENCIES.md` once there is one).
- Report results honestly. Never claim something works that was not run.
- Never commit secrets.

## 6. Quick lookup

| I want to… | Go to |
| --- | --- |
| Check brand, voice or naming | `brand/SAQR_TECH.md`, `SAQR_AGENT_INSTRUCTIONS.md` §1 |
| Check UI rules (palette, contrast, RTL) | `docs/DESIGN.md`, `SAQR_AGENT_INSTRUCTIONS.md` §2 |
| Know what Actopoth is for | `docs/VISION.md` |
| See how a part is planned to work | `docs/ARCHITECTURE.md` |
| Check what a service costs, or its free limits | `docs/RESEARCH.md` §4 |
| See what comes next | `docs/ROADMAP.md` |
| Review the mark concepts | `brand/concepts/README.md` |
| See the mascot's states | `docs/DESIGN.md` §4, `brand/mascot/` |
| Plan a model job (Zaki, CGS, Sidra) | `docs/ARCHITECTURE.md` §21, `.agents/memory/model-weights-boundary.md` |
| Choose where a model job runs | `docs/ARCHITECTURE.md` §21.9, `.agents/memory/company-compute.md` |
| Report or handle a security issue | `.github/SECURITY.md` |

## 7. Known drift, gotchas and open questions

- The repository holds docs only. Sections 2 and 4 describe proposals until the
  first code lands.
- Wasl's growth study says not to start Actopoth until Wasl has 20 weekly
  users (Wasl `docs/GROWTH_STUDY.md` §11). The owner allowed the job runner
  (J1, J2) to start now (2026-12-09). Shared-package extraction inside Wasl
  also goes now; the rest of the app after the gate is assumed, not
  confirmed. `[CONFIRM]`
- The plan follows `SAQR_AGENT_INSTRUCTIONS.md` §4.2 ("Never auto-execute tool
  calls emitted by a language model") with no exception: every action asks
  (owner, 2026-12-09). Wasl's helpers and some of its MCP reads run at once;
  code reused from Wasl must gain the approval pause (`docs/ARCHITECTURE.md`
  §7, §13).
- Wasl has an MCP client (`packages/core/src/mcp/`, remote Streamable HTTP
  servers and tools only) and read-only parallel helpers (`spawn_agents`,
  `packages/core/src/agents.ts`, `router/agents.ts`, `router/agentLoop.ts`;
  at most 3). The plan extracts them as `@saqr/mcp` and `@saqr/agents`; stdio
  and localhost MCP servers, arms that write, and parallel tool calls within
  one model pass are new work (`docs/ARCHITECTURE.md` §5 and §20).
- `@wasl/core` is private and workspace-only with no build step. Shared
  modules are vendored into `vendor/saqr` at a pinned Wasl commit (owner,
  2026-12-09); vendored copies can drift, so `scripts/sync-shared.mjs` must
  fail on any local edit.
- Kaggle's terms allow only "internal, personal, non-commercial use", so
  Saqr Tech's jobs never run there (owner, 2026-12-09); its figures in
  `docs/RESEARCH.md` §4 are reference only. Free Colab must stay a manual,
  interactive notebook in one person's own account. TRC's VMs and storage cost
  money: the billing guard with a $1 hard cap and alert
  (`docs/ARCHITECTURE.md` §21.9) comes before any of them, and Google says it
  can still be passed by late cost data. Closed Sidra and CGS work may run on
  TRC if a grant arrives (with a public write-up, no weights released) and in
  private Colab; `KarimSaqr/Sidra-300m` stays private (owner, 2026-12-09).
- TRC was recorded here as if granted ("The TRC grant's size and term are
  `[CONFIRM]`"). The December 2026 audit (SaqrCorp/saqrcorp.github.io
  `brand/audit/2026-12/10-founder-decision-brief.md` decision 13, `09-roadmap.md`
  §9.7) found it was never granted: the application was sent on 2026-05-24 and
  has had no reply. TRC is not available. The TRC target and the TRC parts of
  J2 (`docs/ROADMAP.md`, `docs/ARCHITECTURE.md` §21.9) are blocked until a
  grant arrives, and free Colab is the only cloud compute. The billing guard
  with its $1 cap stays the precondition if a grant arrives.
- SaqrCorp/ZakiPipeline, CGS-Research and D-MoE-Research hold docs only
  (checked 2026-12-09); the job examples in `docs/ARCHITECTURE.md` §21 are
  illustrations, not their scripts. D-MoE's weights class is per model: open
  only when built on Zaki and marked open by the owner, closed otherwise and by
  default (`.agents/memory/model-weights-boundary.md`).
- TWLM Playground requires sharp corners; Actopoth uses Wasl's rounded UI
  (owner, 2026-12-09; `docs/DESIGN.md` §7). Do not copy the playground's
  style rules here.
- Free-tier facts in `docs/RESEARCH.md` §4 change often; Colab publishes no
  usage limits, so the 3-hour Colab step with a checkpoint every 30 minutes is
  a planning assumption `[CONFIRM]`.
- `SAQR_AGENT_INSTRUCTIONS.md` and `brand/SAQR_TECH.md` are copies. When the
  originals change in SaqrCorp/Wasl or SaqrCorp/saqrcorp.github.io, copy them
  again.

## 8. Update protocol

| Your change | Update |
| --- | --- |
| New file or folder | A row in section 3 |
| Changed behaviour | The file's row in section 3, and section 4 |
| New dependency | The dependency record, then section 2 or 4 if it changes how things work |
| New gotcha or drift found | A bullet in section 7 |
| Fixed something in section 7 | Remove or update that bullet |

Then append one row to `CHANGELOG.md`:
`| YYYY-MM-DD | <agent or handle> | <scope> | <one imperative line> | <paths> |`
