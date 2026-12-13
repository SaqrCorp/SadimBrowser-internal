---
name: Voice conversation turns are ordinary spoken messages
description: The voice conversation (features/voice/) sends each turn as a normal chat message marked spoken; the gateway adds VOICE_NOTE; the browser's engines are the fallback.
---
Rule: a voice turn is an ordinary message with `spoken: true` in the open chat (or a new one), never a separate
store or endpoint. `buildRequest` sets `ChatRequest.voice` only when the newest message on the path is spoken, and
preflight then uses `VOICE_NOTE` instead of the format notes (no Markdown, cards or lists; Egyptian Arabic unless
the user speaks another variety). Keep `useVoiceMode` in `Shell`: `ChatView` remounts when the first turn creates
the chat.

Why: the conversation must stay readable as text afterwards, sync like any chat and count against the same message
budget. A typed message after a voice turn must get normal formatting again.

How to apply: turn-taking lives in the pure reducer `turns.ts`; change behaviour there and test it in
`apps/web/test/voiceChat.test.ts`. Barge-in thresholds (`BARGE_IN` in `vad.ts`) stay stricter than `LISTEN` so Wasl's
own voice past the echo canceller does not interrupt it. A sentence is spoken only once the next non-space
character arrives (`sentences.ts`). `hallucinations.ts` drops only video sign-offs: plain "thanks" and «شكرا» are
real turns. With the browser recogniser (guests, no gateway voice, a 429 `voice_allowance`) listening pauses while
Wasl speaks. Silero VAD was rejected for its 17 MB download; revisit if noise is a complaint.
