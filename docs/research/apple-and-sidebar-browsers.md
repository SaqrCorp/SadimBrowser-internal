# Sadim: Apple's design philosophy and the sidebar browsers

Date: 2026-12-10. Research only; nothing here is a decision. It extends `docs/RESEARCH.md` section 1, which already
covers Arc's shutdown date, Atlassian's purchase of The Browser Company, Dia's engine, prices, agent safeguards and
privacy settings. Those facts are not repeated here. Read it beside `docs/DESIGN.md` (Sadim's interface rules) and
`docs/ARCHITECTURE.md` sections 5, 8 and 9.

The owner asked for "proper UI like Apple, same philosophy, not the same style, we must have our own style". This
page reads Safari, Arc, Dia and Orion from their makers' own pages, then turns Apple's guidelines into rules a
designer can check against a Sadim screen, each mapped to Saqr Tech's style.

How it was done:

- Every claim cites a page that was opened on 2026-12-10. Tags like [H7] point to the sources list at the end.
- These are macOS and iOS products. None was installed or run here. **UNVERIFIED** marks anything not confirmed on
  an opened page.
- Apple's Human Interface Guidelines (HIG) pages are drawn in the browser by script. They were read through the same
  data Apple's site loads (`developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`); the
  sources list gives the public address of each page.
- The Arc help center refused direct requests (HTTP 403). Its articles were read from the Internet Archive's copies;
  each source line gives the capture.
- No screenshots were taken. The sandbox has no browser for headless capture, and the official pages show their
  product pictures well enough. Where a picture helps, the page is linked instead.
- The current versions on this date are Safari 27 (macOS 27 Golden Gate, iOS 27), Dia 1.61 and Orion 1.x for macOS
  and iOS [P6] [D5] [O11].

Contents: 1. Safari. 2. Arc. 3. Dia. 4. Orion. 5. Side by side. 6. Apple's philosophy as checkable rules for Sadim.
7. What Sadim takes, adapts and leaves out. Sources.

## 1. Safari (macOS, iOS, iPadOS)

### 1.1 Architecture

- WebKit splits a browser into processes. The UI process is the app (Safari). Each tab typically has its own
  WebContent process, which loads and runs website code. One Networking process per session (normal or private)
  handles network requests and storage [W1].
- The WebContent process is tightly sandboxed because it compiles JavaScript at run time. It has no file system
  access unless the user grants it, and no direct access to the clipboard, microphone or camera; the UI process
  brokers those requests [W1].
- Safari 27 adds a local MCP server (`safaridriver --mcp`) so coding agents can read the DOM, network requests and
  screenshots. WebKit says it makes no network calls of its own, cannot reach the user's personal Safari data, and
  sends captured data only to the agent the developer runs [W6].
- Sadim note: Gecko has the same shape (parent process for the frame, sandboxed content processes;
  `docs/ARCHITECTURE.md` section 2). Nothing to copy here; the comparison only confirms the plan.

### 1.2 Security and privacy

- **Intelligent Tracking Prevention (ITP).** All third-party cookies are blocked, with no exceptions. A third party
  gets cookie access only through the Storage Access API or a temporary popup fix. Third-party referrers are cut to
  the origin. Third-party storage, service workers and HTTP cache are partitioned per first-party site [W2].
- **Private Browsing.** Each private tab gets its own ephemeral session [W2]. Since Safari 17, Private Browsing also
  removes known tracking parameters from links, blocks network loads of known trackers (only domains flagged by both
  DuckDuckGo and EasyPrivacy, so most ads still load), turns on Advanced Fingerprinting Protection, and turns off
  extensions that have website or history access. Each protection can be turned on for all browsing in Settings,
  Advanced [W3].
- **Locked private windows.** Private windows lock when the device sleeps or Safari is idle, and unlock with Touch ID,
  Face ID or a password. On by default on macOS; offered on first use on iOS and iPadOS [P10].
- **Fingerprinting.** Safari 26 stops known fingerprinting scripts from reliably reading screen size, hardware
  concurrency, the speech voice list, 2D canvas, web audio readback and more, and from setting long-lived storage
  [W4].
- **Private Relay.** Part of the paid iCloud+ plan. Two relays: Apple's sees the IP address, a third party's sees the
  site, so no single party sees both. Not available in every country; some sites ask for extra sign-in steps [P4].
- **Lockdown Mode.** An optional, extreme protection for the few people who may be targeted by advanced attacks.
  It limits what websites can do; Safari 16.4 added restrictions, and Safari 26 lets web fonts through after a new
  Safe Font Parser checks them [W5] [W4].
- **Profiles (Safari 17).** Each profile has its own history, cookies, website data, extensions, Tab Groups and
  favorites. AutoFill, passwords and the security, website and privacy settings are shared. Switching profile in the
  same window is offered only from a start page or an empty page, so histories do not mix [P1].
- **Apple Intelligence in Safari 27.** Optional features: tabs organized into topics, Notify Me (watch a page for a
  change), Describe an Extension (an extension written from a sentence) and Passwords upgrading weak passwords by
  driving websites. Apple says Safari's intelligence works "without exposing personal browsing data to anyone,
  including Apple" [N2]. How that is enforced for the agentic password feature is UNVERIFIED.

### 1.3 Visual design

- **The Safari 15 compact tab bar and its reversal.** At WWDC21 Apple showed tabs merged into the address bar, and a
  tab bar coloured from the page's `theme-color` or background so the window "looks like it has a holistic, coherent
  design" [V1]. Testers objected. Safari 15.1 (2021-10-27) made the traditional layout, named "Separate", the
  default again, and moved the colour tab bar into the optional "Compact" layout [X1]. One designer's notes from the
  beta list the problems: the selected tab grew and others shrank, so tabs moved under the pointer; the forward
  button appeared only when there was a page to go forward to; reload was hidden; actions sat behind a "more" menu
  [X2]. The lesson for Sadim is in rule R9 (section 6): controls keep their place and size across states.
- **Today on the Mac.** Safari 27 keeps both layouts: Separate (tabs below the toolbar) and Compact (tabs in the
  toolbar; the active tab is the Smart Search field), with an optional colour tab bar and a setting to always show
  titles [P6] [P7]. Reports that macOS 26 removed Compact come from third parties and were not checked: UNVERIFIED.
- **On iPhone.** Three layouts: Compact, Bottom and Top [P8].
- **Liquid Glass (2025).** Apple's new material is translucent and takes its colour from the content behind it.
  Controls and navigation form "a distinct functional layer that sits above apps"; tab bars shrink as the user
  scrolls and grow back on scroll up; Safari is among the redesigned apps [N1]. The HIG says to keep Liquid Glass out
  of the content layer, use it sparingly, and add a 35% dimming layer behind clear glass over bright content [H12].
  Colour on glass is for emphasis only, applied to the background of a primary action rather than to its text [H4].
- **Type.** System font San Francisco, with SF Arabic for Arabic; text sizes default to 13 pt on macOS (10 pt
  minimum) and 17 pt on iOS (11 pt minimum); avoid Ultralight, Thin and Light weights [H3].
- **Colour.** Toolbars are monochrome by default; a brand colour goes on primary actions and status, not on every
  control [H10] [H18].
- **Motion.** Purposeful, brief, cancellable; little or none on frequent interactions [H5].

### 1.4 UX

- **Start page.** Sections the user picks and drags into order: Favorites, Tab Group favorites, Frequently Visited,
  Shared with You, Privacy Report, Reading List, Recently Closed Tabs, iCloud Tabs, and a background image (a provided
  one or the user's photo). It can sync across devices [P3]. Each profile keeps its own start page settings [P1].
- **Tab Groups.** Named groups in the sidebar, with a tab overview; Safari 27 can also suggest or build topics with
  Apple Intelligence [P2] [P6].
- **Closing old tabs.** A setting closes tabs after one day, one week or one month, or never ("Manually") [P6].
- **Reader.** One page without navigation, with background, font and size choices; long articles get a table of
  contents and a summary; Esc leaves it [P9].
- **Distraction Control (Safari 18).** From the page menu the user clicks items to hide them. An eye with a line
  through it shows hidden items exist. It warns that it does not permanently hide ads or items that change. Showing
  several hidden items again asks for confirmation [P5]. Safari 18's Highlights feature: UNVERIFIED (its help page
  did not render here).
- **Errors.** Apple's help page tells users to read the message shown when a page fails to open [P11]. The design of
  Safari's own error and offline pages: UNVERIFIED.
- **Keyboard.** Standard shortcuts (Command-L, Command-W, Shift-Command-T, Command-1 to 8) [P13]; Command-1 to 9
  can be turned on for tabs [P6]. Safari 27 adds pull to refresh on the Mac (reported by 9to5Mac, not on an Apple
  page) [X3].
- **Onboarding.** No Safari onboarding flow is documented on the pages read: UNVERIFIED. Apple's guidance is that an
  app should be understood by using it, and that onboarding, if any, is fast and optional [H13].

### 1.5 Arabic and right to left

- **The frame mirrors.** In WWDC22's "Get it right (to left)", Apple shows Safari in a right-to-left language: the
  toolbar runs right to left, with the window buttons in the upper right corner [V2].
- **Arabic user guide.** Apple publishes the Safari user guide in Arabic [P12].
- **Arabic and Apple Intelligence.** The topic grouping, Summarize and Notify Me features need Apple Intelligence.
  Apple's language list for it (Chinese, Danish, Dutch, English, French, German, Italian, Japanese, Korean, Norwegian,
  Portuguese, Spanish, Swedish, Turkish, Vietnamese) does not include Arabic [P6] [P9]. An Arabic-speaking Safari user
  does not get these features. Internal note only, per `SAQR_AGENT_INSTRUCTIONS.md` 1.5: public copy names no
  competitor.
