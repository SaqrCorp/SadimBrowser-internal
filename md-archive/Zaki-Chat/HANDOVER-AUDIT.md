# Handover audit: SaqrCorp/Zaki-Chat

Audited at `c3176e4` (main, 13 December 2026). Focus: the Zaki app (`vendor/pocket_llm/lib/` and its Android
tools), the API server (`artifacts/api-server/`) and the generated client (`lib/api-client-react/`). Pull requests:
SaqrCorp/Zaki-Chat#1 (Markdown) and #2 (code).

## Summary for the engineer who takes over

The product is the Zaki app: a fork of Pocket LLM (Flutter, GPL-3.0) that downloads GGUF models from Hugging Face
and runs them on the device with llama.cpp. Saqr Tech's changes are the Zaki name, a system prompt with user
memory, a settings page and the chat UI. Everything else in the repository is Replit scaffolding: an Express API
that lists `SaqrCorp/zaki*` models, an Expo web preview that reads it, a mockup sandbox and an empty database
package. There was no README, no CI, and the only Flutter test still expects the old app name. Start with
`README.md`, then `vendor/pocket_llm/lib/features/home/presentation/home_controller.dart`.

## Findings

### High

- OPEN, needs the owner: licence. `vendor/pocket_llm/LICENSE` is GPL-3.0 and the app is a modified copy, so any
  released Zaki binary must ship under GPL-3.0 with its source. The root `package.json:4` says MIT. Decide the
  licence before a release.
- OPEN, needs the owner: the app still ships upstream's identity. Android `applicationId` and `namespace`
  `com.prady.pocketllm` (`vendor/pocket_llm/android/app/build.gradle.kts:27,43`), macOS product name "Pocket LLM"
  and bundle id (`macos/Runner/Configs/AppInfo.xcconfig:8,11`), the About page renders upstream's `README.md`
  (`lib/features/about/presentation/about_page.dart:10`) with upstream's sponsor link (`:88`), launcher icons and
  splash are `pocketllm_*` (`pubspec.yaml`), and downloads send `User-Agent: PocketLLM/1.0`
  (`lib/core/services/model_storage_service.dart:60`). Publishing under another developer's application id is not
  possible on the stores and misleads users.

### Medium

- FIXED (#2) `lib/api-client-react/src/custom-fetch.ts:148,166`: commit 44139e8 saved the file with a BOM and
  double-encoded UTF-8, so every truncated or titled API error showed mojibake. Restored.
- FIXED (#2) `artifacts/api-server/src/routes/zaki.ts:100`: `encodeURIComponent` on the whole GGUF path turned a
  subfolder's `/` into `%2F`, so the download URL of a GGUF in a subfolder pointed nowhere. Each segment is encoded.
- OPEN `vendor/pocket_llm/lib/features/settings/presentation/settings_page.dart:63-86,124`: "Use external models"
  tests a Groq or OpenRouter key and stores it, with a provider and model, but nothing in the app reads them; the
  profile name (`:17`) is not read either. The setting presents a feature that does not exist, against the
  product rule in `.agents/memory/zaki-product-principles.md`. Wire it into chat or remove the section.
- OPEN `vendor/pocket_llm/test/widget_test.dart:16`: expects the text "Pocket LLM", which the rebrand removed from
  the app, so `flutter test` fails. Update the expectation to the Zaki home screen and run it.
- OPEN `artifacts/api-server/src/routes/zaki.ts:106-145`: each request fetches the model list and then every
  model's detail from Hugging Face in parallel, with no cache or limit. Repeated calls can hit Hugging Face rate
  limits. Suggested: cache the result for a few minutes.
- OPEN `scripts/post-merge.sh:4`: runs `pnpm --filter db push` (drizzle-kit) after every Replit merge, but
  `lib/db` has no tables and needs `DATABASE_URL`. Remove the step or provision the database.

### Low

- FIXED (#2) committed build output (`vendor/pocket_llm/macos/build/XCBuildData/`,
  `vendor/pocket_llm/android/build/reports/`), the empty file `brand&UI`, and Replit chat attachments
  (`.conversation/attached_assets/`, `attached_assets/`) that nothing referenced. They are still in git history
  (the design pictures "iPhone 17 - 1" to "6" and "Zaki-model-*" at `c3176e4`). `.gitignore` updated.
- OPEN `vendor/pocket_llm/lib/features/model_selection/presentation/model_selection_controller.dart:678-688`:
  the local file name of a custom model is the URL's last decoded path segment, so `%2F` in a typed URL can put
  `../` into the path joined in `model_storage_service.dart:222`. The user types the URL, so the risk is low.
  Suggested fix: `p.basename` and reject names starting with a dot.
- OPEN `vendor/pocket_llm/lib/features/home/presentation/home_controller.dart:766-770`: on Android a tool call in
  the model's answer runs at once. Each tool only opens a system screen (alarm, calendar insert, SMS composer), so
  the user still confirms there; keep it that way.
- OPEN `vendor/pocket_llm/lib/core/network/` and `lib/shared/providers.dart`: a template API client whose base URL
  falls back to `dummyjson.com` and that nothing uses. Remove it with the `.env` asset it needs, or keep `.env` for
  later use; today the build fails without `vendor/pocket_llm/.env` (now in the README).
- OPEN `lib/db/`, `artifacts/api-server/package.json:14` (`@workspace/db` is a dependency nothing imports),
  `artifacts/mockup-sandbox/` (Replit's mockup tool) and `scripts/src/hello.ts`: scaffolding. Removing them changes
  dependencies and the lockfile, so it was left for the owner.
- OPEN `artifacts/expo-preview-zaki/package.json:2`: the folder was renamed but the package is still
  `@workspace/zaki-chat`.
- OPEN: no CI. Suggested: a workflow running `pnpm run typecheck`, `flutter analyze` and `flutter test`.

## Cleanup done

- Markdown (#1): moved `SAQR_AGENT_INSTRUCTIONS.md` and `.agents/memory/` here; added a README and a short
  `AGENTS.md`. Kept upstream's docs in `vendor/pocket_llm/` (the About page loads its `README.md`).

## Domain and launch

Added 2026-12-13 with SaqrCorp/Zaki-Chat#3. Nothing is hosted; the app calls only Hugging Face.

- One place: the API server reads an optional `ALLOWED_ORIGINS` for CORS (unset means any origin, as before); the
  Hugging Face catalog URL reads the `ORGANIZATION` constant. No Dart config spot exists; create one when the About
  page is replaced.
- OPEN (owner, 2026-12-13). The app id, and whether it says Saqr Tech or Saqr Corp, is decided when the app is first
  published; no id is proposed. Before any store upload:
  a Google Play id never changes after publishing. Today `com.prady.pocketllm` is in Android, iOS, macOS and Linux.
- OPEN. Google Play ($25 one time) and Apple ($99 a year) are the owner's later choice; organization accounts need a
  D-U-N-S number, so a registered company.
- OPEN. Whether a Replit deployment of the API or preview is live is unknown; Replit deployments are not free.
- OPEN. If the API is ever public, put it on a first level subdomain such as `zaki-api.DOMAIN` and set
  `ALLOWED_ORIGINS`.
- DECIDED 2026-12-13 (owner). `com.prady.pocketllm` stays in code until publishing.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
