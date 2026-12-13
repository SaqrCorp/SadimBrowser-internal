---
name: Wasl's live states and layers
description: Which machine state each new Wasl face claims (blocks being written, attachments, long thinking, read aloud), and how the gaze, badge and pointer layers combine.
---
Rule: every Wasl state claims something the app can see, derived in pure functions. While words stream,
`blockBeingWritten` (`features/chat/live/writing.ts`) reads the tail of the paced text: an open fence is code
(`writing-code`), ```` ```mermaid ```` a diagram (`drawing`), ```` ```plan ````/a timed list a plan (`planning`),
```` ```steps ```` or a task list (`listing`), ```` ```budget ```` or open `$$`/`\[` maths (`calculating`), pipe rows
a table (`tabulating`); prose and plain lists stay `streaming` with no status line. Before the first word, a
prompt with files or images gives `studying`/`looking` and "Reading “name”…" for the first wait stages only, then
the wait's own stages. Reasoning or composing past `PONDER_S` (8 s) is `pondering`; the answer being read aloud is
`speaking` (it moves even when it is not the newest). The mark is drawn in layers that add up: body, gaze
(`data-gaze` on `.wasl__gaze`, logical: `end` is the writing edge and the bubble's RTL mirror makes it right in both
directions), blink, eye pose (`data-state`), badge (the replaced one pops out, `waslLayers.ts`). Only the new-chat
mark has `follow`: at rest, with a fine pointer and motion allowed, its eyes glance towards the pointer through
`--gaze-x`/`--gaze-y` set in the CSSOM once a frame, one follower per page; hover or press gives a happy squint.

Why: the owner asked for livelier states that express the task during streaming (2026-12-06). Research on
Duolingo/Rive characters and Clippy: layered state machines, honest motion that names the doing, gaze towards what
holds attention, subtle idle, and restraint (never block, animate one mark, respect reduced motion).

How to apply: a new face needs a real signal in `activity.ts` or `writing.ts`, a test in `live.test.tsx`, a pose
and loop in `character.css` under `prefers-reduced-motion: no-preference`, a gaze in `GAZE` if it looks somewhere,
and a `live.*` line in en and ar only when the words alone do not say it. Keep poses free of the offset the gaze
adds, keep the pointer glance on one mark, and never add body parts (no mouth for speaking: the eyes pulse).

A new tool gets one row in `TOOL_STATE` (and `TOOL_BADGE` for its own icon, reaching the mark through
`markBadge(message, state)` only while that face shows), a test in `live.test.tsx`, and a pose in `character.css` only
if it needs a new face. Lookups use own keys (`Object.hasOwn`): tool names come from a model. No `reconnecting` state:
the busy retry is a local loop variable in `useConversation`; add one only with a real flag on the message.