- **Arabic type guidance from Apple.** Arabic is slightly taller than Latin because of dots and marks; give extra
  vertical room where marks are dense; raise Arabic size by about 10% beside Latin, or about 2 pt beside uppercase
  Latin; use 0 tracking; support both Western and Eastern Arabic digits, chosen by country [V3] [H7].

## 2. Arc (The Browser Company)

Status, purchase and shutdown are in `docs/RESEARCH.md` section 1. Arc stops working on 2026-12-22 [A1].

### 2.1 Architecture

- Chromium with Google's ad-related parts removed; supports Chrome extensions [A2]. The last release notes moved it
  to Chromium 156 [A13].
- Built on ADK, the "Arc Development Kit", an internal SDK that lets former iOS engineers build browser interface
  without touching C++. ADK is also Dia's base, which is why Arc was not open-sourced [A3].
- Arc for Windows was built in Swift [A2]. The CEO wrote that Arc was "bloated" and that Dia dropped TCA and SwiftUI
  to be faster [A3].

### 2.2 Security and privacy

- Arc's FAQ: it does not know which sites a user visits, does not see what they type, does not sell data; an account
  is required, for sync [A2].
- The shutdown notice gives security as the reason: keeping a browser secure "is only increasing in the age of AI",
  and the security team now works on Dia [A1].

### 2.3 Layout and features

- **Sidebar first.** Tabs, the address field and the tools live in one vertical sidebar [A11].
- **Spaces.** Distinct browsing areas, each with its own pinned section, unpinned section, theme and icon. Switch by
  a two-finger swipe, Control plus a number, or the command bar. A Space can be shared as a link [A5].
- **Favorites, pinned and today tabs.** Favorites show in every Space. Pinned tabs sit above a line in one Space.
  Tabs below the line are temporary [A11].
- **Auto Archive.** Idle unpinned tabs are archived after 12 hours by default; viewing a tab resets its timer; each
  profile can have its own timing; archived tabs are restored from "View Archive" in the command bar. Arc's own help
  page admits it "can be a little tough to get used to" [A6].
- **Command bar.** Command-T opens one box for addresses, searches and actions ("View Archive", "Pin to [Space]",
  "New Boost", "Capture") [A6] [A8] [A9] [A11].
- **Little Arc.** A small window for links opened from other apps; the user reads, closes, or moves the link into
  the sidebar. It archives itself every 6 hours by default. macOS only [A7].
- **Peek.** A link clicked in a pinned tab opens in a floating preview, which can expand into a tab or a split [A10].
- **Easels.** Whiteboards for drawing, writing and web captures, including "live" captures that keep updating;
  created only on Arc for macOS; shareable [A9] [A12].
- **Boosts.** User edits to a site's look and behaviour, opened from the site control panel; Arc called them "a
  really early experiment" [A8] [A12].
- **Personal touches.** A colour or gradient per Space, renamed tabs, custom tab icons [A12].
- Not carried into Dia: Air Traffic Control (as such), Boosts, Easels, Little Arc, Peek, TypeTravel and Instant
  Links [A4].

### 2.4 Onboarding

- A third-party recording of Arc's macOS onboarding has 28 screens over about four minutes: splash, start, sign up,
  privacy policy, welcome, import data, select folders, select colour, select favorites, connect an integration,
  turn on the ad blocker, set as default, a welcome guide with a video, then the browser [A15]. The recording's date
  is not shown: UNVERIFIED for the last Arc version.
