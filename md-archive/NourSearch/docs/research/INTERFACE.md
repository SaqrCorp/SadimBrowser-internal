# How search engines draw the home, the field, suggestions, results and settings (read 2026-12-12)

The owner asked on 2026-12-12 for a livelier Nour: a full-bleed picture of the day on the home, a short grounded
message under the field with two cards, a distinctive field with a Search / Ask switch inside it, a suggestion list
that is one surface with the field, a results page with tabs, filter chips, site icons, breadcrumbs and bold matches,
an entity panel with a picture, and settings as a floating rounded panel. This file collects what DuckDuckGo, Bing,
Yandex, Brave Search, Google, Kagi and Startpage do on those five screens, what their own help pages and blogs say,
what users say about them, and what the accessibility guidance requires. It ends with decisions I1 to I20.

Research names products. Nour's interface never names another engine (`AGENTS.md`, `worker/` contract).

## Method

- Sources were opened from the sandbox between 2026-12-12 and 2026-12-13 UTC (the session crossed midnight). Each
  source row in section 8 gives the day it was read. "Opened" means the page's text was fetched and the quoted
  words were found in it. "Search result only" means the page could not be opened and only a search engine's
  snippet was seen: such claims are marked UNVERIFIED.
- Pages were fetched with a plain HTTP client and reduced to text; nothing was signed in to, accepted or clicked.
- Screens were not captured again for this file. Where a claim rests on a picture, it is one of the repository's
  own captures: `docs/design/board/` (2026-12-11, 1280 by 900 desktop, a data-centre address) and
  `docs/research/captures/2026-12-10-home/`. Engines treat data-centre traffic differently (board README), so a
  capture shows what this sandbox saw, not what a reader at home sees.
- Reddit refused every request (HTTP 403 on www, old and api hosts); Reddit threads appear only as search results
  and are marked so. Hacker News was read through its Algolia API; App Store reviews through Apple's public RSS feed.
- Measurements here are counts and quotes, not user studies. No claim of what readers prefer is made beyond the quotes.

## 0. What the repository already has, and what this file adds

| Document | Already covers | This file adds |
| --- | --- | --- |
| `docs/research/HOME_PAGES.md` | 44 captures of 11 home pages: bytes, requests, what is dynamic; Bing's daily picture, credit and Info (section 2); patterns (section 3); a decision map (section 4) | How the picture's text stays legible, the in-field switches, DuckDuckGo's message and cards, Startpage's switch |
| `docs/research/RESULTS_PAGES.md` | One result's parts, modules, the article panel, tabs, where settings live (sections 2 to 7) | Filter chips mapped to parameters, the breadcrumb and bold rules, entity panel data, settings as an anchored panel |
| `docs/research/ENGINES.md` | Apple's principles, WCAG 2.2, the APG combobox row in its decision map (section 9) | The combobox's keys in detail, Alt+Enter conflicts, the dialog and radio patterns for settings |
| `docs/research/feedback/engines-a.md`, `engines-b.md` | Praise and complaints per engine (Bing's MSN clutter, DuckDuckGo's AI answers) | Complaints about these five screens specifically, dated December 2026 where possible |
| `docs/research/feedback/features.md` | Loved and hated features; proposal 3, an option to hide AI answers | The Ask button pressed by mistake, the Search button removed, feed settings that do not persist |
| `docs/design/shortcuts/RESEARCH.md` | Shortcut tiles under the box | Nothing on tiles; this file leaves them as they are |
| `worker/public/nour.js` | The suggestion combobox with recent searches (clock, cross, Shift+Delete, `localStorage` only), `aria-activedescendant` | The completion in bold, the Ask row, the remove control's name |
| `worker/test/home.test.ts` | One flat shade over the whole picture, the cards solid, worst contrast over the eight corners of the colour cube, no `gradient(` and no `backdrop-filter` | Text protection only behind text, as Material advises (section 1.3) |

## 1. Home page

### 1.1 What each engine shows

| Engine | What is on the first screen | Source |
| --- | --- | --- |
| Bing | A full-bleed daily photograph behind the field ("Bing has a new homepage image every day"). Hovering the headline in the lower right shows a caption; clicking it shows more; "&lt; or &gt;" show "the last seven days of images"; most images can be downloaded; under Customize: "Show menu bar", "Show news and interests", "Show homepage image" | S1 |
| Bing (capture) | The photo fills the window; a darker band at the top carries the header; the caption "Breath of the wild" sits in a solid dark chip with a pin icon; full-screen and arrow buttons are solid dark squares; a row of news picture cards and a feed with "Top stories" and weather start at y 660 of 900 | S2 |
| DuckDuckGo | The field with a Search / Ask AI switch inside its end; under it a dismissible notice "OPTIONAL Toggle to private AI chat or disable in settings"; the headline "Switch to DuckDuckGo. It's private and free!"; two white rounded cards: "Make DuckDuckGo your default search engine" (button "Set As Default Search") and, marked "RECOMMENDED", "Add our free extension to block web trackers" (button "Add Extension"); "Trusted by tens of millions worldwide!"; an "AI Settings" button at the lower right | S4 |
| Google | The Doodle; a field with a plus, voice, Lens and an "AI Mode" pill inside it; under it chips "Create images", "Ask about files", "Brainstorm", "I'm Feeling Lucky"; no "Google Search" button; "Settings" in the footer | S5 |
| Yandex (ya.ru) | City, weather and dollar chips at the top left, a weekend forecast card, a centred field with the Yandex mark at its start and an "Alice AI" pill at its end, then a feed of shop and video cards; services, sign-in and a menu button at the top right | S7; the informers "allow you to track weather and exchange rates in real time" (S8, Russian, translated) |
| Brave Search | Logo, a field ("Ask anything, find anything..."), voice, an "Ask" button next to the search button, a settings gear, a card for the Brave browser | S3 (section 2); S15 |
| Kagi | Signed out: a page about Kagi with a Turnstile box (S3). Members can restyle "search and landing pages" with custom CSS (S10). The members' home itself: UNVERIFIED (login wall, `kagi-settings-desktop-login.jpg`) | S3, S10 |
| Startpage | Logo, a field with a two-segment switch at its start (a magnifier and a price tag), a dismissible "Holiday shopping without the tracking" card with category chips, an "Install on Chrome" bar at the bottom | S6; the settings page offers "Promotional messaging: Turns on Startpage promotional content on homepage and search results page" (S12) |

