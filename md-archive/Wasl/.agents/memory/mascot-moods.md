---
name: Wasl's endings and play
description: How a finished answer picks its face (live/ending.ts) instead of always "done", and how the new-chat mark plays (useMarkPlay.ts).
---
Rule: a finished answer's face comes from `endingOf(message, intent)` in `features/chat/live/ending.ts`, read from
the user's message (`intentOf`: greeting, thanks, farewell, joke, translate, distress) and the answer's text and
steps. Order matters (first match wins): the conversation (caring, blushing, waving, greeting), a refusal or doubt in
the first 300 characters, a joke, a short answer ending in "?" (curious), what it made (proud + badge), maths or the
calculator (solved), what it found (informed, a live card's subject as the badge), a long explanation (teaching),
and only then `done`. The new-chat mark is a button (`home.markPoke`): taps cycle POKES, five fast taps are
`dizzy`, 45 s idle is `sleepy`, and the draft's intent shows while typing (`draftFace`).

Why: the owner asked (2026-12-06) for more states, an interactive home mark, and endings that fit what each
answer was instead of "got it done" every time.

How to apply: a new ending needs a signal the app can see (intent, text pattern, step, card), a case in
`test/mascotMoods.test.tsx`, a pose and loop in `character.css`, and its eyes/gaze in `waslLayers.ts`. Keep refusal
and doubt checks to the opening, so a long answer that mentions one later is not misread. Play changes nothing
but the face.
