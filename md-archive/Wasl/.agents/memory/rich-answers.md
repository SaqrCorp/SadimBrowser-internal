---
name: Plans, checklists, steps and budgets render as cards from simple text formats
description: Plans, checklists, steps and budgets render as cards from simple text formats.
---
Rule: rich answer cards come from forgiving text formats the small models can write: GFM task lists (checklist),
```plan / ```schedule fences or time-led lists (timeline, `# Day n` for trips), ```steps and budget blocks
(`features/chat/rich/`). The model is told about them only when the request asks to plan or organise
(`packages/core/src/router/prompts.ts`), so ordinary answers keep a small prompt. Copy, export and read aloud get
plain Markdown (`rich/text.ts`). Ticks are kept on the device per message. Charts, quizzes and flashcards follow the same
pattern (see interactive-answers.md).

Why: the owner wanted plans and to-do lists to be dynamic like Claude, ChatGPT and Gemini, not plain text
(2026-12-06).

How to apply: a new card needs a parser with tests for partial streaming input, a plain-text form, and en/ar strings.
