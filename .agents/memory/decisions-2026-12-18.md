---
name: decisions-2026-12-18
description: The problems the owner named on 2026-12-18 and SaqrCorp/SadimBrowser #128's answers, which become the owner's decisions when this file merges with or after #128: the Wasl panel and Firefox's other sidebar pages in the sidebar's own look (cards 24 px with 8 px inside, menus and notification bars 12 px, no pills), Wasl's gold only on Wasl's own marks; one written new tab button in the sidebar; spaces from the second space, New space in the menus; new tab cards that never cover the shortcuts.
---

# Owner decisions, 2026-12-18

**Rule.** Each item quotes a problem the owner named on 2026-12-18, then gives SaqrCorp/SadimBrowser #128's answer
(its `docs/research/2026-12-18-wasl-panel-sidebar-newtab.md`). The quotes describe only the problems; every answer is
#128's. Merge this file with or after SaqrCorp/SadimBrowser #128: merging it records #128's answers as the owner's
decisions.

- **The Wasl panel.** The owner: "wasl needs some ui improvements its messy the side panel has broken layout".
  #128's answer: the panel is drawn as the sidebar's own pages. The page takes the sidebar's tone, so Firefox's panel
  header and the page read as one surface. Firefox's header is the only title; above the chat the page adds only new
  chat and the account, once signed in. Everything starts at the top, 16 px from each edge, never centred in the
  height. Its shapes follow the Shapes rule in SaqrCorp/SadimBrowser's `docs/DESIGN.md`, and none is a pill: the
  signed-out view, the page chip and a proposed action are cards (24 px); the account menu is a menu and a notice a
  notification bar (12 px); buttons, the composer and the server field keep Firefox's 8 px, inside a card too; the
  user's message is a row (8 px). Steel fills the one primary button and draws focus. Wasl's gold marks only what is
  Wasl's own: the mark, send, the account and the browse switch when on. This replaces Wasl's own look in the panel,
  where gold was the one accent and the focus colour.
- **Firefox's other sidebar pages.** The owner: "the other side panels are not looking that satisfying or their UIs
  are not matching the browser ui". #128's answer: History, Bookmarks, Tabs from other devices, Customize sidebar and
  the frame round an add-on's panel take the same look: the sidebar's tone; cards (24 px, their rows 8 px) and fields
  one step lighter with no outline; hairlines only between the rows of one list; the tab strip's hover tint and the
  selected tab's violet tint; headings in Sadim's faces at weight 500. In Arabic, Bookmarks' search icon sits at the
  right, as on History. A theme with its own sidebar colours, and high contrast, keep Firefox's.
- **The new tab button.** The owner: "why making new tab button is not clear? why there is two '+' buttons?". #128's
  answer: in the sidebar layout new tab is Firefox's "+ New Tab" row at the end of the tab list, in the secondary text
  colour so it reads as an action and not as an open tab, and it is the window's only new tab button: the toolbar's +,
  which vertical tabs move into the address bar's row, hides while the sidebar shows. The + alone of 2026-12-16 is
  removed. Tabs on top keep Firefox's + in the tab strip.
- **Spaces.** The same question. #128's answer: making a space has no + of its own. New space is in the menu a
  right-click below the tabs opens, after New Tab, and in the switcher's menu. The switcher shows at the bottom of the
  sidebar once there are two spaces.
- **New tab cards.** The owner: "the shortcuts are being overlapped with the cards". #128's answer: the row stays at
  the window's bottom only when the window is at least 720 by 640 px and the row clears the middle (the mark, the
  search box and the shortcuts, whichever show) by 24 px. Otherwise the middle moves up, never closer than 48 px to
  the top; if that is not enough, the row follows the shortcuts in the page's flow and the page scrolls. The picture's
  credit follows the row and stays off the shortcuts, and a narrow page no longer scrolls sideways past Firefox's empty
  side columns.

**Why.** The problems above, and the owner's "please do real research on the web and record and use browsers like
zen and brave" the same day. SaqrCorp/SadimBrowser #128 used Zen 1.27b and Brave 1.101.66 and wrote the research up
in `docs/research/2026-12-18-wasl-panel-sidebar-newtab.md`, which says in words what each capture and recording
showed. The captures and recordings show other companies' products, with UNVERIFIED reuse rights, so they stay out of
the public repository; SadimBrowser-internal #81's description links them, for internal study only. The sidebar
layout showed two bare + buttons for new tab, the toolbar's and the tab list's, and a third for spaces. The Wasl panel
and Firefox's sidebar pages each drew their own surfaces, lines and radii beside Sadim's frame.

**How to apply.**

- SaqrCorp/SadimBrowser #128 builds all five (`extensions/wasl/extension/panel/`,
  `theme/browser/themes/shared/sadim/sidebar.css` with `patches/0178`, `tabs/`, `homepage/lib/`). This repository's
  code still has the earlier panel, the + alone and the spaces + until it is ported (`AGENTS.md` section 7: Tabs,
  Wasl, Search and the new tab).
- A new sidebar page or add-on panel takes the same look. A new Wasl element is steel unless it is Wasl's mark, send,
  the account or the browse switch.
- The card corner is the one shape still open here: 24 px in SaqrCorp/SadimBrowser's `docs/DESIGN.md` (on its `main`
  before #128) and in #128, 12 px at most in this repository's `docs/DESIGN.md` (Radii) and `docs/design/SYSTEM.md`
  section 3. SadimBrowser-internal #80 lists it as waiting on the owner; port #128's cards with the corner he picks.
- Check a frame or sidebar change in both layouts, in English and Arabic. In the sidebar layout a fresh profile shows
  one new tab button (`tabs/tests/check_browser.py` in #128).