### 1.2 Patterns

- **One picture, one credit.** Only Bing puts a full-bleed photograph behind the field. Its caption and controls do not
  sit on the bare photo: they sit in solid dark chips and a darker band (S2). The caption names a place and a credit;
  the help page says some pictures cannot be downloaded "If licensing restrictions don't allow" it (S1).
- **The message under the field sells.** DuckDuckGo's and Startpage's homes use the space under the field for their
  own products (extension, default search, browser install, a shopping campaign), with words such as "free",
  "RECOMMENDED" and a user count (S4, S6). Google's chips under the field are AI entry points (S5).
- **Calm homes are the exception.** Yandex's yandex.com is a logo and a field (S3, section 2); ya.ru adds informers
  and a feed (S7). Bing's phone page is the picture and the field only (S3).
- **Promotions can be switched off on one engine.** Startpage's "Promotional messaging" setting (S12). Bing's feed has
  a switch, but users report it does not stay off (section 6).

### 1.3 Keeping text legible over a photograph

| Guidance or practice | What it says | Source |
| --- | --- | --- |
| WCAG 2.2, 1.4.3 | Text needs 4.5:1 (3:1 for large text) against "background behind the text"; failure F83 is "using background images that do not provide sufficient contrast with foreground text" | S49 |
| Material Design (2014 imagery guidance) | "To make typography legible on top of imagery, apply text protection in the form of scrims"; "For larger real estate, target specific areas for text protection instead of blanketing the entire image"; "Don't 'over-scrim' large images"; dark scrims "ideally between 20%-40% opacity", light ones 40% to 60% | S48 |
| Bing (capture) | Caption and controls on solid chips, header on a darker band; the photo itself is left untouched in the middle | S2 |
| Nour today | One flat shade over the whole picture and solid cards (`--hw-tint`), tested at the worst of the colour cube's eight corners; no gradient, no blur | `worker/test/home.test.ts` |

A shade over the whole picture dims what the reader came to see; Material's advice is to protect only the text. Nour's
worst-corner test already proves a shade holds over any picture, so it can be kept and applied per text surface.

## 2. Search field

### 2.1 Shape, focus and in-field controls

| Engine | Field | Mode switch inside the field | Source |
| --- | --- | --- | --- |
| DuckDuckGo | Rounded rectangle, placeholder "Search privately" | Two segments, "Search" (magnifier) and "Ask AI" (sparkle), in a pill at the field's end; the selected one white with a blue edge | S4 |
| DuckDuckGo (behaviour) | | "It's a toggle that lets you switch between DuckDuckGo Search and Duck.AI"; it can be hidden from the browser's sidebar or Settings, Appearance, New Tab Page. The article found it only in DuckDuckGo's own browser; the board's Chromium capture of 2026-12-11 shows it on duckduckgo.com too | S24 (gHacks repost; gHacks itself 403), S4 |
| DuckDuckGo (help) | | Duck.ai can be turned off in Search Settings, AI Features; Search Assist has "often, sometimes (the default setting), on-demand, or never"; noai.duckduckgo.com has no AI features | S19, S20, S21 |
| Google | Pill-shaped, plus at the start, voice and Lens at the end | An "AI Mode" pill inside the end of the field (capture); Google's blog: "a new tab for AI Mode appear in Search and in the search bar in the Google app" (2025) | S5, S17 |
| Brave Search | | "Click the 'Ask' button on search.brave.com (next to the magnifying glass 'Search' button)"; ending a query with "??" sends it to Ask Brave; Brave calls its approach "when you need them" | S15 |
| Startpage | Rounded rectangle with a thin coloured edge | Two segments at the start: web search and shopping | S6 |
| Yandex | Grey rounded field with the mark at its start | "Alice AI" pill at the end, beside a camera icon | S7 |
| Bing | Rounded, plus at the start, voice and visual search at the end; a blue edge on the home | None on the home; on results the tab row has "AI Mode" (first on one capture, second on another) | S2, S41 |

### 2.2 Keyboard

- DuckDuckGo documents result keys only: arrows or j and k, "/ or h goes to the search box", Enter opens, and
  "Ctrl/Cmd + Enter or ' or v opens the highlighted result in a new window/tab in the background" (S22). It documents
  no key for Duck.ai on that page; whether the in-field switch has one is UNVERIFIED.
- Chrome's own address bar uses "Type a search term + Alt + Enter" to "Open a new tab and perform a Google search",
  and Ctrl + Enter to add "www." and ".com" (S28). Both apply to the browser's address bar, not to a field inside a
  page; whether any browser takes Alt+Enter from a focused page field is UNVERIFIED and needs a test in Chrome,
  Edge, Firefox and Safari before Nour relies on it.
- Brave's "??" suffix is a typed shortcut, not a key (S15). Nour already treats a query ending in "?" as a question
  (`worker/src/ask.ts`, `endsInQuestionMark`).

### 2.3 Clear button

The board's captures show no visible clear button in the empty fields of Bing, Google, DuckDuckGo or Startpage
(S2, S4, S5, S6); captures of a filled field were not made, so where each draws one is UNVERIFIED.

## 3. Suggestion dropdown

### 3.1 What is bold

| Engine or source | Typed part | Completion | Source |
| --- | --- | --- | --- |
| Google (its suggestion endpoint, 2026-12-12) | Plain: `weather in` | Bold: `weather in<b> denver</b>` for every one of 10 suggestions | S29 |
| DuckDuckGo (endpoint) | Returns plain phrases with no markup; how the page styles them is UNVERIFIED | | S30 |
| Baymard Institute | "Highlight the Suggested Query Text": bolding what the user typed leads to "numerous repetitive highlights"; at Amazon the typed part "uses a regular font, while the predictive portion of the suggestion uses a bold style" | | S31 |

### 3.2 Recent searches and removal

