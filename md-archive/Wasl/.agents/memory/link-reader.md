---
name: Links are read before the model answers; a Workers AI model condenses long pages
description: Link prefetch, routing.linkReader and the list form of routing.imageReader.
---
Rule: links in the newest user message (at most `LINK_READER_LIMITS.prefetch`, 2) are read with `fetch_url` before the
model answers (`linkCalls` in `packages/core/src/router/prefetch.ts`), failures included, and not run again in that
message (`Run.prefetched`). A page longer than the tool-result room is condensed by `routing.linkReader` when it is not
the answering model (`router/linkReader.ts`), through `RunDeps.reader`'s allowance; a failure keeps the cut page.
`routing.imageReader` is one id or a list of up to three vision models tried in turn (`imageReaders`, `readWithAny`).

Why (2026-12-07, the owner's request): the beta models and TWLM's proposals often call no tool, so a pasted link went
unread, and a 20,000-character page cut to 3,072 lost most of it. Llama 4 Scout on Workers AI (131k context, vision) is
free within the daily neurons and backs up the Groq reader when its minute runs out.

How to apply: production gets `backup-llama-4-scout` and both routing lines from `WASL_CONFIG_EXTRA` in
`server/wasl.config.extra.json` (bundled into the Worker; `withExtra`, `server/src/env.ts`: the secret's ids and readers win, an invalid extra is logged
and ignored); its neurons count against `fallback.neuronsPerDay`. Keep prefetch to links the user wrote.