- Arc Max (its AI features) could be turned on during onboarding [A14].
- Arc claimed a full import from Chrome "in less than 5 seconds" [A2]. Not measured here.

### 2.5 Why Arc stopped and what Dia changed

From the CEO's letter to members [A3]:

- The "novelty tax": for most people Arc was "too different, with too many new things to learn, for too little
  reward".
- Day-one retention was strong, but usage looked like "a highly specialized professional tool".
- Feature use was low: 5.52% of daily users used more than one Space regularly, 4.17% used Live Folders, 0.4% used
  Calendar Preview on Hover. In Dia, chatting with tabs is used by 40% and personalization by 37% of daily users.
- Scott Forstall told the team Arc felt like a saxophone and asked for a piano. Dia's rule became "hide complexity
  behind familiar interfaces".
- Dia was built for speed and security from the start; the security team grew from one to five.
- After feature work stopped, "most people haven't even noticed", which the CEO read as people wanting stability,
  not more to learn.

### 2.6 Visual design, UX and Arabic

- Visual identity rests on colour themes and gradients per Space [A12]. Spacing, type and motion specifications are
  not published: UNVERIFIED.
- Arabic interface: none found on Arc's pages or release notes. Arc Max answered in the user's preferred language
  [A13]. Whether Arc's frame mirrors in Arabic: UNVERIFIED.

## 3. Dia (The Browser Company)

Dia's engine, prices, privacy settings and agent safeguards are in `docs/RESEARCH.md` section 1. New here:

### 3.1 Layout

- Dia opens with tabs in a top bar. The sidebar is a choice (Command-Shift-S on macOS); importing from Arc switches
  to it [A4].
- Arc's Spaces became Profiles, swiped between; each Profile has a colour theme with an intensity dial; Folders
  became Tab Groups [A1] [D6].
