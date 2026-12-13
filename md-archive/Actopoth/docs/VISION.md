# Vision

**Status: planning. Nothing is built.** Every sentence on this page describes an intention, not a product. Items
marked `[CONFIRM]` need the owner's decision; decisions the owner took are marked with their date. Arabic text,
other than the name, is a draft for the owner's review. `[CONFIRM]`

## 1. What Actopoth is

Actopoth is a planned agentic app by Saqr Tech. A person describes a goal; Actopoth writes a plan, carries it out
with tools on the person's own computer, checks its own work against the plan, and delivers files with a short
account of what it did and what it could not do.

Its loop is four words: **plan, act, verify, deliver** («خطّط، نفّذ، تحقّق، سلّم»).

- **Plan:** a plan card with steps, the tools each step needs, its risk tier and a "done when" line. The person can
  comment on any step before anything runs.
- **Ask:** every action asks the person before it runs, reading a file or a page included. Nothing runs on its own
  (owner decision, 2026-12-09).
- **Act:** a lead agent and up to 8 arms (sub-agents) work in parallel, each with a fresh context, its own tool
  list and its own budget.
- **Verify:** a separate check reads the result against each "done when" line and against its sources, and marks
  what it could not confirm as unclear.
- **Deliver:** files, a walkthrough, sources, and a list of what changed, with Undo for every change to the
  person's files.

Draft tagline: "Actopoth plans, acts, checks and delivers." «أكتوبوث يخطّط وينفّذ ويتحقّق ويسلّم.» `[CONFIRM]`

### Actopoth is not Wasl

**Decided (owner, 2026-12-09): Actopoth is its own product, distinct from Wasl.** Wasl is a place to talk with Saqr
Tech's models; Actopoth is a place to hand over work and watch it done. They share code underneath and nothing a
person sees first.

- **Shared:** the packages vendored from Wasl at a pinned commit (the model harness, tool-call parsing, web tools,
  sandbox, MCP client, parallel helpers, i18n), Wasl's design tokens (type, space, radius, motion, contrast) and its
  primitives (icons, dialogs, menus, toasts, skeletons, form controls). Details: `docs/ARCHITECTURE.md` §5,
  `docs/DESIGN.md` §1.
- **Actopoth's own:** its name «أكتوبوث» and mark, the octopus mascot and its states, a home that lists work and what
  waits for you instead of a chat, a three-pane run view, a job queue and run history, a cooler use of the Saqr
  palette with a gold primary button, and a voice that reports work instead of chatting (`docs/DESIGN.md` §1, §3,
  §4, §5).

How each part is planned to work: `docs/ARCHITECTURE.md`. What other products do and what we take from them:
`docs/RESEARCH.md`. When each part is planned: `docs/ROADMAP.md`. How it looks and speaks: `docs/DESIGN.md`.

## 2. Who it is for

1. **The Saqr Tech team, from day one.** Research write-ups, code changes across Wasl and the playground, release
   notes in two languages, and the long jobs behind Saqr Tech's models: data cleaning, tokenizer training, evaluation
   sweeps and notebook runs for the Zaki models (SaqrCorp/ZakiPipeline) and the CGS and Sidra research
   (`docs/ARCHITECTURE.md` §21). If it does not save the team time, it is not ready for anyone else.
2. **People in the Middle East and North Africa who work in Arabic and English.** Students, analysts, freelancers
   and small teams who need a report, a spreadsheet, a comparison or a code change, in either language or both,
   with right-to-left documents that are correct.
3. **People who will not send their files to a server.** Actopoth runs on their computer and uses their own model
   keys or local models.

Not planned for v1.0: teams with shared workspaces, hosted runs for people without a computer, or anything that
needs Saqr Tech to hold user files. `[CONFIRM]`

## 3. Why

Agent products in 2026 are capable but ask for a lot of trust (`docs/RESEARCH.md` §2 and §5):

- **They act without showing their plan,** or show it after the fact. Actopoth shows the plan first, asks before every
  action, and keeps an Undo for every change.
- **They report success without checking.** Actopoth's verify step is a separate check with its own prompt, and it
  says "could not confirm" when it cannot.
- **They need a subscription or a cloud sandbox.** Actopoth is planned to run at $0: the person's machine, their own
  free model keys, local models (`.agents/memory/zero-budget.md`).
- **Arabic is an afterthought.** Actopoth's interface, plans, walkthroughs and documents are planned in both
  languages from the start, with Arabic written natively.

## 4. The name

**Actopoth** joins *acto* (acting, doing) and *poth* (a tone, the voice it acts in), and sounds like *octopus*: one
head, many arms. The arms are the parallel agents. The head plans and checks; the arms act.

Arabic name: **«أكتوبوث»** (owner decision, 2026-12-09), a transliteration, so the brand reads the same in both
languages. A name built on «أخطبوط» (octopus) was not chosen.

