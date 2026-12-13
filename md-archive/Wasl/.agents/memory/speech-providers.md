---
name: Read aloud and dictation run on free gateway providers, with the browser as fallback
description: Read aloud and dictation go through /api/voice on Groq and Workers AI (Gemini optional), capped under each free tier; any failure falls back to the browser.
---
Rule: read aloud and dictation for signed-in accounts go through `POST /api/voice/speak` and
`POST /api/voice/transcribe` (`server/src/routes/voice.ts`), never straight from the browser to a provider. Every
provider must stay on its free tier: Groq's Orpheus (Arabic Gulf and English, 200 characters a request, 3,600 tokens a
day per model, so `groqCharsPerDay` 3,400), Groq `whisper-large-v3`, Workers AI Aura-2 English and Whisper turbo
(`voice.neuronsPerDay`, a share of the free 10,000 beside the backups and the safety check), Gemini only when added to
`voice.speak` with `GEMINI_API_KEY`. Do not add a provider that needs a card (Azure F0) or breaks terms (edge-tts).

Why: the browser's engines sound robotic, most have no Arabic voice, and Chrome's dictation sends audio to Google
anyway. Gemini's free tier may train on what it receives, so it is off by default and the Speech tab and the Privacy
Policy name it whenever it is on.

How to apply: the app cuts text into 200-character pieces at sentence ends (`voiceChunks`), one language each. The
gateway tries the chosen voice, then each other provider's first voice for that language (`speakChain`), then 503
`voice_unavailable`. On 404, 429 or 503 the app calls `markVoiceDown` and uses the browser for the rest of the page.
Audio plays from `blob:` URLs, so `media-src 'self' blob:` must stay in `WEB_CSP`, `_headers` and the Tauri CSP.
Orpheus needs its terms accepted once in the Groq console, else 400 `model_terms_required`.
