# Sadim: interface principles

Sadim follows Wasl's interface rules and writing voice: `docs/UI_PRINCIPLES.md` (twelve checkable rules: targets,
type, Arabic reading, line length, direction, motion, one primary action, streaming, contrast, rails, errors,
reflow) and `docs/VOICE.md` (answer first, plain words, the error pattern, the English and Arabic word list) in
`SaqrCorp/Wasl`. This page adds only what a browser needs. Where this page and those two disagree, those two win
and this page is corrected. The palette and contrast contract are in `SAQR_AGENT_INSTRUCTIONS.md` section 2. Tokens,
type, density, states and every allowed motion are in `docs/design/SYSTEM.md` (2026-12-11), with mockups, a reference
board and before and after pages beside it.

## The feeling

Calm, quiet, out of the way. The page is the content; Sadim is the frame. A user should see the web first, then a
thin, tidy frame, and Wasl only when they ask for it.

## Not allowed ("AI slop")

The owner has rejected these in Wasl (`.agents/memory/calm-chat-ui.md` and `no-glow-dots.md` there). None appears in
Sadim:

- Coloured side stripes on cards, notices or panels.
- Pastel tinted boxes as decoration (a tint is allowed only to mark a state, and then with words).
- An icon on every line or every menu item; icons only where they help find or recognise.
- Any icon that is not Saqr Icons (outline, 24 grid, 1.75 stroke, square caps), and emoji used as icons. Icons mirror
  right to left only when they point a direction (`docs/ICON-LICENSES.md`).
- Gradients, gradient text, glows, halos, pulsing or glowing dots.
- Glass anywhere but the sidebar layout's frame and the new tab, and any shadow under glass (owner, 2026-12-16;
  `docs/design/SYSTEM.md` section 1.4).
- Status-pill clutter: badges and chips that repeat what the screen already says.
- Uppercase eyebrows, emoji, sparkles as decoration, dashed borders.

## Frame

Sadim's frame is Firefox's browser interface, restyled with Sadim's own tokens through Sadim's theme files, not
rebuilt (direction A "Inset", `docs/design/IDENTITY.md`). Firefox's own pages (settings, `about:addons`, dialogs) keep their layout and take the same tokens
`[CONFIRM]` how far to restyle them: every restyled Firefox file is work on each yearly rebase
(`docs/ARCHITECTURE.md` section 1).

- **One toolbar row** on desktop: the sidebar button, back, forward, reload, the address bar between Firefox's two
  springs, downloads (once there is one), extensions, the menu (`browser.uiCustomization.state` in
  `settings/prefs.js`). Settings opens from the main menu only. Tabs start above the address bar (2026-12-17,
  back in line with public `main` and `.agents/memory/two-tab-layouts.md`); one switch moves them into Firefox's
  sidebar at the inline start, laid out like Arc (pinned tabs as a grid, the tab list, history, bookmarks and Wasl,
  then spaces at the bottom), with the address field still in the top toolbar (owner, 2026-12-11 for both layouts;
  `docs/research/tab-layouts.md`). Tab groups in the sidebar show the folder
  icon (owner, 2026-12-11). The owner asked on 2026-12-18 "why making new tab button is not clear? why there is two
  '+' buttons?"; SaqrCorp/SadimBrowser #128's answer is one written "+ New Tab" row as the window's only new tab
  button in the sidebar, with spaces shown from the second space (`.agents/memory/decisions-2026-12-18.md`, not yet
  built here).
- **Glass in the sidebar layout** (owner, 2026-12-16): the frame round the page is one sheet of glass over the new
  tab's picture of the day, blurred, with the page as a panel inset 6 px and a thin light line round it, no shadow.
  Sadim's own: the frame's tone, steel and violet, never gold; a user theme, high contrast, reduced transparency and
  private windows keep the flat frame (`docs/design/SYSTEM.md` section 1.4, `tabs/tabs.css`). The owner asked on
  2026-12-18 "on compact/focus mode why u removed the curved edges glassy?"; SaqrCorp/SadimBrowser #129's answer
  keeps the glass in focus mode: the line stays glass and the sidebar floating over the page is a glass panel with
  the page card's corners (`.agents/memory/focus-mode.md`, not yet built here).
- **Surfaces by tone, not lines.** The chrome is one neutral surface a step from the page (glass in the sidebar
  layout); the active tab takes the page's surface, as in Wasl's sidebar rows.
