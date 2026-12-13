# Designer work kept for study

**These designs belong to their authors.** They are kept here for Saqr Tech's internal study only, with each author's
name and a link to the public page they posted. Nour never copies a design and never ships an asset from one: no
picture, icon, layout file or colour set from this folder goes into Nour. What is taken is a lesson, written in our own
words in `docs/design/SYSTEM.md`. The repository is private; if it ever becomes public, this folder must be removed or
replaced by the links alone.

## How they were found and captured

- 2026-12-11, from a sandbox in a data centre, signed in to nothing. Each capture is the public page as a visitor sees
  it (the site's own header and promotion included), at 800 px wide, first screen, JPEG quality 70. Nothing was
  downloaded from behind a login, and no original file was opened.
- Searched: Dribbble tag pages (search results page, search engine results page, new tab, command palette, settings
  page, vertical tabs, Arabic RTL), Behance project search (search engine UI, browser UI), Figma Community search
  (search engine) and Mobbin (web search screens and search bars).
- Picked 21 of 38 pages loaded: work that looks shippable (a real product's surface, a UI kit, a concept with real
  states) rather than a presentation shot. Left out: one-off "Daily UI" shots, re-skins of other engines, pages whose
  subject was e-commerce or property, and one shot that did not render.
- Titles are the authors' own; a dash in a title is written here as a colon or brackets, to keep to this repository's
  writing rules. A date is given only where the page shows one.

## What was not reachable without an account

| Site | What a visitor gets | Used |
| --- | --- | --- |
| Dribbble | Tag pages and shot pages load (the server answers HTTP 202 to an automated browser, then draws the page); dates are in the page's data for some shots only | Yes, 20 picks |
| Behance | Search and project pages draw, though the server answers HTTP 403 to an automated browser; the projects seen were presentation shots or re-skins | No picks |
| Figma Community | The community page of a file (preview, author, licence line); opening the file needs a Figma account | 1 pick, from its community page |
| Mobbin | The public explore pages show a handful of sample screens; the screen library, flows and search need an account | None: the library was not reachable |

## Picks

| # | File | Title | Author | Link | Date | What makes it work | What would fail in real use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `01-chrome-new-tab.jpg` | Chrome New Tab Page | Joel Beukelman, for Google | https://dribbble.com/shots/5269234-Chrome-New-Tab-Page | not shown | The box is the widest thing and sits in the middle; ten shortcuts in two rows sit in the box's own column, each an icon over a short label; one level of hierarchy | Light text and the logo over a photograph depend on the photograph; long site names are cut; in Arabic the row order must mirror; the round tiles are shapes Nour does not use |
| 2 | `02-brave-top-sites.jpg` | Brave Browser top sites on new tab page | Karen Liu | https://dribbble.com/shots/14011954-Brave-Browser-top-sites-on-new-tab-page | not shown | The middle of the page is left open; information sits in the corners in three type sizes | Counters ("trackers blocked") are numbers Nour does not show; white text on a photograph fails contrast at 200% zoom when the picture is light; icon tiles without names |
| 3 | `03-brave-widgets.jpg` | Brave Browser widgets on new tab page | Karen Liu | https://dribbble.com/shots/14017076-Brave-Browser-widgets-on-new-tab-page | not shown | A widget states what it is and has one action | Stacked cards and a promotion on the home; on a slow network each widget is another request the page waits for |
| 4 | `04-brave-customize.jpg` | Brave Browser Customize New Tab Page | Karen Liu | https://dribbble.com/shots/16751397-Brave-Browser-Customize-New-Tab-Page | not shown | Customize lists its sections on one side and shows the choice on the other, with a preview of each background and one switch per part | A dialog over a photograph; with the keyboard only it needs a focus trap and Escape; on a phone the two panes must become two pages; RTL mirrors the panes |
| 5 | `05-chrome-vertitabs.jpg` | Chrome VertiTabs concept | Hint Hunter | https://dribbble.com/shots/642418-Chrome-VertiTabs-concept | not shown | A vertical list gives a long title the row's whole width, with the site's 16 px icon before it | Titles are still cut ("how to become rock-"); a thousand tabs need search and groups; in Arabic the list moves to the right edge |
| 6 | `06-tailwind-command-palettes.jpg` | Command Palettes | James, for Tailwind Labs | https://dribbble.com/shots/17430188-Command-Palettes | not shown | Rows, not cards; recent searches then actions under small headings; each action's keys at the row's end | Shown on a gradient for the shot; dark only; "⌘" keys mean nothing on Windows or a phone |
| 7 | `07-untitled-command-palette.jpg` | Command palette (Untitled UI) | Jordan Hughes | https://dribbble.com/shots/27753215-Command-palette-Untitled-UI | not shown | One highlighted row, keys at the end, a footer that teaches the keys (navigate, open, close) | A blurred glass backdrop; 11 to 12 px text, below Nour's 13 px Arabic floor |
| 8 | `08-untitled-command-menu.jpg` | Command menu (Untitled UI) | Jordan Hughes | https://dribbble.com/shots/27698301-Command-menu-Untitled-UI | not shown | The empty state says what happened ("No customers found"), what to try, and gives two actions (Clear search, Add) | A decorative cluster of avatars above the words |
| 9 | `09-morva-palette.jpg` | ⌘ Palette Component | Arvin Aradhana, for Morva Labs | https://dribbble.com/shots/22948744--Palette-Component | not shown | Light, hairline rows; two-key sequences ("G then D") written at the end of each action | Coloured status pills; dense rows below 44 px for touch |
| 10 | `10-sergushkin-command-palette.jpg` | Command Palette: Light Mode | Dmitry Sergushkin | https://dribbble.com/shots/26716124-Command-Palette-Light-Mode | 2025-10-31 | Three sections (people, files, quick actions) each with its meta in muted text and its key at the end; a key legend at the bottom | An icon or avatar on every row; long file names and Arabic names need a second line the layout has no room for |
| 11 | `11-sergushkin-empty-state.jpg` | Global Search Empty State / Light mode | Dmitry Sergushkin | https://dribbble.com/shots/27437100-Global-Search-Empty-State-Light-mode | 2026-06-04 | Scopes are a row of words like tabs; the empty state is one sentence, a hint and Clear filters | An icon on every scope; a scope row of ten does not fit a phone without scrolling |
| 12 | `12-sergushkin-scoped-search.jpg` | Context-Aware Search Experience | Dmitry Sergushkin | https://dribbble.com/shots/26707766-Context-Aware-Search-Experience | 2025-10-29 | Search opens over the list it searches, scoped to it, with its keys in the footer | Coloured status pills in the table; a dense admin table does not reflow at 200% zoom |
| 13 | `13-b12-serp-pane.jpg` | Search engine results page (SERP) right pane | Meredith Blumenstock, for B12 | https://dribbble.com/shots/11469811-Search-engine-results-page-SERP-right-pane | not shown | The results pane is plain rows: title, address, two lines; "People also ask" and "Top stories" are grouped rows, not cards | Three panes do not fit a phone; the preview text is very small; it is a tool around a results page, not one |
| 14 | `14-cnn-search-results.jpg` | CNN Search Results Page: Thirty UI #3 | Zsofia Paszternak | https://dribbble.com/shots/4830529-CNN-Search-Results-Page-Thirty-UI-3 | not shown | A thumbnail, a bold title, the date and a three-line summary per row; filters in one menu at the top | Tabs drawn as filled black chips; "1-10 out of 488" is a count Nour does not know; thumbnails at the start push Arabic titles in an English page out of line |
| 15 | `15-figma-real-search-pages.jpg` | 10 Real Search Results Pages: Github, Loom, Notion and more | Eric Peters (Figma Community) | https://www.figma.com/community/file/1289249966631607607/10-real-search-results-pages-github-loom-notion-more | not shown | A set of real products' search pages to compare: facets at the start, results as rows, counts and sorting at the top | The file needs an account to open; only its community page was seen; these are other companies' products, for reference only |
| 16 | `16-untitled-settings.jpg` | Settings page (Untitled UI) | Jordan Hughes | https://dribbble.com/shots/24365833-Settings-page-Untitled-UI | not shown | Each setting is a label with a one-line hint at the start and its control at the end; a theme choice shown as previews | Dark only in the shot; previews are heavy for a page that must stay under 50 KB |
| 17 | `17-untitled-appearance.jpg` | Appearance settings (Untitled UI) | Jordan Hughes | https://dribbble.com/shots/24366677-Appearance-settings-Untitled-UI | not shown | Rows grouped under one heading; Cancel and Save once at the end | The chosen preview is marked by a blue ring only, state by colour; a select for language hides the choices from a quick read |
| 18 | `18-untitled-general-settings.jpg` | General settings (Untitled UI) | Jordan Hughes | https://dribbble.com/shots/24074552-General-settings-Untitled-UI | not shown | Settings split into Basics and Preferences; time zone, language and date format live together | Toggle pills; an Edit button per row needs script or a page per field |
| 19 | `19-engida-vertical-settings.jpg` | Vertical setting page with tabs | Michael Engida | https://dribbble.com/shots/24304192-Vertical-setting-page-with-tabs | not shown | A vertical list of sections for a long settings page | On a phone the list must become its own page; fields that need a checkbox before they can be edited are unclear |
| 20 | `20-sweatcoin-rtl.jpg` | Mobile App Design for Right-to-Left Languages (Arabic Language) | Kristina Volchek, for Sweatcoin | https://dribbble.com/shots/18884480-Mobile-App-Design-for-Right-to-Left-Languages-Arabic-Language | not shown | The whole layout mirrors, Arabic type is set larger than the Latin, numbers use one digit system throughout | Lanterns and gradients for a season; Arabic-Indic digits by default, which for Nour is a Regional switch, off |
| 21 | `21-rtl-filter.jpg` | Filter & Dropdown Component Arabic Layout RTL | oussama benelhadj djelloul | https://dribbble.com/shots/23706088-Filter-Dropdown-Component-Arabic-Layout-RTL | not shown | A search bar and its filter panel fully mirrored, the slider running right to left, every label in Arabic | Day choices drawn as pills; a slider needs values and arrow keys to work without a pointer; a "new" badge |
