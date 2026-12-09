# Sadim: research

The reference teardown behind `docs/ARCHITECTURE.md`. Every claim about another product cites the page it was
read from; sources were checked on 2026-12-08 and 2026-12-09. **UNVERIFIED** marks anything not confirmed on an
official page. Prices are as shown on the vendor's page on that date. Re-check before relying on any of it: this
market changed several times in 2026.

Contents: 1. AI browsers. 2. What they agree on. 3. Engines. 4. Signing, distribution and updates. 5. Services Sadim
would use, with free limits.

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

- macOS, Windows and Chromebook Plus; sign-in required; not in Incognito; 18+; available in Egypt, Saudi Arabia,
  the UAE, Jordan, Morocco and others; the supported device languages do not include Arabic.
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
  prose contradicts the table on the Prompt API: treat web availability as UNVERIFIED. None of this is available
  inside a system WebView, so Sadim cannot rely on it.

## 2. What they agree on

| Pattern | Who does it | Sadim |
| --- | --- | --- |
| Assistant in a side panel reading the current page | All of them | Yes, but only after the user attaches the page |
| Other tabs only when asked (`@tab`, a chip) | Comet, Dia, Neon | Yes: an "All tabs" chip, titles and addresses only |
| Write actions shown before they run | Comet, Dia, Gemini, Edge | Yes: Wasl's app tools already require it |
| Password and payment fields hidden from the agent | Dia, Edge, Gemini | Yes, from v0.4 |
| Agent in a separate profile without your cookies | Brave | Yes, from v0.5 |
| A second model checks each action | Brave | Wasl's TWLM review (`router/review.ts`) already does this |
| Sensitive sites excluded or supervised | Edge, Gemini, Dia | Yes: banking, health, government ID sites |
| Agent features behind a paid plan | Comet, Dia, Neon, Gemini | Wasl's free allowance applies; no Sadim plan |

Every vendor read here says prompt injection is not solved (Google auto browse help, Microsoft Browse with Copilot,
Dia security page, OpenAI Atlas launch post, Brave AI browsing post). Sadim's plan assumes it is not.

## 3. Engines

