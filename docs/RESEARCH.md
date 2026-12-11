# Sadim: research

The reference teardown behind `docs/ARCHITECTURE.md`. Every claim about another product cites the page it was
read from; sources were checked from 2026-12-08 to 2026-12-11 (sections 3 and 6 to 9 on 2026-12-10, section 10 on
2026-12-11). **UNVERIFIED**
marks anything not confirmed on a page that was opened. Prices are as shown on the vendor's page on that date.
Re-check before relying on any of it: this market changed several times in 2026.

Contents: 1. AI browsers. 2. What they agree on. 3. Engines and the Firefox fork. 4. Signing, distribution and
updates. 5. Services Sadim would use, with free limits. 6. Add-ons stores. 7. Android. 8. Gecko pieces Sadim's plan
relies on. 9. Feature matrix: the minimum every major browser ships. 10. How Google handles international and
regional use.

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
| GitHub Releases | Yes | 1,000 files per release, each under 2 GiB, no bandwidth limit; a private repository's releases are not public | Free | https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases |
| Cloudflare R2 (update files if the repository stays private) | Yes | 10 GB-month, 1M Class A and 10M Class B operations a month, free egress | $0.015/GB-month, $0.0185 from 2027-01-01 | https://developers.cloudflare.com/r2/pricing/ |

## 5. Services Sadim would use, with free limits

| Service | Use | Free limits | Cost later | Source |
| --- | --- | --- | --- | --- |
| Wasl gateway (`SaqrCorp/Wasl`) | Assistant answers, app tools | Wasl's guest and account daily allowances (`packages/core/src/account.ts` quotas) | Wasl's plans (`docs/BUSINESS_PLAN.md` in Wasl) | Wasl repository |
| Groq (Wasl's first backup models) | Model calls behind Wasl | Free plan, organization-wide: `openai/gpt-oss-120b` and `qwen/qwen3.8-27b` 30 RPM, 1,000 RPD, 8,000 TPM, 200,000 TPD | Developer plan; per-token prices not re-checked here (Wasl `docs/BUSINESS_PLAN.md`) | https://console.groq.com/docs/rate-limits |
| Workers AI | Wasl's last backup | 10,000 neurons/day | $0.011 per 1,000 neurons, Paid plan only | https://developers.cloudflare.com/workers-ai/platform/pricing/ |
| Blacksmith runners (CI) | Build Sadim | 3,000 free 2-vCPU minutes a month; 8 vCPU counts four times; cache 25 GB per repository per week | Linux 8 vCPU $0.016/min, Windows $0.008/min at 2 vCPU, macOS M4 $0.08/min | section 3.5 |
| Cloudflare Workers and static assets | Add-ons catalogue | Static asset requests "free and unlimited"; Workers 100,000 requests a day, 10 ms CPU each; KV 100,000 reads a day | Workers Paid | https://developers.cloudflare.com/workers/platform/pricing/ |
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
| Vertical tabs | have, opt-in from the tab menu ([research/chromium-browsers.md](research/chromium-browsers.md) [GC8]) | have, off by default [E2] | have [B1] | missing [S2] | have, off (`sidebar.verticalTabs`) | have, **on** (the owner's concept) `[CONFIRM]` |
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
| New tab with shortcuts | have [C12] | have [E15] | have, with ads [B8] | have, Start Page [S12] | have, Mozilla's default shortcuts from Remote Settings | have, Sadim's own shortcuts, no sponsored tiles, no weather |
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
| Spell check downloads the interface language's dictionary; none for Arabic on Linux | The English dictionary built in, as Firefox | Ship an Arabic dictionary in the build, with no download `[CONFIRM]`; its licence (Ayaspell) is UNVERIFIED | `spellchecker.dictionary`, `layout.spellcheckDefault`, international PR |
| Translate offers itself when the page language differs | Yes | On the device (Firefox Translations); no page text leaves the computer | `browser.translations.enable`, `browser.translations.automaticallyPopup`, `browser.translations.quickAction.enabled` true (#19) |
| "Never offer to translate" starts with the interface language | Yes | | `browser.translations.neverTranslateLanguages`, international PR |
| A translated page keeps the source's direction | No: test it | An Arabic result should read right to left; test Firefox Translations on both directions before M2 `[CONFIRM]` | `docs/research/usable-browser-checklist.md`, international PR |
| Frame mirrors; shortcuts stay left to right | Yes, as Firefox | Icons mirror only when they point a direction (`.agents/memory/saqr-icons.md`) | M2 Arabic work |
| Gregorian dates, Western digits, no Hijri anywhere | Yes, as the default | Hijri dates optional, off; moves from Languages to Regional | `sadim.dates.hijri` false (#19) |
| Western digits in Arabic | Yes, as the default | Arabic-Indic digits optional, off | `sadim.regional.arabicIndicDigits` `[CONFIRM]`, international PR |
| No regional section in Settings | No | One "Regional" («إقليمي») section holds every regional switch, all off | International PR |
| No prayer times or Ramadan mode | Yes, by default | Both optional, off | `sadim.regional.prayerTimes.enabled`, `sadim.regional.ramadan.enabled` `[CONFIRM]`, international PR |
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
- The licence of an Arabic dictionary (Ayaspell) for shipping in Sadim.
- Whether Mozilla's translation models cover Arabic in both directions.
- Whether Chrome has a Hijri option behind a flag; none in Settings.

Sources (all opened on 2026-12-11):

- [GG1] https://blog.google/products-and-platforms/products/search/country-code-top-level-domains/
- [GG2] https://support.google.com/websearch/answer/13511324 ; [GG3] https://support.google.com/websearch/answer/3333234
- [GG4] https://support.google.com/chrome/answer/15290248 ; [GG5] https://support.google.com/chrome/answer/12027911
- [GG6] https://support.google.com/websearch/answer/179386
- Chromium at tag 159.0.8154.58 (https://chromium.googlesource.com/chromium/src/ ) and its search engine data at the
  commit above, read for the paths and lines named in section 10.1.

