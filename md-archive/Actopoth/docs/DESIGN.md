# Design

How Actopoth is planned to look, move and speak. Nothing is built. Actopoth reuses pieces of Wasl's design system
but is its own app (section 1), so this page lists what is shared, what is Actopoth's own, and what is forbidden.
Sources:
Wasl `docs/UI_PRINCIPLES.md`, Wasl `docs/VOICE.md`, Wasl `.agents/memory/calm-chat-ui.md`,
`SAQR_AGENT_INSTRUCTIONS.md` §2. Arabic strings are drafts for the owner's review. `[CONFIRM]`

## 1. Actopoth is not Wasl

**Decided (owner, 2026-12-09): Actopoth is its own product.** It reuses some of Wasl's backend and interface pieces,
but it must look, feel and read as its own app. Someone who knows Wasl should recognise the family (Saqr Tech's
endorsed-brand model, `brand/SAQR_TECH.md` §4) and never mistake one for the other.

| | Shared with Wasl | Actopoth's own |
| --- | --- | --- |
| Code | The vendored packages in `vendor/saqr` (`@saqr/harness`, `@saqr/tool-calls`, `@saqr/web-tools`, `@saqr/sandbox`, `@saqr/i18n`, `@saqr/ui`, `@saqr/notebook-protocol`, `@saqr/mcp`, `@saqr/agents`; `docs/ARCHITECTURE.md` §5.1) | The orchestrator, policy engine, job queue, checkpoints and every screen (`@actopoth/core`, `apps/desktop`) |
| Tokens | The scales: type, space, radius, motion durations and easings, the focus ring, the contrast rules | The colour assignment (below), `--mark-quiet` for resting arms, tabular figures for every count, time and token number |
| Primitives | `Icon` and Saqr Icons, `Dialog`, `ConfirmDialog`, `Menu`, `Toast`, `Skeleton`, form `controls`, `usePresence`, `useFlip`, `AreaBoundary` | The run view, plan rail, arms pane, approval card, job queue, run history, checkpoint timeline, quota ledger |
| Fonts | Sora, IBM Plex Sans Arabic, JetBrains Mono | More monospace: paths, commands and addresses are always in JetBrains Mono |
| Name and mark | Signed "by Saqr Tech" | «أكتوبوث», mark concept A and the octopus mascot (section 4); never Wasl's bubble or its badge |
| Layout | Nothing | A desk, not a chat: a home that lists work and what waits for you, and a three-pane run view (sections 3.1, 3.10) |
| Home | Nothing | What is running, what is waiting for you, the queue; no greeting and no suggested prompts |
| Voice | Wasl's `docs/VOICE.md` basics: plain words, honest limits, never blame the person | Actopoth reports work; it does not chat (section 5) |