Chrome moved from a four-week to a two-week major release starting with Chrome 153 on 2026-09-08, with weekly
security refreshes on stable (https://developer.chrome.com/blog/chrome-two-week-release ,
https://chromium.googlesource.com/chromium/src/+/main/docs/process/release_cycle.md). Firefox moved to two weeks
from Firefox 155 on 2026-09-01
(https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/).

| Option | Security updates | Extensions | Platforms | Work for one person | Sources |
| --- | --- | --- | --- | --- | --- |
| **Chromium fork** (Brave, Vivaldi, Dia) | You rebase and rebuild on a two-week cycle plus weekly respins | Chrome Web Store in practice (Brave, Vivaldi); the store's terms say "for use in connection with Google Chrome", fork permission UNVERIFIED | All, Android from a Linux host only | Highest. 100 GB disk, 16 GB+ RAM recommended; Windows docs call 20+ cores and 64 GB "not excessive"; full build time UNVERIFIED | https://chromium.googlesource.com/chromium/src/+/main/docs/linux/build_instructions.md , https://chromium.googlesource.com/chromium/src/+/main/docs/windows_build_instructions.md , https://chromium.googlesource.com/chromium/src/+/main/docs/android_build_instructions.md , https://ssl.gstatic.com/chrome/webstore/intl/en/gallery_tos.html , https://brave.com/learn/using-chrome-extensions-in-brave/ |
| **CEF** | CEF branches track even Chromium versions; builds arrive after Chromium's, by hand | Chrome extension API with Chrome-style windows only (Alloy extension API removed in M128) | Windows, macOS, Linux; no Android | High: C++ host, Chromium-sized binaries | https://chromiumembedded.github.io/cef/branches_and_building.html , https://github.com/chromiumembedded/cef/issues/3685 |
| **Electron** (Min) | Latest three majors supported, a major every 8 weeks; Electron 45 uses M156 (stable 2026-10-20) while Chrome stable reached M159 on 2026-12-08 | A subset of APIs, unpacked only, "does not support arbitrary Chrome extensions from the store" | Windows, macOS, Linux; no Android | Medium; but Electron's own guide says untrusted remote content "poses a severe security risk that Electron is not intended to handle"; `<webview>` not recommended, `WebContentsView` instead | https://www.electronjs.org/docs/latest/tutorial/electron-timelines , https://releases.electronjs.org/schedule , https://www.electronjs.org/docs/latest/api/extensions , https://www.electronjs.org/docs/latest/tutorial/security , https://www.electronjs.org/docs/latest/api/webview-tag |
| **Tauri v2, system WebView** | Patched by the OS vendor: WebView2 Evergreen updates itself; WKWebView with macOS; Android System WebView through the device; WebKitGTK by the distro | Windows only (WebView2 `browserExtensionsEnabled`, unpacked); none on macOS, Linux, Android in Tauri | Windows, macOS, Linux, Android, iOS | Lowest. Already used by Wasl desktop and twlm-playground. Multiple webviews in one window need the `unstable` feature | https://v2.tauri.app/blog/tauri-20/ , https://v2.tauri.app/reference/javascript/api/namespacewebview/ , https://v2.tauri.app/reference/webview-versions/ , https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution , https://v2.tauri.app/reference/config/ |
| **Gecko fork** (Floorp, Zen) | You rebase on a two-week cycle or follow ESR (ESR 153 until 2027-09-21) | WebExtensions; addons.mozilla.org for forks UNVERIFIED | Desktop; Android through GeckoView, which supports built-in WebExtensions | High, lighter builds than Chromium (8 GB+ RAM, 30 to 40 GB disk); must rebrand (Mozilla trademark policy) | https://whattrainisitnow.com/calendar/ , https://source.firefox.dev/docs/setup/linux_build.html , https://source.firefox.dev/docs/mobile/android/geckoview/ , https://source.firefox.dev/docs/mobile/android/geckoview/consumer/web-extensions.html , https://www.mozilla.org/en-US/foundation/trademarks/distribution-policy/ |

How reference browsers are built: Brave is Chromium plus brave-core (https://github.com/brave/brave-core); Vivaldi is
Chromium with an HTML/CSS/JS interface (https://help.vivaldi.com/desktop/privacy/is-vivaldi-open-source/); Min is
Electron 45.3.2 (https://github.com/minbrowser/min/blob/master/package.json); Floorp and Zen are Firefox derivatives
(https://github.com/Floorp-Projects/Floorp , https://github.com/zen-browser/desktop); Ladybird is a new engine, alpha
on macOS and Linux since 2026-11-23 (https://ladybird.org/posts/alpha/).

Apple's `WKWebExtension` exists from macOS 15.4 and iOS 18.4 (https://developer.apple.com/documentation/webkit/wkwebextension)
but Tauri does not expose it; using it would need a native plugin.

The recommendation and its reasons are in `docs/ARCHITECTURE.md`, "Engine".

## 4. Signing, distribution and updates

| Item | Free? | Free limits or condition | Cost later | Source |
| --- | --- | --- | --- | --- |
| Apple Developer Program (macOS signing and notarization) | No | Unsigned builds run after a Gatekeeper warning (the playground ships this way today) | 99 USD per membership year | https://developer.apple.com/programs/enroll/ |
| Azure Artifact Signing (formerly Trusted Signing) | No, and not available in Egypt | Organizations in the USA, Canada, EU, UK; individuals in the USA and Canada only | $9.99/month Basic | https://azure.microsoft.com/en-us/pricing/details/artifact-signing/ , https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options |
| OV certificate | No | Key on hardware since June 2023 | "Typically $150 to 300/year"; EV "$400+/year" and no longer bypasses SmartScreen | same Microsoft page |
| SignPath Foundation | Yes | OSI licence, no commercial dual licensing, no proprietary components, maintained and already released | Free | https://signpath.org/terms.html |
| Certum Open Source Code Signing | No | Non-commercial condition UNVERIFIED | €69.00 with card and reader, or $29.00 activation | https://shop.certum.eu/open-source-code-signing.html , https://certum.store/open-source-code-signing-code.html |
| SmartScreen | n/a | Unsigned files start with no reputation on every version; Store apps never warn | n/a | https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation |
| AppImage signing | Optional | | Free | https://docs.appimage.org/packaging-guide/optional/signatures.html |
| Flathub | Fee UNVERIFIED | Rejects "simple web wrapper applications"; a browser must show significant function | UNVERIFIED | https://docs.flathub.org/docs/for-app-authors/requirements |
| Google Play | No | | US$25 once | https://support.google.com/googleplay/android-developer/answer/6112435 |
| Android developer verification | Partly | From 2026-09-30 in Brazil, Indonesia, Singapore, Thailand; global in 2027; a free limited account reaches 50 devices; ADB unchanged | $25 full account | https://developer.android.com/developer-verification , https://support.google.com/android-developer-console/answer/16561738 |
| F-Droid | Yes | Free software only, built from public source | Free | https://f-droid.org/en/docs/Inclusion_Policy/ |
| Tauri updater | Yes | Signature required and cannot be disabled; losing the key strands installs | Free | https://v2.tauri.app/plugin/updater/ |
| GitHub Releases | Yes | 1,000 files per release, each under 2 GiB, no bandwidth limit; a private repository's releases are not public | Free | https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases |
| Cloudflare R2 (update files if the repository stays private) | Yes | 10 GB-month, 1M Class A and 10M Class B operations a month, free egress | $0.015/GB-month, $0.0185 from 2027-01-01 | https://developers.cloudflare.com/r2/pricing/ |

## 5. Services Sadim would use, with free limits

| Service | Use | Free limits | Cost later | Source |
| --- | --- | --- | --- | --- |
| Wasl gateway (`SaqrCorp/Wasl`) | Assistant answers, app tools | Wasl's guest and account daily allowances (`packages/core/src/account.ts` quotas) | Wasl's plans (`docs/BUSINESS_PLAN.md` in Wasl) | Wasl repository |
| Groq (Wasl's first backup models) | Model calls behind Wasl | Free plan, organization-wide: `openai/gpt-oss-120b` and `qwen/qwen3.8-27b` 30 RPM, 1,000 RPD, 8,000 TPM, 200,000 TPD | Developer plan; per-token prices not re-checked here (Wasl `docs/BUSINESS_PLAN.md`) | https://console.groq.com/docs/rate-limits |
| Workers AI | Wasl's last backup | 10,000 neurons/day | $0.011 per 1,000 neurons, Paid plan only | https://developers.cloudflare.com/workers-ai/platform/pricing/ |
| Blacksmith runners (CI) | Build and test | 3,000 free minutes a month | Ubuntu x64 $0.004/min, Windows $0.008/min, macOS M4 $0.08/min | https://www.blacksmith.sh/pricing |
| Nour (`SaqrCorp/NourSearch`) | Default search | Nour's own Cloudflare free plan | See Nour's `docs/ROADMAP.md` | NourSearch repository |