- **Colours from Sadim's mark, never Saqr Tech's** (owner, 2026-12-11; `.agents/memory/no-saqr-colours.md`): violet
  (`#6c4f98`, `#a795c1` dark) marks the selected Settings section and primary buttons; steel (`#3a5a7a`, `#899caf`
  dark) is the focus line. No gold and no Saqr ink; only the Wasl panel keeps Wasl's colours. The selected tab is
  marked by tone and a 1 px line, not a coloured indicator. Values and contrasts: `docs/design/IDENTITY.md` section 6.
- **Focus is a 1 px line** in `--sadim-focus` on the address bar and the new tab's box: no ring, no glow, no shadow,
  at least 3:1 against what is beside it (`docs/design/IDENTITY.md` section 8).
- **Type:** Sora for Latin and IBM Plex Sans Arabic for Arabic on the whole chrome, bundled; one UI size (13 px), one
  small size (12 px), weight 500 for the selected tab and headings; Plex Arabic is drawn at 14 px (`size-adjust: 108%`) with its own
  ascent and descent, so no hamza, dot or tanwin is clipped (`docs/design/IDENTITY.md` section 7).
- **Firefox's shapes and spacing** (owner, 2026-12-11): buttons, toggles, checkboxes, cards, menus, panels and
  address bar rows keep Firefox's radii, padding, row heights, type sizes and shadows, so a Sadim surface beside a
  Firefox one shows no seam. Sadim changes their colours only; the accent tints the focused or selected item. No
  pills, no shadowed cards, one toggle (Firefox's `moz-toggle`) and one checkbox (`moz-checkbox`). The address bar
  and the new tab keep the radii of the owner's concept.
- **Radii:** 4 px small controls, 8 px buttons, fields, rows, tabs and menus, 12 px at most; no pills (owner,
  2026-12-11; `docs/design/SYSTEM.md` section 3).
- **Every value is a token** (`tokens.css`), and every layout rule uses logical properties.
- **How it is built (2026-12-10):** `theme/toolkit/themes/shared/sadim/tokens.css` sets Firefox's own design tokens
  (surfaces, text, accent, buttons, fields, tabs, panels, menus) to Sadim's colours in light and dark. Firefox keeps its
  tokens in cascade layers; Sadim's rules are not layered, so they win without `!important`. A user theme and high
  contrast mode keep Firefox's values. `content.css` styles the new tab and Firefox's pages, `browser.css` the few
  frame rules tokens cannot reach (separators, the inset page, the focus line). The faces are Sora and IBM Plex Sans
  Arabic (OFL-1.1), packaged with the theme (`patches/0152`).

## Motion

Owner rule, 2026-12-11: no animation by default. Something moves only when the motion shows where it came from or
went (a panel opening from its button, a tab closing, a menu dropping from its trigger), as Chrome, Safari or macOS
move the same element. Openings and closings are short opacity and position changes (150 to 250 ms, ease-out in,
ease-in out); hover, focus and press change colour only (100 ms or instant); progress is a determinate bar where
there is real progress. No entrance animations, staggered lists, fades on text being read, shimmer, glows, pulses,
bounces, overshooting springs, parallax, gradient motion, animated icons, hover lifts, shadows or scaling, count-ups,
typing effects or confetti. With reduced motion (`prefers-reduced-motion`, `ui.prefersReducedMotion`) every change
is instant. Firefox's own motion stays where it follows this rule. The full table lives in `docs/design/SYSTEM.md`
(design-system work).

What Sadim's own code does now: on hover or focus a new tab shortcut only takes the hover colour, at once; its tile
does not grow, lift or gain a shadow (Firefox's hover shadow and Nova growth are removed), and its menu button
and pin appear at once instead of Firefox's delayed fade. The new tab's customise panel opens with a 150 ms opacity
change and a 4 px move, only when reduced motion is off, and closes at once; nothing else on the new tab moves. The
Wasl panel has no motion (its loading icon is still, beside the words). Menus and toolbar panels open in 150 ms with a 4 px move from the button and close at once; reduced motion makes both instant (owner, 2026-12-17, `docs/design/SYSTEM.md` section 5.3).

## Address bar

- Shows the host in full ink and the rest of the address muted; the full address on focus.
- Always left to right and isolated, in both interface languages.
- A connection problem is words ("Not secure", «غير آمن») beside an icon, never colour alone.
- Suggestions: Firefox's order and rules (history and bookmarks on the device, then the engine's suggestions after
  the second character). The engine is Nour, so typed text goes to Saqr Tech's search, as it would to any default
  engine; the switch is in Settings, Search. No trending searches in an empty address bar.

## Wasl panel

The owner found the panel messy on 2026-12-18 ("wasl needs some ui improvements its messy the side panel has broken
layout") and said "the other side panels are not looking that satisfying or their UIs are not matching the browser
ui". SaqrCorp/SadimBrowser #128's answer (`.agents/memory/decisions-2026-12-18.md`) draws the panel as the sidebar's
own pages, with the Shapes rule in its `docs/DESIGN.md`: cards 24 px with Firefox's 8 px controls and rows inside,
menus and notification bars 12 px, no pills; steel for the primary button and focus; Wasl's gold only on its mark,
send, the account and the browse switch. Firefox's other sidebar pages share that look. Its 24 px card corner is
larger than the 12 px this file allows (Radii, above), the corner SadimBrowser-internal #80 leaves to the owner. The
second bullet's 4 px radii and gold focus describe this repository's panel until #128 is ported.

- Opens in the sidebar, on the sidebar's side: the inline start by default (left in English, right in Arabic), or
  wherever the user moved the sidebar (owner, 2026-12-10). 360 to 480 px wide, resizable; a bottom sheet on a phone.
  It is Firefox's sidebar showing the built-in Wasl add-on (`docs/ARCHITECTURE.md` section 5).
- Uses Wasl's chat view: answer as plain text in one column, actions on hover. Flat, like Firefox's own sidebar
  panels (owner, 2026-12-11): buttons on Firefox's 4 px radius, never pills; no shadows; the user's message on a
  flat tinted block at 8 px; the composer a 1 px box at 4 px with a square-ish send button; keyboard focus a 2 px
  gold outline, the composer's a gold border.
- **The page chip** is the one new element: the page's title and host, a remove button, and a preview of the exact
  text that will be sent. No chip, no page context.
- **Action cards** follow the playground's `ActionCard`: one sentence that says what will happen with the real
  values ("Close 4 tabs: …", «أغلق ٤ تبويبات: …»), then Run and Dismiss. Arabic buttons are imperative verbs
  («شغّل», «تجاهل»). After it runs, the card says what happened and offers Undo when it can.
- Work in progress is an icon and words ("Reading the page", «جارٍ قراءة الصفحة»), never a spinner alone.
- **Page actions** sit in the page's context menu under one Wasl submenu: "Summarise this page" «لخّص هذه الصفحة» and
  "Ask about this page" «اسأل عن هذه الصفحة» on a page; "Explain the selection" «اشرح النص المحدد» and "Translate the
  selection" «ترجم النص المحدد» on selected text. Each opens the panel. Summarise, Explain and Translate send at once
  with a short request in the user's language; Ask attaches the page and puts the cursor in the box. The message
  says what went with it: "Page sent" «أُرسلت الصفحة» or "Selection sent" «أُرسل النص المحدد», with the page's
  title. Firefox's "Ask Wasl" chatbot items are hidden, so Wasl appears once in the menu.

What ships now (`extensions/wasl/`, 2026-12-10): sign-in (email and password, a second factor, guest), an empty
chat that says Wasl sees only what the user writes and attaches, the page chip with a Preview of the exact text,
"Waiting for Wasl" and "Wasl is writing" as icon and words, Stop, New chat, and notices that follow Wasl's error
sentences: calm ones (busy, allowance spent, stopped) in the text colour, errors in the danger colour, always with
the info icon, never an alarm icon. A failed question goes back into the box with its page, ready to send again.
The panel's own bar names only who is signed in and "Temporary chat": Firefox's sidebar header already says
Wasl. Action cards wait for the app tools (M4). The panel sits wherever the sidebar is (inline start by default,
so right in Arabic) and keeps its content usable at 390 px; the browser window cannot be narrower than about
640 px.

## Add-ons catalogue

Sadim's add-ons page lists add-ons from addons.mozilla.org (`docs/ARCHITECTURE.md` section 10).

- Search first, then a short list chosen by Saqr Tech, then categories. No ratings badges, download counters or
  "trending" lists.
- Each listing shows the add-on's name, its own summary (in Arabic only when the developer wrote one; otherwise the
  English text, marked with `lang="en"` and `dir="ltr"`), its permissions in plain words, and its licence.
- The install button says what will happen («أضِف إلى سديم», "Add to Sadim") `[CONFIRM]`; Firefox's own permission
  prompt follows.
- The page says, in both languages, that add-ons come from Mozilla's add-ons site and are signed by Mozilla.

## New tab

Sadim's own (owner, 2026-12-17; `.agents/memory/new-tab-hero.md`): the picture of the day, and in the middle only
the plain mark and the search box (Nour, or the engine the user chose). Everything else is one row of cards at the
bottom of the window: Today (the time, the date and the weather, with the Hijri date and Ramadan's times when those
switches are on), SShield (what it blocked this week, or in total when the user picks All time, counted on the device and cleared
with history, shown once it has blocked something, never a zero), Where you left off (the newest three Read later pages and closed tabs,
then the week's visited pages no tab has open, so it has three lines; read on the device, shown once there is one), and Headlines from Nour. Headlines is off: its card offers one
switch, says "Today's news in your language.", and has a button that hides the card (`sadim.home.news.offer`). On the picture the
cards are soft fills with no line and no shadow, light in light and a mid grey in dark, and the search box is
neutral, white in light and a dark grey in dark, over the picture greyed (`docs/design/SYSTEM.md` section 1.4).
The one control on first sight is the customise button at the top inline end; the mark, Shortcuts and News are
switches in its panel. Ideas are taken from other browsers, never copied, and improved (`docs/design/IDENTITY.md`
row I31). No default or pinned tiles: the shortcuts, once on, are the sites the user visits most, ranked by Firefox's frecency
(`browser.newtabpage.activity-stream.default.sites` is empty). The regional blocks are off; each is one
click in the customise panel (Home page blocks, below). No search shortcut tiles. At most one sponsored shortcut,
after the user's own, labelled «إعلان» / "Sponsored" as plain muted text on its own line under the name (Firefox's
own label, in Saqr slate), never gold and never animated; built and off until the owner publishes a list
(`docs/MONETIZATION.md`, #24). Sites the user visits that Sadim knows get their bundled icon (`newtab/tippytop/`).
The picture's credit sits behind an info button at the bottom inline end.

Flat and typographic, on Firefox's layout and spacing (owner, 2026-12-11). The sponsored shortcuts (PR #24) follow
the same spec:

| Part | Spec |
| --- | --- |
| Mark | On by default (`browser.newtabpage.activity-stream.hideLogo` false, "Sadim mark" in the panel), above the panel. The plain one-colour mark (a mask of `sadim-mark-white.svg` painted in `--newtab-wordmark-color`): black on light, white on dark and on the picture; no tile, gradient or background; 64 px high, centred. The wordmark beside it in the same colour: "Sadim" in Sora SemiBold, «سديم» in IBM Plex Sans Arabic Bold until the owner draws an Arabic wordmark `[CONFIRM]`. The new tab's tab icon is the same plain mark (`patches/0153`) |
| Cards | 272 px wide (Headlines 248 px), radius 8, every card in the row as high as the tallest one's content, so the row has one top edge and one bottom edge and no fixed height leaves a card half empty, with a card's last line (a link, the Headlines switch) on its bottom edge (review of 8826661); a secondary line that wraps is balanced (`text-wrap: balance`), never one word alone; Where you left off one line per page, its title cut with an ellipsis and its time or "Read later" at the end; a 16 px Saqr Icons icon and a title at 16/24 (17 in Arabic), weight 600; lines at 14/20 (15/24 in Arabic); hierarchy by size and weight, not by fading. Light: `rgb(250 250 252 / 0.78)`, text `#1c1e24`, secondary `#3d424b`. Dark: `rgb(106 108 116 / 0.85)` over the picture halved, text white, secondary `#f6f7fa`. Fixed at the window's bottom when it is 960 by 640 px or larger, in the page's flow below that. No card fades in on load |
| Search box | 52 px, Firefox's 6 px radius, no pill, no line at rest (owner, 2026-12-16). On the plain page: a soft fill one step off the page (`#f1f1f5` / `#2a2b30`), no shadow. On the picture (owner, 2026-12-17): white at 92% in light, `rgb(34 35 41 / 0.86)` in dark, over the picture blurred and greyed (`SEARCH`). Only while focused a 1 px steel line (`--sadim-focus`); no ring or glow |
| Shortcut | 88 px wide. A 48 px circle (owner, 2026-12-11; it was a square at 8 px radius) on a flat tone (`#ebebe8` light, `#222328` dark): a bundled icon sits in it at 32 px, a small favicon at 24 px; a site with no icon shows its first letter as plain text, never a coloured disc. No border, no shadow, no growth on hover (`homepage/lib/home.css`) |
| Label | Sora (IBM Plex Sans Arabic in Arabic), the primary text colour, one line, cut with an ellipsis |
| Hover and focus | The whole shortcut takes a flat tint (`rgb(20 21 27 / 0.05)` light, `rgb(255 255 255 / 0.06)` dark) at 8 px; keyboard focus is a 1 px steel outline (`--sadim-focus`) | The concept's nebula photo is not shipped: its licence is unknown and this document allows no gradients.

### Home page blocks

The new tab is Firefox's page with Sadim's blocks added by `homepage/lib/SadimHome.mjs` (research and decisions:
`docs/research/home-page.md`). The default is the picture, the clock, the weather and the search box; everything
else is off until the user turns it on, with one click on the page or in the customise panel:

| Block | Default | What it shows |
| --- | --- | --- |
| Background | Picture of the day | Wikimedia Commons' picture of the day (landscape only), fetched once a day by the parent process; its title, author, licence and source open from the info button at the bottom inline end. No veil covers the picture: every text or button on it sits on glass, the card tint `rgb(10 11 14 / 0.7)` over the blurred picture; text on the picture is white (7.5:1 or more on a white picture; `docs/design/IDENTITY.md`, row I22). In the sidebar layout the same picture, blurred, is the frame's glass. Plain is the page colour (`#ffffff`, `#18191c` dark); Sadim is a flat `#191929`, the mark's colours at 30% over black (`wallpaper.svg`). Until the day's picture is saved, and offline, the page shows the Sadim picture. The mark above the search box is white on a picture |
| Greeting, date and clock | On | On the panel's head: "Good morning" («صباح الخير») by the hour and the Gregorian date (and the Hijri date when that regional row is on) at the inline start, the time at the inline end. A private or Tor window shows the clock and date only |
| Privacy | Off | Trackers Sadim blocked this week, counted on this device, and no time figure; opens `about:protections` |
| Weather | On | One line before the time on the panel's head: icon, temperature, condition and place; the city is picked in the customise panel. One request to Nour's `/api/v1/here`, which reads the city from the connection as any site can; a picked city wins. Only while the new tab is visible, cached 30 minutes, hidden on failure, never in a private or Tor window |
| News | Off | Headlines from Nour (`sadim.home.news.endpoint` `[CONFIRM]`) in the interface language; hidden when empty |
| Prayer times and qibla | Off | Worked out on the device for the chosen city (adhan, `homepage/lib/adhan.mjs`), the qibla as a still needle |
| Ramadan times | Off | Suhoor and iftar under the clock, only in Ramadan |
| Arabic-Indic digits | Off (Western digits) | The new tab's numbers in Arabic-Indic digits |

Regional rows (Hijri, prayer, Ramadan, digits) are off by default in every region, MENA included (owner,
2026-12-11), and use the `sadim.regional.*` prefs shared with the Regional Settings section. The owner's rule of
2026-12-18 (`.agents/memory/regional-by-os-region.md`) shows them only in MENA, where the Hijri date starts on and
prayer and Ramadan times start off. Elsewhere the page draws no Hijri date, prayer or Ramadan times and no switch
names them, and the digits keep their own setting. SaqrCorp/SadimBrowser #133 builds it, not yet here.

The gear at the top inline end opens the customise panel, a `<dialog>` under the button with Firefox's own controls
(`moz-radio-group`, `moz-toggle`, `moz-select`, `moz-input-search`): Layout ("Search only": search on the plain page;
"Picture", the default: the picture, search, the clock and the weather; "More": adds privacy and news), Background, the blocks,
the regional rows and the city. A layout never changes a regional row. Firefox's own customise button is hidden;
the same rows are in Settings, Home, and its "Choose a wallpaper" link opens this panel (`about:home#sadim-customize`).
No prompt, nag, upsell or assistant appears on the page.

## Settings

Firefox's Settings, with Sadim's sections: the first is General (default browser, import, backup, profiles), not
"Account and sync", because Sadim has no accounts; no Mozilla account card and no Firefox Labs (`patches/0046`).
Each section is Firefox's own config, with Firefox's controls (see "Firefox's controls" above). The default browser
line is plain: "Sadim is not your default browser." «سديم ليس متصفحك المبدئي.» The default browser question appears
at most twice, with "always check" unticked.

## Words

From Wasl's `docs/VOICE.md`, plus browser terms:

| Concept | English | Arabic | Avoid |
| --- | --- | --- | --- |
| Tab | tab | تبويب (decided 2026-12-10) | علامة تبويب (long), لسان (Firefox's Arabic term, replaced by the overlay) |
| Address bar | address bar | شريط العنوان | URL bar, omnibox (in UI) |
| Bookmark | bookmark | إشارة مرجعية | مفضلة (in UI) `[CONFIRM]` |
| History | history | السجل | التاريخ |
| Private window | private window | نافذة خاصة | Incognito, التصفح المتخفي |
| Download | download | تنزيل | تحميل (ambiguous with loading) |
| Attach this page | Attach this page | أرفق هذه الصفحة | Share page context |
| Run / Dismiss | Run, Dismiss | شغّل، تجاهل | OK, Yes, No |
| Search engine | search engine | محرك البحث | |
| Add-on | add-on | إضافة `[CONFIRM]` | extension (in UI) |
| Sadim, Nour, Wasl | Sadim, Nour, Wasl | سديم، نور، وصل | Latin names inside Arabic text |

## Concepts

`docs/design/home-en.svg` is the owner's concept drawing of the new tab with the Wasl panel (2026-12-10). It is a
design concept, not a specification: its text, pictures and products are placeholders. The summary panel is Wasl's,
with its sources, and an Arabic concept is still to be drawn. The results-page concept belongs to Nour, a separate
project, and lives in `SaqrCorp/NourSearch` (`docs/design/results-en.svg`).

`docs/design/Branding.svg` is the owner's brand board (2026-12-10). Its first row is the Sadim mark, on the indigo
to purple gradient tile and on white; `scripts/make-branding-art.py` exports it to `brand/sadim/` and renders every
icon from it. Rows 2 and 3 are the owner's marks for Zaki and Nour, in the same board: row 2, the gradient rounded
square, is the Zaki assistant's; row 3, the black and white "N", is Nour's, exported in `SaqrCorp/NourSearch`.
Neither goes into Sadim's application branding. `docs/design/Elements.svg` is the owner's concept of the browser
frame with a sidebar, cards, search suggestions and an assistant panel. Its "Zaki Ai" panel label is superseded:
the panel is Wasl, with the Wasl mark from `SaqrCorp/Wasl` (owner, 2026-12-10;
`.agents/memory/assistant-is-wasl.md`), and the Zaki mark is not used in Sadim. It is a concept: the third-party
logos in it are placeholders and never ship.

### Where the product departs from the concepts

| Concept | What ships | Why |
| --- | --- | --- |
| Nebula and road photo behind the new tab | A plain tonal surface; the customize panel offers colours and the user's own picture | The photo's licence is unknown; no gradients (Saqr rule) |
| Nour logo and "Search in Nour or write a question" | Firefox's search box with the default engine's name | Nour is not deployed, and a built-in add-on cannot add an engine (`docs/ARCHITECTURE.md` section 8) |
| A profile picture at the bottom of the tab sidebar | Firefox's sidebar tools (Wasl, history, bookmarks) | Sadim has no accounts or Sync yet |
| Assistant header with a "..." menu and a history icon | One line: who is signed in and "Temporary chat", then New chat and Sign out | Chats are temporary by default; nothing to list |
| "Creative Mode" switch, messenger icons, weather widget | Not shipped | No such Wasl feature; third-party logos never ship; the weather card calls Mozilla's servers |
| Square tiles | 48 px squares at an 8 px radius, flat, no shadow | Flat and typographic on Firefox's layout (owner, 2026-12-11) |

## Checklist for a screen

1. Both languages, light and dark, at 320 px and 1366 px: nothing cut, no sideways scroll.
2. Every control at least 24 px (44 px on touch), with a visible 2 px focus ring.
3. Text contrast 4.5:1, control edges 3:1.
4. Arabic: right to left throughout, imperative buttons, Arabic punctuation, 13 px smallest step, no italics.
5. Motion only from the table in `docs/design/SYSTEM.md` section 5.3; instant with reduced motion.
6. Errors say what happened, what to do, and offer the way out (Wasl `docs/VOICE.md`, "Writing errors").
7. Nothing from the "Not allowed" list.
