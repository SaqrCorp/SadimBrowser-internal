---
name: Charts, quizzes and flashcards are fences the app draws; citations preview their source
description: Charts, quizzes and flashcards are text fences drawn by the app, taught by per-request notes; citations preview their source.
---
Rule: charts (```chart / ```graph), quizzes (```quiz / ```mcq / ```quizzes) and flashcards (```flashcards /
```cards) are forgiving text formats the web app draws (`features/chat/rich/`), never images or HTML the model
writes. The model learns them from `CHART_NOTE` and `QUIZ_NOTE`, appended only when the message asks for a chart
or to be quizzed (`wantsChart`, `wantsQuiz` in `router/prompts.ts`, joined by `formatNotes`; a document request
gets `DOCUMENT_NOTE` alone). `test` is not a quiz language or trigger, so "test this code" stays code. The chart
draws numbers the app parsed itself, with a table view for screen readers and Copy as CSV; a quiz reveals no answer
while it streams and keeps its state in React only. A `[n]` citation shows its source (site, title, snippet) on
hover or focus; `Source.snippet` is capped at 300 characters and passes the leak guard; shared pages drop it.

`convert_units` and `convert_date` (Gregorian only: weekday, days between) run locally with no network or key.
Their numbers: feddan 4200.83 m², the US cup, a year of 365.25 days. There is no prayer-times or Hijri tool
(`no-occasions.md`).

Why: the owner wanted answers as interactive as ChatGPT's (charts, quizzes, citation previews) on small models
that cannot draw or add up reliably (2026-12-06).

How to apply: a new card needs a parser tested on partial streaming input, a plain-text form in `rich/text.ts`, a
`CODE_HINT` exclusion in `Markdown.tsx`, a live-status block kind, and en/ar strings; a new local tool needs a line
in `systemPrompt.ts`'s `toolLines`, a label and icon in `AgentSteps.tsx` and `tool.<name>` strings.
