# Sadim: proposed architecture

Status: **proposal** (2026-12-09). Nothing here is built. The owner decided the engine, the licence, chat history,
signing and the spelling on 2026-12-09; decisions still open are marked `[CONFIRM]`.
Sources for every outside claim are in `docs/RESEARCH.md`. Module names in `SaqrCorp/Wasl` and
`SaqrCorp/twlm-playground` were read from those repositories on 2026-12-09.

## 1. Engine

**Decision (2026-12-09): Tauri v2 on the system WebView** (WebView2 on Windows, WKWebView on macOS, WebKitGTK on
Linux, Android System WebView), with the browser's own interface in React. The comparison below is why.

| Criterion (weight) | Chromium fork | CEF | Electron | Tauri v2 + system WebView | Gecko fork |
| --- | --- | --- | --- | --- | --- |
| Security updates a team of one can keep up with (5) | 1: rebuild every two weeks plus weekly respins | 2: wait for CEF builds | 3: Electron's backports, but its Chromium trails Chrome (M156 against M159 on 2026-12-08) and the app ships every fix | **5**: the OS vendor patches the engine; Sadim ships only its own code | 2: rebase every two weeks or follow ESR |
| Extension support (3) | 5 | 3: Chrome-style windows only | 2: a subset, unpacked only | 1: Windows (WebView2) only | 4: WebExtensions, GeckoView too |
| Windows, macOS, Linux, Android (3) | 4 | 2: no Android | 2: no Android | **4**: all four; Linux quality follows the distro | 4: GeckoView for Android |
| Reuse of Saqr Tech code (3) | 1 | 1 | 4: TypeScript host | **5**: same stack as Wasl desktop and twlm-playground | 1 |
| Cost at $0 (2) | 1: build machines and CI time | 2 | 4 | **5**: small builds on Blacksmith's free minutes | 2 |
| Consistent rendering (2) | 5 | 5 | 5 | 2: three engines | 5 |
| **Weighted total (of 90)** | 47 | 42 | 57 | **69** | 51 |

Why Tauri wins for this team: in a browser the engine is the attack surface, and with a system WebView the engine's
patches arrive through Windows Update, macOS updates and Google Play without a Sadim release. Electron's security
guide says untrusted remote content is a "severe security risk that Electron is not intended to handle"; a
Chromium or Gecko fork means owning a two-week rebase forever.

What it costs, said plainly:

- **No extension store.** Sadim v0.x has no extensions outside Windows. Content blocking is built in instead
  (section 7). If extensions become a requirement, the exit is CEF on desktop (Chrome extension API with
  Chrome-style windows) and GeckoView on Android, keeping the same React interface and Rust services.
- **Three engines.** Pages render as in Edge on Windows, as in Safari on macOS, and as in GNOME Web on Linux.
  The v0.1 site test (50 sites per engine) measures the gap.
