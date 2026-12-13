---
name: Answer trail, typed streaming, quiet chat chrome
description: Thinking and tool steps are one Claude-style trail; answers type letter by letter behind a caret and drain after the end; the chat's scrollbar and up/down control stay out of the way.
---
Rule:
- `live/Trail.tsx` replaces `Reasoning.tsx` and `StepsSummary` (deleted): one button line (icons, "Thought for 14s ·
  Searched the web", or the running step shimmering) with `aria-controls` on a timeline body (`.trail__body`, dots on
  a line, ending in "Done"). Opens by itself only while `reasoning` or a `run_python` step runs (2026-12-08; it was
  every tool), folded after. Memory and task cards stay outside. `summaryText` and `runTime` live in Trail.tsx.
- `pacer.ts` `visibleLength` is letter by letter (keeps harakat/combining marks and surrogate pairs whole). `PACE`
  is tau 500 ms, min 80 cps. After the stream ends, `usePacedText` drains with `PACE_DRAIN` (unless reduced motion)
  instead of returning the full text at once; AssistantMessage's `typing` keeps AnswerText in its streaming state
  (caret, word fades, document "Writing…", open-when-written) until the drain finishes.
- Caret: `.markdown[data-streaming]` last p/heading/li `::after`, blinking.
- Chat scrollbar: transparent thumb unless `.messages[data-scrolling]` (set on wheel, touchmove, or a scroll while not
  following; cleared after 900 ms) or hovered.
- PromptNav at the end of the chat (not `data-away`) only in the margin: container queries 53rem / 67rem (wide).
- Composer suggestion: removed 2026-12-09 (the end of an answer brings only its follow-ups); do not bring back a
  follow-up as the composer's placeholder or a Tab to take it.
- FilePreview `onRemove`: "Remove from message" for unsent composer files.

Why: owner (2026-12-06) sent screenshots of the up/down buttons and the Tab hint covering follow-ups and the
suggestion, a scrollbar always shown, loose rows of thinking/search/doc/sources, asked for removable uploads, smooth
typing "like old ChatGPT" and a trail "like Claude".

How to apply: new step kinds render inside the trail via AgentSteps; do not add separate rows above the answer.
Keep drain and `typing` in step if the pacer changes.

Steps (2026-12-07): each step row shows what it ran on (`stepInput`: a search's words, exchange_rate as "USD / EGP",
fetch_url as its host) and how long it took (`result.ms`, measured by `runTool` in core `router/run.ts` and by
`clientTools.ts`, kept on the stored step). A failed step has a red "Couldn't ..." title (`steps.titleFailed`), a
localized reason from `failureOf` (timeout, unreachable, limit, refused, other) with Try again for the retryable
ones (`onRetry`, the answer's regenerate), and the raw error only under Details in `lang="en"`. Older steps
without `ms` show no time.

One line for a running tool (2026-12-08, `docs/AGENT_INTERFACE.md`): while a tool in the trail runs, the trail's line
carries `activityLabel` ("Searching the web for “…”") and the run's seconds after 2 s, and `LiveStatus` is not drawn
(`shownInTrail` in `activity.ts`; waits, attachments, memories, tasks and writing keep the status line). Do not add a
second place that says what a tool does. `summarise(steps, live)` skips a running step, or the line shows the failure
icon mid-run. A finished answer with tools reads "Worked for 34s · …" from `Message.ms` (set in `useConversation` when
a run ends done; not on a continued answer). Step rows have no state badge except "Corrected": the title says the
state. Stop has no ring.
