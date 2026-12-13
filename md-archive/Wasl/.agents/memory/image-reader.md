---
name: Every model takes images through the image reader
description: routing.imageReader (a vision model) describes images for models without vision as read_image steps; failures never fail the message; imageNotes keep an image to one read; guests get the reader.
---
Rule: with `routing.imageReader` set (a chat model with `vision: true`; production: the Groq backup
`qwen/qwen3.8-27b`), no model refuses images. Preflight (`router/preflight.ts`) has the reader describe each new
image for a model without vision (`router/imageReader.ts`) and the model gets `<image_description>` blocks plus
`IMAGES_READ_NOTE`; a model with vision still gets the picture. Each read is a `read_image` step the gateway reports
(never a tool on offer) and the app draws with `ImageReadStep.tsx`.

Keep these, they are easy to regress:
- A failed read (error, 429, timeout, allowance spent, over `IMAGE_READER_LIMITS`) never fails the message: the model
  gets an `unreadable` block and says so. A 429 rests the reader through `FallbackAccess.busy` and starts no more reads.
- Read steps are not "shown" in `guarded.ts` (`ReadSteps`), so a chosen model that fails afterwards still hands over to
  a backup, and the per-request `ImageCache` (`RunDeps.images`, made in `runGuarded`) means the backup reads nothing
  again and shows no second step.
- Reader use is counted with `access.spent` inside `readOne`, never as `usage` events: `runBackup` sums `usage` events
  per model, and a reader that is also a backup would be counted twice.
- Guests always get `RunDeps.reader` (`guardDeps`), even with `fallback.guests` off: the live config has no vision model
  people can pick, so without it a guest's image could never reach a model.
- `ChatRequest.imageNotes` is client text keyed by the SHA-256 of the data URL; only notes whose hash matches an image
  in the request are used. `requestHash` includes them only when non-empty, and the gateway binds a client tool's
  ticket to `withImageNotes(req, notes this run wrote)`; the app's `withClientTools` must add the same notes or every
  Python follow-up after an image read is charged as a new message.
- Every description passes `guard.inspect`; a hit ends the run with `withheld` (`run.ts` checks `guard.leaked`).
- Failure reasons are `READ_FAILURES` keys shown in the app's own words (`readFailure`); add a key in both places.

Why: the owner asked to "handle images better" (2026-12-06). The beta Qwen models and the gpt-oss backups cannot
see, so images were refused for almost every model people could pick.

How to apply: to change the reader, edit `routing.imageReader` and mark the model `vision: true` (the config refuses a
reader without it). Size `IMAGE_READER_LIMITS` against the reader's provider limits (Groq free tier: 8,000 tokens a
minute per model; one image is about 3,000).
