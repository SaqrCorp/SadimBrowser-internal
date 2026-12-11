# Sadim: the Chromium browsers (Chrome, Edge, Brave, Opera, Vivaldi)

Date: 2026-12-10. Research only; nothing here is a decision. It extends `docs/RESEARCH.md`: section 1 already covers
Gemini in Chrome and auto browse, Edge Copilot Mode and its safeguards, Brave Leo and AI browsing, and Chrome's
built-in AI; section 9 already has the feature matrix for Chrome, Edge and Brave. Those facts are not repeated here.
Read it beside `docs/DESIGN.md` (Sadim's interface rules) and `docs/ARCHITECTURE.md` sections 5, 8 and 12.

How it was done:

- Every sourced claim carries a tag like [CR3] that points to the sources list at the end. Every page in that list
  was opened on 2026-12-10. **UNVERIFIED** marks anything not confirmed on an opened page.
- Claims tagged [S] were seen in our own screenshots, taken on 2026-12-10 on Linux (x86-64) in a virtual display
  with no window manager, so windows have no title bars. Each browser ran from its official `.deb`, unpacked without
  root, with a fresh profile, `--window-size=1366,820` and `--disable-gpu`. Chrome ran with its sandbox on. Arabic
  runs used `--lang=ar` and `LANGUAGE=ar`. Claims tagged [PK] come from reading the unpacked packages.
- Versions run: Chrome 159.0.8154.58, Edge 158.0.4370.61, Brave 1.101.63 (Chromium 159), Vivaldi 8.3.4191.52,
  Opera 142.0.6098.32.
- What Linux shows can differ from Windows and macOS. Where only the Linux build was seen, the text says so.
- The Brave help center (support.brave.app) answered every request with a bot check (HTTP 403), so Brave's own blog,
  site and GitHub wiki were used instead. Material Design 3 pages (m3.material.io) are drawn by script and returned
  no text; Material 3 details below are therefore UNVERIFIED.

Contents: 1. Chrome. 2. Edge. 3. Brave. 4. Opera. 5. Vivaldi. 6. Arabic and right to left across the five.
7. What Sadim takes, adapts and leaves out. 8. Corrections for `docs/RESEARCH.md`. 9. Sources.

## 1. Google Chrome

### 1.1 Architecture, install, update, first run

- **Process model.** Chromium puts documents from different sites in different renderer processes. On desktop
  (Windows, Mac, Linux, ChromeOS) it uses full Site Isolation: each renderer process is locked to one site, and the
  browser process checks what a renderer asks for, so a compromised renderer cannot ask for another site's data
  [CR1]. Pages like `chrome://settings` are WebUI: highly privileged, isolated from web pages, and web pages may not
  navigate to them [CR1]. Renderers run as sandbox target processes with almost no rights of their own; the browser
  hands them the handles they need [CR2].
- **The updater.** Chromium Updater is "an open-source drop-in replacement for Google Update/Omaha" that third
  parties can customise for their own software [CR4]. It can be installed per user or for the whole machine, and the
  two can run side by side [CR3]. An online installer is three parts: a tag (unsigned data naming the app), a small
  metainstaller, and the updater. On Windows the tag sits inside one of the metainstaller's certificates; a per-user
  installer run at high integrity relaunches itself at medium integrity [CR3] [CR4]. On Windows it takes over the old
  Omaha files and registry entries so old installers still work [CR3].
- **How often it checks.** The functional spec gives a base period of 4.5 hours, rounded up to the hour because
  periodic tasks run hourly, with 10% of checks using 120% of the period so machines do not check in step [CR3]. The
  design document says five hours [CR4]. Both say policy can change it.
- **What the user sees.** Updates normally apply when Chrome is closed and reopened; a pending update shows a
  Relaunch button, with "Not now" to wait. Chrome reopens tabs and windows after the restart, but not Incognito
  windows [GC2]. On Linux, Chrome is updated by the package manager [GC2]. Installing needs the administrator
  password on Mac and Linux, and there is an offline installer for Windows [GC1].
- **The Linux package.** The `.deb` ships a cron script that adds Google's apt repository
  (`dl.google.com/linux/chrome/deb`) so later versions arrive through `apt` [PK].
- **First run on Linux.** Without `--no-first-run`, Chrome 159 opened a modal "Google Chrome and ChromeOS Additional
  Terms of Service" dialog with Cancel and Accept before any window [S]. The first run on Windows and macOS (sign-in,
  default browser, import) was not seen: UNVERIFIED.