Under Saqr Tech's endorsed-brand model (`brand/SAQR_TECH.md` §4), it keeps its own name and mark and is signed
"by Saqr Tech" («من صقر تك»). Status label until a public preview exists: "In development" («قيد التطوير»).
`[CONFIRM]`

Mark: concept A, the mantle, with a four-arm version for small sizes (owner decision, 2026-12-09). Concepts B and C
were not chosen. All three and the small version: `brand/concepts/README.md`. The octopus is also the mascot: its
head is the lead agent, its eight arms the parallel arms, and its poses say what Actopoth is doing
(`docs/DESIGN.md` §4, `brand/mascot/`).

## 5. Principles

Saqr Tech's four principles (`brand/SAQR_TECH.md` §3), and what each means for Actopoth:

| Saqr Tech principle | What it means in Actopoth |
| --- | --- |
| Safe by design | Every action asks before it runs, reading included, and no approval is remembered (owner decision, 2026-12-09; `SAQR_AGENT_INSTRUCTIONS.md` §4.2). Four risk tiers decide how each request reads. Changes are checkpointed. Commands run in a sandbox. Web pages and files are data, never instructions. |
| Private by default | Runs, files, memories and keys stay on the device. Nothing is sent to Saqr Tech. Model calls go to the provider the person chose, and the app says which. |
| Technology that serves | The plan is the person's to edit. The walkthrough explains what was done so they can do it themselves next time. No streaks, no engagement prompts. |
| Open research | The evaluation of the core loop (tasks, verifier accuracy against human checks, tokens per task) is published with its method before any public claim about quality (`brand/SAQR_TECH.md` §5). |

## 6. Honest limits

- **Free models are slow for wide work.** Groq's free plan allows about 100 agent steps a day per key per model
  (`docs/RESEARCH.md` §4.1). A large fan-out will take minutes and will say so.
- **Asking costs clicks.** A research run with a dozen searches and page reads asks a few dozen times. The owner
  chose that over any action running on its own; the design keeps the cards quick to answer (`docs/DESIGN.md` §3.4).
- **Nothing runs unattended.** A schedule prepares a run and notifies the person, who approves each action; the
  computer must be on and the app open (in the tray). There is no hosted runner.
- **Some things are not in Wasl yet.** The plan reuses Wasl's harness, tool-call parsing, web tools, sandbox, design
  system, MCP client and parallel helpers. Wasl's MCP client reaches remote servers only, and its helpers only read,
  at most 3 at a time; local MCP servers, arms that change files, and parallel tool calls within one model pass are
  new work (`docs/ARCHITECTURE.md` §20).
- **Company jobs run on Colab and TPU Research Cloud, not Kaggle.** Kaggle's terms allow only "internal, personal,
  non-commercial use", so Saqr Tech's jobs never go there (owner, 2026-12-09). Free Colab gives at most 12 hours a
  session and publishes no usage limits, so long training is cut into steps that resume from checkpoints. TRC's
  TPUs are free but the machines and storage around them are not; a spending cap and billing alert come before any
  of them, and Google says even that cap can be passed by late cost data (`docs/ARCHITECTURE.md` §21.9). TRC is not
  available: the application was sent on 2026-05-24 and has had no reply, so jobs planned for TRC are blocked until
  a grant arrives and free Colab is the only cloud compute.
- **Some benchmark scores stay internal.** ArabicMMLU and MadinahQA are non-commercial (CC BY-NC 4.0). Saqr Tech
  runs them, and their scores stay out of every public report until a legal reading says otherwise
  (`.agents/memory/noncommercial-benchmarks.md`).
- **Closed weights stay closed.** Zaki models may be released as open weights; CGS and Sidra weights may not, and a
  D-MoE model is open only if it is built on Zaki and the owner marks it open (owner, 2026-12-09). Actopoth enforces
  that with deny rules, but a free notebook still runs on someone else's machine, so closed-weight jobs run only where
  the owner allows (`.agents/memory/model-weights-boundary.md`).

## 7. When work starts

Wasl's growth study sets a gate: "Do not start Actopoth or a second product until Wasl has 20 weekly users"
(Wasl `docs/GROWTH_STUDY.md` §11). This plan has three tracks:

- **Now:** these documents, and extracting the shared packages inside Wasl (`docs/ARCHITECTURE.md` §5.1), which
  improves Wasl and builds nothing new for users.
- **Now, decided (owner, 2026-12-09):** the job runner for Saqr Tech's own model work (`docs/ROADMAP.md`, J1 and
  J2), with only the parts of the app it needs. It is internal tooling.
- **After the gate:** the rest of the application, from v0.1 (`docs/ROADMAP.md`).

`[CONFIRM]` Assumed, not confirmed: the owner kept the gate for the rest of the app on 2026-12-09 without deciding it
separately. The same holds for desktop through v1.0 and for users bringing their own keys plus local models.
