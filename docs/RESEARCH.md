# Sadim: research

The reference teardown behind `docs/ARCHITECTURE.md`. Every claim about another product cites the page it was
read from; sources were checked from 2026-12-08 to 2026-12-11 (sections 3 and 6 to 9 on 2026-12-10, section 10 on
2026-12-11). **UNVERIFIED**
marks anything not confirmed on a page that was opened. Prices are as shown on the vendor's page on that date.
Re-check before relying on any of it: this market changed several times in 2026.

Contents: 1. AI browsers. 2. What they agree on. 3. Engines and the Firefox fork. 4. Signing, distribution and
updates. 5. Services Sadim would use, with free limits. 6. Add-ons stores. 7. Android. 8. Gecko pieces Sadim's plan
relies on. 9. Feature matrix: the minimum every major browser ships. 10. How Google handles international and
regional use. 11. What people like and hate (2026-12-11). 12. Mistakes we won't make. 13. What users ask for.
14. Feature parity: international and regional tracks. 15. How Brave won (2026-12-11).

Deeper studies of how browsers are built, installed, updated and maintained, and how they look and behave in English
and Arabic, with captures, are in [docs/research/](research/README.md) (2026-12-10). That folder also maps each build
decision to the research behind it.

## 1. AI browsers

### Perplexity Comet

- Engine: Chromium; most Chrome Web Store extensions install, new-tab-page extensions do not.
  https://www.perplexity.ai/help-center/comet/en/articles/11734716-extensions
- Platforms: macOS, Windows, iOS, Android; no Linux. https://www.perplexity.ai/comet ,
  https://www.perplexity.ai/hub/blog/comet-browser-vs-chrome (2026-12-01)
- Availability: limited release 2025-07-09, free for everyone from 2025-10-02.
  https://www.perplexity.ai/hub/blog/comet-is-now-available-to-everyone-worldwide