- Link Rules (from Arc's Air Traffic Control) send links to the right Profile; Dia suggests rules when the user moves
  tabs, and an automatic rule can be undone [D6] [D5].
- Tab Groups nest up to eight levels since 1.57 (2026-11-12) [D7]. The Arc sunset FAQ, captured 2026-11-22, still
  says Dia does not nest groups [A4]; the release note is newer and more specific.
- Inactive tabs are archived every two hours, with an optional eight-hour threshold [D5].

### 3.2 The assistant in the address bar and the chat panel

- The command bar is both address bar and chat box. An on-device model decides whether typed text is navigation,
  search or a chat question; ⌃⌘↩ sends straight to Chat and ⇧⌘↩ to Google Search [D4].
- The user brings pages into a chat by @-mentioning tabs or attaching the current page [D4]. A chat starts with no
  access to other tabs and no write actions [D2].
- Connected apps (Slack, Notion, Figma, GitHub and others) feed answers and a daily "Morning Brief". Dia asks before
  it creates anything in Figma [D1] [D7].
- **Skills.** Saved prompts the user calls by name, without a slash; a "Natural Language Skill Builder" (New Tab,
  Skills, New Skill) writes one from a sentence; the command bar offers @-mentions for actions and formats such as
  @list and @table [D4]. The public skills gallery addresses now load the home page (checked 2026-12-10) [D8].
- **Memory removed.** Dia is "phasing out Dia's memory feature and deleting existing memory data" because newer
  models pull context on demand [D4]. The home page still shows a Memory switch [D1].

### 3.3 Privacy additions

- Ads and trackers are blocked by default [D2] [D3].
- Content data is used to improve Dia by default (kept 30 days, not tied to the account); product analytics cannot
  be turned off; some content data trains small on-device models, which can be turned off [D2].
- Dia tries to keep sensitive sites out of passive features and says this is not a guarantee; it is not
  for work under laws like HIPAA [D2].
- Pages are read for its features in a separate process, against malicious page content [D4].

### 3.4 Visual design and UX

- Small craft details in the release notes: press-in feedback on sidebar tabs, "continuous concentric corners",
  toasts that match the theme and show their keyboard shortcut, a grey theme tuned to feel native on the Mac [D4]
  [D6].
- A shimmer animation plays when Dia names a tab group or tokenizes text in the command bar [D4]. Sadim does not use
  shimmer (`docs/DESIGN.md`, "Not allowed").
- **First-week tips.** "The command bar now surfaces helpful suggestions during your first week... Never more than
  two at a time, and they fade away once you're settled in" [D4].
- **Keyboard.** Shortcuts can be changed, with conflicts flagged; fixes so shortcuts no longer break AltGr typing on
  international keyboards [D4].
- **Addresses.** Punycode is decoded in the address bar and other surfaces so international domain names display
  correctly [D4].
- Free plan without AI; paid plans measured in "Tasks"; a 14-day trial of the top plan without a card [D3].
- Arabic interface: none found on Dia's pages or changelog: UNVERIFIED.

## 4. Orion (Kagi)

### 4.1 Architecture

- WebKit, the engine of Safari, not Chromium [O11]. Orion+ subscribers get release candidates with newer WebKit
  builds than the stable channel [O7].
- macOS, iOS and iPadOS. Kagi ended Orion for Linux and Windows on 2026-10-02 and published both as Apache-2.0
  read-only archives; it will not maintain them [O12].
- Built by "a handful of developers", funded by users [O12].
- **Extensions.** Chrome and Firefox WebExtensions run on WebKit. About 70% of the WebExtensions APIs are supported,
  so many extensions work and many do not [O6]. Extension permissions can be set per website; a Compatibility mode
  applies safe settings, including turning off all extensions, for one site; installing from third-party stores is a
  switch in Settings, Advanced [O6]. The home page lists 20 extensions Kagi has checked [O1].

### 4.2 Security and privacy

- Zero telemetry: no analytics, no identifiers, no tracking [O11]. Kagi invites users to check with a network proxy
  and says they will see "zero unexpected requests" by default [O9].
- First- and third-party ads and trackers are blocked by default; a site that breaks can be exempted [O9].
- Sync through iCloud; passwords in Apple's Keychain [O10].
- Kagi's stated stance on AI: it criticizes AI agents "rushed directly into the browser core" and says Orion has no
  AI data collection [O11] [O1].
- Product decisions come from the public feedback site, not from usage data [O11].

### 4.3 Visual design

- Familiar on purpose: Orion "may feel familiar if you're used to Safari, respecting your muscle memory and the
  aesthetics of macOS and iOS" [O11].
- **Compact tabs.** Tabs condensed into one bar next to the address bar, each a favicon and a short title [O2].
- **Vertical tabs.** View menu or ⌃⌘V; tree tabs; on iOS a Sidebar or Grid tab style [O3] [O10].
- **Dynamic window colour.** With compact or vertical tabs, the window takes the site's colour (a setting) [O5].
- **Focus Mode.** Removes all toolbars; ⇧⌘F [O4].

### 4.4 UX

- Website settings behind a gear next to the address bar, including Compatibility mode [O10].
- Reader with ⇧⌘R, remembered per site; media with sound stopped from autoplaying; named windows act as tab groups
  [O10].
- Low Power Mode suspends tabs unused for five minutes; Kagi claims up to 90% less power [O13]. Not measured here.
- Error, offline and onboarding screens: not documented on the pages read: UNVERIFIED.

### 4.5 Price

- The browser is free; Orion+ costs $5 a month, $50 a year or $150 once, for early builds and community roles [O7].
  The home page wording says Kagi offers Orion "on a subscription basis or a convenient one-time lifetime license"
  [O1]; read with [O7], this describes Orion+, not a charge for the browser.
- At version 1.0 Kagi reported over 1 million downloads and 2,480 paying subscribers [O11].

### 4.6 Arabic and right to left

- The iPhone and iPad app lists Arabic among its languages on the App Store [O14]. Whether the macOS app has an
  Arabic interface, and whether either frame mirrors: UNVERIFIED.

## 5. Side by side

| | Safari 27 | Arc (ends 2026-12-22) | Dia 1.61 | Orion |
| --- | --- | --- | --- | --- |
| Engine | WebKit [W1] | Chromium [A2] | Chromium [D5] | WebKit [O11] |
| Platforms | macOS, iOS, iPadOS | macOS, Windows [A1] | macOS, Windows [D1] | macOS, iOS, iPadOS [O12] |
| Tabs | Separate or Compact; no vertical tabs [P6] (`docs/RESEARCH.md` section 9) | Sidebar [A11] | Top by default, sidebar optional [A4] | Top, Compact or vertical [O2] [O3] |
| Temporary tabs | Close after day, week or month, or never [P6] | Archive after 12 h by default [A6] | Archive every 2 h, optional 8 h [D5] | Not documented |
| Contexts | Profiles, Tab Groups [P1] | Spaces [A5] | Profiles, nested groups [D7] | Named windows [O10] |
| Assistant | Apple Intelligence features, no Arabic [P6] | Arc Max [A14] | Command bar and chat [D4] | None by stance [O11] |
| Telemetry | Not read for this page | Not read | Analytics cannot be turned off [D2] | None [O11] |
| Account needed | No (iCloud optional) [P3] | Yes [A2] | Yes, Atlassian [RESEARCH.md] | No |
| Arabic interface | Yes; frame mirrors [V2] | Not found | Not found | iOS app lists Arabic [O14] |

## 6. Apple's philosophy as checkable rules for Sadim

### 6.1 What the philosophy is, in Apple's words

- The current HIG (design principles reintroduced on 2026-06-08) names eight principles: Purpose, Agency,
  Responsibility, Familiarity, Flexibility, Simplicity, Craft and Delight [H1]. Lines that matter for a browser:
  "Stay out of the way"; "When a guided flow is necessary, make it easy to skip or escape"; "Help people recover from
  mistakes"; "Keep visuals and interactions consistent"; "Simplicity isn't minimalism"; "Don't mistake delight for
  decoration" [H1].
- The older HIG themes, Clarity, Deference and Depth, are not on the current pages. The 2021 copy defined them: text
  legible at every size and a sharpened focus on function (clarity); an interface that helps people understand
  content "while never competing with it", with minimal bezels, gradients and drop shadows (deference); distinct
  layers and realistic motion that convey hierarchy (depth) [H25]. Deference survives in today's Branding page:
  "Ensure branding always defers to content" [H18].
- Restraint appears throughout: use the accent colour "judiciously" [H18]; "Use Liquid Glass effects sparingly"
  [H12]; "Add motion purposefully" [H5]; "Minimize the number of settings you offer" [H16].

### 6.2 Saqr Tech's style, which the rules map to

Same philosophy, different look. Every rule below is applied with these and never with Apple's visual language:

- **Colour:** gold `#DAA842` as the single accent (gold text `#8A6420` on light surfaces), deep ink `#14171D`, warm
  white `#FFFFFF`, slate `#535B68` for muted text (`SAQR_AGENT_INSTRUCTIONS.md` 2.1). Primary buttons are ink
  (`docs/DESIGN.md`).
- **Type:** IBM Plex Sans Arabic (OFL-1.1, `docs/DEPENDENCIES.md`). `[CONFIRM]` the Latin face: Plex Sans Arabic's
  own Latin glyphs or IBM Plex Sans.
- **Icons:** Saqr Icons, outline, 24 grid, 1.75 stroke, square caps (`docs/DESIGN.md`).
- **Shape:** Wasl's radii, 8 px rows and inputs, 12 px menus, 24 px dialogs, pills for buttons (`docs/DESIGN.md`).
- **Never:** San Francisco or SF Arabic, SF Symbols, system blue, Liquid Glass (translucency, refraction, blur),
  Apple's window-button look, the Safari compass, or any Apple trademark in names or images (Apple's own branding
  page forbids the last [H18]).

### 6.3 The rules

Each rule is written so a reviewer can answer yes or no on a screen. "Check" says how.