- Google: "If you're not signed in to your Google Account, Google shows you searches that are like your recent ones.
  To stop these, turn off Search customization" (S35). A Chrome community answer says a suggestion is removed with its
  cross or with "Shift + Delete" (search result only, S67, UNVERIFIED).
- Yandex: suggestions use "the history of your searches and website clicks"; "History in hints" turns them off and
  "Clear history" deletes them "within a few minutes" (S9).
- DuckDuckGo: the help page "How do I turn off autocomplete?" exists (search result only, S68); a 2024 Reddit thread
  is titled "Search bar drop-down suggestions NOT welcome!" (search result only, S65).
- Nour today: recent searches first, kept in `localStorage` only, a clock and a cross, Shift+Delete on the active one;
  the cross is `aria-hidden` (`worker/public/nour.js`, lines 29 to 146).

### 3.3 The ARIA combobox (W3C APG)

From the combobox pattern (S32), the parts Nour's list must keep:

- DOM focus stays in the field; "the assistive technology focus is moved within the listbox using
  aria-activedescendant".
- The field has `aria-controls` naming the popup and `aria-expanded` false or true.
- Down Arrow "moves focus into the popup"; Alt + Down Arrow (optional) "displays the popup without moving focus".
- In the popup, Enter "Accepts the focused option ... placing the accepted value in the combobox"; Escape "Closes the
  popup and returns focus to the combobox", and optionally clears it. "List autocomplete with manual selection": what
  was typed stays the value unless an option is chosen.
- Recent values that do not change as the user types are a named case: "the popup suggests a set of recently entered
  values".

Alt + Enter is not a key in the APG pattern. An Ask row reached with the arrows and accepted with Enter is the
pattern's own way; Alt + Enter is then a shortcut on top of it, never the only way.

### 3.4 One surface

The capture set holds no open dropdown, so how each engine joins the list to the field (shared edge, radius, shadow)
is UNVERIFIED for this round. Nour's rule against drop shadows and filled boxes (`worker/public/nour.css` contract in
`AGENTS.md`) already favours a list drawn as the field's continuation rather than a separate floating card.

## 4. Results page

### 4.1 Tabs and filters

| Engine | Tabs | Filters | Source |
| --- | --- | --- | --- |
| Google | "Below the search box, select the type of results you want, like All, Images, or News" | "Below the search box, click Tools ... click the filter and select an option"; "To remove filters: In the Tools bar, click Clear"; "When you use filters, your Search settings don't change" | S37 |
| Bing | AI Mode, All, Web, Images, Videos, Maps, News, More (capture) | SafeSearch is set on the Settings page: "Strict ... Moderate ... This is the default setting ... Off" | S41, S40 |
| DuckDuckGo | (blocked in the sandbox) | Safe search "With the dropdown box under the search box in our results pages"; `kp=1` strict, `kp=-1` moderate, `kp=-2` off | S25 |
| Brave Search | Images, News, Videos "using the built-in buttons" | "Geographical region", "How recently the result was published" | S16 |
| Startpage | (board capture) | "the Region Filter feature under the search bar, in between 'Any time' and the 'Family filter'" | S13 |
| Yandex | | Region on the Location tab ("By default, your location is determined automatically"); Family mode or Moderate filter on the Search tab | S9 |

The common shape: tabs as words, then a row of small controls for time, region and safe search under the field, and a
"clear" way back. Time is per query (Google: settings do not change); safe search is both a setting and, at
DuckDuckGo, a control on the page (S25, S37).

### 4.2 One result

| Part | What the engines document or show | Source |
| --- | --- | --- |
| Site icon | DuckDuckGo fetches favicons through its own servers, "requested from our servers rather than from websites directly"; Kagi lets members show a favicon "next to the result title, the result URL, or not at all"; Bing shows a round grey frame with a globe where a site has none (capture) | S26, S10, S41 |
| Site name | Google: "the name of the site the page comes from. This is called the site name", "different from the per-page title links" | S38 |
| URL as breadcrumb | Kagi: "a breadcrumb view (e.g., help.kagi.com &gt; kagi &gt; index.html)" or the full URL, placed "below or above the result title"; Bing: `https://en.wikipedia.org › wiki › Naguib_Mahfouz` under the site name (capture) | S10, S41 |
| Title, snippet | Google: a text result has "child visual elements, such as attribution, title link, and snippet" | S39 |
| Bold matches | Bing's snippets in the board's captures carry no bold query words ("climate change" plain in every snippet); Google's and DuckDuckGo's snippet styling: not captured this round, UNVERIFIED | S41 |
| Date | Bing puts the date before the snippet: "Oct 21, 2024 · What Is Climate Change?" | S41 |

### 4.3 The entity panel

- DuckDuckGo's panel data, as its public Instant Answer API returns it for "Naguib Mahfouz" (S27): `Heading`, an
  `Abstract` from Wikipedia with `AbstractSource` and `AbstractURL`, an `Image`, and an `Infobox` of label and value
  pairs ("Native name", "Born", "Died", "Occupation", "Education", "Notable awards", "Spouse", 14 shown). The same
  response's `Entity` field holds raw wiki markup, `{{hlist|novelist|screenwriter|playwright}}`: stored data needs
  cleaning before it is drawn.
- Whether DuckDuckGo's page labels the parts "About", "Quick Links" and "Details": UNVERIFIED (DuckDuckGo blocked the
  sandbox, `duckduckgo-all-desktop-blocked.jpg`).
- Bing: no panel appeared for "Naguib Mahfouz" from the sandbox (S41); reports of Bing testing a "related searches"
  box in its panels were seen only as a search result (S69, UNVERIFIED).
- Kagi: "Wikipedia: Choose whether the Wikipedia widget will appear in results" (S11).
- Brave: an infobox is part of its API ("Aggregated information on an entity shown as an infobox", search result
  only, S70); a user reports it "is partially invisible or completely invisible on narrow windows" (S71, 2024-10-23).
  Kagi's feedback forum has a thread titled "Wikipedia widget cut off on the side" (title only, S72).
- Nour's panel and its placement after the first result below 64rem are already settled (`docs/design/RESULTS.md`,
  R12, R16; `RESULTS_PAGES.md`, section 4).

## 5. Settings

### 5.1 Where each engine puts them