- Price: the browser is free and works without an account; agent tasks need Pro ("from $17 a month billed
  annually") or Max (comet-browser-vs-chrome). Comet Plus price: UNVERIFIED.
- Assistant: a side panel reads the current page; `@tab` adds other tabs, on every plan; Gmail and Calendar
  connectors, more in Work mode (comet-browser-vs-chrome).
- Agent: asks before sending email, changing a calendar or placing an order; the first agent run asks allow once,
  always allow or don't allow; the assistant can be blocked per site.
  https://www.perplexity.ai/comet/resources/articles/comet-data-privacy-security-faq-s . Logged-out agent mode:
  UNVERIFIED.
- Privacy: history, cookies, passwords and the tab list stay on the device by default; "minimal required context"
  is sent; page, history or tab context kept up to 30 days as a temporary session (privacy FAQ).
- Security: Brave disclosed an indirect prompt injection on 2025-08-20 (hidden text in a Reddit comment, read during
  "Summarize this page", led the agent to exfiltrate the user's email and a one-time code).
  https://brave.com/blog/comet-prompt-injection/ . Perplexity says it runs injection classifiers and had Comet
  audited by Trail of Bits (comet-browser-vs-chrome).
- Arabic interface: UNVERIFIED.

### OpenAI ChatGPT Atlas (retired)

- Launched 2025-10-21 on macOS; agent mode in preview for paid plans; the agent could not run code, download files
  or install extensions, paused on sensitive sites, and offered a logged-out mode.
  https://openai.com/index/introducing-chatgpt-atlas/
- Deprecated 2026-07-09 and stopped working 2026-08-09; agent features moved to the ChatGPT desktop app and a Chrome
  extension. https://help.openai.com/en/articles/6825453-chatgpt-release-notes ,
  https://help.openai.com/en/articles/12591856-chatgpt-atlas-release-notes
- Lockdown Mode (2026-06-04) restricts agent and browsing features to reduce data theft through prompt injection
  (release notes above).
- Lesson for Sadim: a browser is a long commitment; a well-funded team retired one in under a year.

### The Browser Company: Dia and Arc

- Atlassian announced the acquisition 2025-09-04 and completed it 2025-10-21.
  https://www.atlassian.com/blog/company-news/atlassian-acquires-the-browser-company ,
  https://www.nasdaq.com/press-release/atlassian-completes-acquisition-browser-company-new-york-2025-10-21
- Arc shuts down on 2026-12-22: new accounts stopped 2026-10-22, desktop apps stop working on 2026-12-22, accounts
  deleted within 30 days. https://arc.net/ . Arc was built on Chromium; its Windows app is in Swift.
  https://arc.net/faq
- Dia: Chromium, Google account integration and metrics off, weekly Chromium updates, critical fixes within 48
  hours. https://www.diabrowser.com/security . macOS and Windows. https://www.diabrowser.com/
- Dia price: free tier without AI; Better Answers $10/month; Better Days $100/month.
  https://www.diabrowser.com/plans
- Dia agent safeguards (security page): chat starts with no access to other tabs and no write actions; form fills
  and drafts are shown first; agentic mode cannot navigate to other sites; password fields and irreversible buttons
  are hidden from the agent; model-written links are not opened automatically.
- Dia privacy (security page): local storage by default; AI requests through Atlassian's AI gateway to OpenAI,
  Anthropic, Google or AWS, contractually barred from training; "Share content data" on by default, 30 days, can be
  turned off; product analytics cannot be turned off; an Atlassian account is required.

### Opera Neon

- Platforms: macOS and Windows; about 40 interface languages, Arabic not confirmed.
  https://help.opera.com/en/neon-ai-faq/ . Engine: UNVERIFIED.
- Price: free download with basic Neon Chat; Standard $19.90/month for Neon Do, research agents, model choice and
  scheduled tasks; Opera account required. https://www.operaneon.com/subscription
- Assistant: Neon Chat uses open tabs; "Tasks" group tabs as one context; editable memory; Cards are reusable
  skills (FAQ).
- Agent: Neon Do runs locally in the logged-in session with plans from cloud models; watch, pause or take over.
  Neon is also an MCP server: outside tools connect read-only by default and clicking or form filling needs
  permission (FAQ).
- Privacy: credentials, cards and cookies stay on the device; page structure goes to Opera and OpenAI and is deleted
  from Opera's servers after 365 days; no training on user data (FAQ).
- Security: Brave published "Prompt injection flaw in Opera Neon" (2025-10-31); title seen on
  https://brave.com/blog/comet-prompt-injection/ , body UNVERIFIED.

### Gemini in Chrome and auto browse

- macOS, Windows and Chromebook Plus; sign-in required; not in Incognito; 18+; available in Saudi Arabia, the UAE,
  Jordan, Morocco and other Arab countries; the supported device languages do not include Arabic.
  https://support.google.com/chrome/answer/17140089
- Auto browse needs Google AI Plus, Pro or Ultra; US or India only; English device language; desktop only. It shows
  a plan and waits for Start Task; hands control back for payments, terms of service and account creation; asks
  before sending messages, submitting forms, changing data or opening financial or health sites; signs in through
  Password Manager only with permission; "You're responsible for Gemini's actions."
  https://support.google.com/chrome/answer/16821166
- Retention claims about Gemini come only from competitors (Perplexity, Brave): UNVERIFIED from Google.

### Microsoft Edge Copilot Mode

- Copilot Mode for Edge on Windows and macOS, with Actions and Journeys as a free US preview (2025-10-23).
  https://blogs.windows.com/msedgedev/2025/10/23/meet-copilot-mode-in-edge-your-ai-browser/ . Current status of
  Copilot Mode itself: UNVERIFIED.
- "Browse with Copilot preview has ended and agentic browsing is now part of Copilot Cowork." Safeguards while it ran:
  blocklists for high-risk sites, confirmation for purchases, bookings, emails and deletions, supervision on banking
  and email sites, no access to autofill, passwords or wallet, screenshots kept up to 30 days.
  https://support.microsoft.com/en-us/edge/copilot/browse-with-copilot
- Journeys: off by default, excludes banking, health and InPrivate; data deleted after 14 days.
  https://support.microsoft.com/en-us/microsoft-copilot/copilot-journeys
- Chrome Web Store extensions install after "Allow extensions from other stores".
  https://support.microsoft.com/en-us/microsoft-edge/add-turn-off-or-remove-extensions-in-microsoft-edge-9c0ec68c-2fbc-2f2c-9ff0-bdc76f46b026

### Brave Leo and AI browsing

- Leo on macOS, Windows, Linux, Android and iOS; free without an account; Premium adds models and limits (price
  UNVERIFIED); chat with tabs, multi-tab summaries, local history, memory, bring your own model; does not keep IP
  addresses or chats and does not train on them. https://brave.com/leo/ , https://brave.com/ai/
- AI browsing (agent): opt-in through `brave://flags` in every channel; runs in a separate profile with no cookies
  from the main one; a second model checks each action against the request without seeing raw page content;
  blocked from internal pages, non-HTTPS pages, the Chrome Web Store and Safe Browsing-flagged sites.
  https://brave.com/blog/ai-browsing/
- Brave states that isolation and an action checker reduce prompt-injection risk but "do not eliminate" it (same
  post).

### Chrome built-in AI

- The status table on https://developer.chrome.com/docs/ai/built-in-apis shows the Prompt API on the web from
  Chrome 148 and in extensions from 138; Summarizer, Translator and Language Detector stable from 138. The page's
  prose contradicts the table on the Prompt API: treat web availability as UNVERIFIED. These are Chrome features;
  Sadim, on Gecko, cannot rely on them.

## 2. What they agree on

| Pattern | Who does it | Sadim |
| --- | --- | --- |
| Assistant in a side panel reading the current page | All of them | Yes, but only after the user attaches the page |
| Other tabs only when asked (`@tab`, a chip) | Comet, Dia, Neon | Yes: an "All tabs" chip, titles and addresses only |
| Write actions shown before they run | Comet, Dia, Gemini, Edge | Yes: Wasl's app tools already require it |
| Password and payment fields hidden from the agent | Dia, Edge, Gemini | Yes, from M7 |
| Agent in a separate profile without your cookies | Brave | Yes, from M8 (a Firefox container or a separate profile) |
| A second model checks each action | Brave | Wasl's TWLM review (`router/review.ts`) already does this |
| Sensitive sites excluded or supervised | Edge, Gemini, Dia | Yes: banking, health, government ID sites |
| Agent features behind a paid plan | Comet, Dia, Neon, Gemini | Wasl's free allowance applies; no Sadim plan |

Every vendor read here says prompt injection is not solved (Google auto browse help, Microsoft Browse with Copilot,
Dia security page, OpenAI Atlas launch post, Brave AI browsing post). Sadim's plan assumes it is not.

## 3. Engines and the Firefox fork

Sections 3.1 to 3.5 were checked on 2026-12-10. Fork release dates come from each project's releases page or API;
lags are calendar days between Mozilla's release and the fork's.

### 3.1 Firefox release cadence and ESR

- Firefox moved from four-week to two-week releases from Firefox 155 on 2026-09-01; dot releases "may still happen
  when needed, albeit not as often" (there were up to six for Firefox 152).
  https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/ (2026-08-19)
- On 2026-12-10 the current release is Firefox 162 (2026-12-08) and the current ESR is 153 (153.9.0, 2026-12-08).
  ESR 175 starts 2027-06-29; ESR 153 ends 2027-09-21, its last listed point release 153.27 on 2027-09-07.
  https://whattrainisitnow.com/release/?version=esr , https://whattrainisitnow.com/calendar/
- An ESR point release ships with every Firefox release ("162.0 | 153.9" in the calendar's matching-ESR column), so
  since September 2026 ESR gets security fixes every two weeks. https://whattrainisitnow.com/calendar/
- ESR lifetimes from the same calendar (arithmetic, not a quoted statement): ESR 140 ran about 15 months
  (2025-06-24 to 2026-09-29) and overlapped ESR 153 by five releases, about 10 weeks; ESR 153 and 175 are planned to
  overlap by six releases. Mozilla's support page on ESR length did not load (UNVERIFIED: "at least 12 weeks"
  overlap, seen in a search snippet only).
- Mozilla publishes one advisory per product version on release day, dot releases included.
  https://www.mozilla.org/en-US/security/advisories/
- Source tarballs per version, with signatures: for example
  https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/source/ (`firefox-153.9.0esr.source.tar.xz` and `.asc`).

### 3.2 How the Firefox forks do it

| Fork | Base | How patches are applied | Lag behind Mozilla (late 2026) | People | Sources |
| --- | --- | --- | --- | --- | --- |
| Zen | Release (161.0.1 shipped, 162.0 staged on 2026-12-10) | surfer: `.patch` files in a Firefox-shaped `src/`; surfer is a fork of Gluon and says it is "still in a prerelease / prototype phase" | 1 to 5 days | 12 core people and about 90 contributors (LWN, 2025); 15 names on its about page now | https://github.com/zen-browser/desktop/releases , https://github.com/zen-browser/surfer , https://zen-browser.app/about/ |
| Floorp | Release since 2024 (ESR before) | Floorp-Runtime, a full Firefox tree synced from upstream and built separately; Floorp's own files are packaged on top of the prebuilt runtime | 0 to 5 days on majors; no separate release for 160.0.1 or 161.0.1 | 7 maintainers, 39 contributors (LWN, 2025) | https://blog.floorp.app/en/release/12.21.5/ , https://docs.floorp.app/docs/building/ , https://github.com/Floorp-Projects/Floorp-Runtime |
| LibreWolf | Release ("always built from the latest Firefox stable source") | A patch set and settings applied to Mozilla's source tarball (`make dir`), binaries built in Docker images | 0 to 1 days (about five days in LWN's 2025 check) | 7 core contributors | https://librewolf.net/ , https://codeberg.org/librewolf/source |
| Waterfox | ESR (moved from ESR 140 to 153 on 2026-08-19) | A full Mozilla tree in one repository, built with `./mach` | 0 to 8 days after ESR advisories (September and October); 29 days to the new ESR major; November and December notes cite no advisory (UNVERIFIED) | Founder-led (BrowserWorks Ltd.); headcount UNVERIFIED | https://www.waterfox.com/releases/6.7.0/ , https://github.com/BrowserWorks/waterfox |

- Floorp, 2024-06-08: "We're moving away from the Firefox ESR base to a rapid release model to address long-standing
  web compatibility issues". https://blog-archive.ablaze.one/4364/2024-06-14/
- Floorp, 2026-11-13, after the move to two weeks: "For the next few months, we'll generally pause development and
  rollout of new Floorp features". https://blog.floorp.app/en/release/12.21.2/
- LWN, "A look at Firefox forks", 2025-03-04: "Zen lists 12 people in the main project team, and about 90
  contributors"; a LibreWolf maintainer: "We would not even remotely be able to fork and maintain a browser fully";
  and "choosing to run a fork puts the user one step removed from security and bug fixes."
  https://lwn.net/Articles/1012453/
- Zen sets its own update host (`"updateHostname": "updates.zen-browser.app"`) and builds update files per platform.
  https://raw.githubusercontent.com/zen-browser/desktop/dev/surfer.json

### 3.3 ESR or release: what others wrote

- Tor Project, 2025-12-01: rebasing to a new ESR took "several months each year", "a major contributor to developer
  burnout", inside "only about 16 weeks" of overlap (written under the four-week cadence); "rebasing after 4 weeks of
  changes is significantly easier than rebasing after 52 weeks of changes". Its stable stays on ESR; its alpha moves
  to rapid releases. https://blog.torproject.org/future-of-tor-browser-alpha/
- Tor Browser stable on 2026-12-08: "Rebase stable onto 153.9.0esr" and "Backport Security Fixes from Firefox 162".
  https://blog.torproject.org/new-release-tor-browser-1604/

### 3.4 Trademarks and Mozilla's services

- A modified build may not use Firefox's name: "you may not distribute a modified form of Firefox and continue to
  call it Firefox"; the MPL grants no trademark rights.
  https://www.mozilla.org/en-US/foundation/trademarks/distribution-policy/
- Projects must "Choose branding, logos, and trademarks that denotes your own unique identity", must not use a
  Mozilla mark in the user-facing name ("please do not name your project, [Something]-fox, Moz-[Something], or
  [Something]-zilla"), and may say in words that they are based on Mozilla's code if they also say, equally
  prominently, "[Brand Name] and [Product Name] are not officially associated with Mozilla or its products."
  https://www.mozilla.org/en-US/foundation/trademarks/policy/
- Builds default to `browser/branding/unofficial`; its `brand.ftl` still sets `-brand-product-name = Firefox` and
  `-vendor-short-name = Mozilla`. https://firefox-source-docs.mozilla.org/browser/branding/docs/index.html ,
  https://raw.githubusercontent.com/mozilla-firefox/firefox/main/browser/branding/unofficial/locales/en-US/brand.ftl
- Updates: Firefox uses Mozilla's Balrog service; "MARs are signed by Mozilla and so you cannot really build an
  'official' MAR yourself"; the `AppUpdateURL` policy points Firefox at another `update.xml`.
  https://firefox-source-docs.mozilla.org/update-infrastructure/index.html ,
  https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/SettingUpAnUpdateServer.html . The updater's
  certificates are `release_primary.der` and `release_secondary.der`, compiled in by
  `toolkit/mozapps/update/updater/moz.build` (read on GitHub, 2026-12-10).
- Telemetry is sent only when `MOZ_TELEMETRY_REPORTING` is defined; `MOZILLA_OFFICIAL` is "defined on our own
  external builds". https://firefox-source-docs.mozilla.org/toolkit/components/telemetry/internals/preferences.html
- The crash reporter submits "to Mozilla (or the configured server)".
  https://firefox-source-docs.mozilla.org/toolkit/crashreporter/crashreporter/index.html
- Sync: other clients of Mozilla's hosted Sync must keep a privacy policy, store only encrypted data, not hide their
  identity, and not imply Mozilla endorses them. https://mozilla-services.github.io/syncstorage-rs/terms-of-service.html .
  Whether a fork may use it by default: UNVERIFIED. Zen and Floorp do (https://zen-browser.app/privacy-policy/ ,
  https://floorp.app/privacy ); LibreWolf disables it unless the user enables it (https://librewolf.net/docs/features/ ).
- Safe Browsing: self-built Firefox gets the string "no-google-api-key" instead of Mozilla's key.
  https://wiki.mozilla.org/Security/Safe_Browsing/V4_Implementation . "Unless you have a separate agreement with
  Google, you may not use the Safe Browsing API for commercial purposes." https://developers.google.com/safe-browsing/terms .
  Zen's mozconfig reads a Safe Browsing key file when present.
  https://raw.githubusercontent.com/zen-browser/desktop/dev/configs/common/mozconfig
- Mozilla Location Service: "On June 12th, 2024 third party API keys will be removed".
  https://github.com/mozilla/ichnaea/issues/2065 . Region lookups accept downstream keys matching
  `firefox-downstream-<id>`. https://github.com/mozilla/classify-client/issues/151
- Pocket shut down on 2025-07-08. https://blog.mozilla.org/en/mozilla/building-whats-next/
- Remote Settings syncs lists from Mozilla's servers; the add-on blocklist was its first use. Forks' permission:
  UNVERIFIED; LibreWolf fetches lists through it and keeps a connection to Mozilla's push server.
  https://firefox-source-docs.mozilla.org/services/settings/index.html , https://librewolf.net/docs/faq/
- Search partner codes: Mozilla told Thunderbird to use "a generic google.xml with no codes at all" because "those
  are all partner codes that should be removed". https://bugzilla.mozilla.org/show_bug.cgi?id=1427133 . A Mozilla
  rule for forks: UNVERIFIED.

### 3.5 Building Firefox

- Requirements: "4GB RAM minimum, 8GB+ recommended"; at least 30 GB free disk on Linux and macOS, 40 GB on Windows.
  https://firefox-source-docs.mozilla.org/setup/linux_build.html ,
  https://firefox-source-docs.mozilla.org/setup/windows_build.html ,
  https://firefox-source-docs.mozilla.org/setup/macos_build.html
- "No fewer than 4 physical CPU cores"; more than 16 GB RAM is "the point of diminishing returns"; "on modern hardware,
  Firefox can be built in less than 10 minutes"; over 120 minutes of CPU-core time.
  https://firefox-source-docs.mozilla.org/build/buildsystem/slow.html
- Artifact builds download "pre-built C++ components" from Mozilla's CI; "You cannot modify C, C++, or Rust source
  code anywhere in the tree." https://firefox-source-docs.mozilla.org/contributing/build/artifact_builds.html
- sccache: a warm cache "decreases the build time by a factor of 2 to 3"; builds with profile data (PGO) cannot use
  it. https://firefox-source-docs.mozilla.org/setup/configuring_build_options.html ,
  https://firefox-source-docs.mozilla.org/build/buildsystem/sccache.html
- Mozilla's CI builds the shipped Windows and macOS Firefox on Linux workers (`win64-shippable/opt` and
  `macosx64-aarch64-shippable/opt`). https://raw.githubusercontent.com/mozilla-firefox/firefox/main/taskcluster/kinds/build/windows.yml ,
  https://raw.githubusercontent.com/mozilla-firefox/firefox/main/taskcluster/kinds/build/macosx.yml . A Mozilla
  engineer measured a cross-compiled Windows build at 13 minutes against 45 native on Mozilla's CI (2020).
  https://glandium.org/blog/?p=4020
- Zen builds on Blacksmith Linux runners and cross-compiles Windows and macOS (`ZEN_CROSS_COMPILING=1`), fetching
  Visual Studio files with Mozilla's `get_vs.py`. Job times in three release runs (2026-11-29 to 2026-12-09): Windows
  PGO-instrumented build on 8 vCPU, 39 to 48 minutes; Windows final build on 16 vCPU, 45 to 52; Linux x64 with PGO on
  16 vCPU, 58 to 72; Linux arm64 without PGO on 8 vCPU, 33 to 44; macOS on 8 vCPU, 27 to 41 per step. Profiling
  runs on GitHub's Windows and macOS runners. https://github.com/zen-browser/desktop/tree/dev/.github/workflows ,
  https://github.com/zen-browser/desktop/actions
- Floorp builds its runtime on `ubuntu-latest` with sccache and a 360-minute timeout, adding swap; debug builds took
  48 to 185 minutes for Windows and about 2 hours for Linux. https://github.com/Floorp-Projects/Floorp-Runtime
- LibreWolf builds every target from Linux Docker images on a self-hosted runner; hardware and times UNVERIFIED.
  https://codeberg.org/librewolf/bsys6
- GitHub-hosted runners: private repositories get 2 CPUs, 8 GB RAM and a 14 GB disk; a job may run 6 hours.
  https://docs.github.com/en/actions/reference/runners/github-hosted-runners ,
  https://docs.github.com/en/actions/reference/limits
- Blacksmith: Linux 8 vCPU has 32 GB RAM and 160 GB disk, 16 vCPU 64 GB and 750 GB; 3,000 free 2-vCPU minutes a
  month per organization, larger runners counting in proportion; 8 vCPU Linux $0.016 a minute.
  https://docs.blacksmith.sh/blacksmith-runners/overview , https://docs.blacksmith.sh/blacksmith-runners/flex-scheduling ,
  https://www.blacksmith.sh/pricing . Cache: "25GB of free storage per repo per week".
  https://docs.blacksmith.sh/blacksmith-caching/dependencies-actions . OSS programme for an "Actively maintained
  public repo" with a "Permissive OSS license", "Currently supporting Celery, Ladybird, Zen and Limbo"; Zen is
  MPL-2.0. https://www.blacksmith.sh/pricing . Job time limit for standard runners: UNVERIFIED.

### 3.6 The comparison of 2026-12-09 (replaced)

On 2026-12-09 the plan compared a Chromium fork, CEF, Electron, Tauri v2 on the system WebView and a Gecko fork, and
chose Tauri: the operating system patches the engine, at the cost of no add-ons outside Windows. The owner replaced
that with a Gecko fork on 2026-12-10 (`docs/ARCHITECTURE.md` section 1). Sources kept from that comparison: Chrome's
two-week releases (https://developer.chrome.com/blog/chrome-two-week-release ); Chromium build needs
(https://chromium.googlesource.com/chromium/src/+/main/docs/linux/build_instructions.md ); Chrome Web Store terms
(https://ssl.gstatic.com/chrome/webstore/intl/en/gallery_tos.html ); CEF extension limits
(https://github.com/chromiumembedded/cef/issues/3685 ); Electron's warning on untrusted content
(https://www.electronjs.org/docs/latest/tutorial/security ); Tauri's webview versions
(https://v2.tauri.app/reference/webview-versions/ ). Other references: Brave is Chromium plus brave-core
(https://github.com/brave/brave-core ); Ladybird is a new engine, alpha since 2026-11-23 (https://ladybird.org/posts/alpha/ ).

## 4. Signing, distribution and updates

| Item | Free? | Free limits or condition | Cost later | Source |
| --- | --- | --- | --- | --- |
| Apple Developer Program (macOS signing and notarization) | No | Unsigned builds run after a Gatekeeper warning (the playground ships this way today) | 99 USD per membership year | https://developer.apple.com/programs/enroll/ |
| Azure Artifact Signing (formerly Trusted Signing) | No | Organizations in the USA, Canada, EU, UK; individuals in the USA and Canada only | $9.99/month Basic | https://azure.microsoft.com/en-us/pricing/details/artifact-signing/ , https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options |
| OV certificate | No | Key on hardware since June 2023 | "Typically $150 to 300/year"; EV "$400+/year" and no longer bypasses SmartScreen | same Microsoft page |
| SignPath Foundation | Yes | OSI licence, no commercial dual licensing, no proprietary components, maintained and already released | Free | https://signpath.org/terms.html |
| Certum Open Source Code Signing | No | Non-commercial condition UNVERIFIED | €69.00 with card and reader, or $29.00 activation | https://shop.certum.eu/open-source-code-signing.html , https://certum.store/open-source-code-signing-code.html |
| SmartScreen | n/a | Unsigned files start with no reputation on every version; Store apps never warn | n/a | https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation |
| AppImage signing | Optional | | Free | https://docs.appimage.org/packaging-guide/optional/signatures.html |
| Flathub | Fee UNVERIFIED | Rejects "simple web wrapper applications"; a browser must show significant function | UNVERIFIED | https://docs.flathub.org/docs/for-app-authors/requirements |
| Google Play | No | | US$25 once | https://support.google.com/googleplay/android-developer/answer/6112435 |
| Android developer verification | Partly | From 2026-09-30 in Brazil, Indonesia, Singapore, Thailand; global in 2027; a free limited account reaches 50 devices; ADB unchanged | $25 full account | https://developer.android.com/developer-verification , https://support.google.com/android-developer-console/answer/16561738 |
| F-Droid | Yes | Free software only, built from public source | Free | https://f-droid.org/en/docs/Inclusion_Policy/ |
| Firefox updater with Sadim's own keys | Yes | Update files (MAR) signed with Sadim's key; the certificates are compiled in, so losing the key strands installs | Free | section 3.4 |
| GitHub Releases | Yes | 1,000 files per release, each under 2 GiB, no bandwidth limit; a private repository's releases are not public. Sadim's repository is public and its update files and MARs live there (owner, 2026-12-11); a request limit on release downloads is not documented, UNVERIFIED | Free | https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases |
| Cloudflare R2 (update files if GitHub limits downloads) | Yes | 10 GB-month, 1M Class A and 10M Class B operations a month, free egress | $0.015/GB-month, $0.0185 from 2027-01-01 | https://developers.cloudflare.com/r2/pricing/ |

## 5. Services Sadim would use, with free limits

| Service | Use | Free limits | Cost later | Source |
| --- | --- | --- | --- | --- |
| Wasl gateway (`SaqrCorp/Wasl`) | Assistant answers, app tools | Wasl's guest and account daily allowances (`packages/core/src/account.ts` quotas) | Wasl's plans (`docs/BUSINESS_PLAN.md` in Wasl) | Wasl repository |
| Groq (Wasl's first backup models) | Model calls behind Wasl | Free plan, organization-wide: `openai/gpt-oss-120b` and `qwen/qwen3.8-27b` 30 RPM, 1,000 RPD, 8,000 TPM, 200,000 TPD | Developer plan; per-token prices not re-checked here (Wasl `docs/BUSINESS_PLAN.md`) | https://console.groq.com/docs/rate-limits |
| Workers AI | Wasl's last backup | 10,000 neurons/day | $0.011 per 1,000 neurons, Paid plan only | https://developers.cloudflare.com/workers-ai/platform/pricing/ |
| Blacksmith runners (CI) | Build Sadim | 3,000 free 2-vCPU minutes a month; 8 vCPU counts four times; cache 25 GB per repository per week | Linux 8 vCPU $0.016/min, Windows $0.008/min at 2 vCPU, macOS M4 $0.08/min | section 3.5 |
| Cloudflare Workers and static assets | Sadim's website and crash summary intake (`worker/`); add-ons catalogue | Static asset requests "free and unlimited"; Workers 100,000 requests a day, 10 ms CPU each; KV 100,000 reads a day | Workers Paid | https://developers.cloudflare.com/workers/platform/pricing/ |
| Cloudflare D1 | Crash summary counts (`worker/schema.sql`) | 10 databases of 500 MB; 5 million rows read and 100,000 rows written a day, reset at 00:00 UTC | Workers Paid | https://developers.cloudflare.com/d1/platform/limits/ , https://developers.cloudflare.com/d1/platform/pricing/ (opened 2026-12-11, `docs/research/release-engineering/crash-reports.md` D) |
| addons.mozilla.org API | Add-ons catalogue | No key; CORS open to any origin; throttled, limits not published | None known | section 6 |
| Nour (`SaqrCorp/NourSearch`) | Default search | Nour's own Cloudflare free plan | See Nour's `docs/ROADMAP.md` | NourSearch repository |

## 6. Add-ons stores

Checked on 2026-12-10.

### Using addons.mozilla.org (AMO)

- AMO's policies refer to Mozilla's website terms; neither mentions other browsers, forks or the API.
  https://www.mozilla.org/en-US/about/legal/amo-policies/ , https://www.mozilla.org/en-US/about/legal/terms/mozilla/
  (2026-09-16). The developer distribution agreement licenses Mozilla to publish add-ons "as part of AMO or related
  Mozilla promotional efforts" and defines "Firefox" as Mozilla's browser.
  https://extensionworkshop.com/documentation/publish/firefox-add-on-distribution-agreement/ (2026-12-01).
  Permission for forks to use AMO, or a ban: UNVERIFIED.
- Zen: "you can install extensions from the same source: https://addons.mozilla.org".
  https://docs.zen-browser.app/user-manual/extensions . LibreWolf bundles uBlock Origin and lists "Add-on Updates"
  among its connections. https://librewolf.net/docs/faq/ . Floorp users install from AMO with "Add to Firefox".
  https://github.com/Floorp-Projects/Floorp/issues/3121
- Firefox's defaults point `extensions.getAddons.*` at AMO and set `xpinstall.signatures.required` to true.
  https://raw.githubusercontent.com/mozilla-firefox/firefox/main/browser/app/profile/firefox.js . LibreWolf turns
  the recommendations pane off (`extensions.getAddons.showPane false`); that copy may be stale (UNVERIFIED).
  https://gitlab.com/librewolf-community/settings/-/raw/master/librewolf.cfg
- Signing: "Mozilla requires all extensions to be signed by Mozilla in order for them to be installable in Release
  and Beta versions of Firefox"; the root certificate is "shipped with Firefox directly"; on ESR, "enforcement can be
  disabled using the `xpinstall.signatures.required` preference". https://wiki.mozilla.org/Add-ons/Extension_Signing
- The build sets `MOZ_REQUIRE_SIGNING` only for release and beta, not ESR
  (`milestone.is_release_or_beta and not milestone.is_esr`).
  https://raw.githubusercontent.com/mozilla-firefox/firefox/main/toolkit/moz.configure . LibreWolf builds with
  `MOZ_REQUIRE_SIGNING=` empty and `--with-unsigned-addon-scopes=app,system`.
  https://gitlab.com/librewolf-community/browser/source/-/raw/main/assets/mozconfig.new

### Open-source stores

- `mozilla/addons-server` (AMO's back end): BSD-3-Clause, active. Its local setup runs MySQL 8.4, Elasticsearch 8.19,
  Redis, RabbitMQ, memcached and autograph; Elasticsearch wants "at least 4 GB" RAM.
  https://github.com/mozilla/addons-server , https://raw.githubusercontent.com/mozilla/addons-server/master/docker-compose.yml ,
  https://mozilla.github.io/addons-server/topics/development/setup_and_configuration.html . Its third-party page:
  "There is currently no easy way to provide custom templates and since Firefox Accounts is used for authentication
  there is no way to authenticate a user outside of a Mozilla property."
  https://mozilla.github.io/addons-server/topics/third-party.html
- `mozilla/addons-frontend`: MPL-2.0, React and Redux on Node; running it against a local API "is currently not
  working". https://github.com/mozilla/addons-frontend
- `mozilla-services/autograph`: MPL-2.0, signs XPIs, MAR updates and more.
  https://github.com/mozilla-services/autograph
- Thunderbird's addons.thunderbird.net is a fork of addons-server ("forked from addons.mozilla.org").
  https://github.com/thunderbird/addons-server . Gecko hard-codes the store host for `mozAddonManager`
  (`addons.mozilla.org`, or `addons.thunderbird.net` for Thunderbird) in
  `toolkit/mozapps/extensions/AddonManagerWebAPI.cpp`.
- Pale Moon's add-ons site software (Phoebus) is MPL-2.0 PHP for its legacy add-on format, not WebExtensions.
  https://repo.palemoon.org/MoonchildProductions/phoebus
- Another Firefox fork running its own WebExtension store: none found (UNVERIFIED).
- Cloudflare's free tier cannot host addons-server: Containers are not on the free plan, and Django on Workers needs
  D1 back ends that "do not support transactions"; Cloudflare suggests a standard Python environment for a full
  Django app. https://developers.cloudflare.com/workers/platform/pricing/ ,
  https://developers.cloudflare.com/workers/languages/python/packages/django/

### A catalogue over AMO's API

- Endpoints: `GET /api/v5/addons/search/` (`q`, `app`, `appversion`, `lang`, `page`, `page_size`) and
  `GET /api/v5/addons/addon/<id|slug|guid>/`; `file.url` is "The (absolute) URL to download the file."
  https://mozilla.github.io/addons-server/topics/api/addons.html . "These APIs are not frozen and can change at any
  time without warning"; v4 is frozen; CORS on every API; at most 50 results a page.
  https://mozilla.github.io/addons-server/topics/api/overview.html
- Live test on 2026-12-10: a search with `lang=ar` for uBlock Origin returned 200, an Arabic summary, the add-on's
  licence, `access-control-allow-origin: *`; the file URL returned the XPI, also with `*`.
- AMO's site interface has no Arabic (`ar` is not in addons-frontend's `langs`, though it is in `rtlLangs`).
  https://raw.githubusercontent.com/mozilla/addons-frontend/master/config/default.js
- Throttling exists in the code (`GranularIPRateThrottle`); published limits: UNVERIFIED. API terms of use, and a
  licence to show listing text, icons and screenshots elsewhere: UNVERIFIED.
- Installing from a site other than AMO: `InstallTrigger` was removed (bug 1776426); the supported ways are "a link to
  the xpi file or navigate a window to the xpi url". https://bugzilla.mozilla.org/show_bug.cgi?id=1754441 .
  `mozAddonManager` is "only available to a limited list of domains".
  https://raw.githubusercontent.com/mozilla/addons-frontend/master/docs/moz-addon-manager.md . Firefox pre-grants the
  install permission to AMO only (`origin install 1 https://addons.mozilla.org` in `browser/app/permissions`).

## 7. Android

Checked on 2026-12-10.

- GeckoView is a library that apps bundle; "particularly suited for building mobile browsers"; Stable, Beta and
  Nightly channels on Mozilla's Maven. https://firefox-source-docs.mozilla.org/mobile/android/geckoview/ ,
  https://firefox-source-docs.mozilla.org/mobile/android/geckoview/consumer/geckoview-quick-start.html
- Built-in extensions ship in the app's assets (`installBuiltIn`) and talk to the app through native messaging with
  the `geckoViewAddons` permission, "only available to privileged extensions such as built-in extensions."
  https://firefox-source-docs.mozilla.org/mobile/android/geckoview/consumer/web-extensions.html
- Firefox for Android (Fenix) lives in mozilla-central, MPL-2.0, built with `./mach gradle`.
  https://firefox-source-docs.mozilla.org/mobile/android/fenix.html
- Forks: Iceraven, active, 2.54.0 on Fenix 161.0 (2026-11-30), "a small team", warns its debug-signed builds will stop
  working on certified devices under Google's developer identity rule
  (https://github.com/fork-maintainers/iceraven-browser ); Fennec F-Droid, 161.0.0 added 2026-11-28, built and signed
  by F-Droid, scripts AGPL-3.0 (https://f-droid.org/packages/org.mozilla.fennec_fdroid/ ,
  https://gitlab.com/relan/fennecbuild ); IronFox, active, "a fork of Divested Computing Group's Mull Browser"
  (https://gitlab.com/ironfox-oss/IronFox , https://ironfoxoss.org/docs/faq/ ); Mull, discontinued in December 2024
  (secondary source, https://en.wikipedia.org/wiki/DivestOS ; the primary announcement did not load).
- Add-ons on Firefox for Android: more than 450 on 2023-12-14, 1,000+ by 2024-05-02.
  https://blog.mozilla.org/addons/2023/12/14/a-new-world-of-open-extensions-on-firefox-for-android-has-arrived/ .
  Custom collections were a Nightly debug setting in 2020.
  https://blog.mozilla.org/addons/2020/09/29/expanded-extension-support-in-firefox-for-android-nightly/

## 8. Gecko pieces Sadim's plan relies on

Checked on 2026-12-10.

- Process model: the parent process runs the browser interface and is not sandboxed; "any attempts to load web
  content in the parent process will lead to a browser crash"; with Fission, isolated web content processes "will
  only load content from the named site"; a separate extension process hosts background pages and extension frames.
  https://firefox-source-docs.mozilla.org/dom/ipc/process_model.html
- `sidebarAction` (`open`, `close`, `toggle`, `setPanel` and others); not compatible with Chrome's `sidePanel`.
  https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/sidebarAction
- `activeTab` is granted on a toolbar button, context menu, keyboard shortcut or address bar action; a sidebar click is
  not listed. https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/activeTab_permission
- Host permissions give extension pages `fetch` "without cross-origin restrictions, but not for requests from content
  scripts". https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions
- Built-in and system add-ons: system add-ons live in `browser/extensions`; built-ins load from a `resource:` URL;
  add-ons built into the omni jar skip signature checks (`SIGNEDSTATE_NOT_REQUIRED` in `XPIInstall.sys.mjs`);
  "Out-of-tree privileged extensions cannot be signed by addons.mozilla.org."
  https://firefox-source-docs.mozilla.org/toolkit/mozapps/extensions/addon-manager/SystemAddons.html ,
  https://firefox-source-docs.mozilla.org/toolkit/components/extensions/webextensions/basics.html ,
  https://raw.githubusercontent.com/mozilla-firefox/firefox/main/toolkit/mozapps/extensions/internal/XPIInstall.sys.mjs
- Temporary add-ons load from `about:debugging` and stay "until you restart Firefox".
  https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/
- Firefox's AI chatbot sidebar reads `browser.ml.chat.enabled` and `browser.ml.chat.provider`; any other URL is a
  "custom" provider. https://raw.githubusercontent.com/mozilla-firefox/firefox/main/browser/components/genai/GenAI.sys.mjs
- Containers: each contextual identity "gets a cookie store that is not shared with other tabs"; on by default only
  in Nightly (`privacy.userContext.enabled`).
  https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/contextualIdentities
- Tab groups: `tabs.group` and the `tabGroups` API. https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/tabGroups
- Ctrl+Shift+J (Cmd+Opt+J on macOS) opens the Browser Console.
  https://firefox-source-docs.mozilla.org/devtools-user/keyboard_shortcuts/index.html
- Firefox's Arabic translation calls a new tab «لسان جديد».
  https://raw.githubusercontent.com/mozilla-l10n/firefox-l10n/main/ar/browser/browser/tabbrowser.ftl
- Floorp's Panel Sidebar is "entirely separate from Firefox's native sidebar"
  (https://docs.floorp.app/docs/features/panel-sidebar/ ); Zen's split view is browser-chrome code in
  `src/zen/split-view/` (https://github.com/zen-browser/desktop/tree/dev/src/zen/split-view ).

## 9. Feature matrix: the minimum every major browser ships

Checked on 2026-12-10, desktop versions. The four columns are the browsers people would compare Sadim with; this
table is internal research and no public copy names them. "Have" means the vendor's own page says the feature
exists; UNVERIFIED means no page that was opened says so, not that the feature is missing. The Firefox column is
Firefox ESR 153.9.0 as built, read from its source (`browser/app/profile/firefox.js` and the components named); the
Sadim column is this repository's `settings/prefs.js` and `patches/` on top of it.

| Feature | Chrome | Edge | Brave | Safari (macOS 27) | Firefox ESR 153 | Sadim |
| --- | --- | --- | --- | --- | --- | --- |
| Tab groups | have [C1] | have [E1] | have [B1] | have [S1] | have, on | have, on; the smart grouping that downloads Mozilla's model is off |
| Vertical tabs | have, opt-in from the tab menu ([research/chromium-browsers.md](research/chromium-browsers.md) [GC8]) | have, off by default [E2] | have [B1] | missing [S2] | have, off (`sidebar.verticalTabs`) | have, off by default, laid out like Arc when on (`docs/research/tab-layouts.md`) `[CONFIRM]` |
| Split view | have [C2] | have [E3] | have [B2] | partial: two windows side by side [S3] | have, on (`browser.tabs.splitView.enabled`) | have, on |
| Reader view | have [C3] | have, Immersive Reader [E4] | have, Speedreader [B3] | have [S4] | have | have |
| Page translation | have, Google's service [C4] | have, Microsoft's service [E5] | have, a cloud service [B4] | have [S5] | have, on the device; language models download from Mozilla's Remote Settings | have, as Firefox; the model download from Mozilla stays `[CONFIRM]` |
| Tracker blocking by default | UNVERIFIED | have, Basic to Strict [E6] | have, Shields [B5] | have, Intelligent Tracking Prevention [S6] | have, Standard | have, Standard (Strict `[CONFIRM]`) |
| HTTPS upgrade | have, a setting [C5] | have, on by default [E7] | have, on by default [B6] | have [S7] | have, HTTPS-First | have |
| Encrypted DNS | have, automatic by default [C5] | have, a setting [E8] | UNVERIFIED | UNVERIFIED | have, off (`network.trr.mode` 0) | as Firefox |
| Passwords and passkeys | have [C6] [C7] | have [E9] [E10] | have [B3] | have [S8] | have | have, on the device; Relay masks off (they need a Mozilla account) |
| Profiles | have [C8] | have [E11] | UNVERIFIED | have [S9] | have (`browser.profiles.enabled`) | have |
| Reading list | have [C9] | missing: Collections removed in 153 [E12] | have, in the sidebar [B3] | have [S10] | missing: Pocket removed | missing (plan below) |
| Sync across devices | have [C10] | have [E13] | have [B3] [B7] | have [S6] | have, with a Mozilla account | missing: Mozilla accounts are off (plan below) |
| Address bar suggestions | have [C11] | have [E14] | UNVERIFIED | have [S11] | have | have |
| New tab with shortcuts | have [C12] | have [E15] | have, with ads [B8] | have, Start Page [S12] | have, Mozilla's default shortcuts from Remote Settings | have: a photo hero with the clock and Nour's weather, no default tiles, Shortcuts and News behind two switches (2026-12-11, `.agents/memory/new-tab-hero.md`); one signed sponsored shortcut built and off (`docs/MONETIZATION.md`) |
| Private window | have [C13] | have [E16] | have [B3] | have [S13] | have | have |
| Import from another browser | have [C14] | have [E17] | have [B3] | have [S14] | have | have |
| Find in page, downloads list | have [C11] [C15] | UNVERIFIED | UNVERIFIED | have [S15] | have | have |
| Unload idle tabs to save memory | have, Memory Saver [C16] | have, sleeping tabs, on [E18] | UNVERIFIED | UNVERIFIED | have on low memory, Windows and macOS only | have on low memory, every platform |
| Picture in picture | UNVERIFIED | have [E19] | UNVERIFIED | UNVERIFIED | have | have |
| Assistant in a side panel | have, Gemini, needs a Google sign-in [C17] | have, Copilot [E20] | have, Leo [B9] | partial: summaries in Reader [S4] | have, chatbot sidebar with third-party providers | have, Wasl |
| Ad blocking built in | UNVERIFIED | UNVERIFIED | have, Shields [B5] | UNVERIFIED | missing | missing (uBlock Origin from the add-ons catalogue, M3) |

**The shared minimum** is every row the four vendors all document as "have": tab groups, reader view, page
translation, HTTPS upgrade, passwords and passkeys, new tab with shortcuts, private window, import, and sync across
devices. Reading list misses it (Edge removed Collections in 153). Sadim meets every row of that minimum except
**sync**, and translation still downloads its models from Mozilla.

- **Sync** needs an account service. Firefox's sync needs a Mozilla account, which Sadim turns off
  (`docs/ARCHITECTURE.md` section 3). Plan in `docs/ROADMAP.md`: an end-to-end encrypted sync over Firefox's sync
  engines to a Saqr Tech service, after the first stable release, with the Wasl account as the sign-in `[CONFIRM]`.
- **Translation models** come from Mozilla's Remote Settings like the add-on blocklist; whether Sadim keeps that,
  hosts the models itself or turns translation off is `[CONFIRM]`. Recommendation: keep Mozilla's models (open
  licences, on the device, no page text leaves the computer) and list the download on the privacy page.
- **Reading list** is not in the minimum but three of the four have one: a small built-in add-on (save the page,
  read later offline) is planned for M6.

Section 14 goes past this minimum: every feature Edge, Brave and Opera have, as an international track and a
regional one, with a plan per row.

Sources (all opened on 2026-12-10):

- [C1] https://support.google.com/chrome/answer/2391819 ; [C2] https://support.google.com/chrome/answer/16971124 ;
  [C3] https://support.google.com/chrome/answer/14218344 ; [C4] https://support.google.com/chrome/answer/173424 ;
  [C5] https://support.google.com/chrome/answer/10468685 ("Always use secure connections"; "secure DNS in Chrome is
  turned on in automatic mode") ; [C6] https://support.google.com/chrome/answer/95606 ;
  [C7] https://support.google.com/chrome/answer/13168025 ; [C8] https://support.google.com/chrome/answer/2364824 ;
  [C9] https://support.google.com/chrome/answer/7343019 ; [C10] https://support.google.com/chrome/answer/165139 ;
  [C11] https://support.google.com/chrome/answer/95440 ; [C12] https://support.google.com/chrome/answer/11032183 ;
  [C13] https://support.google.com/chrome/answer/95464 ; [C14] https://support.google.com/chrome/answer/96816 ;
  [C15] https://support.google.com/chrome/answer/95759 ; [C16] https://support.google.com/chrome/answer/12929150 ;
  [C17] https://support.google.com/chrome/answer/16283624
- Edge policy pages, each under https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/ :
  [E1] `tabservicesenabled` ("when a user creates a tab group") ; [E2] `verticaltabsallowed` ("the tab layout
  remains at the top, but a user has the option to turn on vertical tabs") ; [E3] `splitscreenenabled` ;
  [E4] `immersivereadergrammartoolsenabled` ; [E5] `translateenabled` ; [E6] `trackingprevention` ;
  [E7] `automatichttpsdefault` ("enabled by default") ; [E8] `dnsoverhttpsmode` ; [E9] `passwordmanagerenabled` ;
  [E10] `passwordmanagerpasskeysenabled` ; [E11] `browseraddprofileenabled` ; [E12] `edgecollectionsenabled`
  ("Starting in Microsoft Edge version 153, this policy is obsolete because the Collections feature was removed") ;
  [E13] `syncdisabled` ; [E14] `searchsuggestenabled` ; [E15] `newtabpagecontentenabled` ;
  [E16] `inprivatemodeavailability` ; [E17] `importbrowsersettings` ; [E18] `sleepingtabsenabled` ("By default,
  sleeping tabs is turned on") ; [E19] `pictureinpictureoverlayenabled` ; [E20] `copilotpagecontext`
- [B1] https://brave.com/blog/vertical-tabs/ ; [B2] https://brave.com/compare/chrome-vs-brave/ ;
  [B3] https://brave.com/features/ (Speedreader, the sidebar's reading list, sync, the password manager, import,
  private windows) ; [B4] https://brave.com/blog/brave-translate-expansion/ ; [B5] https://brave.com/shields/ ;
  [B6] https://brave.com/privacy-updates/22-https-by-default/ ; [B7] https://github.com/brave/brave-browser/wiki/Brave-Sync-v2 ;
  [B8] https://brave.com/brave-ads/browser/ ; [B9] https://brave.com/leo/ . Brave's help site answered every request
  with 403.
- Safari guide pages, each under https://support.apple.com/guide/safari/ with `/mac`: [S1] `group-tabs-ibrwa2d73908` ;
  [S2] `tabs-ibrw1045` ; [S3] `customize-the-safari-window-ibrw1012` ; [S4] `sfri32632` ;
  [S5] `translate-a-webpage-ibrw646b2ca2` ; [S6] https://www.apple.com/safari/ ("Intelligent Tracking Prevention";
  "syncs your passwords, bookmarks, history, tabs, and more") ; [S7] `security-ibrw1074` ; [S8] `autofill-ibrwa005`
  and https://www.apple.com/safari/ ("Passkeys") ; [S9] `create-profiles-ibrwf3a9e7d6` ; [S10] `advanced-ibrw1075`
  ("Keep the webpages in your Reading List available") ; [S11] `search-sfria1042d31` ; [S12]
  `customize-your-start-page-ibrw01514823` ; [S13] `browse-privately-ibrw1069` ; [S14]
  `import-bookmarks-and-passwords-ibrw1015` ; [S15] `keyboard-shortcuts-and-gestures-cpsh003`
- Firefox: the ESR 153.9.0 source tarball (`upstream.txt`); support.mozilla.org returned a bot check and was not used.

## 10. How Google handles international and regional use

Checked on 2026-12-11, hands-on, in four locales: English in the United States (en-US), Arabic in Egypt (ar-EG),
Arabic in Saudi Arabia (ar-SA) and French in France (fr-FR, the EEA case). Captures: Chrome in
[design/compare/chrome-i18n/](design/compare/chrome-i18n/README.md) (52), Google Search in
[design/compare/google-search-i18n/](design/compare/google-search-i18n/README.md) (18). Every capture came from a US IP,
so whatever Google decides from the IP is the US answer; the galleries say how each locale was set. The question is
which of Google's choices Sadim and Nour copy, under the owner's rule that the defaults are international for everyone,
MENA included, and every regional feature is optional and off (`.agents/memory/international-defaults.md`).

### 10.1 Chrome

Google Chrome 159.0.8154.58 (Official Build) for Linux, a fresh profile per locale. Chromium source read at the same
tag.

- **The interface language follows the system** (`--lang`, else the system locale). Chrome adds English after it in
  the preferred languages: `ar,en-US,en` for Arabic, `fr-FR,fr,en-US,en` for French. "Never offer to translate"
  starts with the interface language.
- **The search country is fixed at install.** `GetCountryIdInternal()` takes a command-line override first, else the
  country saved at install (`kCountryIDAtInstall`) (`components/regional_capabilities/regional_capabilities_service.cc`
  lines 646 to 655; the override is read in `regional_capabilities_utils.cc` lines 150 to 180). On Linux the client
  fetches the variations "permanent country", which comes from Google's servers (`chrome/browser/regional_capabilities/
  regional_capabilities_service_client_linux.cc` lines 31 to 34), and falls back to the system locale's country
  (`regional_capabilities_service_client.cc` lines 30 and 31; `components/country_codes/country_codes.cc` lines 137
  to 157 read `LC_MESSAGES`). Local State's `variations_country` was `us` in all four profiles, even with
  `--variations-override-country`: the server's view of the IP wins there.
- **The engine list is per country.** `regional_settings.json` in Chromium's search engine data
  (`third_party/search_engines_data/resources/definitions/`, from `chromium.googlesource.com/external/
  search_engines_data.git` at `54e52a25f58421c226805a39507a42e2ff364b28`, pinned in `DEPS` line 3066) lists five
  engines per country: US line 1339, Egypt line 490, Saudi Arabia line 1141, France line 532 (the UAE, line 133, and
  Morocco, line 880, are other examples). Settings, Search engine, Change says "These search engines are popular in
  your region": the US got Google, DuckDuckGo, Brave, Microsoft Bing, Ecosia; Egypt Google, Brave, Microsoft Bing,
  DuckDuckGo, Yandex; Saudi Arabia Google, Brave, Microsoft Bing, DuckDuckGo, Ecosia.
- **The EEA gets a choice screen.** `kEeaChoiceCountriesIds` (`components/regional_capabilities/eea_countries_ids.h`
  line 16, France at line 31) triggers chrome://search-engine-choice before the new tab: eight engines in a random
  order, none selected, and the button stays disabled until one is picked. Google says "Based on a law in your
  region... Search providers listed vary by country" [GG4]. The US, Egypt and Saudi Arabia got no choice screen and
  Google as the engine.
- **First run is the same everywhere**: the terms; then "Make Google Chrome the default browser" and "Automatically
  send usage statistics and crash reports to Google", both ticked before the user acts, France included; then a
  Google sign-in with "Stay signed out".
- **The new tab has no regional content.** It is the same page in every locale apart from language and mirroring. A
  doodle showed on the ar-SA new tab and not on ar-EG; who gets one is UNVERIFIED.
- **Spell check follows the language list, and Arabic has none on Linux.** French downloaded `fr-FR-3-1.bdic` on its
  own; both Arabic profiles got only `en-US-10-2.bdic`. Arabic is not in `kSupportedSpellCheckerLanguages`
  (`components/spellcheck/common/spellcheck_common.cc` lines 33 to 95). On Windows and macOS Chrome uses the system's
  spell checker [GG5], so Arabic may work there: UNVERIFIED.
- **Translate is Google's cloud service and offers itself.** On an Arabic page in an English or French interface the
  bubble offers Arabic to the interface language; in an Arabic interface on an English page it offers English to
  Arabic. Its menu has Always translate, Never translate the language, Never translate this site, Page not in this
  language and Open language settings. An Arabic page in an Arabic interface gets no offer. Results: Arabic to English
  kept the right-to-left layout and read «شاهد» ("Watch") as "a witness"; English to Arabic gave literal labels
  ("Home" «بيت», "Travel" «يسافر», "Live" «يعيش», "Earth" «أرض») and kept the page left to right.
- **Right to left**: tabs, toolbar, settings, the app and context menus, the Translate bubble and dialogs all mirror;
  shortcuts such as Ctrl+Shift+N stay left to right.
- **Dates and digits are Gregorian and Western in every locale**: History reads «اليوم - الجمعة، 11 ديسمبر 2026» and
  «1:05 ص», "Today - Friday, December 11, 2026" and "1:04 AM", "Aujourd'hui - vendredi 11 décembre 2026" and
  "01:10"; dialogs read «5.3 ميغابايت» and «آخر 15 دقيقة». Settings has no regional or Hijri section.

### 10.2 Google Search

Driven in the same Chrome; Playwright's own Chromium was sent to Google's "unusual traffic" page (`/sorry`).

- **One domain.** google.com.eg, google.com.sa and google.fr answer with a 301 to google.com. Google, 2025-04-15:
  "we'll begin redirecting traffic from these ccTLDs to google.com" and "In 2017, we began providing the same
  experience with local results" [GG1]. From the US IP, google.com.eg showed the English google.com.
- **Language and region are separate.** `hl` sets the display language and `gl` the results region; Settings,
  Language and region has Display language, a Results language filter and Results region ("Current region" by
  default, then a list of countries). Results' language comes from the query, the display language, the device
  language, the location and site owners [GG2]; the display language from the account or the browser [GG3].
- **Location comes from many signals.** The device, saved home and work, past activity and the IP; shown as a
  general area larger than 3 square km with at least 1,000 users; a location cookie lasts 6 hours [GG6].
- **The home page offers the other language.** In Arabic: «محرّك بحث Google متوفّر باللغة: English» and the country
  in the footer (`lang` is `ar` for Egypt, `ar-SA` for Saudi Arabia). French: no such line, "France" in the footer.
- **Answers are local by default.** طقس for Egypt gave an AI overview «الطقس في مصر اليوم الجمعة 11 ديسمبر 2026», a
  note that the location was unknown and a chip to use the precise location; for Saudi Arabia, Taif and Mecca. الأهلي
  for Egypt showed the Egyptian league «حسب توقيت مصر»; الهلال for Saudi Arabia the Saudi league «جميع الأوقات حسب
  التوقيت العربي». The interface language wins over the query's: كشري with `hl=en` gave an English "Koshary(كشري)"
  panel.
- **Digits are mixed in Arabic.** Scores, widgets and dates use Western digits; relative times and some labels use
  Arabic-Indic ones («قبل ٣ ساعات», «رقم ١», «٢٠٢٦/١٢/١٠»), sometimes on one page. Every date is Gregorian.
- **Personalisation is on.** "Search customization" (from search history) is on by default; "Autocomplete with
  trending searches" is a setting.

### 10.3 What Sadim copies and what it does differently

Owners: #17 product UI and Nour as the default (`iiGreenFOXYT/product-ui`), the home page pull request, #18 first run
(`iiGreenFOXYT/installer`), #19 Hijri dates and reader (`iiGreenFOXYT/unique-features`), #24 sponsored
(`iiGreenFOXYT/sponsored`), and the international pull request (`iiGreenFOXYT/international`), which owns the Settings
section "Regional" («إقليمي») and every `sadim.regional.*` preference. Names marked `[CONFIRM]` are proposed.

| Chrome or Google behaviour | Sadim copies | Sadim does differently | Setting or preference, owner |
| --- | --- | --- | --- |
| Interface language follows the system | Yes | Arabic and English are built in; no language pack to download | `intl.locale.requested` `""` (`settings/prefs.js` line 14, main) |
| English added after the interface language in the preferred languages | Yes, Firefox does the same from its locale | Arabic's default list is UNVERIFIED; check it gives `ar, en-US, en` | `intl.accept_languages`, international PR |
| Search country from the IP (variations) or the install-time locale | The locale part | No IP lookup: the region is the system locale's country | `browser.region.network.url` `""`, `browser.region.update.enabled` false, `browser.search.region`, #17 |
| Engine list "popular in your region" (Yandex in Egypt) | No | Nour is the default in every country; the other engines are the same list everywhere `[CONFIRM]` | Nour as the default and its suggestions (`patches/0043`), #17 |
| EEA choice screen, nothing preselected | No: the law that requires it binds designated gatekeepers, which Sadim is not (UNVERIFIED legal reading) | First run names Nour and shows where to change it | #18 |
| Default browser and usage statistics ticked before the user acts | No | Nothing is pre-ticked; telemetry is compiled out; making Sadim the default is its own unticked choice | #18 |
| Sign-in in first run | No | No sign-in in first run; Wasl's sign-in lives in its panel | #18 |
| New tab the same in every locale | Yes | The customise panel offers regional cards (Hijri date, prayer times, Arabic news), each off | Home page PR, `sadim.regional.news.enabled` `[CONFIRM]`, international PR |
| Doodles that differ by region | No | No regional decoration | |
| Spell check downloads the interface language's dictionary; none for Arabic on Linux | The English dictionary built in, as Firefox | Ship an Arabic dictionary in the build, with no download `[CONFIRM]`; Ayaspell is GPL, LGPL or MPL (section 14.2) | `spellchecker.dictionary`, `layout.spellcheckDefault`, international PR |
| Translate offers itself when the page language differs | Yes | On the device (Firefox Translations); no page text leaves the computer | `browser.translations.enable`, `browser.translations.automaticallyPopup`, `browser.translations.quickAction.enabled` true (#19) |
| "Never offer to translate" starts with the interface language | Yes | | `browser.translations.neverTranslateLanguages`, international PR |
| A translated page keeps the source's direction | No: test it | An Arabic result should read right to left; test Firefox Translations on both directions before M2 `[CONFIRM]` | `docs/research/usable-browser-checklist.md`, international PR |
| Frame mirrors; shortcuts stay left to right | Yes, as Firefox | Icons mirror only when they point a direction (`.agents/memory/saqr-icons.md`) | M2 Arabic work |
| Gregorian dates, Western digits, no Hijri anywhere | Yes, as the default | Hijri dates optional, off; moves from Languages to Regional | `sadim.regional.hijri.enabled` false (#19) |
| Western digits in Arabic | Yes, as the default | Arabic-Indic digits optional, off | `sadim.regional.arabicIndicDigits` `[CONFIRM]`, international PR |
| No regional section in Settings | No | One "Regional" («إقليمي») section holds every regional switch, all off | International PR |
| No prayer times or Ramadan mode | Yes, by default | Both optional, off | `sadim.regional.prayer.enabled`, `sadim.regional.ramadan.enabled` `[CONFIRM]`, international PR |
| No help for Arabic typed in Latin letters (Franco-Arabic) | Yes, by default | Optional, off | `sadim.regional.francoArabic.enabled` `[CONFIRM]`, international PR |
| No sponsored tiles on the new tab (observed) | Yes, by default | Regional sponsored tiles optional, off | `sadim.regional.sponsored.enabled` false (#24) |

### 10.4 What Nour copies and what it does differently

For `SaqrCorp/NourSearch`, under the same rule: international by default, regional on request. The default region is
the one Sadim sends from the system locale, not the IP.

| Google Search behaviour | Nour copies | Nour does differently |
| --- | --- | --- |
| One domain; country domains redirect to it | Yes: one address for every country | |
| Display language (`hl`) and results region (`gl`) are separate settings | Yes | The region defaults to the locale Sadim sends, never the IP `[CONFIRM]` |
| Location from the IP, the device, saved places and history; a 6-hour location cookie | No | No location by default; a precise location only when the user asks for it, not stored `[CONFIRM]` |
| The home page offers the other language («متوفّر باللغة: English») | Yes, Arabic and English both ways | |
| Local answers by default (weather by IP, the local league) | Only from the region setting or a place named in the query | With no region and no place, answers stay international `[CONFIRM]` |
| Match times labelled with the time zone («حسب توقيت مصر») | Yes | The device's time zone, labelled |
| Mixed Western and Arabic-Indic digits on one page | No | One digit system per page: Western by default, Arabic-Indic when the Regional setting is on |
| Gregorian dates only | Yes, by default | A Hijri date beside it when the Hijri setting is on |
| The interface language wins over the query's language in panels | No | A panel follows the query's language when it is Arabic or English `[CONFIRM]` |
| AI overview at the top, in the query's language | Yes, Wasl's answer with its sources | |
| Results personalised from history by default | No | Off; no account history shapes results |
| Trending searches in autocomplete | No | Off by default |
| Regional doodles | No | |
| Automated traffic sent to a captcha | A limit is needed; the design is `[CONFIRM]` | |

### 10.5 Not verified

- Real Egyptian, Saudi and French IPs: every capture came from a US IP, so IP-based choices are the US answer.
- The EU consent page for Google Search.
- Spell check on Windows and macOS, where Chrome uses the system's checker, which may cover Arabic.
- The dark theme; only light was captured.
- Who gets a doodle.
- Firefox's default `intl.accept_languages` for Arabic: `intl.properties` was not found in firefox-l10n.
- Resolved in section 14: Ayaspell's licence (GPL, LGPL or MPL) and Mozilla's Arabic models (both directions).
- Whether Chrome has a Hijri option behind a flag; none in Settings.

Sources (all opened on 2026-12-11):

- [GG1] https://blog.google/products-and-platforms/products/search/country-code-top-level-domains/
- [GG2] https://support.google.com/websearch/answer/13511324 ; [GG3] https://support.google.com/websearch/answer/3333234
- [GG4] https://support.google.com/chrome/answer/15290248 ; [GG5] https://support.google.com/chrome/answer/12027911
- [GG6] https://support.google.com/websearch/answer/179386
- Chromium at tag 159.0.8154.58 (https://chromium.googlesource.com/chromium/src/ ) and its search engine data at the
  commit above, read for the paths and lines named in section 10.1.

## 11. What people like and hate

Read on 2026-12-11 for the owner's question "what do people like and hate about browsers and search engines". It
weighs the international market first; Arabic and right-to-left findings have their own subsection. Each point gives
the date and score that were showing when it was read. Quotes are kept short, and commenters are not named.

**Sources and counts.**

- **Reddit.** reddit.com answers this sandbox with 403, so Reddit was read through the Arctic Shift archive
  (`arctic-shift.photon-reddit.com`). Its keyword search timed out, so threads were found with web searches (76
  queries). 579 threads were skimmed for title, score and date; the comment trees of 60 were read.
  - Most of those threads come from r/browsers (143), r/firefox (54), r/brave_browser (41), r/chrome (27),
    r/zen_browser (25), r/duckduckgo (22), r/MicrosoftEdge (21), r/operabrowser (21), r/vivaldibrowser (20) and
    r/ArcBrowser (20).
- **Hacker News.** 34 Algolia queries (24 for stories, 10 for comments) since 2025-01-01, about 1,500 hits skimmed.
- **Vendor forums.** Brave Community (about 330 skimmed, 21 read), Mozilla Connect through its RSS feeds (about
  300, plus 8 monthly top-voted recaps), Microsoft Q&A (160, 7), Chrome Help (170, 4), Google Search Help (70, 4),
  DuckDuckGo's help pages and GitHub (75 issues, 3), the Vivaldi forum (90, 7), Kagi feedback (90, 6), the Opera
  forums (150, 3), Zen's GitHub issues (counts through the API) and Google Play (18 reviews; it shows only three per
  app without JavaScript).
- **Blocked:** reddit.com itself; support.mozilla.org (a bot check); Mozilla Connect's pages and API (Cloudflare;
  only RSS answered, without vote counts); the Microsoft Feedback portal (needs JavaScript); search on the Opera forum
  (needs a login).
- **Non-English communities.** Searched: r/de, r/france, r/india and r/IndiaTech, r/indonesia, r/Turkey and
  r/brasil. They gave little. r/indonesia and r/Turkey matched only threads about reaching Reddit itself. r/france
  had one thread on Brave Search ([1j1rf8d](https://www.reddit.com/r/france/comments/1j1rf8d/), 2025-03-02, 9
  points). r/IndiaTech had a Chrome or Brave poll ([1smv6xx](https://www.reddit.com/r/IndiaTech/comments/1smv6xx/),
  2026-04-16, 52 comments). Non-English views are **thin** here; the English subreddits are international, but
  mostly North American and European.

**Where evidence is thin.** There are few 2025 to 2026 Reddit threads about Bing (none above 20 points), Opera's ads,
Edge's MSN feed or Chrome's memory use, and few Arabic ones. Those rows lean on vendor forums and Hacker News, and
say so.

### 11.1 Browsers

**Chrome.**
- **Liked:** it works everywhere and syncs everywhere; people mostly mention it when explaining why they left.
- **Hated, first: ad blocking.** Google removed Manifest V2, and with it uBlock Origin.
  - Google's timeline says Chrome 138 was "the final version of Chrome to support Manifest V2 extensions"; the
    remaining MV2 extensions were removed from the Web Store on 2026-08-31
    (https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline).
  - Hacker News: [43322922](https://news.ycombinator.com/item?id=43322922), 2025-03-10, 1,972 points, "uBlock Origin
    is no longer available on the Chrome Store"; [49514878](https://news.ycombinator.com/item?id=49514878),
    2026-08-31, 761 points.
  - Users report that the last flag to turn MV2 back on goes in Chrome 150 or 151:
    [r/uBlockOrigin 1tlkaaw](https://www.reddit.com/r/uBlockOrigin/comments/1tlkaaw/) (2026-05-23, 723) and
    [r/browsers 1ty3ibx](https://www.reddit.com/r/browsers/comments/1ty3ibx/) (2026-06-06, 273).
- **Also hated: Gemini everywhere.** "Ask Gemini" in the right-click menu is "an option I do not want or need, and it
  gets in the way" ([Chrome Help 433452524](https://support.google.com/chrome/thread/433452524), 2026-05-13, 444
  upvotes). Another example: [r/chrome 1p0cp2w](https://www.reddit.com/r/chrome/comments/1p0cp2w/), 2025-11-18.

**Edge.**
- **Liked:** speed and memory on Windows ([r/browsers 1rg6rfh](https://www.reddit.com/r/browsers/comments/1rg6rfh/),
  2026-02-27, 12 points: "Bloated, but that depends on what you want"). Little praise turned up.
- **Hated, first: it pushes itself on people.** Windows asks users to switch to Edge, or changes the default.
  - [r/FuckMicrosoft 1o44peh](https://www.reddit.com/r/FuckMicrosoft/comments/1o44peh/), 2025-10-11, 557: "Windows
    11 25H2 changed my default browser to Edge without me asking".
  - [r/technews 1l293zj](https://www.reddit.com/r/technews/comments/1l293zj/), 2025-06-03, 831: the nagging stopped
    only in Europe.
  - [r/technews 1sal01c](https://www.reddit.com/r/technews/comments/1sal01c/), 2026-04-02, 263.
- **Also hated: the MSN feed, Copilot, and features taken away.**
  - MSN feed: [Q&A 5903238](https://learn.microsoft.com/en-us/answers/questions/5903238), 2026-05-27.
  - Copilot on the home page: [Q&A 5668671](https://learn.microsoft.com/en-us/answers/questions/5668671),
    2025-12-18.
  - Removed features: [Q&A 6006705](https://learn.microsoft.com/en-us/answers/questions/6006705), 2026-09-17, says
    they were removed "for a more concentrated effort on AI features". Collections went in Edge 153 (section 9,
    [E12]).
  - Passwords: [HN 48012735](https://news.ycombinator.com/item?id=48012735), 2026-05-04, 644 points, "stores all
    passwords in memory in clear text".

**Brave.**
- **Liked:** the built-in blocker, especially on Android, where extensions are scarce.
  - [r/browsers 1ru96o3](https://www.reddit.com/r/browsers/comments/1ru96o3/), 2026-03-15, top comment: "nothing
    beats Brave in terms of ad blocking, fingerprinting and compatibility".
  - A review of Brave on Google Play (https://play.google.com/store/apps/details?id=com.brave.browser, 2026-04-21):
    "No ads on YouTube is a game changer".
- **Hated, first: crypto, rewards, VPN, Leo and news switched on by default.**
  - [r/browsers 1u3qh2w](https://www.reddit.com/r/browsers/comments/1u3qh2w/), 2026-06-12, 518 points: "It's time to
    stop using Brave".
  - [r/brave_browser 1q3p9aj](https://www.reddit.com/r/brave_browser/comments/1q3p9aj/), 2026-01-04, 145: bloat
    "should be opt-in instead of opt-out".
  - [Brave Community 600951](https://community.brave.com/t/600951), 2025-02-26: "useless sh!tcoin, pointless vpn,
    news that no one wants".
  - Leo cannot be removed: "there's no way to 'remove' it", in a staff reply on
    [638478](https://community.brave.com/t/638478) (2025-08-08, 13,659 views).
  - Brave's answer is Brave Origin, a paid version without the extras
    ([r/browsers 1sps2dg](https://www.reddit.com/r/browsers/comments/1sps2dg/), 2026-04-19, 282: "charged $59.99 to
    give you back the browser they ruined").

**Opera and Opera GX.**
- **Liked:** GX's look and gaming features; tab tools.
- **Hated, first: trust and ownership.**
  - [r/BuyFromEU 1izx710](https://www.reddit.com/r/BuyFromEU/comments/1izx710/), 2025-02-28, 444: "Opera is a Chinese
    owned company".
  - [r/browsers 1mgqs03](https://www.reddit.com/r/browsers/comments/1mgqs03/), 2025-08-03, 271: a GX user asks what
    to switch to.
- **Also hated:**
  - A VPN icon that cannot be removed ([Opera forum 88828](https://forums.opera.com/topic/88828), 2026-06-02: "You
    can't, as far as I know").
  - Tabs reset on start ([89279](https://forums.opera.com/topic/89279), 2026-08-06).
  - The Aria assistant is hard to turn off.
  - Ads on the new tab: evidence from 2025 to 2026 is **thin**. The clearest thread is from 2024
    ([r/operabrowser 18z7fjb](https://www.reddit.com/r/operabrowser/comments/18z7fjb/), 2024-01-05, outside the
    window).

**Firefox.**
- **Liked:** full uBlock Origin, on Android too. A review of Firefox on Google Play
  (https://play.google.com/store/apps/details?id=org.mozilla.firefox, 2026-06-24) says "full uBlock Origin support on
  mobile is a game-changer". Also liked: on-device translation ([Mozilla Connect](https://connect.mozilla.org/t5/ideas/urdu-language-support/idc-p/124849),
  2026-05-09: "quietly become one of my favourite") and tab groups.
- **Hated, first: AI features nobody asked for.**
  - [r/firefox 1r9wkj4](https://www.reddit.com/r/firefox/comments/1r9wkj4/), 2026-02-20, 2,939 points: "Your
    Remaining Users Don't Want AI. We Want a Fast Browser."
  - [r/technology 1prfcid](https://www.reddit.com/r/technology/comments/1prfcid/) (2025-12-20, 16,354) and
    [1rf4e4d](https://www.reddit.com/r/technology/comments/1rf4e4d/) (2026-02-26, 14,046) cover the AI switch that
    Firefox 148 shipped (https://www.mozilla.org/en-US/firefox/148.0/releasenotes/).
  - "Put the AI stuff into an optional add-on" was Mozilla Connect's top idea in
    [December 2025](https://connect.mozilla.org/t5/discussions/mozilla-connect-monthly-recap-top-voted-ideas-for-december-2025/m-p/114952)
    and [January 2026](https://connect.mozilla.org/t5/discussions/mozilla-connect-monthly-recap-top-voted-ideas-for-january-2026/m-p/117194).
    Users want it gone, not merely switchable.
- **Also hated:**
  - The 2025 terms of use: [r/firefox 1j2q85s](https://www.reddit.com/r/firefox/comments/1j2q85s/), 2025-03-03, 671,
    and [HN 43185909](https://news.ycombinator.com/item?id=43185909), 1,149 comments.
  - The Nova redesign, which can no longer be turned off
    ([Mozilla Connect, 2026-12-10](https://connect.mozilla.org/t5/discussions/you-disabled-our-option-to-opt-out-of-round-corners-with-nova/m-p/151200):
    "locked the about:config setting browser.nova.enabled to always be true").

**Vivaldi.**
- **Liked:** customisation, and the stand against AI.
  - [r/browsers 1vy9s6e](https://www.reddit.com/r/browsers/comments/1vy9s6e/), 2026-08-25, 331.
  - "Vivaldi takes a stand: keep browsing human" ([forum 111298](https://forum.vivaldi.net/topic/111298),
    2025-08-28, 193 posts).
- **Hated, first: slowdowns since 8.0.** [r/vivaldibrowser 1tjk47o](https://www.reddit.com/r/vivaldibrowser/comments/1tjk47o/)
  (2026-05-21) and [1wk2553](https://www.reddit.com/r/vivaldibrowser/comments/1wk2553/) (2026-09-18).
- **Also hated:** so many settings that new users are lost; a list-only ad blocker ("Vivaldi's ad blocker is only
  list based", [forum 113349](https://forum.vivaldi.net/topic/113349)).

**Zen.**
- **Liked:** Arc's layout on Firefox. Zen won r/browsers' community vote
  ([1rhj6qx](https://www.reddit.com/r/browsers/comments/1rhj6qx/), 2026-03-01, 2,118).
- **Hated, first: memory and stability.**
  - [r/zen_browser 1nbchrn](https://www.reddit.com/r/zen_browser/comments/1nbchrn/), 2025-09-08, 201.
  - [r/browsers 1v60woi](https://www.reddit.com/r/browsers/comments/1v60woi/), 2026-07-25, 134: "slow downs and
    extreme memory usage".
  - GitHub: [#8932](https://github.com/zen-browser/desktop/issues/8932), performance and memory leaks, 206 comments;
    [#11994](https://github.com/zen-browser/desktop/issues/11994), all tabs gone after an update, 119 comments.
  - Since 2025, 7,891 issues have been filed, 826 still open.
- **Also hated:** window sync turned on by default, which [#12008](https://github.com/zen-browser/desktop/issues/12008)
  (+79) asks to turn off. Being run by a small team ("maintained by 2 people", in
  [1xd5v20](https://www.reddit.com/r/browsers/comments/1xd5v20/)).

**Arc.**
- **Liked:** spaces, profiles per space, and the sidebar; people still say this as it shuts down.
  - "Arc Browser, for me, is the browser done right" ([HN 50205330](https://news.ycombinator.com/item?id=50205330),
    2026-10-23).
  - "Is it possible to replicate the work and personal profile switching ... that Arc does well?"
    ([r/ArcBrowser 1xzgn6p](https://www.reddit.com/r/ArcBrowser/comments/1xzgn6p/), 2026-11-18).
- **Hated, first: it was abandoned.** Arc shuts down on 2026-12-22 (https://arc.net/).
  - [r/ArcBrowser 1xcn06q](https://www.reddit.com/r/ArcBrowser/comments/1xcn06q/), 2026-10-22, 1,118 points, 764
    comments.
  - The lesson users drew: "I don't want to use browsers that are projects for people that can be abandoned"
    ([1xd5v20](https://www.reddit.com/r/browsers/comments/1xd5v20/), 2026-10-23).
- **Also hated: its successor Dia, for being AI-first.**
  - [1l8yxs1](https://www.reddit.com/r/ArcBrowser/comments/1l8yxs1/) (2025-06-11, 264) and
    [1ju99tw](https://www.reddit.com/r/ArcBrowser/comments/1ju99tw/) (2025-04-08, 254).
  - "in Dia, you cannot even turn" the AI off ([HN 50267281](https://news.ycombinator.com/item?id=50267281)).

**Safari.**
- **Liked:** battery life and the look (Liquid Glass).
  - [r/browsers 1nikv8t](https://www.reddit.com/r/browsers/comments/1nikv8t/), 2025-09-16: "pretty solid and nice".
  - uBlock Origin Lite reaching Safari ([HN 44795825](https://news.ycombinator.com/item?id=44795825), 2025-08-05,
    1,156 points).
- **Hated, first: an iOS search bug that drops what was typed.**
  - [r/ios 1s4gc3b](https://www.reddit.com/r/ios/comments/1s4gc3b/), 2026-03-26, 142: "it loses what you've typed".
  - [r/ios 1q340kx](https://www.reddit.com/r/ios/comments/1q340kx/), 2026-01-03, 130.
- **Also hated:** few extensions, and paid ones ("the extensions are paid meanwhile they're free on literally any
  other browsers", 1nikv8t). Web standards lag behind.

### 11.2 Search engines

**Google.**
- **Liked:** coverage and local results ("Google gives more localised results",
  [r/degoogle 1tjkk0u](https://www.reddit.com/r/degoogle/comments/1tjkk0u/), 2026-05-21).
- **Hated, first: AI Overviews and AI Mode on top of the results.**
  - [r/technology 1thyz73](https://www.reddit.com/r/technology/comments/1thyz73/), 2026-05-19, 9,698: "Google Search
    as you know it is over".
  - [r/google 1ik8nw0](https://www.reddit.com/r/google/comments/1ik8nw0/), 2025-02-07, 2,962: "Almost Unusable";
    top comment, "Add reddit in the end of your search".
  - [r/google 1las2mk](https://www.reddit.com/r/google/comments/1las2mk/), 2025-06-13, 744: "it's straight up just
    incorrect so often".
  - [HN 45092925](https://news.ycombinator.com/item?id=45092925), 2025-09-01, 698: "AI Overview made up an elaborate
    story about me".
  - [Search Help 477060306](https://support.google.com/websearch/thread/477060306), 2026-11-09, 397 upvotes: "I can't
    press the 'All' button".

**Bing.**
- **Liked:** little seen. It is mostly met through DuckDuckGo, which uses its results.
- **Hated:** **thin** evidence. The clearest item is that it imitated Google's page
  ([HN 42603600](https://news.ycombinator.com/item?id=42603600), 2025-01-05, "Bing Is Impersonating Google").

**DuckDuckGo.**
- **Liked:** no profile, and a page with no AI.
  - [r/technology 1tsbhq7](https://www.reddit.com/r/technology/comments/1tsbhq7/), 2026-05-30, 46,061: traffic to
    its "No AI" page tripled.
  - [HN 48296649](https://news.ycombinator.com/item?id=48296649), 2026-05-27, 1,075: 28% more visits.
  - [r/browsers 1r865h8](https://www.reddit.com/r/browsers/comments/1r865h8/), 2026-02-18: "it gets the job done".
- **Hated, first: weaker results, and dependence on Bing.**
  - [r/duckduckgo 1r65iv2](https://www.reddit.com/r/duckduckgo/comments/1r65iv2/), 2026-02-16, 115: "getting worse
    and worse".
  - "No independent index, they proxy your searches to bing" (1tjkk0u).

**Brave Search.**
- **Liked:** its own index ("Brave is like old google honestly", 1tjkk0u).
- **Hated, first: thin results, AI shown by default, CAPTCHAs.**
  - [r/brave_browser 1tu24c3](https://www.reddit.com/r/brave_browser/comments/1tu24c3/), 2026-06-01: "severely
    lacking, (especially when it comes to image search)"; "I wish they'd have a default to no-AI".
  - CAPTCHAs after every search: [Brave Community 651034](https://community.brave.com/t/651034), 2026-03-25.
  - Too many Reddit results: [587439](https://community.brave.com/t/587439).

**Kagi.**
- **Liked:** results and no ads ("More worth it than Netflix",
  [r/SearchKagi 1u1008h](https://www.reddit.com/r/SearchKagi/comments/1u1008h/), 2026-06-09).
- **Hated, first: the price, and AI bundled into it.**
  - [r/SearchKagi 1mia8dc](https://www.reddit.com/r/SearchKagi/comments/1mia8dc/), 2025-08-05: "I wish they had a
    cheaper plan with only search".
  - [Kagi feedback 10116](https://kagifeedback.org/d/10116), 2026-03-17, 119 votes: make the Assistant a separate
    subscription.
  - A plan without AI: [1338](https://kagifeedback.org/d/1338), 128 votes.
  - Regional pricing: [687](https://kagifeedback.org/d/687), 59 votes: "$10 is 1/3 of internet access".

**Startpage.**
- **Liked:** Google's results without the tracking.
- **Hated, first: ads that look like results.**
  - [r/browsers 1r94uyr](https://www.reddit.com/r/browsers/comments/1r94uyr/), 2026-02-19: "the ads look like normal
    links"; "like 15 ads on top of actual results".
  - [r/StartpageSearch 1jnvmkg](https://www.reddit.com/r/StartpageSearch/comments/1jnvmkg/), 2025-03-31.

### 11.3 Arabic and right to left

Evidence is **thin**: the Arabic subreddits found (r/Egypt, r/saudiarabia, r/learn_arabic, r/arabs) have few browser
threads. These points come mostly from vendor forums.

- **Browsers translate Arabic late or not at all.**
  - Vivaldi staff: Arabic translation progress "is less than 20%" ([forum 116474](https://forum.vivaldi.net/topic/116474),
    2026-03-14).
  - Brave's Leo fails when Brave is set to Arabic ([Brave Community 631828](https://community.brave.com/t/631828),
    2025-07-10).
  - Brave Search has no Arabic interface ([660945](https://community.brave.com/t/660945), 2026-11-10).
- **Icons not mirrored right to left.** Brave's Shields icon ([652392](https://community.brave.com/t/652392),
  2026-04-29).
- **Arabic text renders small and jagged.**
  - "arabic letters displayed significantly smaller than the roman alphabet on screens"
    ([r/learn_arabic 1crptxw](https://www.reddit.com/r/learn_arabic/comments/1crptxw/), 2024-05-14, 40, outside the
    window).
  - The default Arabic typeface looks "jagged" ([1r1tw1y](https://www.reddit.com/r/learn_arabic/comments/1r1tw1y/),
    2026-02-11).
- **Search handles Arabic names and queries poorly.**
  - [r/islam 1oqnv5r](https://www.reddit.com/r/islam/comments/1oqnv5r/), 2025-11-07, 337: images for an Arabic title
    showed unrelated people.
  - Advertisers find Arabic broad match poor ([r/googleads 1s41ffw](https://www.reddit.com/r/googleads/comments/1s41ffw/),
    2026-03-26).
  - A local index test on 2026-12-11 found that SQLite FTS5 `unicode61 remove_diacritics 2` does not match «كتاب»
    to «كِتَاب», does not fold «أ» to «ا» and does not split «ال». Arabic text needs its own normalisation.
- **Regional asks.**
  - A prayer-times result card ([Brave Community 651800](https://community.brave.com/t/651800), 2026-04-15).
  - Whether Tor is legal to use in Egypt ([r/Egypt 1j5l8nc](https://www.reddit.com/r/Egypt/comments/1j5l8nc/),
    2025-03-07).

## 12. Mistakes we won't make

Each item is a mistake from section 11, the Sadim rule that avoids it, and where that rule is enforced. **New** means
no file enforces it yet and `.agents/memory/mistakes-we-wont-make.md` records it. Open pull requests are named by
number until they merge. International items come first; Regional ones are optional for users outside the Arab
world, and none of them is on by default. Since 2026-12-18 (owner) regional features show only in MENA, where the
Hijri date and Franco-Arabic help start on (`.agents/memory/regional-by-os-region.md`).

### 12.1 Sadim

| # | Mistake (who) | Sadim's rule | Enforced by | Scope |
| --- | --- | --- | --- | --- |
| 1 | AI nobody asked for, hard or impossible to remove (Firefox, Dia, Brave Leo, Chrome Gemini) | The assistant is Wasl only. It reads a page only after the user presses Attach, and Mozilla's AI features stay blocked. | `settings/prefs.js` (`browser.ai.control.*`, `browser.ml.chat.page` false); #17 `extensions/wasl/README.md` (attach-only) | International |
| 2 | Crypto, wallets and reward tokens (Brave) | No wallet, token or rewards scheme, now or later | **New** | International |
| 3 | Ads and sponsored content on by default (Edge's MSN feed, Brave, Opera, Startpage) | No sponsored tiles, stories or suggestions by default. Anything sponsored is labelled, off, and one click from gone. | `settings/prefs.js` (new tab and address-bar suggestions); #24 `.agents/memory/sponsored-content.md` | International |
| 4 | Changing the default browser or nagging about it (Edge on Windows) | Ask at most twice and never change it without a click | #17 `patches/0044-default-browser-cap.patch` | International |
| 5 | Extras switched on that users must find and turn off (Brave, Opera's VPN icon) | Nothing is ticked in advance; every extra Sadim adds has an off switch in Settings | #18 `settings/firstrun.json`; #19 and #22 settings | International |
| 6 | Breaking full ad blockers (Chrome MV2, Edge following) | Stay on Gecko with blocking `webRequest`, so uBlock Origin keeps working | `.agents/memory/engine-gecko-fork.md` | International |
| 7 | Telemetry, and terms that claim rights over what users type (Firefox 2025) | Telemetry is compiled out and locked. Any future terms make no licence claim on what users browse or type. | `settings/prefs.js`, #15 `settings/locked-prefs.js`; terms **New** | International |
| 8 | Taking features away, or forcing a redesign with no way back (Edge, Firefox Nova) | Keep Firefox's tested behaviour. A change of default or a removed feature is named in the release notes, with a way back for one ESR. | `docs/research/behaviour.md` (rule); release notes **New** | International |
| 9 | Losing tabs or sign-ins on update (Zen, Opera, Brave, Chrome Android) | The session survives an update and two crashes; uninstalling keeps the profile | `docs/research/usable-browser-checklist.md` 52 and 54; #18 `patches/0023-uninstaller-keep-data.patch` | International |
| 10 | Slow, memory-hungry builds (Zen, Vivaldi 8.0) | No regression over 5% against the ESR it is built from | `tests/bench/bench.py`, `AGENTS.md` section 5; #22 memory saver | International |
| 11 | A browser that can vanish with its users' data (Arc) | Open source under MPL-2.0, with a standard Firefox profile, so data opens in Firefox | `LICENSE`, `.agents/memory/engine-gecko-fork.md` | International |
| 12 | Sync on by default (Zen #12008) | Sync, when it comes, is opt-in and encrypted on the device | `docs/ROADMAP.md` (sync); **New** as a rule | International |
| 13 | Arabic as an afterthought: partial translation, an assistant that fails in Arabic, icons not mirrored (Vivaldi, Brave) | English and Arabic are equal, written natively, and directional icons mirror | `AGENTS.md` section 5; `l10n/ar/`; `.agents/memory/saqr-icons.md`; #17 `extensions/wasl/extension/_locales/` | Regional |
| 14 | Arabic text set small and in a poor face | IBM Plex Sans Arabic, a step larger than Latin text | `theme/toolkit/themes/shared/sadim/tokens.css:151` | Regional |
| 15 | Regional features pushed on everyone | Hijri dates, prayer times and similar show only in MENA, by the system's regional format or the Region choice in Settings, each with an off switch; there only the Hijri date and Franco-Arabic help start on (owner, 2026-12-18; it was off by default everywhere) | #19 `features/sadim-regional.mjs` (`sadim.regional.hijri.enabled` false); SaqrCorp/SadimBrowser #133 `features/SadimRegion.sys.mjs`, not yet ported here | Regional |

### 12.2 Nour (recommendations for `SaqrCorp/NourSearch`)

Nothing here is enforced in this repository. Nour's repository owns these rules; Sadim enforces only what it sends
to Nour.

| # | Mistake (who) | Recommendation | Scope |
| --- | --- | --- | --- |
| 1 | AI answers above the results by default (Google, Brave Search) | Results first. AI answers are opt-in, with one switch that stays off once turned off. | International |
| 2 | AI answers that invent facts about people (Google) | Every AI sentence cites a result, and there are no AI answers about named people | International |
| 3 | Ads that look like results (Startpage) | Few ads, each labelled and styled apart from results | International |
| 4 | Removing the plain results view or forcing a mode (Google AI Mode) | The plain list is always one click away and remembered | International |
| 5 | Hiding where results come from (DuckDuckGo and Bing) | Say which index or partner each result comes from | International |
| 6 | AI bundled into the price (Kagi) | If Nour has paid plans: a search-only plan, and prices adjusted by country | International |
| 7 | CAPTCHA walls for ordinary use (Brave Search) | Rate-limit abuse without challenging normal searches | International |
| 8 | Arabic queries matched poorly: harakat, hamza forms, «ال» | Normalise Arabic before indexing and matching | Regional |
| 9 | No Arabic interface (Brave Search) | Arabic interface from the first release | Regional |
| 10 | Wrong images for Arabic names and titles (Google) | Review image and AI results for Arabic names; no AI answer about people | Regional |
| 11 | Regional cards pushed on everyone | Prayer times and similar cards only on request or by region setting | Regional |

## 13. What users ask for

The asks below are ranked by the evidence found for them (scores, votes and how many sources repeat them). Every
quote is linked and dated. `docs/ROADMAP.md`, Proposals, turns them into a ranked plan.

1. **A full ad blocker, plus a password manager.**
   - "Password manager and ad blocker can literally save you from so much"
     ([r/browsers 1tm0p6w](https://www.reddit.com/r/browsers/comments/1tm0p6w/), 2026-05-24).
   - "Ad blocker, syncing, decently looking and customizable"
     ([1iuwj21](https://www.reddit.com/r/browsers/comments/1iuwj21/), 2025-02-21).
   - The MV2 threads in 11.1.
2. **AI off, or not there at all.**
   - Section 11.1: Firefox, Dia, Brave.
   - "new features by default turn off" ([r/browsers 1ow4czg](https://www.reddit.com/r/browsers/comments/1ow4czg/),
     2025-11-13).
3. **Containers and workspaces.**
   - Vivaldi's top request of all time ([forum 25289](https://forum.vivaldi.net/topic/25289), 695 votes, 2018).
   - Brave's workspaces thread ([598107](https://community.brave.com/t/598107), 2025-02-11, 278 likes) and auto
     containers ([655204](https://community.brave.com/t/655204), 2026-07-05).
   - Arc users want profiles per space (1xzgn6p).
4. **Tabs that sleep, and help with tab hoarding.**
   - "Firefox should suspend tabs" was in Mozilla Connect's
     [July 2026 top list](https://connect.mozilla.org/t5/discussions/mozilla-connect-monthly-recap-top-voted-ideas-for-july-2026/m-p/133701).
   - Edge's sleeping tabs broke ([Q&A 6030204](https://learn.microsoft.com/en-us/answers/questions/6030204),
     2026-10-08). Zen's unloader broke ([#8822](https://github.com/zen-browser/desktop/issues/8822), +43).
   - [r/productivity 1pwhfk3](https://www.reddit.com/r/productivity/comments/1pwhfk3/), 2025-12-26, 45: "How do you
     deal with tab hoarding?"
5. **Compact vertical tabs, with the toolbar hidden.**
   - [Brave Community 654070](https://community.brave.com/t/654070), 2,231 views.
   - [Vivaldi 121300](https://forum.vivaldi.net/topic/121300), 2026-09-24.
   - [r/browsers 1oenshu](https://www.reddit.com/r/browsers/comments/1oenshu/), 2025-10-24.
6. **Synced tabs and workspaces, opt-in.**
   - Vivaldi: sync saved sessions, 295 votes; sync workspaces ([100573](https://forum.vivaldi.net/topic/100573), 196).
   - Zen [#7079](https://github.com/zen-browser/desktop/issues/7079), +166. Zen's #12008 asks for it off by default.
7. **Cookie banners refused automatically.** "Automatically reject all the cookie popups for me" was the top reply
   in [r/webdev 1jt0une](https://www.reddit.com/r/webdev/comments/1jt0une/) (2025-04-06, 66).
8. **A home for Arc users.**
   - [r/diabrowser 1xku5p5](https://www.reddit.com/r/diabrowser/comments/1xku5p5/), 2026-11-01.
   - An Arc to Zen migration tool ([r/zen_browser 1nrywyv](https://www.reddit.com/r/zen_browser/comments/1nrywyv/),
     2025-09-27, 107).
   - An Arc sidebar for Chrome (1xzgn6p, 253).
9. **Reader view, split view, picture in picture and popup blocking**
   ([r/browsers 1vrnufd](https://www.reddit.com/r/browsers/comments/1vrnufd/), 2026-08-18, 68;
   [1rkfurg](https://www.reddit.com/r/browsers/comments/1rkfurg/), 2026-03-04).
10. **Custom search engines that sync** (Mozilla Connect, 2026; DuckDuckGo
    [apple-browsers #123](https://github.com/duckduckgo/apple-browsers/issues/123), 2025-02-28).
11. **On-device translation**, praised more than requested (section 11.1, Firefox).
12. **Fewer distractions.** Weak evidence.
    - A distraction-free mode that hides the toolbar, tabs and bookmarks
      ([Brave Community 652997](https://community.brave.com/t/652997), 2026-05-13).
    - "Block insta reels just as you give us option to block yt shorts"
      ([650039](https://community.brave.com/t/650039), 2026-02-28, 606 views).

**Asked about, but found little or nothing:**
- Full-text history search: one Vivaldi idea, "Text to find global across tabs", 4 votes
  ([116801](https://forum.vivaldi.net/topic/116801)).
- Watching a page for changes: none in browsers. Kagi Alerts has 147 votes, from 2022
  ([330](https://kagifeedback.org/d/330)).
- A low-data mode: one Mozilla Connect idea, 2025-10-09.
- An Arc importer by name: none. The migration tool above is the nearest.
- A focus timer: none.

## 14. Feature parity: international and regional tracks

The owner, 2026-12-11: "Make the browser home page like in Edge and Brave and Opera. Make Sadim as professional as
them on everything they have, plus our unique options, and also as them in UI/UX", "compare them visually too", and
"keep Arabic, keep the Hijri date and every feature we need for our region ... but also make Sadim more international
... compare on the international market". The rule that follows is `.agents/memory/international-defaults.md`:
defaults are international for everyone, and every regional feature is optional and off.

Checked on 2026-12-11. Versions: Edge 159 (Stable, 2026-12-10), Opera 142.0.6098.32, Brave 1.101.63 (brave-core read
at `a3fc0268`), Chrome 159.0.8154.58, Vivaldi 8.3, Firefox ESR 153.9.0 (Sadim's base) and Firefox 162.0. Edge,
Opera and Brave are the columns the owner named; "Also" gives Chrome, Vivaldi and Firefox. "Sadim today" names the
open pull request that adds a feature (#14 to #24 were open on 2026-12-11; `main` means merged). Plan is one of
**have**, **build now**, **later** or **won't**, with the reason. UNVERIFIED means no vendor page, source file or test
said so; it does not mean the feature is missing. Screens side by side: [design/compare/](design/compare/README.md). Edge, Brave and Opera were also run by hand
on Linux, one feature at a time, on 2026-12-11; those captures are in [research/img/](GALLERY.md) (`docs/research/img/` in the gallery zip), named
`<product>-<view>-<lang>-<theme>-2026-12-11.webp`, and a file name in a cell points to one. Opera for Linux ships no
Arabic interface, so its Arabic captures show the English frame. Where a capture and a vendor page disagree, the
cell gives both: Microsoft's pages describe Windows and macOS.
This section extends section 9 and does not repeat its rows (profiles, import, find in page, address bar suggestions).

### 14.1 International track

The features people use in every market, against Chrome, Edge, Brave, Opera, Firefox and Vivaldi.

| Feature | Edge | Brave | Opera | Also | Sadim today | Plan |
| --- | --- | --- | --- | --- | --- | --- |
| **Home and new tab** | | | | | | |
| Background image, with credit | Image of the day in the Inspirational layout [ME1] [ME2]; credit UNVERIFIED | A rotating set with the photographer's name and link [BR1] [BR2]; sponsored images every few tabs, off switch [BR3] | Wallpapers and your own image, no daily image [OP1] | Vivaldi: daily Unsplash image [VV1]. Chrome: daily refresh, needs a Google sign-in [CH1]. Firefox: wallpapers from Remote Settings (`firefox.js:1903-1915`) | Off: Firefox's wallpapers are Mozilla's service (#17) | **Build now**: a Sadim set bundled in the build, credit on the page, rotated on the device |
| Layout presets | Focused, Inspirational, Informational, Custom [ME1] [ME3]; Edge 158 on Linux offered Full page, Partial view, Headings and Content off instead (`edge-layout-*-2026-12-11.webp`) | No; widgets one by one [BR1] | No; columns and toggles [OP1] | None in Chrome or Vivaldi | No | **Build now**: Focused (default), Inspirational, Informational, each a set of existing switches |
| Customise panel | Page settings [ME4] | Customize dashboard [BR1] | Easy Setup [OP2] | Chrome side panel [CH1]; Vivaldi Quick Settings [VV1]; Firefox panel | Firefox's panel in Sadim's style (#17) | **Have**; presets and regional cards join it |
| Shortcut tiles | Quick links [ME3] | 6 to 24, add, edit, drag [BR4] | Speed Dial, add, edit, drag [OP2] | Chrome 10 custom (`components/ntp_tiles/constants.cc:11-19`); Vivaldi Speed Dial [VV3] | No default tiles since 2026-12-11; #17's Wikipedia, YouTube, Al Jazeera and Wasl are gone (`.agents/memory/new-tab-hero.md`) | **Have**: the user's own shortcuts, behind a switch |
| Search box | Yes [ME5] | Yes, several engines [BR1] | Yes, with Google Lens [OP4] | All | Nour (#17) | **Have** |
| Clock and date | UNVERIFIED | Clock only (`clock.tsx:16-28`) | UNVERIFIED | Vivaldi date widget [VV2]; Chrome none; Firefox a clock widget with time zones, behind a Mozilla experiment (`widgets.system.clocks.enabled` false, newtab `lib/ActivityStream.sys.mjs:1389-1403`) | No | **Build now**: Firefox's clock widget turned on, with the Gregorian date; the Hijri line is regional (14.2) |
| Weather | UNVERIFIED (MSN) | No | No (an extension) [OP20] | Vivaldi yes [VV2]; Firefox in 33 regions from Mozilla's Merino (`firefox.js:1885-1898`) | Off (#17) | **Later**: needs a weather source that allows commercial use on a free tier `[CONFIRM]` |
| News feed | Microsoft News [ME1] [ME3] | Brave News: 1,224 sources, 13 locales, no Arabic [BR5] [BR22] | Personal News, off until turned on [OP3] | Chrome none; Vivaldi your own RSS feeds [VV2] | No | **Later**: Nour's news index has 27 feeds, all about the Middle East (section 14.2 has the Arabic card); an international feed needs international sources in Nour |
| Privacy stats | No | Trackers and ads blocked, bandwidth, time saved at 50 ms per item (`stats_widget.tsx:80-81`) | Per-site badge only [OP3] | Vivaldi widget [VV2]; Firefox in about:protections | Site panel (#21); none on the new tab | **Build now**: Firefox's tracker count (TrackingDBService) on the new tab, no estimated time |
| Shortcut groups | No | No [BR4] | Speed Dial folders [OP2] | Vivaldi groups [VV3] | No | **Later** |
| **Tabs** | | | | | | |
| Vertical tabs | Yes, Windows and macOS [ME6] | Yes [BR6] | Yes, since July 2026 [OP4] | Chrome since April 2026 [CH13]; Vivaldi any side; Firefox off | On (`main`) | **Have** |
| Tab groups, colours | Yes [ME7] | Yes [BR6] | Tab Islands, colour and name [OP5] | All; Firefox 9 colours | On (`main`) | **Have** |
| Workspaces | Yes: Microsoft says Windows and macOS with a Microsoft account [ME8]; Edge 158 on Linux created one without sign-in (`edge-workspaces-en-light`) | No | Up to 5, no account [OP3] | Vivaldi yes [VV4]; Firefox containers only | No; containers as Firefox | **Later**: a new tab model on top of Firefox's; section 13 ranks it the third ask |
| Split view | Two pages [ME9] | Two [BR7] | Two, four announced [OP5] | Chrome two [CH3]; Vivaldi grid [VV5]; Firefox two | On, restyled (#19) | **Have** |
| Tab search | Yes [ME6] | Yes [BR6] | Ctrl+Space [OP3] | All | F2 actions and tab search (#19) | **Have** |
| Unload idle tabs | After 15 minutes [ME10] | Memory Saver [BR8] | Tab Snoozing [OP3] | Chrome, Vivaldi; Firefox on low memory | After 2 hours idle (#22) | **Have** |
| Pinned tabs | UNVERIFIED | Yes | Yes [OP11] | All | As Firefox | **Have** |
| Reading list | Removed with Collections in Edge 149 [ME11] | Yes [BR9] | No; Pinboards [OP3] | Chrome, Vivaldi yes; Firefox none | No | **Later** (M6, section 9) |
| **Sidebar** | | | | | | |
| Assistant | Copilot, Microsoft account [ME12] | Leo, no account [BR19] | Opera AI, no account, not in 24 countries and 3 regions [OP7] | Chrome Gemini: sign-in, no Linux, no Arabic [CH8] [CH9]; Vivaldi none by policy [VV12] | Wasl (#17) | **Have** |
| Messaging sites in the sidebar | Being retired [ME13]; Edge 158 on Linux has no sidebar (`edge-sidebar-en-light`) | Any site [BR10] | WhatsApp, Telegram, Discord, Slack and more [OP1] [OP18] | Vivaldi Web Panels [VV6]; Chrome none; Firefox only the chatbot panel | No | **Build now** |
| History, bookmarks, downloads | UNVERIFIED as panels [ME14] | Bookmarks only [BR10] | All three [OP1] | Vivaldi all; Chrome history and bookmarks; Firefox history and bookmarks | As Firefox | **Have** (history, bookmarks); downloads panel **later** |
| **Privacy** | | | | | | |
| Tracker blocking, per-site counts | Basic, Balanced, Strict; count per site [ME15] | Shields: Standard, Aggressive, per site [BR11] | On or off, count badge [OP3] | Vivaldi four levels [VV7]; Chrome none; Firefox Standard, Strict, Custom | Strict and a site panel (#21) | **Have** |
| Ad blocking built in | No; recommends an extension [ME16]; Balanced blocked 0 trackers on bbc.com (`edge-shields-en-light`) | Yes, on: 12 items blocked on bbc.com (`brave-shields-advanced-en-light`) | Yes, but off until turned on; then 16 ads on bbc.com (`opera-shields-on-en-light`) [OP17] | Vivaldi yes [VV7]; Chrome, Firefox no | Link to an ad blocker add-on in the site panel (#21) | **Build now**: offer uBlock Origin from addons.mozilla.org, unticked, on first run and in the site panel |
| HTTPS upgrade | On [ME17] | On [BR12] | UNVERIFIED | All | HTTPS-Only (#21) | **Have** |
| DNS over HTTPS | A setting [ME16] | UNVERIFIED (desktop) | Yes (2020) [OP16] | Chrome automatic; Firefox off outside four regions | Off by default since 2026-12-11; Settings offers Quad9 first (#21 had mode 2) | **Have** |
| Private window | InPrivate | Yes | Yes | All | As Firefox | **Have** |
| Tor window | No | Yes, desktop [BR13] | No | None | Yes, bundled tor 0.4.9.18 (#23) | **Have** (Sadim's own) |
| Free VPN or proxy | 5 GB a month, Microsoft account [ME18] (`edge-vpn-en-light`) | Paid, $9.99 a month, no Linux [BR14] | Free, no account, no cap, 3 regions, one click (`opera-vpn-on-en-light`) [OP6] | Vivaldi free Proton proxy with an account [VV8]; Chrome none | Your own WireGuard file or proxy, kill switch (#20) | **Won't** host one: traffic costs money no free tier covers (Opera says search deals pay for its VPN [OP6]); #20 stays |
| **Tools** | | | | | | |
| Screenshot, annotate | Yes, draw in 30 colours and erase [ME19] (`edge-screenshot-en-light`) | Preview with Copy and Download only, no markup (`brave-screenshot-preview-en-light`) | Snapshot: arrow, blur, pen, stickers, text [OP3] (`opera-screenshot-en-light`) | Vivaldi capture, no markup; Firefox capture, no drawing (`screenshots-preview.mjs:25-28`) | As Firefox | **Build now** |
| PDF: highlight, draw, fill, sign | Highlight, ink, text [ME20] | Chromium viewer | UNVERIFIED | Chrome all [CH12]; Firefox PDF.js highlight, ink, text, stamp, signature, forms | As Firefox | **Have** |
| Reader view, read aloud | Reading mode and online natural voices [ME21]; Edge 158 on Linux has Reader Mode (F9) with Translate and Summarize but no Read aloud (`edge-reader-en-light`) | Speedreader [BR15] | Reader mode (2021), read aloud none | Chrome: Google voices, none for Arabic (`voice_language_conversions.ts:483-518`); Vivaldi no read aloud; Firefox Narrate with the system's voices | Reader restyled (#19); Narrate as Firefox | **Have**; Arabic voices in 14.2 |
| Translate page | Microsoft's cloud, 70+ languages [ME22] | Lingvanex, 108 languages [BR16] | Lingvanex on Opera's servers, 44 [OP9] | Chrome Google's cloud; Vivaldi Lingvanex; Firefox on the device, 58 languages | As Firefox, plus an address bar action (#19) | **Have** |
| Picture in picture | Yes [ME23] | Yes | Video popout [OP3] | All | As Firefox | **Have** |
| Passwords and generator | Generator needs sync [ME24] | Manager; generator UNVERIFIED | Both [OP22] | Chrome both; Firefox both, breach alerts | As Firefox | **Have** |
| Address and card autofill | Yes [ME25] | Yes | Yes | Chrome yes; Firefox addresses in 14 countries, cards in 10, none in the Arab world (`all.js:4016`, `4022`) | As Firefox | **Later**: test address formats per country before widening the lists |
| Sync | Microsoft account [ME25] | Sync chain, no account [BR17] | Opera account [OP3] | Chrome Google account; Vivaldi account, end to end; Firefox Mozilla account | Off: no Mozilla account (`settings/prefs.js:126`) | **Later**: after the first stable release (`docs/ROADMAP.md`); cost below |
| Themes, accent colour | Light, dark [ME26] | Themes [BR6] | Colour picker, dynamic themes [OP1] | Chrome colour picker [CH1]; Vivaldi editor [VV11]; Firefox light, dark, Alpenglow | Wasl's palette, light and dark | **Build now**: a few accents from the Saqr palette |
| Custom shortcuts | No [ME14] | Yes [BR18] | Yes, and mouse gestures [OP10] | Vivaldi yes [VV10]; Chrome no; Firefox `about:keyboard`, not linked from Settings | As Firefox (hidden) | **Build now**: link `about:keyboard` from Settings |
| Faster start | Startup boost, Windows only [ME28] | No | No | Firefox skeleton UI on Windows (`firefox.js:320-335`) | As Firefox | **Won't**: a preloaded background process costs memory on every machine |
| Energy saver | Yes [ME29] | Yes [BR8] | Battery saver [OP3] | All | Below 20% battery (#22) | **Have** |
| **AI** | | | | | | |
| Summarise the page | Copilot [ME12] | Leo [BR19] | Opera AI [OP7] | Chrome Gemini, signed in | Wasl, on the user's click (#17) | **Have** |
| Ask about the selection | Yes | Rewrite menu (`ai_chat_ui_strings.grdp:744-790`) | AI Prompts on selection [OP5] | Chrome Gemini | Explain the selection (#17) | **Have** |
| Writing help in text fields | Writing assistance [ME30] | Leo's Rewrite menu | Retired in November 2025 [OP8] | Chrome Help me write: US, English, cloud [CH10] | No | **Build now**, through Wasl, only on click |
| What the assistant keeps | Chats saved to the account [ME12] | On the device; can be off [BR19] | One year signed in, six hours otherwise [OP7] | | Temporary by default (`AGENTS.md` section 5) | **Have** |
| **Languages** | | | | | | |
| Interface languages | 84 on Windows [ME31] | 68 (`build/config/locales.gni:10-26`) | 43 on Linux, no Arabic (tested) [OP1] | Chrome 55; Vivaldi 46 (2021); Firefox 103 packs for 153.9.0 [MZ4] | 2: English and Arabic | **Build now**: the most used languages built into the package (14.4) |
| Language from the system on first run | Yes [ME31] | Yes | Yes [OP1] | All | Yes; a French or German system gets English (tested, 14.5) | **Have**, wider with more languages |
| Default search follows the language | Bing | Brave Search in 13 countries, Google elsewhere (`regional_capabilities_utils.cc:646-699`) | Google [OP23] | Chrome five per country (section 10.1); Firefox by locale and region | Nour in every language (#17); Nour serves Arabic and English only | **Build now** `[CONFIRM]`: a fallback where Nour cannot serve the language (14.5) |
| Spell check for the interface language | Follows the languages [ME31] | Chromium | UNVERIFIED | Chrome downloads one per language, no Arabic on Linux (section 10.1); Firefox's Arabic build ships Arabic | English only: the Arabic dictionary is missing from the package (14.5) | **Build now** |
| Sadim's own strings in a third language | n/a | n/a | n/a | | English fallback through Fluent | **Have**; translations come with each language |
| Regional blocks off by default | MSN follows the market | Brave News on for some locales | News off until turned on | | Hijri (#19) and regional sponsored (#24) off | **Have** |

### 14.2 Regional track

Sadim's own features for the Arab world. The regional ones are off, live in Settings, Regional («إقليمي»), owned by
the international pull request (`iiGreenFOXYT/international`, not opened yet), and on the new tab's customise panel,
one click each. Three rows are localisation, not regional features: they follow the interface language for everyone
(`.agents/memory/international-defaults.md`).

| Feature | Edge | Brave | Opera | Also | Sadim today | Default | Plan |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Arabic interface, right to left everywhere | Arabic display language [ME31] | Arabic, Brave's strings complete (`brave_generated_resources_ar.xtb`) | None on Linux: Opera 142's `localization/` has 43 languages and no `ar` (tested); Windows and macOS UNVERIFIED; iOS added right to left in July 2026 [OP15] | Chrome yes; Vivaldi under 20% translated [VV13]; Firefox Arabic build | Built in, «تبويب» for tab (`main`); Arabic installer (#18); reload and menu icons mirror wrongly (`AGENTS.md` section 7) | Localisation | **Have**; the icon mirroring and a test of mixed Arabic and Latin in the address bar, find in page, PDFs and the reader are **later** (M2) |
| Arabic fonts | System fonts | System fonts | System fonts | Firefox: Segoe UI, Tahoma, Arial on Windows (`all.js:2064-2071`), fontconfig on Linux | IBM Plex Sans Arabic in the frame and Firefox's pages (`main`); web pages unchanged | Localisation | **Have** |
| Arabic spell check | UNVERIFIED | UNVERIFIED | UNVERIFIED | Chrome none on Linux; Firefox's Arabic build ships Ayaspell; an older Arabic dictionary on AMO (GPL-2.0) [MZ9] | Missing from the package | Localisation | **Build now**: Ayaspell 3.7 from firefox-l10n, GPL, LGPL or MPL [MZ9] |
| Hijri date | None | None | None | None in Chrome; Vivaldi users ask for it [VV18]; Firefox has the calendar in `Intl` (`islamic-umalqura`) | History, Library, downloads, page info, the reader (#19) | Off (`sadim.regional.hijri.enabled`) | **Have**; a line under the new tab clock **build now**; date pickers **won't**: a form's value is Gregorian by the HTML standard and Firefox's picker is Gregorian only (`DateTimePickerPanel.sys.mjs:67-73`) |
| Prayer times and qibla | None | None | None; a 2015 post pointed to phone apps [OP19] | None | No | Off | **Build now**: adhan-js (MIT, no network) [MZ11]; the method named (Umm al-Qura, Egyptian, Muslim World League, ISNA, Karachi, Dubai, Qatar, Kuwait, Singapore, Turkey, Tehran, Moonsighting Committee); the user types a city, since Sadim has no location key on Linux |
| Ramadan mode | None | None | None | None | A Ramadan sponsored campaign is possible only with the regional switch (#24) | Off | **Build now**, after prayer times: iftar and suhoor in the new tab clock from the same calculation |
| Arabic-Indic digits | No setting | Follows the locale's ICU default | No setting | Google Search mixes both on one page (section 10.2); Firefox `bidi.numeral` and `Intl` `-u-nu-arab` | Follows the system's regional format (#19) | Off: Western digits | **Build now** `[CONFIRM]` scope: Sadim's own pages only (with `Intl`), or every page (`bidi.numeral` 4, display only) |
| Franco-Arabic help | None | None | None | None | No; Wasl's `detectDialect` skips Latin text | Off | **Later**: needs a transliteration model that runs on the device; none chosen `[CONFIRM]` |
| Arabic translation | Arabic, cloud [ME22] | Arabic, cloud [BR16] | Arabic, cloud [OP9] | Chrome cloud; Firefox on the device, both directions released [MZ5] | As Firefox | Localisation (translation is on for everyone) | **Have**; quality trails Google's (14.5) |
| Arabic read aloud | Arabic (Egypt, Saudi Arabia), online voices [ME21] | UNVERIFIED | None | Chrome: no Arabic Google voice; Firefox: the system's voice, and Narrate hides itself when none matches | As Firefox | Localisation | **Later**: an Arabic voice that runs on the device, licence to check `[CONFIRM]` |
| Arabic news on the new tab | Markets UNVERIFIED | No Arabic source [BR22] | Region choice; Arabic UNVERIFIED [OP3] | Chrome none | No | Off | **Build now**: a card from Nour's news (27 feeds, 21 Arabic and 6 English, live on 2026-12-11) |
| Assistant that knows the dialect | Copilot answers in Arabic [ME32] | UNVERIFIED | Opera AI is not offered in Iraq, Libya, Sudan, Somalia, Syria, Yemen [OP7] | Gemini in Chrome has no Arabic [CH9] | Wasl detects Egyptian, Gulf, Levantine, Maghrebi and Modern Standard Arabic (Wasl `packages/core/src/dialect.ts`) (#17 shows Wasl) | Follows what the user writes | **Have** (in Wasl) |
| Regional sponsored tiles | MSN | Sponsored images by region [BR3] | Promoted Speed Dials [OP1] | | Built, no list (#24) | Off (`sadim.regional.sponsored.enabled`) | **Have** |

### 14.3 Counts

| Plan | International (50 rows) | Regional (13 rows) |
| --- | --- | --- |
| Have | 28 | 6 |
| Build now | 13 | 5 |
| Later | 7 | 2 |
| Won't | 2 | 0 |

A row can hold two plans (for example "have, downloads panel later"); the count uses the first. Rows with a second
plan: downloads panel, Arabic right to left checks, Hijri on the new tab and Hijri date pickers.

### 14.4 Build now, in order

Ranked by how many people use or ask for each, from vendor data where it exists and marked as a judgement where it
does not. International first; the regional items follow and are off by default. Each builds on Firefox code that
already exists, so the rebase cost stays small (`patches/README.md`).

1. **More interface languages, with their dictionaries.** Firefox desktop's languages worldwide in the week of
   2026-11-30: English (US) 41.9%, German 10.3%, French 7.9%, Spanish (Spain) 5.5%, Chinese (Simplified) 4.9% [MZ13];
   so about a third of Firefox's users would get a language Sadim does not have. In Saudi Arabia 44.3% use Arabic and
   52.6% English (US); in Egypt 18.3% and 78.8%. Base: Mozilla's translations at the release's `l10n-changesets.json`
   (`scripts/fetch-l10n.sh`), packed with `./mach package-multi-locale` as Arabic is today; each language's Hunspell
   dictionary from firefox-l10n. Not language packs from addons.mozilla.org: they install, but bring Firefox's name
   with them (14.5). Rebase: `l10n-changesets.json` moves with each ESR; Sadim's `brand.ftl` and `features.ftl` need
   each language. Cost: build time and package size only, no service. Sadim's own strings need a native translator per
   language `[CONFIRM]` (the English fallback works meanwhile).
2. **A search fallback where Nour cannot serve the language** `[CONFIRM]`. A French user's query gets Arabic Wikipedia
   results today (14.5). Base: `search/nour.json` and `scripts/make-search-config.py` (#17) set the default per locale;
   Nour stays the default for Arabic and English and stays in every list. Rebase: Mozilla's `search-config-v2` format.
   Cost: none.
3. **An ad blocker, one click away.** Section 13 ranks a full ad blocker the first ask; 19% of 925 US adults named a
   built-in ad blocker as what their browser lacks [OP13]; Brave has 133.7 million monthly users [BR20]. Base:
   uBlock Origin from addons.mozilla.org, signed by Mozilla and updated by it, offered unticked in first run (#18) and
   in the site panel (#21). No bundled copy: signing stays on (`AGENTS.md` section 5). Cost: none. Superseded
   2026-12-11: the owner built the blocker into Sadim as SShield, so nothing is offered at first run
   (`.agents/memory/decisions-2026-12-11.md`, `docs/SHIELD.md`).
4. **The new tab, as the three do it**: clock and date, privacy stats, layout presets, a bundled wallpaper set with
   credits. Judgement: Edge, Brave and Opera all make it their home page, and the owner asked for it; no usage number
   was found. Base: Firefox's new tab (`browser/extensions/newtab`): its clock widget (on behind a Mozilla experiment,
   so one pref), its customise panel and TrackingDBService; the wallpapers replace `newtab-wallpapers-v2` with files
   in the build. Rebase: the new tab add-on changes often, so the
   blocks go in Sadim's own files with a small patch. Cost: none.
5. **Messaging sites in the sidebar.** Opera calls its sidebar "one of the most popular features" [OP5], no number:
   judgement. Base: the chatbot panel already loads a site as a top-level content browser (`AGENTS.md` section 7), so
   a list of user-chosen sites reuses it. Rebase: `browser/components/sidebar/`. Cost: none.
6. **Writing help in text fields**, through Wasl, only when the user picks it from the context menu. Judgement: Edge
   and Brave have it; Chrome limits it to the US in English [CH10]. Base: #17's Wasl add-on and its context menu. Cost:
   Wasl's model costs, on Wasl's side.
7. **Screenshot markup**: arrow, box, pen, text, blur in the preview. Judgement. Base:
   `browser/components/screenshots/`. Cost: none.
8. **Accent colours** from the Saqr palette. Judgement. Base: `theme/toolkit/themes/shared/sadim/tokens.css`. Cost:
   none.
9. **Custom shortcuts linked from Settings.** Judgement. Base: `about:keyboard` (`AboutRedirector.cpp:171-175`),
   one link. Cost: none.

Regional, each off until the user turns it on:

10. **Arabic spell check** (localisation, so it is on with the Arabic interface). The AMO Arabic dictionary has about
    39,533 daily users [MZ9]. Base: the firefox-l10n Ayaspell files, as item 1. Cost: 7.2 MB in the package.
11. **Hijri date under the new tab clock**, from #19's `SadimDates.sys.mjs`. Cost: none.
12. **Prayer times and qibla**, then **Ramadan mode**, as new tab cards with adhan-js. Cost: none; no network.
13. **Arabic news on the new tab** from Nour's news API. Cost: Nour's Workers free tier `[CONFIRM]` request volume.
14. **Arabic-Indic digits**, scope `[CONFIRM]`. Cost: none.

Sync is the largest item not in the list: Mozilla's hosted Sync takes third-party clients under its terms [MZ10], or
Sadim runs syncstorage-rs (MPL-2.0, MySQL or PostgreSQL, sign-in still through Mozilla accounts unless Sadim runs that
too). One free virtual machine with PostgreSQL could hold a pilot of hundreds of users: an estimate, UNVERIFIED.

### 14.5 Where Sadim is behind for an international user

In order of impact.

1. **Search returns Arabic results to everyone else.** Nour serves Arabic and English only: a French query
   (`fromage`, `élection présidentielle`) returned Arabic Wikipedia, `lang=fr` is refused, and `hl=fr` gives the Arabic
   interface (live, 2026-12-11; NourSearch `worker/src/params.ts`, `packages/text/src/query.ts`). Fix: item 2 of 14.4
   in #17 or the international pull request; French, German and Spanish in Nour belong to NourSearch's roadmap.
2. **Two interface languages.** A French or German system starts Sadim in English (tested: `LANG=fr_FR.UTF-8` gives
   `en-US`; LocaleService appends `en-US` as the last fallback, `intl/locale/LocaleService.cpp:150-164`). Language packs
   from addons.mozilla.org install, because Sadim keeps Firefox's application ID and the check is the Gecko version
   (`XPIInstall.sys.mjs:492-506`), but Mozilla's French pack turned the window title into "Mozilla Firefox": it carries
   its own `brand.ftl`. Fix: item 1, in a new pull request (`iiGreenFOXYT/languages` `[CONFIRM]`); until then keep
   `intl.multilingual.downloadEnabled` false.
3. **No ad blocker without a search.** Fix: item 3, in #18 and #21.
4. **The Arabic dictionary is missing even for Arabic users.** Mozilla's Arabic build ships `ar.dic` (465,914 words);
   Sadim's multi-locale package carries only `en-US.dic`. Fix: item 10, in the international pull request.
5. **The new tab is thinner than the three**: no clock, wallpaper, presets or stats. Fix: item 4, in a home page pull
   request (`iiGreenFOXYT/home` `[CONFIRM]`).
6. **Default shortcuts lean regional.** Al Jazeera was one of #17's defaults. Resolved 2026-12-11: there are no
   default tiles (`.agents/memory/new-tab-hero.md`).
7. **Autofill stops at Mozilla's country lists**: no address autofill outside 14 countries, cards outside 10. Fix:
   later, per country after a form test, in the international pull request.
8. **Translation quality.** Firefox's on-device Arabic models (3.0) score COMET 0.860 from Arabic and 0.860 into
   Arabic on FLORES, against Google's 0.887 and 0.890 [MZ6]. A trade for privacy; say so on the privacy page.
9. **Read aloud has no voice on most machines.** Narrate uses the system's voices; Linux needs speech-dispatcher, and
   Arabic needs a voice the user adds (Windows "Hoda" and "Naayf" [MZ7]; espeak-ng reads only fully vowelled Arabic
   [MZ8]). Later.
10. **No sync.** Later, as above.

### 14.6 Not verified

- Edge: weather and clock on the new tab, photo credit, pinned tabs, Microsoft News markets for Arabic, which Azure
  voices Read aloud uses.
- Opera: Arabic as an interface language on Windows and macOS (none on Linux), HTTPS upgrade, PDF tools, its free VPN's country list.
- Brave: desktop tab groups and DNS over HTTPS pages, annotation in its screenshot tool; support.brave.app answers
  pages with 403, so its articles were read through its Help Center API.
- Arc stops working on 2026-12-22 [MZ12] and never ran on Linux; it is not in the comparison.
- Which digits Brave shows Arabic users; whether `bidi.numeral` changes the frame's digits.
- Whether Mozilla allows forks to rely on its region lookup and hosted Sync; the cost of a Sync server.
- This section resolves two items of 10.5: Ayaspell's licence (GPL, LGPL or MPL [MZ9]) and Mozilla's Arabic models
  (both directions released [MZ5]).

Sources (all opened on 2026-12-11):

- Microsoft: [ME1] https://support.microsoft.com/en-us/accessibility/edge/accessibility-with-the-new-microsoft-edge ;
  [ME2] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/newtabpageallowedbackgroundtypes ;
  [ME3] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/newtabpagecontentenabled ;
  [ME4] https://support.microsoft.com/en-us/edge/make-the-switch-to-microsoft-edge ;
  [ME5] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/newtabpagesearchbox ;
  [ME6] https://explore.microsoft.com/en-us/edge/features/vertical-tabs ;
  [ME7] https://explore.microsoft.com/en-us/edge/features/tab-groups ;
  [ME8] https://support.microsoft.com/en-us/edge/getting-started-with-microsoft-edge-workspaces ;
  [ME9] https://explore.microsoft.com/en-us/edge/features/split-screen ;
  [ME10] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/sleepingtabstimeout ;
  [ME11] https://support.microsoft.com/en-us/microsoft-edge/organize-your-ideas-with-collections-in-microsoft-edge-60fd7bba-6cfd-00b9-3787-b197231b507e ;
  [ME12] https://support.microsoft.com/en-us/edge/copilot/getting-started-with-copilot-in-microsoft-edge and
  https://support.microsoft.com/en-us/edge/copilot/how-context-clues-work-copilot-edge ;
  [ME13] https://support.microsoft.com/en-us/edge/streamline-access-to-your-favorite-sites-and-apps-with-sidebar-in-microsoft-edge ;
  [ME14] https://support.microsoft.com/en-us/edge/keyboard-shortcuts-in-microsoft-edge ;
  [ME15] https://support.microsoft.com/en-us/help/4533959 ;
  [ME16] https://support.microsoft.com/en-us/edge/securely-browse-the-web-in-microsoft-edge ;
  [ME17] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/httpsupgradesenabled ;
  [ME18] https://support.microsoft.com/en-us/edge/use-the-microsoft-edge-secure-network-to-protect-your-browsing ;
  [ME19] https://explore.microsoft.com/en-us/edge/features/screenshot ;
  [ME20] https://explore.microsoft.com/en-us/edge/features/pdf-reader ;
  [ME21] https://explore.microsoft.com/en-us/edge/features/read-aloud and
  https://support.microsoft.com/en-us/education/learning-accelerators/languages-and-products-supported-by-immersive-reader ;
  [ME22] https://explore.microsoft.com/en-us/edge/features/translate ;
  [ME23] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/pictureinpictureoverlayenabled ;
  [ME24] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/passwordgeneratorenabled ;
  [ME25] https://support.microsoft.com/en-us/help/4534424 ;
  [ME26] https://support.microsoft.com/en-us/edge/visual-changes-to-microsoft-edge ;
  [ME28] https://explore.microsoft.com/en-us/edge/features/startup-boost ;
  [ME29] https://explore.microsoft.com/en-us/edge/features/energy-saver ;
  [ME30] https://support.microsoft.com/en-us/edge/microsoft-edge-inline-compose-responsible-ai-faq ;
  [ME31] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-supported-languages ;
  [ME32] https://support.microsoft.com/en-us/microsoft-copilot/supported-regions-and-languages-in-microsoft-copilot
- Opera: [OP1] https://help.opera.com/en/latest/customization/ ; [OP2] https://help.opera.com/en/latest/start-page/ ;
  [OP3] https://help.opera.com/en/latest/features/ ;
  [OP4] https://blogs.opera.com/news/2026/07/vertical-tabs-upgraded-google-lens-opera-one/ ;
  [OP5] https://blogs.opera.com/desktop/2026/01/opera-one-r3-new-browser-update/ ;
  [OP6] https://www.opera.com/features/free-vpn ; [OP7] https://help.opera.com/en/browser-ai-faq/ ;
  [OP8] https://blogs.opera.com/news/2025/11/how-to-opt-in-and-upgrade-to-the-new-opera-ai-in-your-browser/ ;
  [OP9] https://blogs.opera.com/desktop/2025/07/opera-translate-announcement/ ;
  [OP10] https://help.opera.com/en/latest/shortcuts/ ; [OP11] https://help.opera.com/en/latest/browser-window/ ;
  [OP13] https://blogs.opera.com/news/2026/11/state-of-browser-choice/ ;
  [OP15] https://blogs.opera.com/mobile/2026/07/opera-one-for-ios-tab-media-controls-full-synchronization/ ;
  [OP16] https://blogs.opera.com/desktop/2020/02/r2020-opera67-tidy-your-browsing/ ;
  [OP17] https://www.opera.com/features/ad-blocker ; [OP18] https://www.opera.com/features/integrated-messengers ;
  [OP19] https://blogs.opera.com/news/2015/07/5-apps-to-accompany-your-ramadan-fasting/ ;
  [OP20] https://help.opera.com/en/latest/security-and-privacy/ ;
  [OP22] https://blogs.opera.com/desktop/2023/10/introducing-opera-103/ ; [OP23] https://help.opera.com/en/latest/search/
- Brave, help articles under https://support.brave.app/hc/en-us/articles/ (read through
  `https://support.brave.app/api/v2/help_center/en-us/articles.json`): [BR1] 360040912932 ; [BR2] 360020844371 ;
  [BR3] 35182999599501 ; [BR4] 360057909891 ; [BR5] 360056341952 ; [BR6] 15872271230221 ; [BR7] 35087087593997 ;
  [BR8] 13383683902733 ; [BR9] 39269576876685 ; [BR10] 5181998802061 ; [BR11] 360022806212 ; [BR12] 15513090104717 ;
  [BR13] 360018121491 ; [BR14] 19299479052045 ; [BR15] 360045031392 ; [BR16] 8963107404813 ; [BR17] 360047642371 ;
  [BR18] 360032272171 ; [BR19] 20958609786637 and 32663367857549 ; [BR20] https://brave.com/transparency/ ;
  [BR22] https://brave-today-cdn.brave.com/sources.global.json (counted 2026-12-11). Source paths are brave-core at
  `a3fc0268520330bae8dda76cc3b55e59cbf01eb2` (https://github.com/brave/brave-core).
- Google: [CH1] https://support.google.com/chrome/answer/11032183 ; [CH3] https://support.google.com/chrome/answer/16971124 ;
  [CH8] https://support.google.com/chrome/answer/16283624 ; [CH9] https://support.google.com/chrome/answer/17140089 ;
  [CH10] https://support.google.com/chrome/answer/14582048 ; [CH12] https://support.google.com/chrome/answer/16215622 ;
  [CH13] https://blog.google/products-and-platforms/products/chrome/new-chrome-productivity-features/ . Source paths
  are Chromium `main` on https://chromium.googlesource.com/chromium/src/ .
- Vivaldi: [VV1] https://help.vivaldi.com/desktop/navigation/start-page/ ;
  [VV2] https://help.vivaldi.com/desktop/tools/start-page-dashboard/ ;
  [VV3] https://help.vivaldi.com/desktop/bookmarks-speed-dial/speed-dials/ ;
  [VV4] https://help.vivaldi.com/desktop/tabs/workspaces/ ; [VV5] https://help.vivaldi.com/desktop/tabs/tab-tiling/ ;
  [VV6] https://help.vivaldi.com/desktop/panels/web-panels/ ;
  [VV7] https://help.vivaldi.com/desktop/privacy/tracking-and-ad-blocking/ ;
  [VV8] https://help.vivaldi.com/desktop/privacy/proton-vpn-for-vivaldi/ ;
  [VV10] https://help.vivaldi.com/desktop/shortcuts/keyboard-shortcuts/ ;
  [VV11] https://help.vivaldi.com/desktop/appearance-customization/browser-themes/ ;
  [VV12] https://vivaldi.com/blog/keep-exploring/ ; [VV13] https://forum.vivaldi.net/topic/116474 (a volunteer
  translator, not Vivaldi) ; [VV18] https://forum.vivaldi.net/topic/78433
- Mozilla and others: [MZ4] https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/linux-x86_64/xpi/ (103 files) ;
  [MZ5] https://firefox.settings.services.mozilla.com/v1/buckets/main/collections/translations-models-v2/records
  (ar-en and en-ar 3.0, no channel filter) ; [MZ6] https://mozilla.github.io/translations/model-registry/ ;
  [MZ7] https://support.microsoft.com/en-us/accessibility/windows/narrator/appendix-a-supported-languages-and-voices ;
  [MZ8] https://github.com/espeak-ng/espeak-ng/blob/master/docs/languages.md ;
  [MZ9] https://github.com/mozilla-l10n/firefox-l10n/blob/main/ar/extensions/spellcheck/hunspell/README.txt and
  https://addons.mozilla.org/en-US/firefox/addon/arabic-spell-checking-dictiona/ ;
  [MZ10] https://mozilla-services.github.io/syncstorage-rs/terms-of-service.html and
  https://github.com/mozilla-services/syncstorage-rs ; [MZ11] https://github.com/batoulapps/adhan-js ;
  [MZ12] https://resources.arc.net/hc/en-us/articles/44412972248471 ;
  [MZ13] https://data.firefox.com/datasets/desktop/usage-behavior/Worldwide/locale/index.json (and the Egypt and
  Saudi Arabia files beside it). Firefox paths are ESR 153.9.0 at `f358a201fbf6d2eac0fbb60c7b3cc5a44a864fc2`.

## 15. How Brave won

Researched 2026-12-11 for "how does Sadim reach Brave's level, and make advertisers and AI companies come to Saqr
Tech". Sources were opened that day unless marked; Brave's numbers are Brave's own unless marked. Sadim's answer is
`docs/design/protection.md`; the lab numbers are in `docs/research/protection-benchmark.md`.

### 15.1 Timeline

| Date | Event | Monthly users |
| --- | --- | --- |
| May 2015 | Work starts (Brendan Eich, Brian Bondy); $2.5M seed in November | |
| 2016-01-20 | Developer release that blocks ads and trackers by default ([TechCrunch](https://techcrunch.com/2016/01/20/with-brave-software-javascripts-inventor-is-building-a-browser-for-the-ad-blocked-future/)) | |
| 2017-05-31 | BAT token sale, about $35M in under 30 seconds ([TechCrunch](https://techcrunch.com/2017/06/01/brave-ico-35-million-30-seconds-brendan-eich/)) | |
| 2018-10-18 | Rebuilt on Chromium; Chrome extensions work ([Brave](https://brave.com/blog/new-brave-browser-release-available-for-general-download/)) | |
| 2019-04-24 | Brave Ads: opt-in notification ads, 70% of revenue to the user in BAT ([Brave](https://brave.com/blog/brave-ads-launch/)) | |
| 2019-11-13 | Brave 1.0; Shields on by default in the address bar ([Brave](https://brave.com/blog/brave-launches-next-generation-browser/)) | 8.7M (10.4M by the end of November) |
| 2020-06-01 | New tab counters renamed "Trackers & ads blocked", "Bandwidth saved", "Time saved" ([brave-core #5630](https://github.com/brave/brave-core/pull/5630)) | |
| 2020-09 | iOS 14 allows other default browsers; Brave's iOS daily users +34% ([Brave](https://brave.com/blog/20m-mau/)) | 20.5M (November) |
| 2021-06-22 | Brave Search beta, on the index bought with Tailcat (ex-Cliqz) ([Brave](https://brave.com/blog/brave-search-beta/)) | 32M |
| 2021-10-19 | Search becomes the default for new users in the US, Canada, UK, France and Germany ([Brave](https://brave.com/blog/search-and-web-discovery/)) | 38M; 50M+ by December |
| 2022-12-01 | Search ads beta and Search Premium, $3 a month ([Brave](https://brave.com/blog/private-search-ads/)) | about 57M (secondary) |
| 2023-05-30 | Search API, from $3 per 1,000 queries ([Brave](https://brave.com/blog/search-api-launch/)) | about 57M, flat for a year |
| 2023-11-02 | Leo assistant ([Brave](https://brave.com/blog/leo-launch/)) | |
| 2024-05-30 | Search ads leave beta ([Brave](https://brave.com/blog/brave-search-ads-launch/)) | 78.95M (UNVERIFIED) |
| 2025-09-30 | 101M monthly, 42M daily, 1.6B searches a month; EU iOS installs +50% after the DMA choice screen ([Brave](https://brave.com/blog/100m-mau/)) | 101M |
| 2026-06-04 | Brave Origin: $59.99 once for a build without the extras, free on Linux ([Brave](https://brave.com/blog/brave-origin/)) | 117.6M (secondary) |
| 2026-11 | 2.75B searches; 11.1% from other browsers ([PiunikaWeb](https://piunikaweb.com/2026/12/05/brave-monthly-users-133-million-growth-accelerates-november-2026/)); 133.7M monthly, 56.4M daily on 2026-11-30 ([transparency](https://brave.com/transparency/)) | 133.7M |

Corrections to figures that circulate: 8.7M was at 1.0 (November 2019), not the end of 2019; Brave's own figure for
2020-12-31 is 24M (25.4M was announced 2021-02-02); Search became the default in October 2021, not 2022. No source
ties a user number to Chrome dropping uBlock Origin (Manifest V3); that link is UNVERIFIED. It took four years to
8.7M users and ten to 100M; Search came five years after the browser and the API seven.

### 15.2 What users love and hate

Loved, most evidence first:

1. **Ads blocked with no setup, YouTube above all.** "I've only gotten like 2 YouTube ads this MONTH"
   ([r/brave_browser 1xpfy0z](https://www.reddit.com/r/brave_browser/comments/1xpfy0z/), 2026-11-06, 669). 30 of the
   150 latest US App Store reviews mention ads or blocking.
2. **Chrome without the tracking.** "it's just better Chrome" ([HN 49878759](https://news.ycombinator.com/item?id=49878759), 2026-09-28).
3. **The engine.** Rust blocker using 75% less memory (HN [46501894](https://news.ycombinator.com/item?id=46501894), 507 points); Firefox adopting it (HN [47897891](https://news.ycombinator.com/item?id=47897891), 422).
4. **Savings on slow or costly connections.** "4.42GB Bandwidth saved! As someone in a country with painfully
   expensive (but slow) internet" ([lktdgr](https://www.reddit.com/r/brave_browser/comments/lktdgr/), 2021, 229).
5. **Extras can be switched off** (a minority view).

Ratings: App Store (US) 4.78 from 688,526; Google Play 4.8 from about 4.1M, 100M+ downloads.

Hated, most evidence first:

1. **Bloat**: crypto wallet, Rewards, VPN, Leo, News, then paying $59.99 to remove them. "It's time to stop using
   Brave" ([r/browsers 1u3qh2w](https://www.reddit.com/r/browsers/comments/1u3qh2w/), 2026-06-12, 518).
2. **YouTube breaking with Shields on**: 100 YouTube-titled posts in r/brave_browser in six weeks; 19 of the forum's
   top 50 topics this year.
3. **Trust incidents** (15.3).
4. **Updates that lose passwords and sessions**: 23 Reddit titles since 2024-08.
5. **Chromium and Manifest V3**: "I'd use Brave, and pay for it, if it wasn't running Blink" ([HN 47833071](https://news.ycombinator.com/item?id=47833071)).
6. **The CEO**: the 2008 Prop 8 donation, the 2014 Mozilla resignation, 2020 COVID posts.
7. **Ads inside an ad blocker**: sponsored new tab images on by default, reported re-enabled in 2026
   ([PiunikaWeb](https://piunikaweb.com/2026/09/28/brave-auto-enable-sponsored-ads-browser/)).

**The counter is a flex.** 110 posts in r/brave_browser since 2019 share the poster's totals or ask for others'
(33 in 2026; a floor, the archive caps each search at 100). The "Flex your brave stats" thread
([1kmbbli](https://www.reddit.com/r/brave_browser/comments/1kmbbli/flex_your_brave_stats/), 2025-05-14) shows
1,998,990 blocked, 1.80 GB, 1.16 days; the often-quoted 3,563,558 / 54.52 GB / 2.06 days is a reply by another user.
Both times are exactly the count times 50 ms (`MS_SAVED_PER_BLOCKED_ITEM = 50`, brave-core
`browser/resources/brave_recap/stats.ts`). Desktop bandwidth comes from a regression model
(`components/brave_perf_predictor/`), iOS from 30,485 bytes per item. Brave's 2019 post calls the 50 ms "very
conservative and somewhat naive" ([Brave](https://brave.com/blog/accurately-predicting-ad-blocker-savings/)).
Brave noticed: issue [60103](https://github.com/brave/brave-browser/issues/60103) ("Brave users love sharing their
Shields stats on social media") led to `brave://recap` with a share card, merged 2026-11-20
([brave-core #41382](https://github.com/brave/brave-core/pull/41382)). Users trust the count, not the time ("Don't
look at time saved", [n8j1rn](https://www.reddit.com/r/brave_browser/comments/n8j1rn/), 316); YouTube's retries
inflate it. They ask for stats that survive a reinstall or sync (about 11 threads), daily and monthly views with a
reset, per-site totals, a graph and an export.

### 15.3 Incidents

| Date | What happened | Source |
| --- | --- | --- |
| 2026-11-02 | The New York Times and other papers sue over scraping, the Search API and the paywall filter | [Ars Technica](https://arstechnica.com/tech-policy/2026/11/nyt-demands-brave-shut-down-its-paywall-blocker-and-end-deals-with-ai-firms/) |
| 2026-09-28 | Sponsored new tab images back on after settings were reorganised | [PiunikaWeb](https://piunikaweb.com/2026/09/28/brave-auto-enable-sponsored-ads-browser/) |
| 2026-06-04 | Brave Origin charges to remove extras | [XDA](https://www.xda-developers.com/brave-is-charging-60-to-remove-features-it-added-in-the-first-place/) |
| 2023-10-18 | Windows builds installed WireGuard VPN services without asking | [gHacks](https://www.ghacks.net/2023/10/18/brave-is-installing-vpn-services-without-user-consent/), [#33592](https://github.com/brave/brave-browser/issues/33592) |
| 2023-07-15 | Search API data offered for AI training | [HN 36735777](https://news.ycombinator.com/item?id=36735777) |
| 2021-02-19 | Tor windows leaked .onion names to DNS | [HN 26194764](https://news.ycombinator.com/item?id=26194764) |
| 2020-06-06 | Typing binance.us autocompleted to an affiliate link; "We made a mistake" | [The Verge](https://www.theverge.com/2020/6/8/21283769/brave-browser-affiliate-links-crypto-privacy-ceo-apology) |
| 2018-12-21 | Tips collected in creators' names before they signed up | [HN 18734999](https://news.ycombinator.com/item?id=18734999) |

### 15.4 Competitors

How each product protects by default, what it counts, what it claims and whether anyone else measured it. "How Sadim
beats it" is a test, not a claim; where Sadim cannot beat it, the row says so.

| Product | On by default | Stats shown, and how | Speed claims, independently measured? | Loved / hated | How Sadim beats it |
| --- | --- | --- | --- | --- | --- |
| Brave | Shields Standard: third-party ads and trackers, cross-site cookies, fingerprint randomising, query stripping, debouncing, HTTPS upgrade, GPC | Blocked; bandwidth (regression model on desktop, 30,485 bytes per item on iOS); time = count x 50 ms; brave://recap share card (2026-11) | "3x faster than Chrome" (no method); own test 2026-09-02: 20% faster loads against a patched Firefox 146; 75% less blocker memory (about 45 MB). One 2024 academic study on one laptop supports lower CPU power, with inconsistent tables | Loved: users post their counters. Hated: VPN services installed without asking | Time from a lab measurement and data from published medians, both labelled estimated; test: on 50 pages the estimate is within a stated error of the measured difference. Cannot beat Brave's PrivacyTests cross-session rows without clearing data on close |
| Opera / GX | Ad and tracker blocker built in but off; GX limiters opt-in | Per-page count; a two-load speed test (with and without blocking) | "Up to 90% faster" (own, 2016, no method); battery "up to 50%": PCWorld could not test it, pages failed to load | Loved: GX caps for gamers. Hated: "Stop Using Opera" (HN, 2024) | Blocking on from the first start; test: fresh profile, blocked count above 0. No hard RAM or CPU cap like GX |
| Vivaldi | Blocker at "Light" (trackers, some ads) chosen at onboarding | Requests blocked on the current site | No claims found | Loved: depth of settings. Hated: "1000 features" | Ads blocked as well as trackers by default; test: same 10 pages, higher count |
| Firefox | ETP Standard: Total Cookie Protection, fingerprinters, cryptominers, social cookies, bounce tracking; content blocking only in private windows | about:protections: trackers this week by type; no time or data | None tied to protection; unloads tabs only at critically low memory | Loved: "Firefox is an awesome browser right now" (HN, 2023, 1310). Hated: the 2025 terms of use | Strict plus uBO; test: PrivacyTests rows (15.7) |
| Edge | Tracking prevention Balanced; no ad blocking; sleeping tabs | Blocked trackers per site (UNVERIFIED) | Sleeping tabs "32% less memory", "37% less CPU" (own, about 40,000 test-channel devices) | Hated: "Microsoft stole my Chrome tabs" (HN, 2024) | Memory freed per tab measured from Gecko's reporter, not a fleet average; test: unload 5 tabs, compare with about:memory |
| DuckDuckGo | Third-party trackers, cookies, CNAME cloaking, fingerprinting, HTTPS, link tracking, cookie pop-ups, GPC | Tracking attempts blocked in 7 days, by company | No claims found | Hated: Microsoft trackers allowed under the search deal (2022, fixed) | Data and time figures with their method, and a weekly report. No Android app protection |
| Mullvad | Always private, uBO, NoScript, DoH without fallback, resistFingerprinting with letterboxing | uBO's popup only | None | Loved: Tor defaults without Tor. Hated: the spoofed time zone | Cannot match its fingerprinting rows without RFP's breakage; wins on keeping logins; test: a logged-in site survives restart |
| LibreWolf | uBO, ETP Strict, RFP, HTTPS-Only, clear on close; no DoH | about:protections and uBO | None | Loved: no sponsored suggestions. Hated: unsigned Windows builds | DoH on by default; test: PrivacyTests DNS rows. Loses the cross-session rows unless Sadim clears on close |
| Safari | Intelligent Tracking Prevention, IP hidden from known trackers, Advanced Fingerprinting Protection in all browsing (Safari 26); no ad blocking | Privacy Report: trackers prevented in 30 days, share of sites that contacted trackers | None tied to protection | Loved: the Privacy Report (HN, 2020). Hated: no full content blocker; uBO Lite for Safari drew 1156 points | Full uBO on Windows and Linux; cannot match macOS battery integration (no macOS build yet) |
| AdGuard | System-wide filtering in its apps; base, tracking and language lists | Requests, blocked, saved traffic by period (formula unpublished) | Own study of 119 news sites: 11.3 s without blocking, 6.2 s with; yearly figures called "napkin math" by AdGuard | Hated: a "confusing" statistics page (review) | Publishes the formula. Cannot filter other apps |
| uBlock Origin | EasyList, EasyPrivacy, uBO lists, Peter Lowe, URLhaus | Requests blocked on the page and since install, domains connected; a logger of every request | None | Hated: Chrome turning it off (2025) | Ships it unchanged, so blocking equals it; adds the report; test: Sadim's count equals uBO's logger plus ETP, no double counting |

Sources: Brave's code (`components/brave_new_tab_ui/containers/newTab/stats.tsx`, `components/brave_perf_predictor/`,
`ios/brave-ios/Sources/BraveShields/BraveGlobalShieldStats.swift`, master `a3fc0268`), its posts
[2019-06-26](https://brave.com/blog/improved-ad-blocker-performance/) ("69x" is matching speed against its old engine),
[2026-01-05](https://brave.com/privacy-updates/36-adblock-memory-reduction/) and
[2026-09-02](https://brave.com/blog/brave-outperforms-other-browsers/); Opera's [ad blocker page](https://www.opera.com/features/ad-blocker)
and [PCWorld 2016-06-27](https://www.pcworld.com/article/415351/which-browser-is-best-on-battery-we-test-edge-vs-chrome-vs-opera-vs-firefox.html);
[Vivaldi 8.3](https://vivaldi.com/blog/vivaldi-on-desktop-8-3/); Mozilla's [ETP matrix](https://firefox-source-docs.mozilla.org/toolkit/components/antitracking/anti-tracking/etp-matrix/index.html)
(trunk, not ESR 153); [Edge sleeping tabs](https://blogs.windows.com/msedgedev/2020/12/09/sleeping-tabs-beta-performance/);
[DuckDuckGo](https://duckduckgo.com/duckduckgo-help-pages/privacy/web-tracking-protections);
[Mullvad](https://mullvad.net/en/browser/hard-facts); [LibreWolf](https://librewolf.net/docs/features/);
[WebKit, Safari 26](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/);
[AdGuard's study](https://adguard.com/en/blog/adguard-tracker-traffic-ad-report.html) (2025-12-17); the power study
(Khan, Iqbal, Jamil, 2024-11-06, DOI 10.24018/compute.2024.4.5.137). Safari's Privacy Report wording is from press and
WWDC20 session 10676; Apple's guide page did not render (UNVERIFIED).

### 15.5 How Brave earns, and what Saqr Tech can offer

Eich, October 2026: "We get by on search API + ads, browser ads, premium products, crypto deals." Annualized revenue
passed $100M in Q1 2025 per Brave's business chief to The Information (UNVERIFIED: paywall, headline only). No
profitability statement.

| Stream | Numbers |
| --- | --- |
| New tab sponsored images | 4M impressions a day, 0.42% click rate, $25,000 a day, $25,000 minimum ([Brave newsletter](https://newsletter.brave.app/unlock-unmatched-brand-visibility-with-braves-new-tab-takeover/), 2024-08-01); "72% of Brave users don't use any other browser" |
| Notification ads (opt-in) | Claimed 8 to 9% click rate; 6,600 campaigns from 900+ advertisers by March 2023 |
| Search ads | Matched to the query, no profile; up to 14 days free; 89% of advertisers continued month to month |
| Search API | $5 per 1,000 requests at 50 a second; answers $4 per 1,000 plus tokens; storing or training needs a custom plan; free plan removed February 2026 ([Brave](https://brave.com/search/api/)). Index 40B pages, 100M+ refreshed daily. Customers on its page include AWS, Cohere, Mistral, Snowflake, You.com, Kagi; the NYT suit names Anthropic, Perplexity, Mistral, xAI and Cohere |
| Subscriptions | Search Premium $3 a month, Leo Premium $14.99, VPN $9.99, Talk $7; no subscriber counts |
| Ads by country | Active campaigns: US 242, UK 60; UAE 14, Saudi Arabia 10, Egypt 9 ([transparency](https://brave.com/transparency/)) |

Why AI companies buy: Bing's search APIs closed on 2025-08-11 (the replacement costs $35 per 1,000 and gives no raw
results), and Google's Custom Search API takes no new customers and ends 2027-01-01
([Google](https://developers.google.com/custom-search/v1/overview)). Buyers want their own index with no Google or Bing
underneath, freshness, low latency, clear rights (inference versus storage and training), no data retention, and
legal safety, which the NYT suit now makes part of the decision. Prices per 1,000: Exa from $4, Tavily about $5 to
$8, Mojeek £2 to £3 with storage rights, Kagi $12, SerpApi $3.75 to $25.

What Saqr Tech can offer, from what exists or is planned:

- **Sadim's sponsored shortcut** (#24, `docs/MONETIZATION.md` on `iiGreenFOXYT/sponsored`): one contextual tile,
  country and language only, no counting, sold as a flat fee. Brave's rate card shows what a new tab placement is
  worth at scale; Sadim has no users yet, so the first sales are small and local.
- **Nour search ads**: matched to the query, as Brave and DuckDuckGo do, with Brave's "free first weeks" offer to
  advertisers. Brave runs 8 to 14 campaigns in each Arab country against 242 in the US: the Arabic market is thinly
  served.
- **A Nour and Wasl API for AI companies**: no vendor publishes Arabic coverage, and SearXNG's maintainers call
  Brave's Arabic results "of low quality" ([SearXNG docs](https://docs.searxng.org/dev/engines/online/brave.html)).
  A measured, published Arabic index (size, freshness, quality against a test set) is a claim Nour can test and sell,
  with storage and training rights stated per plan and news licensing settled before launch. This needs Nour's own
  index first (`SaqrCorp/NourSearch`).
- **What not to copy**: crypto and affiliate deals (15.3), and paying to remove extras.

### 15.6 uBlock Origin: licence, shipping and start-up

**Licence.** uBO is GPL-3.0-or-later (`LICENSE.txt`; headers "or (at your option) any later version",
`src/js/start.js` lines 6 to 9 at tag 1.77.4). Shipping it in Sadim is allowed on both sides: MPL-2.0 section 3.3
lets Sadim distribute a "Larger Work" under its own terms, and GPL-3.0 section 5 calls a separate work on the same
medium an "aggregate" that does not put the rest under the GPL. Sadim's duties when it ships the file:

- keep uBO's `LICENSE.txt` and bundled licences unchanged, and list uBO in about:license and `docs/DEPENDENCIES.md`;
- under GPL-3.0 section 6(d), link the exact source (`https://github.com/gorhill/uBlock/archive/refs/tags/1.77.4.tar.gz`)
  next to every download, and attach a copy with the filter list commit to the release, because the duty stays with
  Sadim if GitHub moves;
- let users turn it off.

Filter lists: EasyList and EasyPrivacy (GPL-3.0 or CC BY-SA 3.0, with attribution), and uBO's own (GPL-3.0) are fine. The URLhaus list (CC0 and MIT) was first judged fine too, then
dropped on 2026-12-11: its data comes from abuse.ch, whose API terms allow not-for-profit use only
(`docs/SHIELD.md` section 4.3). **Peter Lowe's list**, on by default, says it is for "noncommercial uses only": ask him or
turn it off. Liste AR is CC BY-SA 3.0; uBO turns it on only when the interface is Arabic (and Liste FR too, whose
language tags include `ar`).

**Shipping**, compared in Firefox ESR 153's code: a built-in add-on (unsigned, updated only with Sadim, cannot be
removed); the AMO file in `distribution/extensions/` (signed by Mozilla, updated from AMO daily, removable; Mullvad
Browser pins 1.77.4 by sha256 this way); a `policies.json` install (LibreWolf; any policy shows "Your browser is being
managed by your organization" in Settings, `EnterprisePoliciesParent.sys.mjs` line 147); or an offer at first run.
Recommended: the distribution file, as Mullvad does. Private-window permission is off by default that way and needs a
grant at first run or a small patch (UNVERIFIED which). uBO's admin `userSettings` overwrite the user's choices at
every start, so Sadim defaults are applied once, as Mullvad's `MB 47` patch does.

**Start-up.** On Firefox uBO holds every request until its filters are in memory (`suspendUntilListsAreLoaded`
defaults to `vAPI.Net.canSuspend()`, true on Firefox), and Firefox starts its background page early because it has a
blocking `webRequest` listener. The fast path is the "selfie", the saved engine: it is written `selfieDelayInSeconds`
= 53 s after a change (`js/background.js` line 87) and deleted whenever a list updates. A fresh install fetches its
lists 2 s after start and checks for updates 37 s after start, then hourly; Quick fixes expire every 8 hours. So a
first session, or any session shorter than about 90 s after a list update, ends with no selfie, and the next start
rebuilds the engine while the first page waits. This is the likely cause of #21's 714 ms against 2,944 ms (#21's
profile was warmed up for 8 s). Measured fix in
`docs/research/protection-benchmark.md` section 3: write the selfie 5 s after a change, through uBO's managed
`advancedSettings`, and keep the hold.

**Data sizes for "data not downloaded"**, per request, HTTP Archive July 2025 crawl, desktop home pages, KiB, median
and 75th percentile ([Web Almanac 2025, Page Weight](https://almanac.httparchive.org/en/2025/page-weight), Figure
14.10): script 4.7 / 21.9, image 7.9 / 48.1, font 22.5 / 47.0, stylesheet 1.7 / 6.9, document 0.2 / 3.8, data (JSON)
0.2 / 1.2, video 288 / 1,934. Bytes per third-party or per ad request are not published (UNVERIFIED); the BigQuery
query that would produce them joins `httparchive.crawl.requests` to `httparchive.almanac.third_parties`.

**Reproducible builds.** Mozilla's tracking bug 885777 is open (5 of 41 blockers open). Tor Browser builds every step
in containers (rbm) and each builder publishes signed hashes. Sadim's steps are in `docs/design/protection.md`
section 9.

### 15.7 PrivacyTests.org

Run on 2026-12-11 against four setups from fresh profiles: stock Firefox ESR 153.9.0 (1a), the same with Sadim's
preferences from `main`, #21 and #15 (1b), the newest Sadim build from `iiGreenFOXYT/unique-features` (2) and the #21
build (3). Runner: [privacytests.org](https://github.com/arthuredelstein/privacytests.org) at `32a4bbe` (MIT), its
default suite, adapted to Linux because it supports only macOS (proxy trust through the profile's certificate store,
DNS through `/etc/resolv.conf`, screen and settings through `xrandr`, `setxkbmap` and GTK settings). One machine, one
run per setup: internal numbers. The runner's README asks that its author be contacted before results are published.

[PrivacyTests.org results, 2026-12-11](GALLERY.md) (`docs/design/compare/protection/privacytests-results-2026-12-11.png`)

| Setup | Passed | Failed (of 152 scored) |
| --- | --- | --- |
| 1a Firefox ESR 153.9.0, stock | 56 | 96 |
| 1b ESR with Sadim's preferences (Strict) | 106 | 46 |
| 2 Sadim, newest build (`main` preferences) | 57 | 95 |
| 3 Sadim, #21 build | 106 | 46 |
| 1c check: 1b plus the fixes below plus uBlock Origin 1.77.4 (not a build) | 146 | 3 |

152 of the public table's 169 rows can be scored on one Linux machine (11 device fingerprinting rows need two
machines; 5 settings rows have no Linux switch). On the same 152 rows the public run of 2026-11-09 (issue 106) fails
Firefox 159 on 94, Brave on 40, LibreWolf on 14 and Mullvad Browser on 4.

- **Today's builds are stock Firefox for privacy**: setup 2 fails 95. #21 is what changes it; 1b and 3 match on every
  test. Merging #21 fixes 18 query parameter rows and 17 tracker rows (Strict), the insecure-site warning (HTTPS-Only),
  both GPC rows, 9 DNS rows (DoH) and both user-font rows.
- **Fixes for what #21 still fails**, each confirmed in the 1c run:

| Fails | Fix | Default? |
| --- | --- | --- |
| 32 cross-session rows (cookies, storage and caches survive a restart) | `privacy.sanitize.sanitizeOnShutdown` true | No: it signs users out of every site at each start. Keep #21's per-site "Forget this site" `[CONFIRM]` |
| 5 query parameters (`vero_conv`, `rb_clickid`, `s_cid`, `ml_subscriber`, `ml_subscriber_hash`) | Add them to `privacy.query_stripping.strip_list`, from Brave's list as LibreWolf does | Yes |
| Google's third-party ad pixel | uBlock Origin (EasyList `||google.com/pagead/1p-user-list/`); Firefox's lists do not cover it | Yes, with uBO |
| One DNS row leaked once in 1c (mode 2 fell back to the system resolver; a rerun passed 11 of 11) | `network.trr.mode` 3 with `network.trr.bootstrapAddr` | No: no site loads when Quad9 is down |
| `document.referrer` | `network.http.referer.XOriginPolicy` 1 | No: breaks sites; no browser on the public table passes it |
| Screen width and height | `privacy.fingerprintingProtection.overrides` `+ScreenRect,+ScreenAvailRect` | Test on real sites first: pages read the screen as 0 |
| Time zone, reduced motion, contrast | `+JSDateTimeUTC`, `+CSSPrefersReducedMotion`, `+CSSPrefersContrast` | No: UTC times everywhere, and two accessibility settings hidden from people who need them |
| Tor, IP address hidden | Tor or a VPN | No (the `iiGreenFOXYT/tor-window` and `vpn-handler` branches are separate work) |

So Sadim's realistic defaults (#21 plus the strip list plus uBO) would fail 40 of 152, the same as Brave on these
rows (38 if the screen fix holds on real sites). 32 of the 40 are the cross-session rows: they are most of the gap
to LibreWolf and Mullvad, which clear data on close or browse privately all the time.

Every pref above exists in ESR 153 (checked in `omni.ja` and `libxul.so`). Raw results, logs and the Linux runner
patch were kept in the sandbox, not committed.

### 15.8 What Sadim takes from this

- Blocking that works on the first start, YouTube included, is what people choose Brave for. Sadim ships Strict plus
  uBlock Origin (`docs/design/protection.md` section 2), which reverses #21's decision for the reasons given there.
- The counter is loved; the time figure is not trusted. Sadim counts requests once, estimates data from published
  medians, measures time in a lab, and labels both estimates.
- Every Brave incident in 15.3 becomes a rule (`docs/design/protection.md` section 9).
- Saqr Tech's money can follow Brave's order without its crypto: a contextual new tab tile, then query-matched Nour
  ads, then an Arabic-first index sold to AI companies.

### 15.9 Lab benchmark: Sadim against Brave

Method in `docs/research/protection-benchmark.md` section 2 and `tests/bench/PROTECTION.md`: five setups (stock ESR,
Sadim's defaults, #21's Strict, Strict plus uBO, Brave Shields Standard), 25 international and 25 Arabic sites plus a
YouTube video, three interleaved rounds on 2026-12-11, one US datacenter machine. Medians over sites of each site's
median over rounds, with the IQR over sites:

| Setup | Load s | Data MB | CPU s | Memory MB |
| --- | --- | --- | --- | --- |
| Firefox ESR | 1.00 (0.53 to 1.74) | 4.20 (2.56 to 8.62) | 3.25 (1.81 to 4.92) | 980 (892 to 1161) |
| Sadim today | 0.95 (0.46 to 1.71) | 4.17 (2.57 to 8.70) | 3.37 (1.95 to 6.30) | 982 (889 to 1137) |
| Sadim, Strict (#21) | 0.82 (0.55 to 1.18) | 2.71 (1.79 to 5.62) | 1.57 (1.09 to 3.09) | 712 (648 to 823) |
| Sadim, Strict and uBO | 0.83 (0.61 to 1.80) | 2.36 (1.32 to 4.40) | 1.67 (0.91 to 2.81) | 805 (762 to 914) |
| Brave | 0.64 (0.38 to 0.89) | 2.25 (1.32 to 4.59) | 1.18 (0.64 to 2.47) | 660 (612 to 760) |

[Benchmark chart](GALLERY.md) (`docs/design/compare/protection/protection-bench-chart-2026-12-11.png`)

Sadim with Strict and uBO matches Brave on data and trails it on load time, CPU and memory. The data estimate for the
privacy report is verified in the lab (232 KiB per blocked request, the three round medians inside the IQR); the
load-time estimate is not (its IQR spans 0) and stays UNVERIFIED. YouTube served no ads to this address in any setup,
so YouTube ad blocking is untested.