| # | Rule | HIG source | Saqr Tech mapping |
| --- | --- | --- | --- |
| R1 | **The page comes first.** No brand mark, slogan or decorative art in the browser frame. Check: the frame shows the page, tabs, address bar and controls, nothing else. | Branding: "Ensure branding always defers to content", "Resist the temptation to display your logo" [H18]; Design principles, "Stay out of the way" [H1] | Sadim's mark appears in the app icon, the about page and the first-run screen only. The frame is one neutral surface a tone step from the page (`docs/DESIGN.md`, Frame). |
| R2 | **One accent, one meaning at a time.** At most one gold element is visible in the frame at once, and gold always means "active or focused". Check: count gold elements per state. | Color: "Avoid using the same color to mean different things" [H4]; Branding: accent for primary actions or status, "judiciously" [H18]; Liquid Glass color: colour on the background of a primary action [H4] | Gold marks the focused address bar, the active tab indicator, or the Wasl send button. Gold text only in `#8A6420`. No system blue anywhere, links included `[CONFIRM]` the link colour for Sadim's own pages. |
| R3 | **Never colour alone.** Every state shown in colour also has words or a shape. Check: view the screen in greyscale; every state is still readable. | Accessibility: "Convey information with more than color alone" [H6]; Color, Inclusive color [H4] | "Not secure" / «غير آمن» beside an icon (`docs/DESIGN.md`). Tab states (loading, muted, error) get an icon, never a tint alone. |
| R4 | **Contrast in both themes.** Text 4.5:1; 18 pt or bold text 3:1; check light and dark. Check: measure every text tier on every surface. | Accessibility, contrast table [H6]; Dark Mode: "no lower than 4.5:1" [H19] | Same contract as `SAQR_AGENT_INSTRUCTIONS.md` 2.1. Slate `#535B68` on warm white for muted text; never `#DAA842` as text on light surfaces. |
| R5 | **Readable sizes and weights.** No interface text below the smallest step; no light or thin weights; at most two type families. Check: inspect computed font sizes and weights. | Typography: platform minimums, "avoid light font weights", "Minimize the number of typefaces" [H3]; Accessibility: thin custom fonts need larger sizes [H6] | 13 px smallest step, 17 px Arabic reading size with line height 1.8 for prose (`docs/ARCHITECTURE.md` section 9). Plex Regular and Bold only (the weights packaged, `docs/DEPENDENCIES.md`). |
| R6 | **Arabic is set for Arabic.** Arabic gets no letter spacing, room for dots and marks, and a size step up when it sits beside uppercase Latin. Check: Arabic strings have `letter-spacing: 0`; marks are not clipped at the line box. | Right to left: about 2 pt larger beside uppercase Latin [H7]; WWDC22 Design for Arabic: about 10% larger, 0 tracking, more vertical space for marks [V3] | No uppercase Latin labels at all (`docs/DESIGN.md` forbids uppercase eyebrows), so the size step rarely applies. Line height 1.8 for Arabic prose already covers marks. |
| R7 | **Mirror by meaning.** In Arabic the whole frame mirrors. Back, forward, the sidebar toggle, progress bars and ordered sequences flip. Logos, the checkmark, clocks, the reload arrow and objects with no direction do not. Digits inside one number never reverse. A paragraph aligns to its own language. Check: the icon table below, in Arabic, passes. | Right to left: flip navigation and progress, "Don't flip logos or universal signs", don't flip real-world objects, don't reverse a number's digits, align a paragraph by its language [H7]; WWDC22: Safari's toolbar runs right to left [V2] | Saqr Icons mirror only when they point a direction (`docs/DESIGN.md`). Apple flips a speaker icon because its waves show motion [H7]; Sadim follows Apple here `[CONFIRM]`, since a sound icon is used in tabs. The address bar stays left to right and isolated (`docs/DESIGN.md`). |
| R8 | **Help icons follow the script.** A question-mark icon uses the Arabic question mark «؟» in the Arabic interface. Check: compare the help icon in both languages. | WWDC22 Get it right (to left): the Arabic question mark is the reverse of the Latin one [V2]; Right to left: localize icons that show text [H7] | Needs an Arabic variant in Saqr Icons `[CONFIRM]` with the icon set's owner. |
| R9 | **Controls keep their place and size across states.** No toolbar button appears, disappears or moves when a page loads, a tab is selected or history changes; an unavailable control is shown disabled. Selecting a tab does not resize other tabs. Check: record selecting tabs and navigating; nothing under the pointer moves. | Design principles: "Keep visuals and interactions consistent" [H1]; Flexibility: "Keep content and controls in consistent, predictable positions" [H1]; Toolbars: standard Back button [H10]. Safari 15's reversal [X1] [X2] | Back and forward always present; reload always present. Vertical tabs have fixed row height (Wasl's 8 px row radius, one size). |
| R10 | **Motion explains a change, or it does not happen.** Animate only a change of place or state the user should notice; keep it short; never block input; nothing loops; with reduced motion, motion becomes a fade or nothing. Check: every animation names the change it explains; test with reduced motion on. | Motion: "Add motion purposefully", brevity, "avoid adding motion to UI interactions that occur frequently", "Let people cancel motion" [H5]; Accessibility: Reduce Motion substitutes [H6] | Wasl's tokens: 100, 150 to 200 and 300 ms, transform and opacity only, zero with reduced motion (`docs/DESIGN.md` checklist). No shimmer, pulse or glow (`docs/DESIGN.md`, Not allowed). |
| R11 | **Controls are told from content by tone, not glass.** The frame is a solid tonal surface; no blur, translucency or refraction in the frame. Check: no `backdrop-filter` and no alpha surface in Sadim's theme files. | Layout: "Differentiate controls from content" [H2]; Materials: controls float above the content layer [H12]; the 2021 Deference theme: minimal bezels, gradients and drop shadows [H25] | Apple's means is Liquid Glass. Sadim keeps the goal and drops the material: "Surfaces by tone, not lines" (`docs/DESIGN.md`). |
| R12 | **The sidebar is the user's, and shallow.** It sits at the inline start, can be hidden with a known command, its contents can be reordered, it shows at most two levels, and nothing critical sits only at its bottom edge. Check: hide and show it from the keyboard; count nesting levels. | Sidebars: leading side, let people hide it, customize it, "no more than two levels of hierarchy", avoid critical actions at the bottom [H8] | Tabs, then tab groups one level deep. Dia allows eight levels [D7]; Sadim stops at two. Settings and Wasl stay reachable from the toolbar or menu as well as the sidebar. |
| R13 | **One toolbar row, few groups, one primary action.** At most three groups of controls; standard back and close symbols without text; one primary action, on the trailing side. Check: count groups and primary actions. | Toolbars: avoid overcrowding, "aim for a maximum of three" groups, one primary action on the trailing side, standard Back and Close [H10] | Back, forward, reload; the address bar; add-ons and the menu (`docs/DESIGN.md`). The primary action in a Sadim dialog is ink, on the inline end. |
| R14 | **Search fields say what they search and answer as you type.** Placeholder text names the scope; suggestions appear as the user types; the broader scope is the default. Check: read the placeholder in both languages; type one letter. | Search fields: placeholder for scope, start immediately, suggestions, "Default to a broader scope" [H11] | Address bar placeholder names the search engine (Nour or the user's choice). Device history and bookmarks first, Nour suggestions only when allowed (`docs/DESIGN.md`). |
| R15 | **First run is short, skippable and teaches by doing.** Every step can be skipped; nothing is asked that can be detected; no account; tips come later in context. Check: count screens and required inputs; time from launch to a loaded page. | Onboarding: "fast, fun, and optional", "Teach through interactivity", context-specific tips, "Postpone nonessential setup" [H13]; Launching: "Launch instantly", restore previous state, no logos on the launch screen [H14] | See section 7.5. |
| R16 | **Few settings, good defaults, options where the task is.** A setting exists only if a default cannot serve most people; site options live by the address bar; Ctrl+, (Cmd+, on macOS) opens settings; the last pane reopens; the system theme is followed. Check: list each new setting with the reason a default is not enough. | Settings: defaults for most people, "Minimize the number of settings", task-specific options in place, Command-Comma, restore the last pane [H16]; Dark Mode: "Avoid offering an app-specific appearance setting" [H19] | Firefox's own preferences stay, restyled (`docs/DESIGN.md`, Frame). Sadim adds no setting without a written reason. Firefox's theme choice stays for users who want it, default "follow the system" `[CONFIRM]`. |
| R17 | **Ask for access only when it is needed, and say why in one active sentence.** No pre-permission screen with a second way out; no request before the user shows interest. Check: every permission prompt has a purpose sentence with a subject and a verb. | Privacy: request only when needed, purpose strings as active sentences, a pre-alert view with one button [H17]; Design principles, Responsibility [H1] | The Wasl page chip is this rule: no chip, no page context (`docs/DESIGN.md`, Wasl panel). |
| R18 | **Words: verbs on buttons, errors near the problem with the fix, empty states with a next step.** Check: every button label is a verb; every error says what happened and what to do. | Writing: "Be action oriented", "Write clear error messages", "Provide clear next steps on any blank screens", possessives sparingly [H20] | Wasl's `docs/VOICE.md` error pattern; Arabic imperatives «شغّل», «تجاهل» (`docs/DESIGN.md`). |
| R19 | **Everything can be undone or found again.** Closing, archiving, grouping and assistant actions offer Undo or a place to restore from. Check: perform each destructive action; find the way back within two steps. | Design principles: "Help people recover from mistakes" [H1]; Accessibility: avoid time-boxed elements, dismiss by explicit action [H6] | Wasl's action cards offer Undo (`docs/DESIGN.md`); closed tabs return through Firefox's history and Ctrl+Shift+T. An Undo toast must not vanish on a short timer; it stays until the next action `[CONFIRM]` the duration with Wasl's toast. |
| R20 | **Standard shortcuts keep their meaning; everything works from the keyboard.** Check: Sadim's shortcut list shows no change to a platform or Firefox standard shortcut; every control is reachable with Tab and has a visible focus ring. | Keyboards: "Respect standard keyboard shortcuts", don't repurpose them [H21]; Accessibility: full keyboard access [H6] | 2 px focus ring in `#8A6420` on light surfaces (`docs/DESIGN.md` checklist, `SAQR_AGENT_INSTRUCTIONS.md` 2.1). The Ctrl/Cmd+Shift+J conflict in `AGENTS.md` section 7 is this rule. |
| R21 | **Targets large enough.** Pointer targets at least 24 px, touch targets 44 px, with space between. Check: measure hit areas. | Accessibility: macOS 28 by 28 pt default and 20 by 20 pt minimum, iOS 44 by 44 pt; about 12 pt padding around bezelled controls [H6] | `docs/DESIGN.md` checklist item 2 (24 px, 44 px on touch). |
| R22 | **Show something at once while loading.** Content placeholders in the shape of what comes; a progress indicator when it takes more than a moment. Check: throttle the network; the screen never sits blank. | Loading: "Show something as soon as possible", show progress [H15] | Wasl's skeletons appear after 180 ms; work in progress is an icon and words, never a spinner alone (`docs/DESIGN.md`, Wasl panel). |
| R23 | **Icons are one family.** Same size, stroke and level of detail; text and icon weights match. Check: every icon in the frame comes from Saqr Icons. | Icons: "Maintain visual consistency across all interface icons", match weights with adjacent text [H22] | Saqr Icons only; Firefox's own icons replaced where Sadim's theme reaches them `[CONFIRM]` how far (each replaced file is rebase work, `docs/DESIGN.md`). |

### 6.4 Icon direction table for R7

| Icon | In Arabic | Why |
| --- | --- | --- |
| Back, forward | Flip | Navigation in reading order [H7] |
| Sidebar toggle | Flip | It shows where the sidebar is, and the sidebar moves to the right [H7] |
| Reload | Keep | No reading direction; already in `docs/ARCHITECTURE.md` section 9 |
| Close, add, search, download, lock | Keep | No direction; the magnifier keeps one form [H7] |
| Speaker (tab audio) | Flip `[CONFIRM]` | Apple flips sound waves as forward motion [H7]; differs from Saqr Icons' current rule |
| Text alignment, list | Flip | Represents text direction [H7] |
| Help (question mark) | Arabic variant | «؟» is the reverse of "?" [V2] |
| Checkmark, clock, Sadim and Wasl marks | Keep | Universal signs and logos are never flipped [H7] |

## 7. What Sadim takes, adapts and leaves out

### 7.1 Sidebar and vertical tabs

- **Takes:** Arc's split between kept tabs and temporary tabs: pinned tabs above a line, the rest below [A11]. A
  quick switch between vertical and top tabs with one shortcut, as Dia offers [A4]. Apple's sidebar rules: inline
  start, hideable, at most two levels [H8].
- **Adapts:** temporary tabs closing on their own. Arc archived after 12 hours by default and admitted it was hard to
  get used to [A6]; Dia archives every two hours [D5]; Safari offers a day, a week or a month, and "Manually" [P6].
  Sadim offers Safari's choice, with "never" as the default `[CONFIRM]`, and closed tabs come back from history. This
  avoids the "novelty tax" [A3]: nothing disappears unless the user chose it.
- **Adapts:** Spaces. Only 5.52% of Arc's daily users used more than one Space [A3]. Sadim relies on Firefox's tab
  groups and profiles, and adds no new concept for contexts.
- **Leaves out:** gradients and colour themes per context (Sadim forbids gradients, `docs/DESIGN.md`), Easels, Boosts
  (user scripts on any site widen the attack surface; Arc called them an early experiment [A12]), Little Arc, hover
  previews of calendars and pull requests (0.4% use for Calendar Preview on Hover [A3]), and group nesting beyond two
  levels.

### 7.2 Assistant panel

- **Takes:** Dia's starting point: a chat has no access to other tabs and no write actions until the user allows
  them; content is shown before it is inserted; nothing is created in another service without the user's OK [D2]
  [D7]. Dia's @-mention of tabs as an explicit way to add a page [D4] matches Sadim's page chip.
- **Adapts:** Dia routes the address bar to chat with an on-device model [D4]. Sadim keeps the address bar for
  addresses and search, so typed text never goes to the assistant by guesswork. An "Ask Wasl" row at the end of the
  suggestions could open the panel with the typed text in the composer, unsent `[CONFIRM]`. Safari's Reader summary
  [P9] becomes "Summarize this page" in the Wasl panel, which first attaches the page by the user's click.
- **Leaves out:** Dia's Morning Brief and other proactive features that read pages the user viewed [D2]; memory
  across chats (Dia itself removed it [D4]; Wasl panel chats are temporary by default, `AGENTS.md` section 5);
  shimmer and "magic" animations [D4].

### 7.3 New tab and start page

- **Takes:** Safari's model that the user chooses and orders what the start page shows, per profile [P3] [P1].
- **Adapts:** Sadim's new tab stays a search box and shortcuts (`docs/DESIGN.md`, New tab). Safari's extra sections
  (Recently Closed, Reading List, Privacy Report) could be offered off by default in the customize panel `[CONFIRM]`.
  A background picture is the user's own, never a default image.
- **Leaves out:** Shared with You and other suggestions drawn from other apps [P3], feeds, news, Dia's Morning Brief
  [D1], and Arc's welcome-guide video on the new tab [A15].

### 7.4 Command bar

- **Takes:** Arc's habit of reaching actions by typing their names ("View Archive", "Pin to [Space]") [A6] [A11];
  Dia's Paste and Go and punycode display [D4].
- **Adapts:** Arc took Command-T for its command bar [A6]. Apple says not to repurpose standard shortcuts [H21], and
  Ctrl/Cmd+T opens a new tab in Firefox (its standard shortcut). Sadim keeps Ctrl/Cmd+T as new tab with the address bar focused; actions are
  typed in the address bar. Whether Firefox ESR's address bar actions cover this: UNVERIFIED, to check in the ESR
  source in M2.
- **Leaves out:** AI aliases that send typed text to a chatbot from the address bar (Arc's "gpt" alias [A14], Dia's
  routing model [D4]).

### 7.5 Onboarding and first run

- **Takes:** Apple's rule: fast, optional, teach by doing, tips in context, postpone setup [H13]; launch straight to a
  usable window and restore the last session [H14]. Dia's first-week tips: never more than two at a time, gone once
  the user is settled [D4]. Arc's import step [A15].
- **Adapts:** Arc's 28 screens with sign-up, colour, favorites, integrations and a video [A15] become at most three
  screens, each with Skip and Back: (1) language, Arabic and English shown side by side, preselected from the system;
  (2) import from another browser, optional; (3) search engine choice, already planned (`docs/ARCHITECTURE.md`
  section 8). Then the browser. Wasl is introduced when the user first opens its panel, not before `[CONFIRM]`.
- **Leaves out:** a required account (Arc required one [A2]; Dia requires an Atlassian account, `docs/RESEARCH.md`
  section 1), splash animations, turning on AI during onboarding (Arc offered Arc Max there [A14]), and asking to be
  the default browser before the user has used Sadim (Apple: let people experience the app first [H13]).

### 7.6 Settings

- **Takes:** Apple's settings rules: few settings, good defaults, task options in place, Ctrl/Cmd+Comma, reopen the
  last pane [H16]. Site options next to the address bar, as Orion's gear [O10] and Safari's page menu [P5] do; in Sadim that is
  Firefox's site information panel by the address bar `[CONFIRM]` what it can hold.
- **Adapts:** Firefox's preferences stay and take Sadim's tokens (`docs/DESIGN.md`, Frame). Sadim's own panes (Wasl,
  the privacy summary) are written natively in both languages. Dia unified the look of every settings pane [D6];
  Sadim gets the same by using Firefox's controls with Sadim's tokens, not by redrawing them.
