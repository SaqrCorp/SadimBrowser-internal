---
name: Wasl assistant
description: Decisions behind the Wasl assistant panel that are easy to regress.
---

Wasl (Saqr Tech's hosted chat service) powers one feature: the assistant panel. It is not a run target. Code: `src-tauri/src/wasl/` (Rust), `src/services/wasl.ts`, `src/features/assistant/`, `src/app/hooks/useAssistantController.ts`, `src/features/wasl/`, `src/features/settings/sections/WaslSection.tsx`.

- **Not a backend.** Every run, lab and evaluation uses the full model loaded on this device. Do not add Wasl models to the model menu, the labs or the StatusBar again; an earlier version did, and the owner reverted it.
- **Actions need a click.** Wasl proposes app tools (`APP_TOOLS` in `actions.ts`, all named `app_*`) and hands each call back with `client_tool`. The panel shows a card with Run and Dismiss. Only `app_read_state` runs on its own. Never add an action with side effects that skips the card, and never run a call that `parseCall` refused.
- **Chain rules.** At most six actions per answer (`MAX_STEPS`, Wasl's `APP_TOOL_LIMITS.steps`). Each follow-up repeats the earlier steps in `appSteps` exactly as sent (call, `ok`, output), or Wasl charges it as a new message. A dismissed or refused call goes back as `ok: false` with the reason. Stop cancels the request, a generation and a running evaluation.
- **Honest outcomes.** Results use the labs' words: `valid`, `parse_error`, `unparseable`, `error`, `cancelled`. Never report an action as done when it did not run.
- **Arena is presets.** `app_compare_arena` compares two presets on the one loaded model. Comparing two models is two `app_run_prompt` calls with different `model`.
- **What leaves the device.** The context snapshot (`snapshotText`) is at most 6,000 characters, paths replaced by `<path>`, no logs, no session, no other workspace. Action results are at most 7,500 characters, scrubbed the same way. Requests are `temporary: true` with no memory, personalization, time zone or region. The README privacy section and Preferences → Wasl list this; update them with any change.
- **Token in Rust only.** The session token (account or guest) lives in the host and `~/.twlm/wasl.json` (0600, atomic). The renderer gets email, name or guest expiry, never the token; every call is a `wasl_*` command, chat events arrive over a Tauri channel.
- **Google accounts cannot sign in.** Sign-in is email and password: Wasl's own, or Firebase's `signInWithPassword` REST call from Rust, exchanged at `/api/auth/firebase` (`waslGoogleNote`).
- **Errors.** Rust maps transport failures to `unreachable` and `timeout`; server codes pass through. A busy model is retried once after 3 s, only before any output reached the screen. No redirects; https or loopback http only. `src/features/wasl/errorCodes.ts` copies Wasl's `ERROR_CODES` and gives each one, plus the 503 `service_busy`, a sentence of its own (`tests/ts/wasl.test.ts`). `CALM_CODES` (busy, offline, rate limits, spent allowances) show as a quiet `role="status"` notice, never in the error colour. The sentences follow Wasl's wording and never mention beta models or notebooks: those are leaving the service.
- **Credits.** `/api/models` may carry `credits` (top level, and per model), such as "Built with Llama". Preferences → Wasl shows them as sent, untranslated, because the licence asks for those words. `readModel` ignores fields it does not know, so a newer gateway never empties the list.
- **Turnstile** is the only third-party frame: `challenges.cloudflare.com` in `script-src` and `frame-src`, and `is_turnstile_url` in `main_window.rs`.
- **Tool descriptions stay English.** They are written for the model, like the default eval prompts; the cards and summaries the user reads are translated.

**Why:** The owner wants Wasl to help TWLM users and researchers understand and operate the playground, not to replace the local model, and without weakening the renderer's isolation or users' Wasl accounts.

**How to apply:** Keep these when touching the assistant, its actions or the Wasl settings. A new action needs a spec in `APP_TOOLS` within Wasl's limits (`tests/ts/assistant.test.ts` checks them), a branch in `parseCall`, a card title in `ActionCard.tsx` and an executor in `useAssistantController.ts`.
