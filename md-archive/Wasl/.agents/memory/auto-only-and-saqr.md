# Auto is the only model choice; the model knows Saqr Tech; tabs no longer loop on settings

- Owner (2026-12-06): "the app is stuck at loading models", "no need to list models, only Auto, with a note that we
  use notebook GPU providers and external providers until we release our own Zaki models", and "let the model know
  the original website of Saqr Tech and its info".
- The hang: after #84 added `mirrorLayout`, a tab still running the older build saved the settings without it; the
  new tab's `storage` listener took that copy (a new object with a new `connection`), saved it back with the field,
  and the two tabs answered each other forever. Each new `connection` rebuilt the transport in `Shell.tsx`, so
  `useModels` reset to loading and fetched again (about 3.5 `/api/models` a second in the Worker logs, ~7,000 in 5 s
  in a repro). Fix in `useSettings.tsx`: a stored copy that reads the same as this tab's changes nothing, and an
  equal connection keeps its object. Any future settings field would have looped the same way.
- Auto only: `buildRequest` always sends `model: 'auto'` (no `knownModels` option); `ModelPicker` takes only
  `models`, renders "Auto" at once (error state with retry kept) and opens a note (`model.providersNote`, en/ar).
  Gone: the per-model list, "Try again with <model>" (`retryModels`, `RETRY_MODELS_MAX`, `RetryOption` kind
  `model`), the "switch to Auto" notice (`OfflineChoice` kind `switch`, `chat.useAuto`), Settings' "Model for new
  chats" and Shell's `newChatModel`. `settings.defaultModel` and `Chat.model` stay as stored data.
- Saqr Tech facts: `SAQR_TECH` in `systemPrompt.ts`, from https://saqrtech.sqr.workers.dev (saqrcorp.github.io has
  no Pages site; the Worker `saqrtech` serves the Astro site). Added only when `asksAboutSaqr` matches a user message
  (`PromptContext.aboutSaqr`, set in `preflight.ts`), since every prompt token counts against 16K beta windows.
  Keep it to what the site states (the Proof Rule) and update it with the site.
- Updated 2026-12-09 (founder): the section now states only current public facts: an independent research and
  technology company in Cairo that builds language models and the software around them and publishes its research;
  projects Wasl (free, open beta), CGS (closed research; Sidra planned, not trained, weights never released),
  TinyWorkLM (in development, no model published), TWLM Playground (in development), Zaki Alpha (paused until after
  TinyWorkLM); Wasl answers with open-weight models from other companies run by external providers; no paid plan on
  sale. No principles, revenue plan, language policy or "until Zaki" promise. The providers note
  (`model.providersNote`) says the same without the Zaki promise (public-copy-not-rules.md).
- Updated again 2026-12-09 (copy audit): an independent technology company and research institution in AI,
  software, hardware and games, with its mission line, website and contact; work: Wasl (free to use), CGS (language
  models that keep learning after training), TinyWorkLM (small models that use software tools); answers come from
  models made by other companies and run by external providers; no paid plan on sale. Cairo, Egypt, TWLM
  Playground, Zaki Alpha, Sidra and "open beta" are gone from the prompt, the landing, Help and the drafts, and
  `units.test.ts` fails if any comes back. The providers note no longer says "open models" (a Gemini backup is not).
