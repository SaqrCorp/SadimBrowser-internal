# Sadim: interface principles

Sadim follows Wasl's interface rules and writing voice: `docs/UI_PRINCIPLES.md` (twelve checkable rules: targets,
type, Arabic reading, line length, direction, motion, one primary action, streaming, contrast, rails, errors,
reflow) and `docs/VOICE.md` (answer first, plain words, the error pattern, the English and Arabic word list) in
`SaqrCorp/Wasl`. This page adds only what a browser needs. Where this page and those two disagree, those two win
and this page is corrected. The palette and contrast contract are in `SAQR_AGENT_INSTRUCTIONS.md` section 2.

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
- Status-pill clutter: badges and chips that repeat what the screen already says.
- Uppercase eyebrows, emoji, sparkles as decoration, dashed borders.

## Frame

Sadim's frame is Firefox's browser interface, restyled with Saqr Tech's tokens through Sadim's theme files, not
rebuilt. Firefox's own pages (settings, `about:addons`, dialogs) keep their layout and take the same tokens
`[CONFIRM]` how far to restyle them: every restyled Firefox file is work on each yearly rebase
(`docs/ARCHITECTURE.md` section 1).

- **One toolbar row** on desktop: back, forward, reload, the address bar, extensions, the menu. Tabs are vertical, in
  Firefox's sidebar at the inline start with history, bookmarks and Wasl below them, as in the owner's concept
  (`docs/design/home-en.svg`); a user can put them back above the address bar `[CONFIRM]` vertical by default.
- **Surfaces by tone, not lines.** The chrome is one neutral surface a step from the page; the active tab takes the
  page's surface, as in Wasl's sidebar rows.
- **Gold marks one thing at a time:** the focused address bar, the active tab indicator, the Wasl send button.
  Primary buttons are ink (`SAQR_AGENT_INSTRUCTIONS.md` 2.1: `#DAA842` never as text on light surfaces; gold text
  is `#8A6420`).
- **Firefox's shapes and spacing** (owner, 2026-12-11): buttons, toggles, checkboxes, cards, menus, panels and
  address bar rows keep Firefox's radii, padding, row heights, type sizes and shadows, so a Sadim surface beside a
  Firefox one shows no seam. Sadim changes their colours only; the accent tints the focused or selected item. No
  pills, no shadowed cards, one toggle (Firefox's `moz-toggle`) and one checkbox (`moz-checkbox`). The address bar
  and the new tab keep the radii of the owner's concept.
- **Every value is a token** (`tokens.css`, copied from Wasl), and every layout rule uses logical properties.
- **How it is built (2026-12-10):** `theme/toolkit/themes/shared/sadim/tokens.css` sets Firefox's own design tokens
  (surfaces, text, accent, buttons, fields, tabs, panels) to Wasl's colours in light and dark. Firefox keeps its
  tokens in cascade layers; Sadim's rules are not layered, so they win without `!important`. A user theme and high
  contrast mode keep Firefox's values. `content.css` styles the new tab and Firefox's pages, `browser.css` the few
  frame rules tokens cannot reach (separators). Arabic text uses IBM Plex
  Sans Arabic (OFL-1.1), packaged with the theme.

## Address bar

- Shows the host in full ink and the rest of the address muted; the full address on focus.
- Always left to right and isolated, in both interface languages.
- A connection problem is words ("Not secure", «غير آمن») beside an icon, never colour alone.
- Suggestions: history and bookmarks on the device first, then Nour suggestions only when the user allows them
  (they send typed text) `[CONFIRM]`.

## Wasl panel

- Opens at the inline end (right in English, left in Arabic), 360 to 480 px wide, resizable; a bottom sheet on a phone.
  It is Firefox's sidebar showing the built-in Wasl add-on (`docs/ARCHITECTURE.md` section 5).
- Uses Wasl's chat view as is: answer as plain text in one column, citations as small numbered pills, actions on
  hover, the composer as a rounded box.
- **The page chip** is the one new element: the page's title and host, a remove button, and a preview of the exact
  text that will be sent. No chip, no page context.
- **Action cards** follow the playground's `ActionCard`: one sentence that says what will happen with the real
  values ("Close 4 tabs: …", «أغلق ٤ تبويبات: …»), then Run and Dismiss. Arabic buttons are imperative verbs
  («شغّل», «تجاهل»). After it runs, the card says what happened and offers Undo when it can.
- Work in progress is an icon and words ("Reading the page", «جارٍ قراءة الصفحة»), never a spinner alone.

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

A search box (Nour, or the engine the user chose), the user's shortcuts, and nothing else. No feed, no news, no
weather, no sponsored tiles. The search box is a raised pill; shortcuts are tiles on Wasl's 16 px card radius with
"Add shortcut" last. Sadim's default shortcuts replace Mozilla's list `[CONFIRM]` which sites. The concept's nebula
photo is not shipped: its licence is unknown and `docs/DESIGN.md` allows no gradients, so the page is a plain tonal
surface and a user can choose their own picture in the customize panel `[CONFIRM]` a default wallpaper.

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

## Checklist for a screen

1. Both languages, light and dark, at 320 px and 1366 px: nothing cut, no sideways scroll.
2. Every control at least 24 px (44 px on touch), with a visible 2 px focus ring.
3. Text contrast 4.5:1, control edges 3:1.
4. Arabic: right to left throughout, imperative buttons, Arabic punctuation, 13 px smallest step, no italics.
5. Motion from the token steps (100, 150 to 200, 300 ms), zero with reduced motion, transform and opacity only.
6. Errors say what happened, what to do, and offer the way out (Wasl `docs/VOICE.md`, "Writing errors").
7. Nothing from the "Not allowed" list.