| Engine | How settings open | What is quick, what needs a page | Source |
| --- | --- | --- | --- |
| Google | "Settings" in the home's footer (capture); a Search settings page with "Privacy &amp; Safety" and "Other settings" in a side rail and rounded rows ("Search customization: Off", "SafeSearch: Blurring on") | The help page's tip is "To switch quickly between themes", choosing Device default, Dark theme or Light theme straight from Settings, without the page | S5, S43, S36 |
| Bing | A menu button at the top right (capture); a Settings page with a left index (Search, Country/region, Language, Voice, Homepage, Personalization), SafeSearch as three radio buttons with a line each, checkboxes, a country list of links | Customize homepage toggles from the settings icon | S2, S42, S1 |
| DuckDuckGo | "click the three-dash menu in the upper right corner, then click Settings" | AI Features: Duck.ai on or off, Search Assist frequency; safe search also on the results page | S21, S19, S25 |
| Yandex | "scroll down the search results page and click Settings"; on ya.ru also from the avatar or the region chip | "The theme can be changed in Settings or in the profile menu: in the upper right corner tap the avatar, Appearance": always light, always dark, as the system (S8, translated); visual form of that menu (rounded panel, icon rows, dividers): UNVERIFIED, the capture shows only the closed button | S9, S8, S7 |
| Brave Search | "the 'Settings' gear icon in the upper right corner of your search results page" | Language, region, safe search, an AI answers switch (board capture `brave-settings-desktop.jpg`) | S16 |
| Kagi | Settings pages: Appearance (theme stored "for mobile and desktop separately", font size, result alignment, favicons, URL style), Widgets | Page only (members) | S10, S11 |
| Startpage | A menu button at the top right (capture); a settings page | "Don't want a cookie? Tap 'Copy Settings URL' below, then bookmark or set as homepage"; themes System default, Light, Dark, Air, Night | S6, S12 |

### 5.2 Segmented controls, radios and toggles

