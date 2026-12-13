---
name: Wasl writes to the Planner itself, always with Undo
description: Planner tools write the user's own calendar and to-dos without asking, but every write is reversible and shown on a card; proposed when the switch is off.
---
Rule: `planner_add` and `planner_edit` apply at once and return a `PlannerCard` with Undo; they are `proposed`
(Save, Discard) when `ChatRequest.planner.auto` is false, the batch has more than 40 items, or it removes an item the
user made. Every change lands in `planner_changes` (before and after) for 30 days, keyed by the step id. Never offer
the Planner to guests, kids or temporary chats, and never let a reminder run a model or charge a message.

Why (2026-12-08, the owner's request): people working toward a goal (a move, a job search, a launch, an exam) need a
plan that is actually in their calendar, not a list in a chat; asking to confirm every to-do made the Planner useless, so the safety moved from "ask first" to
"always reversible and always visible".

How to apply: a new write tool follows the same shape (`effect: 'write'`, card, Undo, proposed under the switch);
change `PLANNER_LIMITS` in `packages/core/src/planner.ts` only; keep the reminder cron model-free.

Also (2026-12-08, the owner's follow-up): the Planner and its intake are for anyone's goal, never only students or
exams. `wantsIntake` (`router/intake.ts`) helps first (a plan on named assumptions), then asks at most two questions that
would change it and invites files and notes (see answer-first.md); keep
its detectors general and test negatives (sports goals, a rocket launch). `/planner` renders inside the app shell like
a chat (`PlannerView` in `Shell`'s main panel, `Place` in `app/useChatRoute.ts`); never bring back a separate page or
a link that reloads into it: Open Planner, the Today strip and reminders call `PlannerEnv.open`.

Also (2026-12-08, the owner's redesign): answers are one column again; never bring back `<wasl_next/>` bubbles.
`withoutNextMarks` (`packages/core/src/nextMarks.ts`) blanks a stale marker line wherever an answer is shown, sent or
read aloud. The page is one board (quick add, plans as goals, week or month, the day's timeline beside the tasks
without a time) built from pure modules (`quickParse.ts`, `calendar.ts`, `timeline.ts`, `plans.ts`) with tests in
`apps/web/test/plannerDay.test.ts`; Replan with Wasl only fills the composer of the plan's chat. Drag is for a mouse
or a pen; touch and keyboard always have Schedule and the edit dialog. The quick-add field keeps `inline-size: 0`: a
wide Arabic placeholder otherwise widened the whole page on a phone.

Also (2026-12-08, the owner's second round: the first board read as "AI slop"): the page follows real references,
Sunsama's day list beside a narrow hour timeline, Notion Calendar's mini month and quiet blocks, Amie's plain action
card. Keep it flat: no coloured stripes, no tinted box per item, no icon on every metadata line, no warning-coloured
text, no dashed borders or status pills, no progress rings, one filled button at most (the card's Save). The accent is
only for a ticked box, today, the now line and progress; tag tones stay low saturation. The list model is pure
(`dayList.ts`, tested in `apps/web/test/plannerDay.test.ts`). A Latin title in Arabic keeps `text-align:
match-parent` and its button `display: grid`, or Chromium aligns it by its own direction.

Also (2026-12-08, the owner's third round: calm and grounded in research): the day is one column, never a list beside
a timeline that repeats it. Today's tasks without a time come first (`DayTasks`), then the hours (`DayTimeline`) with
the timed ones as neutral blocks (a task keeps its round check); the side column has only the mini month and the
plans. A task dropped on the hours leaves the list, so nothing shows twice. Tasks from earlier days sit in one closed
fold, "2 tasks from earlier days", with Move to today beside it and no red: self-forgiveness after a slip helps people
start again (Wohl and others 2010; Breines and Chen 2012). No streaks (Silverman and Barasch 2023), no estimates
(the planning fallacy needs actual durations the data model does not keep). The month shows three titles a day and
"N more" (about four chunks, Cowan 2001); on a phone it is dots under a mini month with the day's list below. Close
the day (`closeDay.ts`, `CloseDay.tsx`) gives each open task a place (tomorrow by default, so a tired Next loses
nothing; a timed task keeps its time), then one if-then first step ("At 09:00 tomorrow, start with …", Gollwitzer
1999), then a calm ending; one Undo, shown after the dialog closes. Keep the month an ARIA grid on a `<table>` with
one tab stop and arrow keys, and Alt+ArrowUp or Alt+ArrowDown on a block moves it 15 minutes. Never scroll the hours
in a pane of their own: the page scrolls as one under the sticky bar, and today starts an hour before now with the
earlier hours folded (`shownHours`). Never a native time field: it follows the browser's clock, not `clockText`.
