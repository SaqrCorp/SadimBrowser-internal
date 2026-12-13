---
name: Answer sounds
description: Soft Web Audio cues when the newest answer starts writing, starts a step and is done; the Sounds setting.
---
Rule: sounds live in `apps/web/src/services/sounds.ts` (three cues made with oscillators, no audio files) and play
through `hooks/useAnswerSounds.ts`, called once in `ChatView` with the open chat's newest assistant message and
`settings.sounds` (Settings, General, on by default, synced through `SyncedSettingsSchema`). `cueFor` compares
two snapshots of the same answer: `start` when its first words arrive, `tool` when a step is added (one per
300 ms), `done` when it goes from streaming to done. A chat opened on an answer, another answer, a stopped or a
failed one make no sound.

Why: the owner asked (2026-12-06) for sounds when a response starts, an action runs and it ends, "quite and chill
and quick". Peaks stay under 0.05 gain with fast exponential fades so they never compete with read aloud or music.

How to apply: a new cue needs a real transition in `cueFor`, a test in `test/sounds.test.ts`, and must stay short
(under 0.4 s) and quiet; keep it off the network and out of the CSP.