- **Leaves out:** a separate in-browser appearance setting that ignores the system (Apple advises against it [H19]),
  and Orion-style long lists of power-user switches in the main settings [O11].

### 7.7 Privacy defaults

- **Takes:** Safari's posture: third-party cookies blocked and storage partitioned by default [W2]; tracking
  parameters stripped from links [W3]; private windows that lock [P10]. Orion's verifiable claim: no unexpected
  network requests, checkable with a proxy [O9]. Sadim's plan already lists every request it makes
  (`docs/ARCHITECTURE.md` section 8); publishing a "check it yourself" note beside that list follows Orion.
- **Adapts:** Firefox equivalents replace Safari's features: Enhanced Tracking Protection on Strict (planned,
  `docs/ARCHITECTURE.md` section 8). Whether Firefox ESR strips tracking parameters and can lock private windows:
  UNVERIFIED, to check on Mozilla's pages before M2. Private Relay has no Sadim equivalent; it is Apple's paid
  service [P4].
- **Leaves out:** Dia's defaults that Sadim's principles reject: product analytics with no off switch and content
  data shared by default [D2]. The assistant stays off in private windows (`docs/ARCHITECTURE.md` section 8), unlike
  any feature that reads pages on its own, such as Safari's Notify Me [N2].

### 7.8 One gap worth recording