**Colour within the Saqr palette** (`SAQR_AGENT_INSTRUCTIONS.md` §2.1). Wasl is warm: warm-grey surfaces
(#f7f7f5 and #f2f2ef), an ink primary button, and an accent the person can change (teal, blue, violet, rose).
Actopoth stays inside the four brand colours and neutrals derived from them, and leans cool:

| Role | Light (draft) | Dark (draft) | Note |
| --- | --- | --- | --- |
| Page | #FFFFFF | #14171D (Deep Ink) | |
| Rails and panes | #F3F4F6 | #1B1F26 | Derived from Slate #535B68 and Deep Ink, not Wasl's warm greys |
| Raised (cards, the approval card) | #FFFFFF | #222731 | |
| Text, muted text | #14171D, #535B68 | #FFFFFF, #A9AFB9 | |
| Gold #DAA842 | The mascot's eyes, and the fill of the one primary button per view (the approval card's verb button), with ink text (`--on-gold`) | Same | Wasl's primary buttons are ink; Actopoth's are gold |
| Mascot line | #B38327 | #C99636 | `--mark-line`, as for the mark |
| Resting arms | #8B919C | #8B919C | `--mark-quiet` |

No accent picker: the gold is fixed. No hue for states: a state is the mascot's pose and words. Every value is a
draft until measured against the contrast rules of `SAQR_AGENT_INSTRUCTIONS.md` §2.1. `[CONFIRM]`

### 1.1 Rules taken from Wasl unchanged

Every rule in Wasl's `docs/UI_PRINCIPLES.md` applies. The ones that matter most for an agent app:

| Rule | Value |
| --- | --- |
| Surfaces | Tonal: a surface is set apart by its tone, not by a border or a shadow |
| Accent | Gold (`--gold` #daa842, `--gold-text` for text at 4.5:1) is the one accent and marks the one primary action per view (in Actopoth a gold button with ink text, section 1) |
| Shape | One radius scale: 4, 8, 12, 16, 24, 28 px and pill; a card inside a panel takes the panel's radius less the gap |
| Type | Sora and IBM Plex Sans Arabic; reading text 16 px; Arabic reading text 17 px with line height 1.8, no letter-spacing, no italics (emphasis is weight); code in JetBrains Mono, always left to right |
| Targets | 24 px on a fine pointer, 44 px on touch |
| Direction | Arabic interface right to left throughout; text in its own direction (`dir="auto"`); icons that point turn, icons that depict do not; logical properties only |
| Motion | Material 3 steps: 100 ms press, 150 to 200 ms control, 300 ms surface, 450 ms greeting only; transform and opacity only; reduced motion zeroes all of it; loops only under `prefers-reduced-motion: no-preference` |
| States | Every state is an icon and words, never colour alone; work in progress is an icon and words, a shimmer or a `Skeleton` in the shape of what comes |
| Errors | In place, where the result would have been, with the way out beside it; technical detail folded |
| Contrast | Text 4.5:1, control edges 3:1, a 2 px focus ring nothing covers |
| Reflow | Works at 320 px wide with no sideways scroll |

## 2. Not allowed

An agent app tempts a busy screen: many things happen at once. Actopoth stays calm by refusing these, in addition to
Wasl's list (no gradients, glows, pulsing dots, uppercase eyebrows, gold bars or dashed borders):

- Coloured side stripes on cards (a red or green edge to mean status).
- Pastel tinted boxes for each kind of message (blue for info, yellow for warning, and so on).
- An icon at the start of every line, list item or log row.
- Gradients, glows, neon "AI" sparkles, animated borders.
- Status pills on everything: one state per row, said in words, at the row's end.
- Dashboards of meters. One budget meter per run; detail is folded.
- Spinners that run with no words beside them.
- Emoji in interface text.
- A terminal-style wall of logs as the main view. The log exists, folded, for those who want it.

## 3. Surfaces

### 3.1 Run view

Three panes on a wide screen, unlike Wasl's single chat column:

- **Plan rail** (reading start, 280 px): the plan's steps as a numbered list, each with its state in words at the
  row's end ("Done", "Running", "Waiting for you", "Not started"). Selecting a step scrolls the activity to it.
- **Activity** (the middle, 50 to 75 characters a line): the request, then each step as it happens (folded to one
  line when done), the verification, the deliverables. Approval cards appear here in place.
- **Arms pane** (reading end, 320 px): the mascot at 96 px with its status line (section 4), the arms strip
  (section 3.3) and the count of waiting approvals. Artifacts open as a tab in this pane.

Under 1,024 px the plan rail folds into a "Plan" button and the arms pane into a sheet; the header then shows the
mascot at 24 px with its status line. The composer at the bottom carries the folder. There is no mode switch: every
action asks (owner decision, 2026-12-09).

### 3.2 Plan card

A numbered list of steps. Each step: one sentence, its tools in words ("reads files", "searches the web"), its risk
tier in words, and "Done when: ...". The person can comment on any step, edit it, remove it or add one. Primary action
"Start" («ابدأ»); secondary "Edit plan" («عدّل الخطة»). Nothing runs before Start, and after Start each action
still asks on its own card (section 3.4).

### 3.3 Arms strip

The mascot above the strip shows the same arms, one per sub-agent in the same order (section 4.2). One line per arm, no
more: its name or objective, its current step in words ("Reading bank-misr.com"), and its time and tokens at the line's
end, quiet. A finished arm says "Done" with its result count; a failed arm says what happened and offers "Try again". An
arm waiting on its approval card says "Waiting for you" and the strip's header counts the cards waiting ("2 waiting for
you"). Open an arm to see its own steps. With more than 4 arms, the strip folds to "4 of 6 arms working" with a Show
all.

Start from Wasl's helper block (`features/chat/agents/AgentGroup.tsx`, Wasl `docs/AGENTS_DESIGN.md`, "How it
looks"): one header line with the group's state and a running time, a hairline tree of plain lines, a helper that did
not finish kept in place in muted text with no warning colour, real elapsed seconds and never a progress bar, and a
screen-reader announcement only at the start and the end.

### 3.4 Approval card

Every action gets one, read-only actions included (owner decision, 2026-12-09; `.agents/memory/strict-approvals.md`).
It appears in place in the run, where the step would continue, and pauses only that arm. The risk tier changes how the
card reads, never whether it appears:

| Tier | How the card reads |
| --- | --- |
| R0 Read | One line: what it reads and that the text goes to the model ("Read `sales.csv`", «اقرأ `sales.csv`») |
| R1 Change, reversible | The change, and "This can be undone from the checkpoint" |
| R2 Reach out | "Reaches outside your folder", the full scope, and what cannot be undone |
| R3 Consequential | "Cannot be undone", the consequence named in a sentence, the recipient or target in full |

- **Title:** what Actopoth wants to do, as a sentence: "Run `npm install` with network access".
- **Scope:** the exact command, file list, address or recipient, in full, never shortened. No tier code by default;
  the code is in the details.
- **Buttons:** the primary button repeats the action's verb ("Read" «اقرأ», "Run" «شغّل», "Send" «أرسل»); the other
  is "Deny" («ارفض»). There is no "Allow for this run" and no "Always allow": nothing is remembered.
- **Queue:** with several arms waiting, cards stack in the order they asked; answering one moves focus to the next.
- **Keyboard:** Enter does not approve. Each button has its own focus, the card never takes focus from typing, and
  the next waiting card is one key away.
- **MCP calls** reuse Wasl's card (`features/connections/McpCard.tsx`): the server and tool by name, up to 6
  arguments of up to 160 characters each, every call.

### 3.5 Checkpoint timeline

A vertical list of checkpoints in the run (each user prompt and each change step), newest at the end, each with what
changed in a few words ("Edited 3 files"). Restore offers "Files only", "Conversation only" or "Both", then a
confirmation that names what will not be undone (network requests, messages sent, pushes, browser actions).

### 3.6 Change cards

Each change step shows a card with Wasl's Planner states: applied (with Undo), proposed (Keep, Discard), undone,
discarded. A diff opens in the artifacts pane.

### 3.7 Artifacts pane

Tabs for the plan, the walkthrough, files, the browser view and diffs. Files open in a preview (documents, sheets,
images, web pages in Wasl's sandboxed frame), with Open in folder and Download.

### 3.8 Budget meter

One meter per run: tokens, time and cost against the run's budget, as a `<meter>` with words ("38% of this run's
budget"). Cost shows the real amount and the list-price amount, like Wasl's economics. At 80% the meter says so in
words; at 100% the run pauses and asks.

### 3.9 Empty states

Say what will appear and how to start: "No runs yet. Pick a folder and describe what you want done." Never just "No
data". «لا توجد مهام بعد. اختر مجلدًا وصِف ما تريد إنجازه.»

### 3.10 Home

A desk, not a chat: Wasl's home greets and suggests prompts; Actopoth's lists work. From top to bottom:

1. **Waiting for you**, when anything waits: one row per waiting approval card across all runs and jobs, oldest
   first, each opening its run at the card. Nothing else on the page is gold while this row shows.
2. **The mascot** at 96 px in its current state with its status line (section 4), beside the composer: "Describe the
   work" («صِف العمل») with the folder chip.
3. **Running**: runs and jobs in progress, one row each with the mascot at 24 px, the step in words, elapsed time and
   the run's budget use.
4. **Queue**: jobs waiting for a slot, with why ("Waiting for a TPU VM slot on TPU Research Cloud", section 3.11).
5. **Recent**: finished runs and jobs, with their outcome in words.

The start-side rail holds Home, Runs, Jobs, Pipelines, History and Settings. With nothing to show, the page shows the
mascot asleep and section 3.9's line.

### 3.11 Jobs, queue and history

For long work such as Saqr Tech's model pipelines (`docs/ARCHITECTURE.md` §21):

- **Job page:** the pipeline's steps as the plan rail; each step shows its compute target ("This computer", "Colab,
  opened by you", "TPU VM on TPU Research Cloud"), elapsed time, its last checkpoint ("Checkpoint at step 4,000, 14:02")
  and its outputs. A step running for hours shows the progress the step itself reports ("Epoch 2 of 3"), never an
  invented bar.
- **Queue:** jobs in order, each with what it waits for and when that ends. Move up, Move down, Pause, Remove; the
  order is the person's.
- **History:** every job and run, filtered by pipeline, project, model, outcome and date; each keeps its parameters,
  input hashes, outputs, metrics, time, tokens and quota used. Select two to compare their parameters and metrics
  side by side. A sweep shows as one table: one row per configuration with its metrics, sortable.
- **Internal scores:** scores from benchmarks with a non-commercial licence (ArabicMMLU, MadinahQA) sit in their own
  table under the sweep, labelled "Internal" («داخلي») in words, with one line: "Not for public reports: the
  benchmark's licence is non-commercial." «لا تُنشر هذه النتائج: رخصة المقياس للاستخدام غير التجاري فقط.» "Export for
  publishing" leaves them out; the full JSONL export keeps them, marked internal (`docs/ARCHITECTURE.md` §21.6).
- **Quota ledger:** one row per free tier (Colab GPU hours, TRC TPU hours and days left in the grant, Groq tokens
  per model, Hugging Face storage), its use this period against its limit and when it resets, each a `<meter>` with
  words. Colab publishes no limits, so its row shows use and cut-short sessions without a meter. The TRC row adds
  spending against the budget, with a warning in words at 90% of it; until a TRC grant arrives it says TRC is not
  available. This page is the one exception to "one meter
  per run" (section 2).
- **Weights class** on every job and artifact, in words: "Open weights" or "Closed weights", set by the project
  (`.agents/memory/model-weights-boundary.md`).

## 4. The mascot

The octopus is Actopoth's mascot (owner decision, 2026-12-09), built from mark concept A, the mantle
(`brand/concepts/README.md`). The head is the lead agent: it plans and checks. The eight arms are the arms: one arm
per running sub-agent, up to 8 (`docs/ARCHITECTURE.md` §7). The mascot shows what Actopoth is doing the way a coding
agent's status line does, and it always sits beside words that say the same thing. Sketches of the key states:
`brand/mascot/` (described in its `README.md`).

### 4.1 Body and rules

- **Line language of mark A:** the head's outline stroked inside its shape and clipped, two gold bar eyes with
  softened corners, round-capped arms. Lines in `--mark-line`, eyes in `--gold`, resting arms in `--mark-quiet`.
- **What changes, in this order:** the eyes first (gaze, lids, shape), then the arms (which ones, their pose), then
  what the end arms hold (a prop drawn in the same line, thinner: a page, a checklist, a magnifier, a code card, a
  terminal card, a pencil, an approval card, a padlock). A state must read from the eyes and arms alone at 96 px.
- **Eyes** reuse Wasl's vocabulary (Wasl `styles/character.css`): bars, level lids (focused, reading, standby),
  lids lower at the outer edge (worried), arcs ∩ (happy), soft dips ◡ (asleep), and a gaze that moves both eyes toward
  what holds attention. Actopoth has no badge: what Wasl says with a badge, the arms say by what they hold.
- **One element, one movement.** A loop moves one thing (an arm, a cursor, the gaze), never the whole body.
- **Not allowed:** glows, gradients, confetti, sparkles, shaking, colour flashes, a red mascot. An error is a pose and
  words, never a colour.
- **Right to left:** the whole mascot mirrors, as Wasl's tail does, so arm 1 and the props stay at the reading start
  and end. Text on a prop (`</>`, `>_`) is not mirrored.

### 4.2 Two layers: the head and the arms

The **head** shows the state of the run (or of the most pressing run, on Home), chosen by section 4.3. Each **arm**
shows the state of the sub-agent it stands for:

| Arm state | Pose at 96 px | When |
| --- | --- | --- |
| Unassigned | Short, hanging straight, quiet colour | No sub-agent on this arm |
| Working | Gold, its full curl; curls slowly with motion on | The sub-agent is running a step |
| Waiting for you | Raised beside the head, holding a small approval card | Its approval card waits |
| Done | Gold, tucked into a short curl | The sub-agent returned its result |
| Failed | Limp and straight, quiet colour | The sub-agent could not finish |
| Stopped | Short, hanging straight, quiet colour | The person stopped it |

Sub-agents take arms from the outside in, alternating sides, so a few arms stay balanced: sub-agent 1 takes the outer
arm at the reading start, 2 the outer arm at the end, then 3 and 4 the next ones in, and so on to 8. The arms strip
(section 3.3) lists them in the same order. In a run with no sub-agents, the lead works with the two end arms, which
hold the prop of the current tool.

### 4.3 Which state shows

Several things happen at once; the head shows one state, the first that applies in this order:

1. **Waiting for approval**: any approval card waits. It ranks first because every action asks
   (`.agents/memory/strict-approvals.md`): while a card waits, that work stops.
2. **Blocked**: the run needs something only the person can give.
3. **Error**: the run stopped on a failure.
4. **Recovered**: for 2 s after a failed step passes on a new attempt.
5. **Listening**: the person is typing a request or a plan comment, and nothing runs in this view.
6. **Arms working**: 2 or more sub-agents are working.
7. **Verifying**, 8. **Planning**, 9. the tool states (**running a command**, **editing files**, **writing code**,
   **searching**, **reading**, in that order when one step does several), 10. **Thinking**.
11. **Done**, 12. **Stopped**, 13. **Idle**, 14. **Sleeping**.

The arms keep their own states under any head state: with 5 arms working and one card waiting, the head looks out at
the person and one arm holds up the card while the others keep working (`brand/mascot/arms-6-mixed.svg`).

### 4.4 Sizes: 96, 24 and 16 px

| Size | Where | What it shows |
| --- | --- | --- |
| 96 px | Home, the arms pane of the run view, full-page empty, done and error states | Everything: eyes, every arm's state, the prop, motion |
| 24 px | Run and job rows, the run header on a narrow screen | The four-arm small mark in one of six still poses; the words beside it carry the rest |
| 16 px | The tray icon, the taskbar or dock icon, the window's tab | The same six poses; only the eyes and a raised arm read, and the tooltip carries the state |

The six small poses (`brand/mascot/small-*.svg`), never animated (the four-arm version has no motion,
`brand/concepts/README.md`): **ready** (open bars), **working** (level lids), **waiting** (the end outer arm raised),
**problem** (worried lids, inner arms limp), **done** (arcs), **resting** (closed, arms lying out). The table in
section 4.5 gives each state's small pose. At 16 px, ready and working differ only by the lids; check both at 16 px
in both themes before the final artwork.

### 4.5 States

`data-state` is the attribute the mascot component reads, as Wasl's character does. Events are those in
`docs/ARCHITECTURE.md` §6.

| State (`data-state`) | Starts when | Ends when | Pose at 96 px | Motion (with motion allowed) | Reduced motion | 24 and 16 px |
| --- | --- | --- | --- | --- | --- | --- |
| Idle (`idle`) | Nothing runs and the app has focus | A request starts, typing starts, or 5 min pass | Mark A as drawn: open bars, eyes centred, every arm resting | A blink every 4 to 7 s | Still, no blink | ready |
| Listening (`listening`) | The person types in the composer or a plan comment, nothing running | 2 s after the last key, or Send | Eyes look down toward the composer; the two outer arms lift and curl, attentive | The gaze follows the caret along the line | Still, eyes down | ready |
| Planning (`planning`) | `run.start` | `PlanReady` | Eyes up and toward the end side; the end arms hold a checklist | A line joins the checklist as each step arrives (200 ms, event-driven, not a loop) | Lines appear without drawing | working |
| Thinking (`thinking`) | A model call has run 800 ms with nothing streamed and no tool chosen | The first tool call or text | Eyes up under level lids; one end arm curls to the side of the head | The curled arm tip turns in and out, 2.4 s | Still | working |
| Reading (`reading`) | `PreToolUse` of a file, folder or page read, after its card is approved | `PostToolUse` | Eyes down at a page the end arms hold, heavy level lids | The gaze steps down the page a line every 900 ms | Still, eyes on the page | working |
| Searching (`searching`) | An approved web or folder search starts | Its results arrive | One end arm holds up a magnifier; eyes on it | The magnifier sweeps a 10° arc, 1.6 s | Still | working |
| Writing code (`writing-code`) | An approved write to a code file starts, or code streams into a change card | The write ends | The end arms hold a card with `</>`; eyes down, level lids | The gaze moves along the card, 1.2 s | Still | working |
| Running a command (`running`) | An approved command starts in the sandbox | It exits | The end arms hold a terminal card with `>_`; eyes on it | The `_` cursor blinks in 1 s steps (no fade) | Cursor shown, still | working |
| Editing files (`editing`) | An approved edit to a non-code file starts | The change card is written | One end arm holds a page, the other a pencil touching it | The pencil tip moves a short stroke, 1.2 s | Still | working |
| Waiting for approval (`waiting`) | Any approval card is shown | Every waiting card is answered | Eyes look straight out at the person, bars a little taller; one end arm holds up a small approval card; other arms still (or keep their own states) | Once on entry: the arm rises with the card (300 ms). Each new card: one 150 ms lift. No loop, so it never nags | Pose shown at once | waiting |
| Arms working (`arms`) | 2 or more sub-agents are working | Fewer than 2 are working | One gold arm per working sub-agent, quiet arms for the rest (section 4.2); eyes on the arms | Each working arm curls, 3.2 s, offset 0.3 s from the last; the gaze turns to an arm when it reports | Every arm in its still pose | working |
| Verifying (`verifying`) | The verifier starts on a step | `VerifyDone` | Eyes narrowed under level lids, on a checklist the end arms hold | A tick draws beside each passed check (200 ms, event-driven); a failed check gets no mark | Ticks appear without drawing | working |
| Blocked (`blocked`) | The run needs the person: a sign-in page, a missing key, a budget at 100%, a free quota used up | The person acts, or the quota resets | Eyes look out under softly worried lids; one end arm holds up a padlock | Once on entry: the padlock rises (300 ms) | Pose shown at once | waiting |
| Error (`error`) | A step fails after its attempts, or the run cannot continue | Try again, Skip or a new run | Eyes down under worried lids; arms hang limp | Once on entry: the arms drop (300 ms). No loop, no shake | Pose shown at once | problem |
| Recovered (`recovered`) | A failed step passes on a new attempt | After 2 s, then the next state | Eyes open again; one end arm curls back up | One blink, then the arm curls up (300 ms) | Pose shown for 2 s | working |
| Done (`done`) | `RunStop` with deliverables | The person opens anything, or 10 min, then idle | Arc eyes; the start outer arm lifts once; the end arms hold the finished page with a tick | Once: the arm lifts (450 ms, the greeting duration) | Pose shown at once | done |
| Stopped (`stopped`) | The person presses Stop | A new request, or 10 min, then idle | Level lids; every arm rests; nothing held | None | Still | ready |
| Sleeping (`sleeping`) | Idle for 5 min, or the window hides in the tray with nothing running | Any input, a run, or a schedule preparing a run | Eyes closed as dips; the head sits lower; every arm lies out to the sides | At 96 px on Home only: the head rises and falls 1 unit every 4 s | Still | resting |

A state shorter than 600 ms is skipped (the step still appears in the activity), so the mascot never flickers.
Waiting, blocked and error are never skipped. Poses change over 300 ms (the surface duration) with Wasl's easing;
loops run only on an active mascot (`data-active`) under `prefers-reduced-motion: no-preference`.

### 4.6 Status line

The mascot always has a status line beside it, in Actopoth's voice (section 5). It is the state's meaning; the
mascot only adds feeling. Templates (the variable parts in backticks or quotes are the real values):

| State | English | Arabic (draft) `[CONFIRM]` |
| --- | --- | --- |
| Idle | "Ready. Describe the work and pick a folder." | «جاهز. صِف العمل واختر مجلدًا.» |
| Listening | "Waiting for your request" / "Waiting for your comments on the plan" | «في انتظار طلبك» / «في انتظار ملاحظاتك على الخطة» |
| Planning | "Writing a plan: 4 steps so far" | «جارٍ كتابة الخطة: ٤ خطوات حتى الآن» |
| Thinking | "Thinking about step 3 of 6" | «جارٍ التفكير في الخطوة ٣ من ٦» |
| Reading | "Reading `sales.csv`" / "Reading 4 files" / "Reading bank-misr.com" | «جارٍ قراءة `sales.csv`» / «جارٍ قراءة ٤ ملفات» / «جارٍ قراءة bank-misr.com» |
| Searching | "Searching the web for “savings rates in Egypt”" | «جارٍ البحث في الويب عن «أسعار الادخار في مصر»» |
| Writing code | "Writing `clean.py`" | «جارٍ كتابة `clean.py`» |
| Running a command | "Running `npm test`, 12 s" | «جارٍ تشغيل `npm test`، ١٢ ثانية» |
| Editing files | "Editing 3 files" | «جارٍ تعديل ٣ ملفات» |
| Waiting for approval | "Waiting for you: run `npm install` with network access" / "3 actions waiting for you" | «في انتظارك: تشغيل `npm install` مع الوصول إلى الشبكة» / «٣ إجراءات في انتظارك» |
| Arms working | "3 arms working" / "4 arms working, 1 waiting for you" | «٣ أذرع تعمل» / «٤ أذرع تعمل، وذراع واحدة في انتظارك» |
| Verifying | "Checking step 4: 2 of 3 checks passed" | «جارٍ التحقق من الخطوة ٤: نجح فحصان من ٣» |
| Blocked | "Needs you: bank-misr.com asks for a sign-in. Take over to continue." / "Paused until 02:00: Groq's daily tokens for this model are used." | «يحتاج إليك: يطلب bank-misr.com تسجيل الدخول. تولَّ الأمر للمتابعة.» / «متوقّف حتى ٠٢:٠٠: نفدت رموز Groq اليومية لهذا النموذج.» |
| Error | "Actopoth could not finish step 3: `npm test` exited with code 1. Try again, or skip this step." | «تعذّر على أكتوبوث إنهاء الخطوة ٣: انتهى `npm test` بالرمز ١. أعد المحاولة، أو تخطَّ هذه الخطوة.» |
| Recovered | "Step 3 passed on the second try" | «نجحت الخطوة ٣ في المحاولة الثانية» |
| Done | "Done in 6 minutes. 2 claims could not be confirmed." | «انتهى خلال ٦ دقائق. تعذّر التأكد من ادّعاءين.» |
| Stopped | "Stopped at step 3 as you asked. Files are as of 14:02." | «توقّفت المهمة عند الخطوة ٣ بطلبك. الملفات كما كانت عند ١٤:٠٢.» |
| Sleeping | "Nothing is running" | «لا شيء قيد التشغيل» |

Times appear once a step passes 10 s. Counts use the interface's digits. A path, command or address keeps its own
direction inside an Arabic line (`isolateLtr`, `@saqr/i18n`).

### 4.7 Accessibility

- The mascot is `aria-hidden` wherever its status line is visible; the line is the accessible version.
- The status line sits in a `role="status"` region that announces only what needs the person: waiting for approval,
  blocked, error and done. Tool states are not announced one by one (Wasl announces helpers only at start and end).
- The tray icon's tooltip is the status line. When a card waits and the window is hidden, Actopoth sends a system
  notification with the card's title.
- Settings can hide the mascot, as Wasl's `data-character="off"` does; the status line stays.

## 5. Voice

Wasl's `docs/VOICE.md` basics apply: plain words, honest about limits, never blame the person, English and Arabic
written separately. The difference: **Wasl talks with you; Actopoth reports to you.** It reads like a careful
colleague's work log: the verb in progress, the exact object, numbers and time ("Running `npm test`, 12 s"). No
greetings, no follow-up suggestions, no exclamation marks, no feelings in words (the mascot carries those). Four
rules:

1. **Say what is happening, specifically.** "Reading 12 bank pages" not "Working on it".
2. **Say what was not checked.** Every walkthrough ends with what Actopoth could not verify, in a sentence each.
3. **"Actopoth" in interface text, not "I" or "we".** "Actopoth could not open the file" («تعذّر على أكتوبوث فتح
   الملف»).
4. **Status lines are present tense and exact.** One line, the verb first, the object in full; a count when there is
   more than one ("Reading 4 files"); the time once a step passes 10 seconds (section 4.6).

Errors answer what happened, what to do, and offer an action, with "could not" («تعذّر») and "try again" («أعد
المحاولة»). Confirmations repeat the verb: "Restore" («استعِد») and "Cancel" («ألغِ»), never "Yes" and "No".
Arabic buttons are imperative verbs.

| Moment | English | Arabic (draft) |
| --- | --- | --- |
| Planning | "Writing a plan for your request" | «جارٍ كتابة خطة لطلبك» |
| Waiting | "Waiting for your approval to run `npm install`" | «في انتظار موافقتك لتشغيل `npm install`» |
| Step failed | "Actopoth could not reach bank-misr.com. Try again, or skip this source." | «تعذّر على أكتوبوث الوصول إلى bank-misr.com. أعد المحاولة، أو تخطَّ هذا المصدر.» |
| Done | "Done in 6 minutes. 2 claims could not be confirmed." | «انتهى خلال ٦ دقائق. تعذّر التأكد من ادّعاءين.» |
| Budget | "This run used its budget. Raise it to continue, or stop here." | «استهلكت هذه المهمة ميزانيتها. ارفعها للمتابعة، أو توقّف هنا.» |
| Restore | "Restore files to 14:02? Messages sent and pushes are not undone." | «استعادة الملفات إلى ١٤:٠٢؟ لن يُتراجع عن الرسائل المُرسلة ولا عن عمليات الدفع إلى المستودع.» |

## 6. Terms

| English | Arabic (draft) `[CONFIRM]` |
| --- | --- |
| Actopoth | أكتوبوث (decided, 2026-12-09) |
| Run | مهمة |
| Plan, act, verify, deliver | خطّط، نفّذ، تحقّق، سلّم |
| Plan | الخطة |
| Arms | الأذرع |
| Approvals | الموافقات |
| Risk tier | مستوى الخطورة |
| Checkpoint | نقطة استعادة |
| Undo | تراجع |
| Deliverables | المُخرَجات |
| Walkthrough | ملخّص التنفيذ |
| Memory | الذاكرة |
| Skills | المهارات |
| Workspace folder | مجلد العمل |
| Budget | الميزانية |
| In development | قيد التطوير |
| Home | الرئيسية |
| Job | عملية |
| Pipeline | سلسلة عمليات |
| Queue | قائمة الانتظار |
| History | السجل |
| Quota | الحصة |
| Open weights, closed weights | أوزان مفتوحة، أوزان مغلقة |
| Internal (scores) | داخلي |
| Export for publishing | تصدير للنشر |
| Compute target | مكان التشغيل |
| Waiting for you | في انتظارك |

## 7. Shape

**Decided (owner, 2026-12-09): Wasl's rounded UI.** Actopoth uses Wasl's radius scale and pills (section 1).
TWLM Playground's `docs/STYLE.md` requires sharp corners only; that rule stays the playground's and does not apply
here. Shared shape is not shared identity: section 1 lists what makes Actopoth its own.
