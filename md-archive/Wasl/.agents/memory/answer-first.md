---
name: Answer first, at most two questions after; hear how the user feels
description: The answering lines against over-asking and against missing the user's state, and the intake note's shape.
---
Rule: "# How to answer" in both prompt sizes (`ANSWER_FIRST`, `FEELINGS`, `COMPACT_FEELINGS` in
`packages/core/src/router/systemPrompt.ts`): with details missing, answer on sensible assumptions named in one line,
then at most two short questions whose answers would change the result; ask first only when nothing useful can be
said without one fact. Never a list of questions. The intake note (`router/intake.ts`) has the same shape: the
user's feeling, a first plan, the Planner once the dates are theirs, then at most two questions.

Rule: notice how the user feels in any topic (stress, overwhelm, sadness, frustration, excitement) and acknowledge it
in one short sentence in their words and dialect before the content. Low mood: listen first (reflect, one gentle
question, one small step), no list of resources or services unless there are signs of risk, then # Safety.

How to apply: keep these lines general. No topic, subject, exam, dialect phrase or model named in them, and no line
added beside them for one case; fold a narrower line into them instead. The old "ask one short question" model note
and the "do not ask" writing line were folded in here.

Why: on 2026-12-09 production answers met a planning request with five questions at once (twice on regenerate) and
skipped that the user said they felt overwhelmed, and met a message saying they felt tired and not OK with a list of
resources instead of listening.