On the pages read, Arc and Dia show no Arabic interface, and Apple's Safari intelligence features exclude Arabic
[P6] [P9]. Safari's frame does mirror [V2]. A browser whose frame, assistant and words all work in Arabic is not
shown by any of the four. Per `SAQR_AGENT_INSTRUCTIONS.md` 1.5 and 1.6 this is an internal note: public copy names
no competitor and claims only what Sadim has shipped.

## Sources

All opened on 2026-12-10.

Apple Human Interface Guidelines (read through
`https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`):

- [H1] https://developer.apple.com/design/human-interface-guidelines/design-principles
- [H2] https://developer.apple.com/design/human-interface-guidelines/layout
- [H3] https://developer.apple.com/design/human-interface-guidelines/typography
- [H4] https://developer.apple.com/design/human-interface-guidelines/color
- [H5] https://developer.apple.com/design/human-interface-guidelines/motion
- [H6] https://developer.apple.com/design/human-interface-guidelines/accessibility
- [H7] https://developer.apple.com/design/human-interface-guidelines/right-to-left
- [H8] https://developer.apple.com/design/human-interface-guidelines/sidebars
- [H9] https://developer.apple.com/design/human-interface-guidelines/tab-views (read; tab views are a macOS control
  for panes, not browser tabs, so no rule cites it)