| Source | What it says |
| --- | --- |
| Apple HIG, Segmented controls (S44) | "A segmented control offers a single choice from among a set of options"; "Use a segmented control to provide closely related choices that affect an object, state, or view"; "Aim for no more than about five to seven segments in a wide interface and no more than about five segments on iPhone"; "Prefer using either text or images, not a mix of both" (Apple's sentence uses a dash in place of the comma); "Use nouns or noun phrases for segment labels"; "A segmented control that displays text labels doesn't need introductory text" |
| Material 3 (S45, S46) | The guidelines page needs JavaScript and could not be read (UNVERIFIED). Material Components for Android lists the "Connected button group" to "Use instead of segmented button, which is deprecated" |
| NN/g, Toggle-switch guidelines (S47) | Toggles "prompt users to choose between two mutually exclusive options and always have a default value. Toggles should provide immediate results"; radio buttons take effect "After a user clicks a submit button", toggles "Immediately" |
| W3C APG, Radio group (S34) | "Right Arrow and Down Arrow: move focus to the next radio button in the group, uncheck the previously focused button, and check the newly focused button"; examples with roving tabindex and with `aria-activedescendant` |
| W3C APG, Dialog (modal) (S33) | "Tab and Shift + Tab do not move focus outside the dialog"; "Escape: Closes the dialog"; "When a dialog opens, focus moves to an element contained in the dialog" |

A segmented control is a radio group drawn as one bar: three themes, three safe search levels or two languages are
each "closely related choices", short, nouns, and fit Apple's limit. Applying the choice at once matches NN/g's rule
for controls without a Save button.

## 6. What users praise and complain about

Quotes are short and verbatim. Reddit threads could not be opened (403); their lines are search-result snippets,
marked UNVERIFIED, with the vote count the search result showed.

### 6.1 Home: feeds, promotions, the picture

| Quote | Where, date | Topic |
| --- | --- | --- |
| "the problem is not turning News and Interests off, it's making the command persist" | Microsoft Q&A, 2024-12-17, "10+ people found this answer helpful" (S54) | Bing feed switch does not stay off |
| "This stupid thing is back. They tried forcing it on us last year." | Microsoft Q&A, question of 2024-12-14 (S54) | Bing feed |
| "I have used 5 different browsers with multi settings and all are reporting the same problems of not been able to turn of the news and interests and trending" | Microsoft Q&A, 2025-11-07 (S55) | Bing feed |
| "Using Google instead is the correct answer." | Microsoft Q&A, 2026-05-28 (S55) | Bing feed |
| "the news feed has become complete garbage over the last year and is now a bunch of AI generated news. ... Less is more sometimes." | App Store, Bing app, 3 stars, 2026-11-11 (S62) | Feed |
| "I want to set my background and have it stay on the picture I set it on. I really HATE the ads and that the background changes." | App Store, Brave app, 2 stars, 2026-12-01 (S63) | Background picture with ads |
| "The default home/NTP feels cluttered with so much stuff from MSN." | r/browsers, thread "Edge and Bing are overhated" (S65, search result only, UNVERIFIED) | Clutter |
| "this app started spamming me with notifications to get me to use it, with no way to opt out" | App Store, DuckDuckGo app, 1 star, 2026-11-24 (S61) | Self-promotion |

### 6.2 The field: AI buttons and switches

| Quote | Where, date | Topic |
| --- | --- | --- |
| "My issue isn't with 'Answer with AI', but with the 'Ask' button, because clicking it opens an AI chat. I don't want an AI chat; I want standard search results. Currently, the only workaround is to press the Enter key. I often click 'Ask' by mistake" | Brave Community, 2026-06-04 (S66) | An Ask button next to Search |
| "The Ask button will remain the same, but the behavior does not show the AI summary." | Brave Community, reply, 2026-06-04 (S66) | No off switch for the button |
| "The number of random buttons in Google products that have been replaced with Gemini features to juice engagement numbers is insane." | Hacker News, 2025-10-26 (S56) | AI buttons in place of old ones |
| "Google's classic Search button is gone in a new AI-first homepage" (thread title, 3,536 votes, 534 comments) | r/technology (S65, search result only, UNVERIFIED) | Search button removed |
| "Duck Duck Go has a toggle for the main search page, and a sub-domain where it's off by default" | Hacker News, 2026-11-13 (S59) | Praise for a switch and a no-AI address |
| "I really don't want to use Crome or Firefox but I really hate how this 'optional ai' is pushed real hard even on duckduckgo." | App Store, DuckDuckGo app, 1 star, 2026-11-28 (S61) | Optional AI felt as pushed |
| "Love searching without ai. Like all internet searching was just a short time ago" | App Store, DuckDuckGo app, 5 stars, 2026-11-29 (S61) | Praise for no AI |
| "Does the ai garbage really need to be on by default?" (thread title, 36 votes) | r/duckduckgo (S65, search result only, UNVERIFIED) | AI on by default |

### 6.3 AI answers on the results page

| Quote | Where, date | Topic |
| --- | --- | --- |
| "What pisses me off is that you can't turn it off." | Hacker News, 2026-10-29 (S57) | Google AI Overviews |
| "I can't stand those AI summaries. My searches are often depleted of context, specially when I'm looking for some exact phrase" | Hacker News, 2026-09-27 (S58) | AI summaries vs exact phrases |
| "Very informative but to much AI that you can't turn off" | App Store, Google app, 3 stars, 2026-12-10 (S64) | No off switch |
| "the AI overview it's mostly pissing me off, so I tried to ignore the 'AI overview' while asking questions" | App Store, Google app, 5 stars, 2026-12-10 (S64) | Praise for the app, not the overview |

`docs/research/feedback/features.md` ("AI answers: on request, forced, and the off switch") holds 22 more items on
this; they are not repeated here.

### 6.4 Suggestions, settings, panels

| Quote | Where, date | Topic |
| --- | --- | --- |
| "Search bar drop-down suggestions NOT welcome!" (thread title) | r/duckduckgo (S65, search result only, UNVERIFIED) | Suggestions |
| "My Quick Settings/Search Settings/Advanced Search button has completely disappeared" (thread title) | r/chrome (S65, search result only, UNVERIFIED) | Settings hard to find |
| "The infobox ... is partially invisible or completely invisible on narrow windows." | Brave Community, 2024-10-23 (S71) | Panel on a narrow window |
| "I have been using Kagi for 6 months now, and really enjoy its clean interface and relevant results." | Hacker News, 2022-11-19 (S60) | Praise for a plain results page |

## 7. Accessibility

| Criterion | Text (WCAG 2.2) | What it means for these screens | Source |
| --- | --- | --- | --- |
| 1.4.3 Contrast (Minimum), AA | 4.5:1 for text, 3:1 for large text, against the background behind it; F83 names background images | Every word on the picture (greeting, message, credit, the field's placeholder) is measured at the picture's worst pixel | S49 |
| 1.4.11 Non-text Contrast, AA | "a contrast ratio of at least 3:1 against adjacent color(s)" for "Visual information required to identify user interface components and states" | The field's edge over the picture, the selected segment of the Search / Ask switch, a chip's on state | S50 |
| 2.5.8 Target Size (Minimum), AA | "at least 24 by 24 CSS pixels", or spacing so a 24 px circle on each does not touch another | The recent search's cross, the clear button, each segment, the Info control. Nour's own rule is 44 px on touch (`ENGINES.md`, section 9) | S51 |
| 2.4.7 Focus Visible, AA | "the keyboard focus indicator is visible" | The ring around the field, a segment, a chip, a settings row | S52 |
| 2.4.11 Focus Not Obscured (Minimum), AA | "the component is not entirely hidden due to author-created content" | A floating settings panel or the suggestion list must not cover the focused element; Nour's sticky header already keeps a scroll margin (R17) | S53 |

Scrims: Material's text protection guidance (S48, section 1.3). A scrim helps only if the contrast is measured over the
brightest picture, which Nour's test already does for its cards.

## 8. Sources

"Read" is the day the page was opened. Board captures are the repository's files, viewed on 2026-12-12.

| Id | Source | Read | Status |
| --- | --- | --- | --- |
| S1 | Microsoft Support, "Explore the Bing homepage", https://support.microsoft.com/en-us/topic/explore-the-homepage-0a1267cd-ad9e-49b3-9569-7b114a05b585 | 2026-12-12 | Opened |
| S2 | `docs/design/board/bing-home-desktop.jpg` (captured 2026-12-11) | 2026-12-12 | Repository capture |
| S3 | `docs/research/HOME_PAGES.md`, sections 2 and 3 | 2026-12-12 | Repository |
| S4 | `docs/design/board/duckduckgo-home-desktop.jpg` (2026-12-11) | 2026-12-12 | Repository capture |
| S5 | `docs/design/board/google-home-desktop.jpg` (2026-12-11) | 2026-12-13 | Repository capture |
| S6 | `docs/design/board/startpage-home-desktop.jpg` (2026-12-11) | 2026-12-12 | Repository capture |
| S7 | `docs/research/captures/2026-12-10-home/yaru-ru-desktop.jpg` (2026-12-10) | 2026-12-12 | Repository capture |
| S8 | Yandex, ya.ru help, https://yandex.ru/support/search/ru/yaru | 2026-12-13 | Opened (Russian) |
| S9 | Yandex, Search settings, https://yandex.com/support/search/en/search-results/settings | 2026-12-12 | Opened |
| S10 | Kagi, Appearance Settings, https://help.kagi.com/kagi/settings/appearance.html | 2026-12-12 | Opened |
| S11 | Kagi, Search widgets, https://help.kagi.com/kagi/settings/widgets.html | 2026-12-12 | Opened |
| S12 | Startpage settings, https://www.startpage.com/do/settings | 2026-12-13 | Opened |
| S13 | Startpage blog, region filter, https://www.startpage.com/privacy-please/startpage-articles/startpages-most-requested-feature-is-here-the-region-filter | 2026-12-13 | Opened |
| S14 | Startpage Support, "How to change Startpage's theme", https://support.startpage.com/hc/en-us/articles/4521345021204-How-to-change-Startpage-s-theme | 2026-12-13 | 403; S12 used instead |
| S15 | Brave, "Introducing Ask Brave", https://brave.com/blog/ask-brave/ | 2026-12-12 | Opened |
| S16 | Brave Search help, https://search.brave.com/help/index | 2026-12-13 | Opened |
| S17 | Google, "AI Mode in Google Search: Updates from Google I/O 2025", https://blog.google/products-and-platforms/products/search/google-search-ai-mode-update/ | 2026-12-12 | Opened |
| S18 | Google, "How Google developed the design for AI Mode in Search", https://blog.google/products-and-platforms/products/search/ai-mode-development/ | 2026-12-12 | Opened |
| S19 | DuckDuckGo, "About DuckDuckGo Search Assist", https://duckduckgo.com/duckduckgo-help-pages/results/ai-assisted-answers | 2026-12-12 | Opened |
| S20 | DuckDuckGo, "Opting Out of DuckDuckGo AI Features", https://duckduckgo.com/duckduckgo-help-pages/ai-features/opting-out-of-ai | 2026-12-12 | Opened |
| S21 | DuckDuckGo, "How do I hide Duck.ai?", https://duckduckgo.com/duckduckgo-help-pages/duckai/how-to-hide-ai-chat | 2026-12-12 | Opened |
| S22 | DuckDuckGo, keyboard shortcuts, https://duckduckgo.com/duckduckgo-help-pages/features/keyboard-shortcuts | 2026-12-12 | Opened |
| S23 | DuckDuckGo, "What's New", https://duckduckgo.com/updates | 2026-12-12 | Opened |
| S24 | Nsane Forums repost of gHacks, https://nsaneforums.com/news/software-news/duckduckgo-browser-now-lets-you-choose-whether-to-use-search-or-ai-on-its-homepage-r31522/ ; original https://www.ghacks.net/2025/09/25/duckduckgo-browser-now-lets-you-choose-whether-to-use-search-or-ai-on-its-homepage/ | 2026-12-13 (repost); 2026-12-12 (original) | Repost opened; original 403 |
| S25 | DuckDuckGo, Safe Search, https://duckduckgo.com/duckduckgo-help-pages/features/safe-search | 2026-12-12 | Opened |
| S26 | DuckDuckGo, anonymous favicons, https://duckduckgo.com/duckduckgo-help-pages/privacy/favicons | 2026-12-13 | Opened |
| S27 | DuckDuckGo Instant Answer API, https://api.duckduckgo.com/?q=Naguib+Mahfouz&format=json&no_html=1 | 2026-12-13 | Opened (JSON) |
| S28 | Chrome keyboard shortcuts, https://support.google.com/chrome/answer/157179?hl=en | 2026-12-12 | Opened |
| S29 | Google suggestion endpoint, https://www.google.com/complete/search?q=weather%20in&client=gws-wiz&hl=en | 2026-12-12 | Opened (response) |
| S30 | DuckDuckGo suggestion endpoint, https://duckduckgo.com/ac/?q=weather%20in&kl=wt-wt | 2026-12-12 | Opened (response) |
| S31 | Baymard Institute, "9 UX Best Practice Design Patterns for Autocomplete Suggestions", https://baymard.com/blog/autocomplete-design | 2026-12-12 | Opened |
| S32 | W3C APG, Combobox pattern, https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ | 2026-12-12 | Opened |
| S33 | W3C APG, Dialog (Modal) pattern, https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ | 2026-12-13 | Opened |
| S34 | W3C APG, Radio Group pattern, https://www.w3.org/WAI/ARIA/apg/patterns/radio/ | 2026-12-13 | Opened |
| S35 | Google Search Help, autocomplete predictions, https://support.google.com/websearch/answer/106230?hl=en&co=GENIE.Platform%3DDesktop | 2026-12-12 | Opened |
| S36 | Google Search Help, browser settings, https://support.google.com/websearch/answer/10633314?hl=en | 2026-12-12 | Opened |
| S37 | Google Search Help, filters, https://support.google.com/websearch/answer/142143?hl=en&co=GENIE.Platform%3DDesktop | 2026-12-13 | Opened |
| S38 | Google Search Central, site names, https://developers.google.com/search/docs/appearance/site-names | 2026-12-13 | Opened |
| S39 | Google Search Central, visual elements gallery, https://developers.google.com/search/docs/appearance/visual-elements-gallery | 2026-12-13 | Opened |
| S40 | Microsoft Support, SafeSearch, https://support.microsoft.com/en-us/bing/blocking-explicit-content-with-safesearch | 2026-12-13 | Opened |
| S41 | `docs/design/board/bing-all-desktop.jpg`, `bing-panel-desktop.jpg` (2026-12-11) | 2026-12-13 | Repository captures |
| S42 | `docs/design/board/bing-settings-desktop.jpg` (2026-12-11) | 2026-12-12 | Repository capture |
| S43 | `docs/design/board/google-settings-desktop.jpg` (2026-12-11) | 2026-12-12 | Repository capture |
| S44 | Apple HIG, Segmented controls, https://developer.apple.com/design/human-interface-guidelines/segmented-controls (text read from the page's data file https://developer.apple.com/tutorials/data/design/human-interface-guidelines/segmented-controls.json) | 2026-12-12 | Opened |
| S45 | Material 3, Segmented buttons guidelines, https://m3.material.io/components/segmented-buttons/guidelines | 2026-12-12 | Needs JavaScript; not read |
| S46 | Material Components for Android, ButtonGroup.md, https://github.com/material-components/material-components-android/blob/master/docs/components/ButtonGroup.md | 2026-12-12 | Opened (raw file) |
| S47 | NN/g, "Toggle-Switch Guidelines", https://www.nngroup.com/articles/toggle-switch-guidelines/ | 2026-12-12 | Opened |
| S48 | Material Design (v1), Imagery, text protection, https://m1.material.io/style/imagery.html | 2026-12-12 | Opened |
| S49 | W3C, Understanding SC 1.4.3, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | 2026-12-12 | Opened |
| S50 | W3C, Understanding SC 1.4.11, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | 2026-12-12 | Opened |
| S51 | W3C, Understanding SC 2.5.8, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | 2026-12-12 | Opened |
| S52 | W3C, Understanding SC 2.4.7, https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html | 2026-12-12 | Opened |
| S53 | W3C, Understanding SC 2.4.11, https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html | 2026-12-12 | Opened |
| S54 | Microsoft Q&A, "How Do I Get Rid of the Forced News Feed on Bing Homepage?", https://learn.microsoft.com/en-us/answers/questions/2342743/how-do-i-get-rid-of-the-forced-news-feed-on-bing-h | 2026-12-13 | Opened |
| S55 | Microsoft Q&A, "Why cant I turn off 'Show news and interests'...", https://learn.microsoft.com/en-us/answers/questions/4376389/why-cant-i-turn-off-show-news-and-interests-and-sh | 2026-12-13 | Opened |
| S56 | Hacker News comment, https://news.ycombinator.com/item?id=45709135 | 2026-12-13 | Opened (Algolia API) |
| S57 | Hacker News comment, https://news.ycombinator.com/item?id=50293662 | 2026-12-13 | Opened (Algolia API) |
| S58 | Hacker News comment, https://news.ycombinator.com/item?id=49871202 | 2026-12-13 | Opened (Algolia API) |
| S59 | Hacker News comment, https://news.ycombinator.com/item?id=50488763 | 2026-12-13 | Opened (Algolia API) |
| S60 | Hacker News comment, https://news.ycombinator.com/item?id=33669515 | 2026-12-13 | Opened (Algolia API) |
| S61 | App Store reviews, DuckDuckGo (id 663592361), https://itunes.apple.com/us/rss/customerreviews/page=1/id=663592361/sortby=mostrecent/json (review ids 14846729828, 14849540381, 14828605607) | 2026-12-13 | Opened (RSS) |
| S62 | App Store reviews, Bing (id 345323231), https://itunes.apple.com/us/rss/customerreviews/page=1/id=345323231/sortby=mostrecent/json (review id 14778872095) | 2026-12-13 | Opened (RSS) |
| S63 | App Store reviews, Brave (id 1052879175), https://itunes.apple.com/us/rss/customerreviews/page=1/id=1052879175/sortby=mostrecent/json (review id 14860143114) | 2026-12-13 | Opened (RSS) |
| S64 | App Store reviews, Google (id 284815942), https://itunes.apple.com/us/rss/customerreviews/page=1/id=284815942/sortby=mostrecent/json (review ids 14896187965, 14897329922) | 2026-12-13 | Opened (RSS) |
| S65 | Reddit: https://www.reddit.com/r/technology/comments/1vki9ji/ , https://www.reddit.com/r/duckduckgo/comments/1sprnvv/ , https://www.reddit.com/r/browsers/comments/1m8vrgw/ , https://www.reddit.com/r/duckduckgo/comments/1bqbyw8/ , https://www.reddit.com/r/chrome/comments/1av9zhn/ | 2026-12-12 (search results) | 403; search result only, UNVERIFIED |
| S66 | Brave Community, "How to restore the regular search button in the search bar instead of the Ask button?", https://community.brave.app/t/how-to-restore-the-regular-search-button-in-the-search-bar-instead-of-the-ask-button/653807 | 2026-12-13 | Opened (JSON) |
| S67 | Google Chrome Community, "Chrome/Google Search autocomplete", https://support.google.com/chrome/thread/471310414/chrome-google-search-autocomplete?hl=en | 2026-12-13 | Page opened, answer text not found in it; search result only, UNVERIFIED |
| S68 | DuckDuckGo, "How do I turn off autocomplete?", https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/turn-off-autocomplete | 2026-12-12 (search result) | Not opened, UNVERIFIED |
| S69 | Search Engine Roundtable, "Bing Tests Knowledge Panels With Related Searches Box", https://www.seroundtable.com/bing-related-searches-on-knowledge-panels-38824.html | 2026-12-12 (search result) | Not opened, UNVERIFIED |
| S70 | Brave Search API, responses, https://api.search.brave.com/app/documentation/web-search/responses | 2026-12-12 (search result) | Not opened, UNVERIFIED |
| S71 | Brave Community, "Infobox is obstruct in narrow window", https://community.brave.app/t/infobox-is-obstruct-in-narrow-window/576927 | 2026-12-13 | Opened (JSON) |
| S72 | Kagi Feedback, "Wikipedia widget cut off on the side", https://kagifeedback.org/d/11247-wikipedia-widget-cut-off-on-the-side/1 | 2026-12-13 | Needs JavaScript; title only |

## 9. What could not be verified

- The visual form of Yandex's profile menu (a rounded floating panel with grouped icon rows and dividers): the owner's
  description; no capture of it open, and Yandex's help describes its items, not its look (S8).
- DuckDuckGo's results page and entity panel (blocked the sandbox), so the labels "About", "Quick Links" and "Details"
  are the owner's description, not checked; its panel data is checked through the API (S27).
- A keyboard shortcut for Duck.ai or for DuckDuckGo's Search / Ask AI switch: none on the help page read (S22).
- How engines draw an open suggestion list (radius, shared edge, shadow) and a clear button in a filled field: no
  capture of either.
- Material 3's segmented button and menu guidance (JavaScript only).
- Whether Google, DuckDuckGo or Kagi bold query words in snippets today.
- Reddit threads (S65), the Chrome Community answer (S67), DuckDuckGo's autocomplete page (S68), Search Engine
  Roundtable (S69), Brave's API page (S70), Kagi's feedback thread body (S72), Startpage's theme article (S14),
  gHacks' original article (S24).

## What Nour takes and leaves

Each line: what Nour does; the rows behind it; what it leaves out on purpose.

1. **I1** The home shows the picture of the day full bleed (`/img/p`, Wikimedia's featured picture) with an Info control (a `<details>` with title, author, licence and the file's page, as `heroCredit` does); backed by S1, S2, S3 and `HOME_PAGES.md` section 4; leaves out Bing's quiz, a download button and an engagement row of past pictures.
2. **I2** Text protection only behind text: the shade moves from the whole picture to each text surface (field, message, credit, cards), each still tested at the colour cube's worst corner at 4.5:1 (text) and 3:1 (edges), flat with no gradient or blur as the home test requires; backed by S48, S49, S50, S2 and `worker/test/home.test.ts`; leaves out a shade that dims the whole picture and text shadow as the only protection.
3. **I3** One grounded line under the field says what Nour searches, with counts taken from the shipped build and `sources/feeds.json` (articles and outlets), linking to About Nour's `#reads`; backed by S4 and S6 as what to avoid and the proof rule in `AGENTS.md` section 5; leaves out "free", "private" as a slogan, user counts and any claim without a shipped artifact.
4. **I4** Two cards under the line, each a link to a Nour feature that exists today (for example Ask Wasl's question line and Site options' Block, Raise and Lower), drawn as plain linked text with an icon and no button; backed by S4 (two cards) and `docs/DESIGN.md` "Ask Wasl" and "Site controls"; leaves out cards for downloads, extensions, set-as-default prompts, "RECOMMENDED" badges and any ad (the built `homeSponsorCard` stays off on the home).
5. **I5** No feed on the home: modules stay hidden by default and opt-in under Customize, and a switch turned off stays off in the `nour_home` cookie; backed by S54, S55, S62, S65 and `HOME_PAGES.md` section 3; leaves out an endless feed, likes, follows and trending clutter.
6. **I6** The field keeps the home's 52 px rounded box (`--field`) with a 3:1 edge on the picture, a visible focus ring, and a clear button (44 px target on touch, 24 px or more with spacing elsewhere) only while text is in it; backed by S50, S51, S52; leaves out camera, voice and plus buttons that would do nothing in Nour.
7. **I7** An in-field Search / Ask Wasl segmented switch: two text segments (nouns, no icons mixed), a radio group with arrow keys, Search selected on every load, the switch only chooses what Enter does and never sends by itself; shown only while `ASK_WASL` is on and not hidden by `ai=0` or `nour_ai`; backed by S4, S6, S15, S19 to S21, S34, S44, S66; leaves out an Ask button beside the submit that can be pressed by mistake, AI as the default mode and any answer that arrives without being asked (a "?" query keeps today's rule).
8. **I8** Alt+Enter (Option+Enter on a Mac) in the field or on any suggestion sends the text to Ask Wasl, said on the Ask row, after a test that no supported browser takes the key from a page field; backed by S22, S28 and S32 (an Enter-reachable row first); leaves out Ctrl+Enter, which DuckDuckGo uses to open a result in the background and Chrome's address bar uses for "www" and ".com".
9. **I9** The suggestion list is one surface with the field: it hangs from the field's lower edge with the same edge and radius, the field's lower corners squared while it is open, and no drop shadow; backed by S32 and the `nour.css` contract (no boxes or shadows); leaves out a detached floating card.
10. **I10** In each suggestion the typed part is plain and the completion bold, matched on folded text so Arabic letters with or without hamza and diacritics still match; backed by S29 and S31; leaves out bolding the typed part.
11. **I11** An Ask row closes the list while text is typed and Ask Wasl is on and shown: "Ask Wasl" with the query and an "Alt+Enter" hint, an option like any other for the arrows and Enter; backed by S32, S15 ("??"), `worker/src/ask.ts`; leaves out an answer preview in the list and the row when AI is hidden.
12. **I12** Recent searches stay first with a clock and a cross, in `localStorage` only, Shift+Delete on the active one, and the cross gets an accessible name and a 24 px target instead of `aria-hidden`; backed by S35, S9, S51 and `worker/public/nour.js`; leaves out server-side history, a query log and trending searches in the list.
13. **I13** The list keeps the APG combobox: focus in the field, `aria-activedescendant`, `aria-controls` and `aria-expanded`, Down Arrow in, Alt+Down Arrow opens, Escape closes then clears, typed text kept unless an option is chosen, a polite count; backed by S32 and `ENGINES.md` section 9; leaves out automatic selection of the first suggestion.
14. **I14** Results keep tabs as words with an ink underline: All, Wasl (only while on), News, Images; backed by S37, S41, `RESULTS_PAGES.md` section 6; leaves out an AI tab placed before All.
15. **I15** Filter chips under the tabs map to real parameters only: Time to `recent` (day, week, month), Language to `lang` (Arabic, English, any) in place of a region because Nour has no country index and is international by default, Safe search to the `nour_safe` setting (strict, moderate, off), Verbatim to `verbatim=1`, each with a way to clear; backed by S13, S16, S25, S37, `worker/src/params.ts` and `.agents/memory/international-defaults.md`; leaves out a country list that would change nothing.
16. **I16** Each result: the site icon (18 px in a 30 px round frame, from `public/favicons/`, a lettermark otherwise), the site name in ink, the address as a breadcrumb (host, then path segments with "›", cut to the column), the title, and the snippet with the query's words in bold on folded matches (`highlight` in `worker/src/html.ts`); backed by S10, S26, S38, S39, S41 and `.agents/memory/story-cards-and-site-icons.md`; leaves out result counts, "Read more" links and icons fetched from the reader's browser.
17. **I17** The entity panel is built only from stored data: the lead picture with its credit, Wikidata's description, About (the lead), Details (the stored facts) and Quick Links (the article's stored sections and lead links), with wiki markup stripped before display; backed by S27, S11 and `RESULTS_PAGES.md` section 4; leaves out any fact not in the `x/` files, an AI summary in the panel and social counts.
18. **I18** On a narrow screen the panel keeps its place after the first result (R12, R16) and never overflows the column; backed by S71, S72; leaves out a side panel that is cut off.
19. **I19** Settings open as a floating rounded panel anchored to the gear, inside the window: grouped rows with an icon and a label (Appearance, Language, Safe search, Answers by Wasl, Your sites, Home), hairline dividers between groups, segmented controls for theme (device, light, dark), safe search (strict, moderate, off) and language, each applied at once; focus moves into the panel, Tab stays inside, Escape closes it and returns focus to the gear; `/settings` stays the same form without script; backed by S33, S34, S36, S43, S44, S47, S8 (Yandex's quick theme in its menu) and S53; leaves out a drawer of promotions, toggles that need a Save button and a panel that covers the focused element.
20. **I20** Nour's pages never name another engine, in the message, the cards, the switch, the chips or settings; backed by `AGENTS.md` (`worker/` contract); leaves out comparisons such as "better than" or "unlike".
