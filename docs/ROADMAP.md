# Sadim: roadmap

Status: **proposal** (2026-12-09). No dates are promised: each milestone ends with a demo that can be recorded and a
dated release on the dev channel, and the next starts after it. Costs and limits are from `docs/RESEARCH.md`
(checked 2026-12-08 and 2026-12-09). Nour's milestones are in `SaqrCorp/NourSearch` `docs/ROADMAP.md`; the two are
linked at Sadim v0.2 and Nour v0.2.

Every milestone costs $0. "Free" below names the free tier used and its limit; "Later" names the first cost.

## v0.0: plan (this change)

- **Result:** `docs/VISION.md`, `RESEARCH.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `DESIGN.md`; `AGENTS.md` filled.
- **Decisions (2026-12-09):** Tauri v2 on the system WebView; the spelling Sadim; MPL-2.0 (`LICENSE`); unsigned until
  v1.0; Wasl panel chats temporary by default; off the website until a v0.1 demo exists.

## v0.1: a browser that opens pages

- **Demo:** on Windows, macOS and Linux, open Sadim in Arabic, open five tabs (an Arabic news site, YouTube, Gmail
  sign-in, a government form, Wikipedia), close and reopen the app with the tabs restored, search from the address
  bar, switch to English and see the layout flip.
- **Scope:** Tauri v2 host with one child webview per tab (spike first, `unstable` feature pinned); tab strip,
  address bar, back, forward, reload, find in page with Arabic folding; history and bookmarks on the device; session
  restore; downloads to the user's folder; permission prompts (camera, microphone, location, notifications); EN and
  AR interface with parity tests; the 50-site test run on each engine with a written result.
- **Free:** GitHub (private repository), Blacksmith runners (3,000 minutes a month; a release builds four targets,
  roughly 15 to 25 minutes each: estimate, to measure); unsigned builds; dev channel.
- **Later:** none.
- **Risks:** Tauri multiwebview is unstable and may break on an update (pin and wrap it); WebKitGTK gaps on Linux;
  focus and keyboard handling between the chrome and content webviews.
- **Website:** once this demo is recorded, Sadim may be listed on the Saqr Tech website with its status label
  (decided 2026-12-09).

## v0.2: Wasl beside the page

- **Demo:** attach an Arabic news article, ask "لخّص الخبر في ثلاث نقاط", get an answer with `[1]` citing the page;
  ask "open the report it mentions", see the card "Open … in a new tab", press Run; set Nour as the default search.
- **Scope:** side panel from the playground's assistant (`AssistantPanel`, `ActionCard`, `useAssistant`); Wasl
  sign-in or guest session through the shared Rust client; page chip with preview; app tools `app_read_page`,
  `app_open_tab`, `app_find_in_page`, `app_search`; temporary chats; sensitive-site list; prompt-injection test pages
  in `tests/` (hidden text, off-screen text, text in images, instructions in alt text).
- **Free:** Wasl's guest and account allowances; Groq free plan behind Wasl (30 RPM, 1,000 requests a day per model,
  organization-wide, shared with every Wasl user); Workers AI 10,000 neurons a day.
- **Later:** if Sadim's users push Wasl past Groq's free plan, Groq's Developer plan or Wasl's paid plans
  (Wasl `docs/BUSINESS_PLAN.md`).
- **Risks:** Sadim traffic competes with Wasl's own users for the same free model quota; indirect prompt injection
  through page text (mitigated by confirm-first and attach-only context, not removed).

## v0.3: tabs Wasl can organize, and a safer default

- **Demo:** with 20 tabs open, ask "close the shopping tabs and group the rest by topic"; the card lists each tab; Run;
  Undo brings them back. Show the privacy page: blocked trackers on a news site, the one update request.
- **Scope:** `app_list_tabs` (with the "All tabs" chip), `app_switch_tab`, `app_close_tabs`, `app_group_tabs`; tab
  groups; built-in content blocking per engine; HTTPS upgrade; signed updater (Ed25519) on dev, alpha and beta
  channels; first-run search choice; privacy page in Settings.
- **Free:** filter list (licence to check before shipping); updater on GitHub Releases or R2 (10 GB free).
- **Later:** none.
- **Risks:** filter list licence; content-blocking parity across three engines; losing the updater key.

## v0.4: forms with a review

- **Demo:** on a public test form, ask Wasl to fill a job application from a pasted CV; the card shows every value;
  Run fills them; password and payment fields stay empty and the card says why.
- **Scope:** `app_fill_form`; field detection on the attached tab; never password, payment, file or hidden fields;
  sensitive-site list enforced in the host, not only in the prompt.
- **Free:** as v0.2.
- **Risks:** forms built from custom widgets; pages that change after reading.

## v0.5: an agent in its own profile

- **Demo:** "find the opening hours of the three nearest branches on this bank's site" runs in a separate agent tab
  with no cookies from the main profile; each click is a card or a step allowed for this site and task; the user
  pauses and takes over midway.
- **Scope:** agent profile; `app_click`, `app_navigate`; local rule check (same site, no downloads, no sign-in, no
  purchase, HTTPS only); stop conditions (section 6 of `docs/ARCHITECTURE.md`); a published write-up of the
  prompt-injection test results (open research).
- **Free:** as v0.2; each agent step is one model pass inside one Wasl message (six at most).
- **Risks:** the hardest milestone for safety; if the injection tests do not pass, it ships as "In development" on the
  dev channel only.

## v0.6: Android alpha

- **Demo:** Sadim on an Android phone in Arabic: tabs, search with Nour, Wasl panel as a bottom sheet with the same
  cards.
- **Scope:** spike Tauri v2 mobile with several webviews (UNVERIFIED today); fallback GeckoView shell; signed APK for
  testers.
- **Free:** Android developer verification's limited distribution account (free, up to 50 devices); ADB installs.
- **Later:** Play Console US$25 once, when the alpha opens beyond 50 testers.
- **Risks:** Android developer verification goes global in 2027; tab performance on low-end phones.

## v1.0: release criteria

- Every item in `docs/DESIGN.md` passes in both languages, light and dark, at 320 px and on desktop.
- The 50-site test passes 48 of 50 on each desktop engine, failures listed in the release notes.
- The prompt-injection suite: no action without a click or an allowed step.
- A security policy and a way to report issues (`.github/SECURITY.md`) tested end to end.
- Signed installers on Windows and macOS. **This is the first milestone that needs money:** Apple Developer Program
  99 USD a year and a Windows certificate (SignPath free if open source; otherwise about $150 to 300 a year).
- The website listing (from v0.1, with its status label) gains the release date.