- [H10] https://developer.apple.com/design/human-interface-guidelines/toolbars
- [H11] https://developer.apple.com/design/human-interface-guidelines/search-fields
- [H12] https://developer.apple.com/design/human-interface-guidelines/materials
- [H13] https://developer.apple.com/design/human-interface-guidelines/onboarding
- [H14] https://developer.apple.com/design/human-interface-guidelines/launching
- [H15] https://developer.apple.com/design/human-interface-guidelines/loading
- [H16] https://developer.apple.com/design/human-interface-guidelines/settings
- [H17] https://developer.apple.com/design/human-interface-guidelines/privacy
- [H18] https://developer.apple.com/design/human-interface-guidelines/branding
- [H19] https://developer.apple.com/design/human-interface-guidelines/dark-mode
- [H20] https://developer.apple.com/design/human-interface-guidelines/writing
- [H21] https://developer.apple.com/design/human-interface-guidelines/keyboards
- [H22] https://developer.apple.com/design/human-interface-guidelines/icons
- [H25] https://web.archive.org/web/2021/https://developer.apple.com/design/human-interface-guidelines/ios/overview/themes/
  (the 2021 iOS "Themes" page)

Apple videos and newsroom:

- [V1] https://developer.apple.com/videos/play/wwdc2021/10029/ (Design for Safari 15)
- [V2] https://developer.apple.com/videos/play/wwdc2022/10107/ (Get it right (to left))
- [V3] https://developer.apple.com/videos/play/wwdc2022/10034/ (Design for Arabic)
- [N1] https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/
- [N2] https://www.apple.com/newsroom/2026/06/apple-intelligence-brings-powerful-ai-capabilities-into-everyday-experiences/

Apple Support:

- [P1] https://support.apple.com/en-us/105100 (profiles)
- [P2] https://support.apple.com/guide/safari/group-tabs-ibrwa2d73908/mac
- [P3] https://support.apple.com/guide/safari/customize-your-start-page-ibrw01514823/mac
- [P4] https://support.apple.com/en-us/102602 (Private Relay)
- [P5] https://support.apple.com/en-us/120682 (Distraction Control)
- [P6] https://support.apple.com/guide/safari/tabs-ibrw1045/mac (Tabs settings, macOS 27)
- [P7] https://support.apple.com/guide/safari/customize-the-safari-window-ibrw1012/mac
- [P8] https://support.apple.com/guide/iphone/change-the-layout-ipha9ffea1a3/ios
- [P9] https://support.apple.com/guide/safari/hide-distractions-when-reading-sfri32632/mac (Reader)
- [P10] https://support.apple.com/en-us/105028 (Locked Private Browsing)
- [P11] https://support.apple.com/guide/mac-help/if-a-webpage-or-link-wont-open-on-mac-mchlp2732/mac
- [P12] https://support.apple.com/ar-sa/guide/safari/welcome/mac (Arabic Safari user guide)
- [P13] https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac

WebKit:

- [W1] https://raw.githubusercontent.com/WebKit/WebKit/main/Introduction.md
- [W2] https://webkit.org/tracking-prevention/
- [W3] https://webkit.org/blog/15697/private-browsing-2-0/
- [W4] https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
- [W5] https://webkit.org/blog/13966/webkit-features-in-safari-16-4/
- [W6] https://webkit.org/blog/18325/webkit-features-for-safari-27-0/

Press and third parties (used only where marked):

- [X1] https://appleinsider.com/articles/21/10/27/apple-releases-safari-151-for-macos-big-sur-and-catalina-with-traditional-tab-design
- [X2] https://www.tempertemper.net/blog/apple-dials-back-the-safari-15-for-macos-redesign
- [X3] https://9to5mac.com/2026/06/09/heres-everything-new-coming-to-safari-on-macos-27-golden-gate/

Arc (help center articles read from Internet Archive captures, 2025 and 2026):

- [A1] https://arc.net/
- [A2] https://arc.net/faq
- [A3] https://browsercompany.substack.com/p/letter-to-arc-members-2025
- [A4] https://web.archive.org/web/20261122063042/https://resources.arc.net/hc/en-us/articles/44413577819159-Arc-Sunset-Frequently-Asked-Questions
- [A5] https://web.archive.org/web/2025/https://resources.arc.net/hc/en-us/articles/19228064149143-Spaces-Distinct-Browsing-Areas
- [A6] https://web.archive.org/web/2025/https://resources.arc.net/hc/en-us/articles/19228855311127-Auto-Archive-Clean-as-you-go
- [A7] https://web.archive.org/web/2025/https://resources.arc.net/hc/en-us/articles/19235387524503-Little-Arc-Quick-Lookups-Instant-Triaging
- [A8] https://web.archive.org/web/2025/https://resources.arc.net/hc/en-us/articles/19212718608151-Boosts-Customize-Any-Website
- [A9] https://web.archive.org/web/2025/https://resources.arc.net/hc/en-us/articles/19231142050071-Easels-Capture-Create
- [A10] https://web.archive.org/web/2025/https://resources.arc.net/hc/en-us/articles/19335302900887-Peek-Preview-Sites-From-Pinned-Tabs
- [A11] https://start.arc.net/cure-tab-overload
- [A12] https://start.arc.net/paint-the-internet
- [A13] https://web.archive.org/web/2026/https://resources.arc.net/hc/en-us/articles/20498293324823-Arc-for-macOS-2024-2026-Release-Notes
- [A14] https://web.archive.org/web/2025/https://resources.arc.net/hc/en-us/articles/20498377604887-Arc-for-macOS-2023-Release-Notes
- [A15] https://pageflows.com/post/mac-os/onboarding/arc/ (third-party recording of Arc's onboarding)

Dia:

- [D1] https://www.diabrowser.com/
- [D2] https://www.diabrowser.com/security
- [D3] https://www.diabrowser.com/plans
- [D4] https://www.diabrowser.com/changelog
- [D5] https://www.diabrowser.com/release-notes/latest (1.61.0)
- [D6] https://www.diabrowser.com/release-notes/1-56-make-yourself-at-home
- [D7] https://www.diabrowser.com/release-notes/1-57-find-your-flow
- [D8] https://www.diabrowser.com/skills/fact-check (loads the home page)

Orion:

- [O1] https://kagi.com/orion/
- [O2] https://help.kagi.com/orion/features/compact-tabs.html
- [O3] https://help.kagi.com/orion/features/vertical-tabs.html
- [O4] https://help.kagi.com/orion/features/focus-mode.html
- [O5] https://help.kagi.com/orion/features/dynamic-window-color.html
- [O6] https://help.kagi.com/orion/browser-extensions/macos-extensions.html
- [O7] https://help.kagi.com/orion/orion-plus/orion-plus.html
- [O9] https://browser.kagi.com/faq.html
- [O10] https://blog.kagi.com/orion-features
- [O11] https://blog.kagi.com/orion (Orion 1.0)
- [O12] https://blog.kagi.com/update-orion-linux-windows
- [O13] https://help.kagi.com/orion/features/low-power-mode.html
- [O14] https://apps.apple.com/us/app/orion-browser-by-kagi/id1484498200