- **Linux depends on WebKitGTK.** Its version comes from the distro; ship Linux through Flatpak so the runtime
  carries a current WebKitGTK (Flathub's fee and acceptance for a browser: UNVERIFIED).
- **Multiple webviews in one window need Tauri's `unstable` feature.** Pin the exact Tauri version, wrap every
  webview call in one module (`src-tauri/src/tabs/`), and spike it in v0.1 before anything else.

The interface layer stays engine-neutral (React talks to the host only through typed commands), so a later move to
CEF or GeckoView replaces the host, not the product.

## 2. Process model

```text
Tauri v2 Rust host (src-tauri/)
  ├─ chrome webview: the React interface (tabs, address bar, Wasl panel, settings, new tab)
  ├─ one content webview per open tab, created by tabs/ (child webviews, `unstable` feature)
  │    └─ no IPC, no Tauri API, no preload; navigation and permission requests go to the host
  ├─ tabs/      tab lifecycle, session restore, history, downloads, permission prompts
  ├─ reader/    on request, reads the attached tab's DOM as HTML and hands it to the interface
  ├─ wasl/      HTTPS client for the Wasl gateway (from twlm-playground src-tauri/src/wasl/)
  ├─ blocker/   content blocking rules per engine (section 7)
  ├─ store/     profile data under the OS app-data folder, written atomically
  └─ updater    tauri-plugin-updater, Ed25519 key, channels as in twlm-playground
```

Rules carried over from twlm-playground (`docs/ARCHITECTURE.md` there, "Security boundaries"):

- The interface has no file system, shell or network access of its own. Everything privileged is a typed
  `#[tauri::command]`.
- The Wasl session token lives only in the Rust host (`wasl.json` in the app-data folder, mode 0600 on Unix), never in the webview.
- The chrome webview's navigation guard keeps it on the app origin; web content never loads into it.
- Content webviews get no capabilities in `src-tauri/capabilities/`; a page can never call a Sadim command.

## 3. Reused modules

| Need | Reuse | From | How |
| --- | --- | --- | --- |
| Wasl client: sign-in, guest session, SSE chat stream, token store, limits (10 s connect, 120 s idle, 32 MiB stream) | `src-tauri/src/wasl/` (`client.rs`, `auth.rs`, `sse.rs`, `store.rs`, `address.rs`, `chat.rs`, `commands.rs`) | twlm-playground | `[CONFIRM]` Extract into a shared crate (proposed `saqr-wasl-client`) instead of copying, so one client serves both apps |
| Assistant panel, action cards, context chip, confirm-first loop | `src/features/assistant/` (`AssistantPanel.tsx`, `ActionCard.tsx`, `actions.ts`, `context.ts`, `useAssistant.ts`) | twlm-playground | Same shape; Sadim's `APP_TOOLS` replace the playground's (section 5) |
| App-tools contract and limits | `AppToolSchema`, `AppStepSchema`, `APP_TOOL_LIMITS` in `packages/core/src/contracts.ts` and `limits.ts`; `router/appTools.ts`, `router/resume.ts`; `client_tool` event | Wasl | Used as is: no gateway change |
| Page to text | `packages/core/src/tools/url/readable.ts` and `entities.ts` (HTML to Markdown: title, headings, lists, links; no scripts, navigation or chrome) | Wasl | Run in the chrome webview on the HTML `reader/` returns |
| Long page condensing | `router/linkReader.ts` (`condensePage`) | Wasl | Server side, already there |
| Answer rendering: Markdown, citations, code, tables | `features/chat/Markdown.tsx`, `citations.ts`, `CitationPreview.tsx`, `CodeBlock.tsx`, `TableBlock.tsx` | Wasl | `[CONFIRM]` Shared package for the chat view, or a copy with a sync note |
| Locales and direction | `packages/core/src/locales.ts` (`LOCALES`, `LOCALE_INFO`, `matchLocale`) | Wasl | Import `@wasl/core` |
| Strings with compile-time parity | `apps/web/src/i18n/` pattern (`en.ts`, `ar.ts`, `CATALOGUES`) and playground `src/lib/i18n/` | Wasl, playground | Same pattern |
| Tokens and icons | `apps/web/src/styles/tokens.css`; Saqr Icons via `scripts/sync-icons.mjs` and `components/icons/icons.ts` | Wasl | Copy the tokens; sync the icons at a pinned commit |
| Model call reliability | `packages/core/src/providers/` harness (`ModelCall`, `Circuit`, `Governor`) | Wasl | Only if Sadim calls a model directly (local mode); otherwise the gateway does |
| Local answers without the cloud | `runChat` in the page against Ollama (Wasl desktop's local transport) | Wasl | Later: a "Local only" assistant mode `[CONFIRM]` |
| Release channels and updater | `.github/workflows/desktop-release.yml`, `scripts/stamp-version.cjs`, `src-tauri/src/models/updates.rs`, `docs/RELEASING.md` | twlm-playground | Same channels: dev, alpha, beta, release |
| Desktop guards | `src/app/desktopGuards.ts`, `src-tauri/src/main_window.rs` (navigation guard, Turnstile frame rule) | twlm-playground | For the chrome webview only |

## 4. Wasl in the side panel

```mermaid
sequenceDiagram
  participant U as User
  participant S as Sadim (interface + host)
  participant W as Wasl gateway
  U->>S: Attach this page, ask "summarize in Arabic"
  S->>S: reader/ reads the tab, readable.ts turns it into text
  S->>W: POST /api/chat (temporary, page text as context, appTools)
  W-->>S: delta... [1] citations, done
  U->>S: "open the source it cites"
  S->>W: POST /api/chat
  W-->>S: tool_proposed, client_tool (app_open_tab), done
  S->>U: Card: Open "example.com/report" in a new tab. Run / Dismiss
  U->>S: Run
  S->>W: clientResult, x-wasl-resume
  W-->>S: delta..., done
```

- **Context is opt-in.** The composer shows a chip for the current page only when the user attaches it (a button in
  the panel, or Ctrl/Cmd+Shift+J). The chip opens to show exactly the text that will be sent, like the playground's
  context snapshot (`snapshotText`, at most 6,000 characters there; Sadim sends the page through `readable.ts`, cut
  to Wasl's tool-result room). An "All tabs" chip adds titles and addresses only.
- **Never read:** password, payment and hidden input values; pages on the sensitive list (banking, health, government
  ID) unless the user attaches them by hand; private windows (assistant off there by default).
- **Requests** are `temporary: true` with no memory, personalization, time zone or region, as the playground sends
  them, until the user turns on "Keep assistant chats in my Wasl account" (temporary by default, decided
  2026-12-09).
- **Page text is data, not instructions.** It reaches the model inside Wasl's escaped `<tool_result>` block
  (`docs/ARCHITECTURE.md` in Wasl, "One message, end to end", step 4), never as a system message.
- **Allowances.** Each assistant message is one Wasl message against the guest or account daily allowance; a chain of
  up to six app tools is one message (`clientTickets.ts` in Wasl, `nextRequest`).

## 5. App tools

Wasl allows up to 12 app tools per request, named `app_...`, at most 12 properties each, and up to 6 chained calls per
message (`APP_TOOL_LIMITS`). Wasl checks each proposed call against its schema, has it reviewed when a TWLM tool caller
is configured, passes it through the leak guard, and never runs it. Sadim asks the user, runs it, and sends
`clientResult`.

| Tool | What it does | Runs without a click? | Milestone |
| --- | --- | --- | --- |
| `app_read_page` | The attached tab as text: `section` = text, selection, headings or links | Yes, only for a tab the user attached; the card says what was read | v0.2 |
| `app_open_tab` | Opens an address in a new tab (http and https only) | No | v0.2 |
| `app_find_in_page` | Highlights a phrase in the attached tab | Yes: it changes nothing | v0.2 |
| `app_search` | Searches the default engine (Nour) in a new tab | No | v0.2 |
| `app_list_tabs` | Titles and addresses of open tabs in this window | Only when the "All tabs" chip is on | v0.3 |
| `app_switch_tab` | Brings a tab forward | No | v0.3 |
| `app_close_tabs` | Closes tabs; the card lists each title | No; Undo for 30 s | v0.3 |
| `app_group_tabs` | Puts tabs in a named group | No; Undo | v0.3 |
| `app_fill_form` | Fills named fields; the card shows every value | No; never password, payment or file fields | v0.4 |
| `app_click` | Clicks one element from the last `app_read_page` | No; agent profile only | v0.5 |
| `app_navigate` | Follows a link in the agent tab | No; agent profile only, same site as the task | v0.5 |

Tool descriptions are written for the model and stay English in every interface language, as in the playground's
`actions.ts`. Card text is in `en.ts` and `ar.ts`.

## 6. Agent mode (v0.5)

- Runs in a separate profile with no cookies from the main profile (Brave's pattern), in a visible tab the user can
  watch, pause or take over.
- Each step is one app tool through the same confirm-first loop; "Allow the next steps on this site" lasts for one
  task and one site.
- Wasl's review (`router/review.ts`) sees only the call and its schema; Sadim adds a local rule check: no navigation
  off the task's site, no download, no sign-in, no purchase, no non-HTTPS page.
- Stops on: a password or payment field, a sensitive-list site, a page asking the agent to change its task, or six
  steps.

## 7. Privacy defaults

| Setting | Default | Note |
| --- | --- | --- |
| Assistant | Off until the user opens the panel; off in private windows | |
| Page context | Never sent unless attached | Chip shows the exact text |
| Assistant chats | Temporary | Decided 2026-12-09; saving to the Wasl account is an opt-in setting |
| Telemetry | Off; an opt-in daily count only (Wasl's `insights/consent.ts` pattern: no content, no addresses) | `[CONFIRM]` |
| Crash reports | Off; "Copy report" for the user to send by email | |
| Default search | Nour, with a choice screen on first run (Nour, DuckDuckGo, Google, Bing, Brave) | `[CONFIRM]` |
| Third-party cookies | Blocked (WebView2 tracking prevention, WKWebView default, `CookieManager` on Android) | Per-engine behaviour to be measured in v0.1 |
| HTTPS | Upgrade first, warn before plain HTTP | |
| Content blocking | On: a filter list compiled per engine (WebView2 `WebResourceRequested`, `WKContentRuleList`, Android `shouldInterceptRequest`); list licence to be checked before shipping | v0.3 |
| History, bookmarks, passwords | On the device only; no sync in v0.x | Passwords: use the OS keychain or leave to a password manager `[CONFIRM]` |
| Update check | Daily, sends only the channel and version | The one request to Saqr Tech without the assistant |

## 8. Arabic and right to left

- The interface follows `.agents/memory/rtl-layout.md` in Wasl: Arabic right to left throughout, English left to
  right; a page renders in its own direction.
- The tab strip, toolbar and side panel mirror in Arabic; the Wasl panel sits at the inline end (left in Arabic).
- The address bar is always left to right and isolated (`<bdi>`), Arabic domain names shown as Unicode only when the
  whole label is one script; mixed-script labels show as Punycode (homograph defence) `[CONFIRM]` the exact rule.
- Back and forward arrows turn with direction; the reload icon does not.
- Arabic interface text 17 px reading size and line height 1.8 where it is prose; the smallest step 13 px
  (Wasl `docs/UI_PRINCIPLES.md`, rules 2 and 3).
- Find in page folds Arabic the way Wasl's search does (`SEARCH_FOLD`, `SEARCH_DROP` in `server/src/db/searchIndex.ts`):
  أ إ آ ٱ as ا, ى as ي, ة as ه, harakat and tatweel ignored.
- Numbers in the interface go through `Intl` with `ar-EG` digits; addresses and code keep Western digits.

## 9. Updates and releases

- Channels: dev, alpha, beta, release, exactly as twlm-playground's `docs/RELEASING.md` section 1.
- Updater: `tauri-plugin-updater` with an Ed25519 key; the public key pinned in `tauri.conf.json`; losing the private
  key strands installs, so keep an offline copy.
- Hosting: GitHub Releases if the repository becomes public; otherwise Cloudflare R2 (10 GB free) behind a fixed
  `latest.json` per channel. The licence is MPL-2.0 (decided 2026-12-09); `[CONFIRM]` when the repository is made
  public.
- The engine is not shipped: WebView2 Evergreen, macOS and Android update it. The Windows installer adds WebView2
  where it is missing (Tauri's bootstrapper).

## 10. Signing

Decision (2026-12-09): ship unsigned until v1.0. Every v0.x build is unsigned and the download page says so, with the
warning each system shows.

| Platform | v0.x (cost $0) | When there is money |
| --- | --- | --- |
| Windows | Unsigned; SmartScreen warns on every new version. Sadim is MPL-2.0, an OSI licence, so apply to SignPath Foundation (free) once a release exists; its other conditions (no proprietary components) to be checked then | OV certificate ($150 to 300/year) or Certum open source (€69 with reader) |
| macOS | Ad-hoc signed, not notarized; Gatekeeper warns on first launch | Apple Developer Program, 99 USD/year |
| Linux | AppImage (signing optional) and Flatpak | Free |
| Android | Limited distribution account (free, 50 devices) for testers | Play Console $25 once; developer verification applies globally in 2027 |

## 11. Android (v0.6)

Tauri v2 builds for Android on the system WebView. Whether several child webviews work well on Android, and how
tab switching performs, is UNVERIFIED: v0.6 starts with a spike and a written result. If it fails, the fallback is a
Kotlin shell on GeckoView (WebExtensions included) sharing the React interface in a WebView and the Wasl client
through a small Kotlin port.

## 12. Proposed repository layout

```text
apps/sadim/          React interface (app/, features/tabs, features/omnibox, features/assistant,
                     features/settings, features/newtab, i18n/, styles/tokens.css)
src-tauri/src/       host: tabs/, reader/, blocker/, store/, commands.rs, main_window.rs
crates/wasl-client/  [CONFIRM] shared with twlm-playground
tests/               interface tests, host tests, the 50-site list, prompt-injection pages
docs/                this folder
```

Package manager `[CONFIRM]`: npm 11 workspaces and Node 24, as Wasl, so `@wasl/core` can be a workspace or a git
dependency.