[Chrome's first run on Linux: a terms dialog with Cancel and Accept before the browser window.](../GALLERY.md) (`docs/research/img/chrome-firstrun-en-2026-12-10.png`)

### 1.2 Security and privacy defaults

- Safe Browsing Standard protection is on by default and warns about known dangerous sites, downloads and extensions;
  it sends full URLs and bits of page content to Google only when a site does something suspicious. Enhanced
  protection is a choice [GC3].
- Secure connections and secure DNS defaults are in `docs/RESEARCH.md` section 9 ([C5] there).
- The settings side navigation has an "AI innovations" section and a "Privacy and security" section [S].

### 1.3 Visual design

- **The 2023 refresh.** Google's 15th-birthday post says the desktop browser got a new look "based on our Material
  You design language": icons redrawn "with a focus on legibility", new colour palettes that match tabs and toolbar,
  and colours that tell profiles apart; the three-dot menu was rebuilt [GC7]. The Material 3 type scale, shape scale
  and motion tokens behind it: UNVERIFIED (m3.material.io returned no text).
- **What it looks like now** [S]: a tinted tab strip, white toolbar, a pill-shaped address bar that takes a blue
  outline on focus, an "AI Mode" chip inside the address bar, round icon buttons, and a pill "Sign in to Chrome?"
  button. The new tab is white with the Google logo, a raised pill search box with voice and Lens buttons, two
  round shortcut tiles ("Web Store", "Add shortcut"), and a "Customize Chrome" pill in the bottom corner. Settings is a
  side navigation with an icon per row, a centred search pill, and white cards with hairline rows.
- **Vertical tabs.** Turning them on puts a full-height tab column at the inline start; the toolbar moves beside it,
  so the column runs from the top of the window to the bottom [S].

[Chrome with vertical tabs: a full-height tab column on the left, the toolbar beside it.](../GALLERY.md) (`docs/research/img/chrome-verticaltabs-en-2026-12-10.png`)

### 1.4 UX

- **Vertical tabs**: right-click a tab and choose "Show Tabs Vertically"; Google says it helps read full titles and
  manage groups "even when your tab count hits double digits" [GC8]. The same post added a full-page reading mode
  ("Open in reading mode") [GC8]. In Chrome 159 the item sits in the tab's context menu as "Show tabs vertically" [S].
- **New tab**: a search box, shortcuts and a Customize button; nothing else on a fresh Linux profile [S].
- **Assistant**: Gemini in Chrome opens in the side panel; Alt+G opens or closes it on Windows and Ctrl+G on Mac,
  Alt+Shift+G switches between the tab and Gemini, and the shortcuts can be changed [GC5]. Where it is offered and
  its sign-in rules are in `docs/RESEARCH.md` section 1. No Gemini button appeared on the Linux build [S].
- **Settings**: a search field at the top and categories in a side list [S].
- **Errors and offline**: "Aw, Snap!" marks a loading or connection problem [GC9]. The offline page shows the
  dinosaur, the line "Press space to play", a short "Try:" list (check cables, modem and router; reconnect to Wi-Fi)
  and the error code `ERR_INTERNET_DISCONNECTED`; `chrome://network-error/-106` shows it on demand [S].
- **Keyboard**: Ctrl+L, Alt+D or F6 jump to the address bar; F6 cycles through tabs and other areas; F7 turns on
  caret browsing; Ctrl+Tab moves between tabs [GC4].

[Chrome's offline page in Arabic: mirrored, with the error code left in Latin letters.](../GALLERY.md) (`docs/research/img/chrome-offline-ar-2026-12-10.png`)

### 1.5 Arabic and right to left

- On Mac and Linux, Chrome follows the system language [GC6]. With Arabic, the whole frame mirrors [S]: tabs start at
  the right, back and forward sit at the right with their arrows flipped, the menu and profile button move left, the
  settings list moves to the right edge, and card rows mirror their chevrons. The address itself (`chrome://settings`)
  stays left to right [S].
- Chromium's rule for icons is written down: flip direction-sensitive images (the back button, the resize grip) and
  never flip logos, trademarks or favicons [CR5]. `--force-ui-direction=rtl` (and `chrome://flags/#force-ui-direction`)
  puts the whole frame in right-to-left mode without changing the language, for testing [CR6].
- The package carries `ar.pak` plus `ar_FEMININE.pak`, `ar_MASCULINE.pak` and `ar_NEUTER.pak` [PK]. What chooses
  between the gendered files: UNVERIFIED.
- Arabic UI font: Chrome draws its frame with the system font. On this Linux machine the default sans-serif is Inter,
  which has no Arabic, so Arabic came from a fallback font [S]. Which font Chrome uses for Arabic on Windows:
  UNVERIFIED (Windows' own guidance names Segoe UI as the interface font for Arabic [DS3]).

[Chrome's new tab in Arabic: the frame and the page mirror; the logo does not.](../GALLERY.md) (`docs/research/img/chrome-newtab-ar-2026-12-10.png`)

[Chrome settings in Arabic: the category list moves to the right edge.](../GALLERY.md) (`docs/research/img/chrome-settings-ar-2026-12-10.png`)

## 2. Microsoft Edge

### 2.1 Architecture, install, update, first run

- Edge is Chromium-based, so the process model in 1.1 applies; Microsoft's own changes to it: UNVERIFIED.
- **Updater.** "Microsoft Edge Update" installs and updates Edge and the WebView2 Runtime on Windows; its policies
  live under `HKLM\SOFTWARE\Policies\Microsoft\EdgeUpdate`. Policies allow machine-wide or per-user installs, an
  update check period (`AutoUpdateCheckPeriodMinutes`), daily quiet hours, and manual-only or silent-only updates
  [ED6]. The default check period: UNVERIFIED.
- **Linux.** Supported on 64-bit Ubuntu 18.04+, Debian 10+, openSUSE 15.5+ and Fedora 39+ [ED8]. The `.deb` ships a
  cron script that adds `packages.microsoft.com/repos/edge` [PK].
- **Release pace.** 158.0.4370.33 shipped on 2026-11-19, then point updates on 11-25 and 12-03 (the build we ran)
  [ED7].
- **First run.** One centred card on a blurred blue background: the Edge logo, "Welcome to Microsoft Edge", one line
  of copy, a checkbox to send optional diagnostic data "about how you use the browser, websites you visit, and crash
  reports", already ticked, and one button, "Accept and get started" [S]. Administrators can hide it with
  `HideFirstRunExperience`; it is then skipped and a Windows account of Azure AD or Microsoft type is still signed in
  automatically [ED11]. Optional diagnostic data includes feature usage, performance and websites visited [ED12].

[Edge's first run: one card, with optional diagnostic data ticked by default.](../GALLERY.md) (`docs/research/img/edge-firstrun-en-2026-12-10.png`)

### 2.2 Security and privacy defaults

- Tracking prevention has three levels: Basic, Balanced ("Recommended") and Strict, with Strict warning that some
  sites may break [ED9].
- Copilot may use the current page, its title, open tabs and browser history as "browsing context"; the user can turn
  off context clues in the Edge menu under Copilot and AI [ED4]. Whether context clues are on by default: UNVERIFIED.
- Edge 156 added "Protected Sessions (Preview)" for Copilot in Edge for Business, which block actions that move a
  response out of the session [ED7].

### 2.3 Visual design

- **Fluent 2.** Segoe UI is Fluent's primary typeface; Windows uses Segoe UI Variable; other platforms fall back to
  their system fonts [DS1]. The web type ramp's Body 1 is 14 px on a 20 px line, Caption 1 is 12/16, Subtitle 1 is
  20/26 [DS1]. Spacing is a ramp on a 4 px base unit, and space, not lines, should group things [DS2].
- **What it looks like** [S]: a light grey frame, a white pill address bar with a dark focus outline, a "Chat"
  (Copilot) button at the inline end of the toolbar, and a favourites bar under it. The new tab is a white search pill,
  six round site tiles and "Add shortcut", a "New look" switch, a greeting ("Good evening"), stock and weather chips, and a feed of
  large photo cards, some marked "Sponsored". Settings has a "Most searched" row of chips (Passwords, Manage cookies,
  Hardware Acceleration, Favorites) above the content, and a "Copilot and AI" category.

[Edge settings: a search field, a "Most searched" row of chips and a category list.](../GALLERY.md) (`docs/research/img/edge-settings-en-2026-12-10.png`)

### 2.4 UX

- **Vertical tabs.** Edge moves tabs "to a side pane"; switch with the tab actions button at the top left or with
  Ctrl+Shift+, (comma) [ED1]. Edge's page says Windows and macOS [ED1], but the shortcut worked in the Linux build
  [S]. Administrators can remove the option; by default tabs stay on top and the user may turn on vertical tabs [ED2].
  Unlike Chrome, Edge keeps the toolbar full width across the top and puts the tab pane under it; the pane has a
  collapse pin, a tab search (Ctrl+Shift+A) and "New tab Ctrl+T" at the end of the list [S].
- **Sidebar.** "The Sidebar is a launcher bar located on the right side of Microsoft Edge"; policy can force it on or
  off [ED3]. Users manage Copilot under Settings, Appearance, Copilot and Sidebar [ED5]. Blocking Copilot Chat in the
  sidebar through policy also blocks every sidebar app [ED5].
- **Copilot panel.** Summarises pages, videos and PDFs, answers about the page, and takes voice through Copilot Vision
  [ED4]. On Linux, in Arabic, the panel opened at the inline end and asked for a sign-in, one sentence and one Sign in
  button (in our translation: "Sign-in is required to access Copilot in Edge") [S].
- **Keyboard** [ED10]: F6 and Shift+F6 move between panes, Ctrl+F6 goes to the page, F7 toggles caret browsing, F9
  opens Immersive Reader, Ctrl+Shift+E opens search in the sidebar, Alt+Shift+T focuses the first toolbar item. The
  Copilot shortcut is not on Microsoft's list: UNVERIFIED. The same list still names Ctrl+Shift+Y for Collections,
  which Edge 153 removed (`docs/RESEARCH.md` section 9), so the page is partly out of date.

[Edge with vertical tabs: the toolbar stays across the top, the tab pane sits under it.](../GALLERY.md) (`docs/research/img/edge-verticaltabs-en-2026-12-10.png`)

### 2.5 Arabic and right to left

- The frame mirrors fully: back and reload at the right, the Chat button at the left, the vertical tab pane on the
  right, and the Copilot pane on the left [S]. Settings mirror, with the category list on the right [S].
- The new tab page's content did not follow: in the Arabic frame the greeting, search placeholder and feed stayed in
  English on our machine [S]. Why (region, account or feed language): UNVERIFIED.
- Arabic UI font on Windows: UNVERIFIED; Windows guidance names Segoe UI for Arabic [DS3].

[Edge in Arabic: vertical tabs on the right, the Copilot sign-in pane on the left.](../GALLERY.md) (`docs/research/img/edge-copilot-ar-2026-12-10.png`)

## 3. Brave

### 3.1 Architecture, install, update, first run

- Chromium-based; the process model in 1.1 applies.
- **Windows updater.** Omaha 3, called "Brave Update", runs as a separate program so updates arrive while Brave is
  closed, one updater serves Release, Beta and Nightly, a broken browser build cannot stop future updates, and it
  runs with administrator rights so a non-admin user can still update a system-wide install. Brave planned to move to
  Omaha 4 [BR5].
- **Linux.** Install through Brave's apt repository and signed keyring with `sudo` [BR6]. The `.deb` also carries a
  cron script whose repository line still names Google's Chrome repository, an unchanged Chromium template [PK].
  Whether it is installed and run: UNVERIFIED. For Sadim this is a lesson: upstream names hide in packaging files.
- **Release pace.** 1.101.63 on 2026-12-09, 1.100.62 on 12-02, 1.100.59 on 11-24 [BR7].
- **First run.** The first tab is `brave://welcome`: a lion logo, "Privacy. By Default.", one line, a "Set Brave as
  default browser" button and a "Skip" link, on a purple illustrated background [S].

[Brave's first run: "Set Brave as default browser" and "Skip".](../GALLERY.md) (`docs/research/img/brave-firstrun-en-2026-12-10.png`)

### 3.2 Security and privacy defaults

- Shields are on for every site by default: third-party ad and tracker blocking (Standard or Aggressive), third-party
  cookies and storage blocked, fingerprints randomised per site and per restart [BR4].
- Leo needs no account, does not keep chats or train on them, and does not collect identifiers such as the IP
  address; it sends the latest prompt, the conversation and, when needed, the page; history can be kept on the device
  [BR3].
- Product analytics (P3A) send answers to fixed questions, including "What was the last screen that you viewed
  during the browser onboarding process?" [BR8]. A fresh profile showed an infobar, "Brave uses privacy-preserving
  product analytics to estimate the overall usage of certain features", with "Got it" and "Disable", so it is on
  until the user disables it [S].
- 1.101.63 (2026-12-09) fixed a Leo bug where shared conversations could include content from attached tabs that
  had not been sent yet [BR7]. Attached context is where an assistant leaks; Sadim's tests should cover sharing too.

### 3.3 Visual design

- **What it looks like** [S]: a grey tab strip, a pill address bar with the Shields lion and the Rewards triangle
  inside it, and a narrow icon sidebar at the inline end, shown by default, with Leo first, then other panels and a
  "+" to add more. The new tab is a full-bleed photograph with a credit, a white "Ask anything, find anything..." box,
  and three dark translucent cards: Stats (trackers and ads blocked, bandwidth saved, time saved), News (off, with a
  button to turn it on) and Rewards.
- **Vertical tabs** (since 1.52): right-click a tab and choose "use vertical tabs"; tabs go to the left side and
  scroll; a button collapses the panel; "Navigation and shortcut keys remain the same" [BR1].

[Brave's new tab: the sidebar on the right, the analytics notice, and the Stats, News and Rewards cards.](../GALLERY.md) (`docs/research/img/brave-newtab-en-2026-12-10.png`)

### 3.4 UX

- **Sidebar** (since 1.37): quick access to sites, the reading list and bookmarks from one panel [BR2]. A setting in
  `brave://settings/appearance` puts it on the left or right [BR9]. The keyboard shortcut for the sidebar:
  UNVERIFIED (the help center was unreachable).
- **Leo panel.** Clicking Leo in the sidebar (Arabic run) opened the panel beside it with an introduction (in our
  translation: "Meet Leo AI", "Leo does not keep or share chats or use them to train the model. No account or sign-in
  needed"), and the composer
  already had the current page attached as a chip with its title, address and a remove (x) button; the placeholder
  reads "Ask a question about this page content"; a model menu shows "Automatic"; there is a button to expand to a
  full page [S]. Leo can use local or remote models the user brings [BR3].
- **Settings**: a search field over a side list that starts with "Get started", then Appearance, Content, Shields,
  Privacy and security, Web3, Leo, Sync [S]. On startup defaults to "Continue where you left off" [S].

### 3.5 Arabic and right to left

- The frame mirrors fully, and the sidebar moves to the left [S]. The new tab's cards, the analytics infobar and the
  Leo introduction are in Arabic [S]. The model name "Automatic" and the attached page's percent-encoded address stay
  in Latin [S].

[Brave in Arabic: the sidebar on the left, Leo's panel with the current page already attached.](../GALLERY.md) (`docs/research/img/brave-leo-ar-2026-12-10.png`)

## 4. Opera

### 4.1 Architecture, install, update, first run

- Chromium-based. Opera One (2023) added a "Multithreaded Compositor" for the browser's own interface, which Opera
  says it was first among the major Chromium browsers to ship [OP1]. What it changes for the user: UNVERIFIED.
- **Updates.** "Your Opera browser will automatically update when a new version is available", with status under
  Update & Recovery [OP7]. The Linux package carries an `opera_autoupdate` program and a post-install script that
  manages an apt source and keyring [PK]; the stable channel is published at `deb.opera.com` [OP10].
- **First run.** The first tab is a page on opera.com, "We love that you're here! Just a quick question. How did you
  discover Opera?", with nine choices and "All set" [S]. A "Help improve Opera by sending feature usage information"
  infobar with "Yes, I want to help" and "No, thanks" shows on every page until answered [S].

[Opera's first run: a survey about how the user found Opera.](../GALLERY.md) (`docs/research/img/opera-firstrun-en-2026-12-10.png`)

### 4.2 Security and privacy defaults

- The ad blocker must be turned on in settings; when on, a badge shows in the address bar and a popup turns it off
  per site and toggles the tracker blocker [OP6].
- Opera AI is "accountless and free" [OP4]. Once activated it "has automatic access to the context of the web page"
  [OP3]; the panel showed "Allow access to page content" switched on and a context chip with the page title [S].

### 4.3 Visual design

- **Modular design and Tab Islands** (Opera One, 2023): related tabs gather into islands automatically "within the
  same browsing context"; islands collapse, expand and move [OP1]. Since late 2025 islands take a name and a handle
  colour [OP2].
- **What it looks like** [S]: a framed window with a light surface around the page, a narrow icon sidebar on the
  left (home, bookmarks, then Messenger, WhatsApp and a music player, then heart, history and a "..." for setup), a
  grey address field, and an "AI" button at the right end of the toolbar. Speed Dial is a large pill search box over a
  wavy wallpaper with one "Add a site" tile. Settings open on Appearance, with theme cards and wallpapers.

### 4.4 UX

- **Sidebar**: workspaces, messengers, Speed Dial, Flow, bookmarks, news, tabs, history, extensions, downloads; pin or
  unpin it from Easy setup; the "..." at its bottom opens Sidebar setup [OP5]. A sidebar shortcut: UNVERIFIED.
- **Assistant.** Opera One AI, based on Opera Neon's chat agent, replaced Aria from late 2025 [OP3] [OP4]. It can read
  the current tab or every tab in a Tab Island [OP3]. Opera moved the chat to the right of the screen "in line with
  what we've established in Opera Neon", opened from an "Ask AI" button at the top right [OP3]. In the build we ran
  the panel shows "Allow access to page content", two suggested prompts, the context chip, "Ask anything", voice and
  "+" buttons, and the line "AI responses can be inaccurate or misleading. Learn more" [S]. In 2024 Aria gained a way
  to move a conversation from the sidebar into a browser tab and sit beside the page in split screen [OP9]; whether
  Opera AI keeps that: UNVERIFIED.
- **Settings**: a search field at the top right and a category list that includes Opera AI, VPN and Early Bird [S].

[Opera AI: the panel on the right, page access on by default, a context chip in the composer.](../GALLERY.md) (`docs/research/img/opera-ai-en-2026-12-10.png`)

### 4.5 Arabic and right to left

- Opera has no Arabic interface. The Linux package holds 43 interface languages and none is right to left (no
  Arabic, Hebrew or Persian) [PK]. With `--lang=ar` and an Arabic system language it stayed in English, left to right
  [S]. An Opera forum moderator says the same: "Arabic language is not available for the user interface" [OP8].

[Opera asked for Arabic: the interface stays English and left to right.](../GALLERY.md) (`docs/research/img/opera-settings-ar-2026-12-10.png`)

## 5. Vivaldi

### 5.1 Architecture, install, update, first run

- Chromium-based. Its own interface is built with web technology (HTML, JavaScript, React): UNVERIFIED from
  Vivaldi's own pages (secondary sources only).
- **Updates.** On Windows and macOS, with automatic updates on, the update downloads in the background and installs
  on the next restart; an install for all users instead shows a notification and a Windows UAC prompt. On Linux,
  "Vivaldi on Linux gets updated automatically with the rest of the OS components" [VI5]. The `.deb` carries a cron
  script for `repo.vivaldi.com` [PK].
- **First run.** A full-window card, "Let's get you set up!", with two switches, both off: "Set up Vivaldi for keyboard
  use and assistive technology" and "Share crash reports to help us improve product quality" (with a note that crash
  reports may hold the last visited page), a "Let's Go" button, and ten step dots down the side [S].

[Vivaldi's first run: the first question is about keyboard use and assistive technology.](../GALLERY.md) (`docs/research/img/vivaldi-firstrun-en-2026-12-10.png`)

### 5.2 Security and privacy defaults

- Each install profile gets a unique ID; every 24 hours Vivaldi sends it with the version, CPU architecture, screen
  resolution and time since the last message to servers in Iceland, and drops the last part of the IP address [VI7].
  Crash logs are sent only when the user turns them on [VI7], and the first-run switch is off [S].
- No assistant: "We will not use an LLM to add a chatbot, a summarization solution or a suggestion engine to fill up
  forms for you until more rigorous ways to do those things are available" [VI6].

### 5.3 Visual design

- **What it looks like** [S]: dense and configurable. A tab strip with a red active tab and a "Workspaces" menu, a
  panel bar of icons at the left edge, a status bar along the bottom with page tools, a zoom slider and a clock. The
  Start Page has its own tabs (Home, Shopping, Travel), a search box for Startpage, partner tiles (Booking.com,
  Walmart and Vivaldi's own), and widgets (weather from MET Norway, a 30-day privacy report). Settings is a dense
  multi-column form under a side list that includes Mail, Calendar and Feeds, with a "Love Vivaldi? Donate!" banner.

### 5.4 UX

- **Tabs anywhere.** The tab bar can sit on any side: top, bottom, left or right; on the sides it can be wide enough
  for titles or narrow enough for favicons only [VI2].
- **Tab Stacks**: drag one tab onto another, then name the stack and pick a colour; the drop delay is a setting [VI1].
  Stacks also show in the Windows and Tabs panel [VI1].
- **Panels**: Web Panels keep sites beside the page; F4 opens the panel area [VI3]. Opening "Windows Panel" from Quick
  Commands showed a tree of the window's tabs with search, sorting, Synced Tabs and Closed Tabs [S].
- **Quick Commands**: F2 opens one box that searches the web, open tabs and history and runs commands [VI4].

[Vivaldi's Windows and Tabs panel, opened from Quick Commands (F2).](../GALLERY.md) (`docs/research/img/vivaldi-panel-en-2026-12-10.png`)

### 5.5 Arabic and right to left

- Vivaldi does not mirror its own interface in Arabic. The package has Chromium's `ar.pak` [PK], so Chromium's strings
  (the tab title "صفحة البدء", some settings labels) appear in Arabic, but the panel bar stays on the left, tabs run
  left to right, and most of Vivaldi's own labels stay English [S]. Dates and the clock switch to Arabic-Indic digits
  [S]. A Vivaldi forum reply (author's role UNVERIFIED) put the Arabic translation of Vivaldi's own strings under 20%
  and said volunteers do the translation [VI8].

[Vivaldi asked for Arabic: some labels translate, the layout does not mirror.](../GALLERY.md) (`docs/research/img/vivaldi-settings-ar-2026-12-10.png`)

## 6. Arabic and right to left across the five

| | Chrome 159 | Edge 158 | Brave 1.101 | Opera 142 | Vivaldi 8.3 |
| --- | --- | --- | --- | --- | --- |
| Arabic interface | yes [S] | yes [S] | yes [S] | no: no right-to-left language in the package [PK] [OP8] | partial: Chromium strings yes, Vivaldi's own mostly English [S] [VI8] |
| Frame mirrors | yes | yes | yes | no | no |
| Back and forward arrows | at the right, flipped [S] [CR5] | at the right, flipped [S] | at the right, flipped [S] | not applicable | not mirrored |
| Vertical tabs in Arabic | not captured in Arabic | pane on the right [S] | not captured (left side in English [BR1]) | not checked | not tested; the panel bar stays on the left [S] |
| Assistant panel in Arabic | Gemini not on Linux | Copilot on the left [S] | sidebar and Leo on the left [S] | not applicable | none [VI6] |
| Settings list | right edge [S] | right edge [S] | right edge [S] | not applicable | stays left [S] |
| Addresses | left to right [S] | left to right [S] | left to right [S] | | |
| Digits | not visible | not visible | Western in the Stats card [S] | | Arabic-Indic in date and clock [S] |
| Page content | Arabic | feed stayed English [S] | Arabic | | |

What they share:

- The three that mirror do it the same way: inline start and end swap; logos, favicons and the address do not flip;
  arrows that mean back or forward do [S] [CR5]. This is Chromium's own mirroring, so a Chromium fork gets it nearly
  free, and a fork that builds its own frame (Vivaldi) loses it.
- Panels follow reading direction: the side panel or assistant sits at the inline end (Edge's sidebar is "on the right
  side" in English [ED3] and on the left in Arabic [S]); tabs sit at the inline start (Edge's vertical pane is on the
  right in Arabic [S]).
- No Arabic interface font ships with any of them. The Chrome, Edge, Brave and Vivaldi Linux packages hold no font
  files at all; Opera's holds eight with hashed names for its own pages, and Opera has no Arabic interface [PK]. Fonts
  built into the binaries: UNVERIFIED. On Linux the Arabic frame text came from whatever fontconfig fell back to [S].
  Windows' guidance is Segoe UI for Arabic [DS3]. Sadim's choice of IBM Plex Sans Arabic packaged
  with the theme (`docs/DESIGN.md`, Frame) is therefore a real difference, and it must be tested at the 13 px step.
- Mixed text is where they slip: English model names, page titles and percent-encoded addresses sit inside Arabic rows
  without visible isolation (Brave's Leo chip, Edge's feed) [S].
- Chromium ships gendered Arabic string files (`ar_FEMININE`, `ar_MASCULINE`, `ar_NEUTER`) [PK]. How they are chosen:
  UNVERIFIED. Wasl already asks how a user wants to be addressed in Arabic; Sadim's own strings should follow the same
  choice where Firefox's Fluent files allow it `[CONFIRM]`.

## 7. What Sadim takes, adapts and leaves out

Sadim's style is its own: one accent (Signal Gold `#DAA842` for indicators and fills, `#8A6420` for gold text), Deep
Ink `#14171D`, Warm White, Slate `#535B68`, IBM Plex Sans Arabic for Arabic, surfaces by tone, no gradients
(`SAQR_AGENT_INSTRUCTIONS.md` 2.1, `docs/DESIGN.md`). Nothing below copies another browser's look; it takes behaviour
that was seen to work and leaves out what conflicts with Sadim's rules.

### 7.1 Vertical tabs

- **Take**: one documented toggle in two places, a context menu item and a shortcut (Chrome's "Show tabs vertically"
  [GC8], Edge's Ctrl+Shift+, [ED1]). A collapse to favicons (Brave [BR1], Vivaldi [VI2]). New tab at the end of the
  list with its shortcut shown (Edge [S]).
- **Adapt**: Sadim's tabs live in Firefox's sidebar at the inline start (`docs/DESIGN.md`, Frame). Edge's layout fits
  that better than Chrome's: the toolbar stays one full-width row, the tab pane sits under it [S]. In Arabic the pane
  goes to the right, as Edge does [S]. The active tab takes the page surface with a gold indicator at the inline
  start, not Chrome's tinted column or Brave's grey. Which shortcut toggles Firefox's vertical tabs and whether
  Ctrl+Shift+, is free in Firefox: `[CONFIRM]`.
- **Leave out**: tabs on all four sides (Vivaldi [VI2]): each position doubles the right-to-left test work. Automatic
  grouping by browsing context (Opera's Tab Islands [OP1]) until users ask for it.

### 7.2 Sidebar and the Wasl panel

- **Take**: the assistant at the inline end (Edge, Opera, Brave in Arabic [S] [OP3]); this already matches
  `docs/DESIGN.md` (Wasl panel). A visible page chip with the title and a remove button (Brave's Leo [S]). A short
  line under the composer that answers can be wrong (Opera [S]). A sign-in pane that is one sentence and one button
  (Edge [S]). A way to open the chat as a full tab (Brave's expand button [S]).
- **Adapt**: Brave attaches the current page when the panel opens, and Opera has page access switched on [S]. Sadim's
  rule is the opposite: no chip, no page context, and "Attach this page" («أرفق هذه الصفحة») is a click
  (`docs/DESIGN.md`, Wasl panel; `AGENTS.md` section 5). The chip shows the host, not a percent-encoded address, and
  wraps English titles in an isolate inside Arabic rows.
- **Leave out**: messengers, music and shopping in the sidebar (Opera [S]); a launcher bar of web apps (Edge [ED3]);
  context clues read from history and open tabs without an attach step (Edge [ED4]); asking for an account before the
  panel shows anything useful (Edge on Linux [S]) `[CONFIRM]` whether Wasl's guest mode can serve the panel.

### 7.3 New tab

- **Take**: Chrome's restraint: one search pill, round shortcut tiles, "Add shortcut" last, a quiet customize button in
  the corner [S]. This matches `docs/DESIGN.md` (New tab).
- **Adapt**: Brave's photo credit line [S] if a user picks a picture; otherwise a plain tonal surface.
- **Leave out**: feeds and "Sponsored" cards (Edge [S]), partner tiles (Vivaldi's Booking.com and Walmart [S]),
  rewards and crypto cards (Brave [S]), weather and stock widgets (Edge, Vivaldi [S]), counters of blocked trackers
  as decoration (Brave [S]).

### 7.4 Settings

- **Take**: search at the top and categories in a side list at the inline start, which all five do [S]; the list
  moving to the right in Arabic (Chrome, Edge, Brave [S]). Edge's "Most searched" row [S] is worth one line of
  shortcuts to the settings people look for most, if it can be done in Firefox's `about:preferences` without a large
  patch `[CONFIRM]`.
- **Adapt**: one "Wasl" category (Chrome's "AI innovations" and Edge's "Copilot and AI" show the pattern [S]) that
  holds the panel, attach and history choices.
- **Leave out**: opening settings on themes (Opera [S]); dense multi-column forms (Vivaldi [S]); donation or upsell
  banners inside settings (Vivaldi [S]).

### 7.5 Onboarding and first run

- **Take**: Vivaldi's first question, keyboard use and assistive technology, and its crash-report switch off by
  default with a plain note on what a report holds [S]. One screen at a time with a progress marker (Vivaldi's step
  dots [S]). A clear "Skip" (Brave [S]).
- **Adapt**: ask the language and reading direction first, because the rest of the flow depends on it; then default
  browser and import, each skippable.
- **Leave out**: pre-ticked data sharing (Edge's optional diagnostic data [S]); marketing surveys (Opera [S]); a
  terms dialog that blocks the window (Chrome on Linux [S]); an analytics infobar that stays on every page until
  answered (Opera, Brave [S]). If Sadim collects anything, it is asked once, off by default, in words.

### 7.6 Installer and updater

- **Take**: a per-user install that needs no administrator (Chromium Updater [CR3], Edge's per-user policy [ED6]);
  updates that download in the background and apply on the next restart, with tabs restored and a "Not now" (Chrome
  [GC2], Vivaldi [VI5]). Randomised check timing so machines do not check in step (Chromium Updater [CR3]).
- **Adapt**: Sadim uses Firefox's updater with its own key and update file (`docs/ARCHITECTURE.md` section 12). The
  restart prompt follows Wasl's voice: what changed, what happens to open tabs, and two buttons ("Restart now", "Later";
  «أعد التشغيل الآن»، «لاحقًا») `[CONFIRM]` wording.
- **Leave out**: an always-elevated service (Brave Update runs with administrator rights [BR5]); cron scripts that edit
  apt sources on a schedule (the Chrome, Edge, Brave and Vivaldi packages each carry one [PK]) unless Sadim ships a
  Linux repository.
  Check every packaged file for upstream names: Brave's still points at Google's repository [PK].

### 7.7 States: empty, loading, error, offline

- **Take**: Chrome's offline page structure: a picture, one line, a short list of things to try, and the error code in
  small Latin text, all mirrored in Arabic [S]. Edge's sign-in pane as the model of an empty panel [S].
- **Adapt**: Sadim's error pattern is Wasl's: what happened, what to do, the way out (`docs/DESIGN.md` checklist 6).
  The error code sits in a left-to-right isolate. Work in progress is an icon and words, never a spinner alone.
- **Leave out**: the game. Firefox has its own offline page; Sadim restyles it with tokens rather than adding a
  mascot.

### 7.8 Keyboard

- **Take**: F6 to cycle frame areas and Ctrl+F6 to return to the page (Chrome [GC4], Edge [ED10]); F7 caret browsing
  [GC4] [ED10]; a command box that finds tabs, history and actions (Vivaldi's F2 [VI4]); shortcuts the user can change
  (Gemini in Chrome [GC5]).
- **Adapt**: one shortcut opens and closes the Wasl panel and another moves focus between the page and the panel, as
  Gemini's Alt+G and Alt+Shift+G do [GC5]. Candidates must be checked against Firefox's own list; `AGENTS.md` section 7
  already notes that Ctrl/Cmd+Shift+J is taken `[CONFIRM]`.
- **Leave out**: single-letter shortcuts that fire while typing.

### 7.9 Accessibility

- **Take**: an Accessibility category in settings (Chrome, Edge [S]); Chromium's icon rule, flip only what points a
  direction (`docs/DESIGN.md` already says the same) [CR5]; reading mode as a full page (Chrome [GC8], Edge's
  Immersive Reader on F9 [ED10]).
- **Adapt**: Fluent's body size (14 px on 20 px [DS1]) and its 4 px spacing base [DS2] sit close to Wasl's tokens;
  Arabic keeps Sadim's 13 px smallest step and needs more line height than Latin `[CONFIRM]` the Arabic line height.
- **Leave out**: colour alone for state (Opera's help describes "the blue Ad Blocker badge" as the sign that the
  blocker is on [OP6]); Sadim pairs every state with words.

## 8. Corrections for `docs/RESEARCH.md`

Not applied here (this task writes one file); listed for the next edit of that page.

- Section 9, Vertical tabs, Chrome column: "UNVERIFIED" can become "have" with [GC8] below; Chrome 159 shows "Show
  tabs vertically" in the tab menu [S].
- Section 9 has no Opera or Vivaldi columns. Short form from this page: Opera has a sidebar, Tab Islands and Opera AI,
  an ad blocker that is off until turned on, and no Arabic interface; Vivaldi has tabs on any side, Tab Stacks, panels,
  no assistant by policy, and a partial Arabic interface that does not mirror.
- Section 1 covers Opera Neon but not Opera One: Opera AI replaced Aria in Opera One, GX and Air from late 2025 and is
  free without an account [OP3] [OP4].

## 9. Sources

All opened on 2026-12-10.

Chromium and Chrome:

- [CR1] https://chromium.googlesource.com/chromium/src/+/main/docs/process_model_and_site_isolation.md
- [CR2] https://chromium.googlesource.com/chromium/src/+/HEAD/docs/design/sandbox.md
- [CR3] https://chromium.googlesource.com/chromium/src/+/HEAD/docs/updater/functional_spec.md
- [CR4] https://chromium.googlesource.com/chromium/src/+/HEAD/docs/updater/design_doc.md
- [CR5] https://www.chromium.org/developers/design-documents/ui-mirroring-infrastructure/
- [CR6] https://groups.google.com/a/chromium.org/g/chromium-dev/c/jfFdtQ4Lc_w ("PSA: You can test UI in right-to-left
  mode with #force-ui-direction")
- [GC1] https://support.google.com/chrome/answer/95346 (download and install)
- [GC2] https://support.google.com/chrome/answer/95414 (update)
- [GC3] https://support.google.com/chrome/answer/9890866 (Safe Browsing levels)
- [GC4] https://support.google.com/chrome/answer/157179 (keyboard shortcuts)
- [GC5] https://support.google.com/chrome/answer/16988996 (customize Gemini in Chrome, its shortcuts)
- [GC6] https://support.google.com/chrome/answer/173424 (translate pages and change Chrome languages)
- [GC7] https://blog.google/products-and-platforms/products/chrome/google-chrome-new-features-redesign-2023/
- [GC8] https://blog.google/products-and-platforms/products/chrome/new-chrome-productivity-features/
- [GC9] https://support.google.com/chrome/answer/6098869 (connection and loading errors)

Microsoft Edge:

- [ED1] https://explore.microsoft.com/en-us/edge/features/vertical-tabs
- [ED2] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/VerticalTabsAllowed
- [ED3] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/HubsSidebarEnabled
- [ED4] https://support.microsoft.com/en-us/edge/copilot/getting-started-with-copilot-in-microsoft-edge
- [ED5] https://learn.microsoft.com/en-us/copilot/manage/manage-copilot-chat (opened from
  https://learn.microsoft.com/en-us/copilot/edge)
- [ED6] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-update-policies
- [ED7] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-stable-channel
- [ED8] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-supported-operating-systems
- [ED9] https://support.microsoft.com/en-us/edge/learn-about-tracking-prevention-in-microsoft-edge
- [ED10] https://support.microsoft.com/en-us/edge/keyboard-shortcuts-in-microsoft-edge
- [ED11] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/HideFirstRunExperience
- [ED12] https://support.microsoft.com/en-us/edge/learn-more-about-diagnostic-data-collection-in-microsoft-edge

Brave:

- [BR1] https://brave.com/blog/vertical-tabs/
- [BR2] https://brave.com/blog/1.37-release/
- [BR3] https://brave.com/leo/
- [BR4] https://brave.com/shields/
- [BR5] https://github.com/brave/brave-browser/wiki/Brave-omaha
- [BR6] https://brave.com/linux/
- [BR7] https://brave.com/latest/
- [BR8] https://github.com/brave/brave-browser/wiki/P3A
- [BR9] https://github.com/brave/brave-browser/issues/25332

Opera:

- [OP1] https://blogs.opera.com/desktop/2023/04/opera-one-stable/
- [OP2] https://blogs.opera.com/news/2025/11/opera-developer-new-ways-to-customize-your-tab-islands/
- [OP3] https://blogs.opera.com/news/2025/10/opera-one-upgraded-built-in-ai/
- [OP4] https://blogs.opera.com/news/2025/12/opera-ai-comes-to-opera-one-opera-gx-opera-air/
- [OP5] https://help.opera.com/en/latest/browser-window/
- [OP6] https://help.opera.com/en/latest/security-and-privacy/
- [OP7] https://help.opera.com/en/latest/
- [OP8] https://forums.opera.com/topic/21688/change-language-to-arabic
- [OP9] https://blogs.opera.com/news/2024/10/aria-ai-in-your-browser-tab/
- [OP10] https://deb.opera.com/opera-stable/dists/stable/non-free/binary-amd64/Packages

Vivaldi:

- [VI1] https://help.vivaldi.com/desktop/tabs/tab-stacks/
- [VI2] https://help.vivaldi.com/desktop/tabs/tab-bar/
- [VI3] https://help.vivaldi.com/desktop/panels/web-panels/
- [VI4] https://help.vivaldi.com/desktop/shortcuts/quick-commands/
- [VI5] https://help.vivaldi.com/desktop/install-update/update-vivaldi/
- [VI6] https://vivaldi.com/blog/technology/vivaldi-wont-allow-a-machine-to-lie-to-you/
- [VI7] https://vivaldi.com/privacy/browser/
- [VI8] https://forum.vivaldi.net/topic/116474/support-for-arabic-language-and-rtl-interface

Design systems:

- [DS1] https://fluent2.microsoft.design/typography
- [DS2] https://fluent2.microsoft.design/layout
- [DS3] https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography

Packages and screenshots:

- [PK] The official Linux packages, unpacked with `dpkg-deb -x`: https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb ,
  https://go.microsoft.com/fwlink?linkid=2149051 (Edge), https://github.com/brave/brave-browser/releases/download/v1.101.63/brave-browser_1.101.63_amd64.deb ,
  https://downloads.vivaldi.com/stable/vivaldi-stable_amd64.deb ,
  https://deb.opera.com/opera-stable/pool/non-free/o/opera-stable/opera-stable_142.0.6098.32_amd64.deb
- [S] Screenshots in `img/`, 2026-12-10, Linux, versions as listed at the top. Eighteen images; each named
  `<browser>-<view>-<en|ar>-2026-12-10.png`.
