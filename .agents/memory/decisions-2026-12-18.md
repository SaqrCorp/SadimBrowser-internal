---
name: decisions-2026-12-18
description: The owner's feedback of 2026-12-18 and the rules SaqrCorp/SadimBrowser #128 builds from it: the Wasl panel and Firefox's other sidebar pages drawn in the sidebar's own look, Wasl's gold only on Wasl's own marks; one written new tab button in the sidebar; spaces from the second space, New space in the menus; new tab cards that never cover the shortcuts.
---

# Owner decisions, 2026-12-18

**Rule.**

- **The Wasl panel is drawn as the sidebar's own pages** (owner: "wasl needs some ui improvements its messy the side
  panel has broken layout"). The page takes the sidebar's tone, so Firefox's panel header and the page read as one
  surface. Firefox's header is the only title; above the chat the page adds only new chat and the account, once
  signed in. Everything starts at the top, 16 px from each edge, never centred in the height. Firefox's shapes: 8 px
  controls, 12 px cards, no pills. Steel fills the one primary button and draws focus. Wasl's gold marks only what is
  Wasl's own: the mark, send, the account and the browse switch when on. This replaces Wasl's own look in the panel,
  where gold was the one accent and the focus colour.
- **Firefox's other sidebar pages match the frame** (owner: "the other side panels are not looking that satisfying
  or their UIs are not matching the browser ui"). History, Bookmarks, Tabs from other devices, Customize sidebar and
  the frame round an add-on's panel take the same look: the sidebar's tone, cards and fields one step lighter with no
  outline, hairlines only between the rows of one list, the tab strip's hover tint and the selected tab's violet
  tint, headings in Sadim's faces at weight 500. A theme with its own sidebar colours, and high contrast, keep
  Firefox's.
- **One new tab button, written out** (owner: "why making new tab button is not clear? why there is two '+'
  buttons?"). In the sidebar layout new tab is Firefox's "+ New Tab" row at the end of the tab list, in the secondary
  text colour so it reads as an action and not as an open tab, and it is the window's only new tab button: the
  toolbar's +, which vertical tabs move into the address bar's row, hides while the sidebar shows. The + alone of
  2026-12-16 is withdrawn. Tabs on top keep Firefox's + in the tab strip.
- **Spaces show from the second space** (the same question). Making a space has no + of its own: New space is in the
  menu a right-click below the tabs opens, after New Tab, and in the switcher's menu. The switcher shows at the bottom
  of the sidebar once there are two spaces.
- **New tab cards never cover the shortcuts** (owner: "the shortcuts are being overlapped with the cards"). The row
  stays at the window's bottom only when the window is at least 720 by 640 px and the row clears the middle (the
  mark, the search box and the shortcuts, whichever show) by 24 px. Otherwise the middle moves up, never closer than
  48 px to the top; if that is not enough, the row follows the shortcuts in the page's flow and the page scrolls.

The owner named the problems; the details above are SaqrCorp/SadimBrowser #128's answer and wait on the owner's
review of it `[CONFIRM]`.

**Why.** The owner's feedback on 2026-12-18, with "please do real research on the web and record and use browsers
like zen and brave". The research, with captures and recordings of both, is SaqrCorp/SadimBrowser
`docs/research/2026-12-18-wasl-panel-sidebar-newtab.md`. The sidebar layout showed two bare + buttons for new tab,
the toolbar's and the tab list's, and a third for spaces. The Wasl panel and Firefox's sidebar pages each drew their
own surfaces, lines and radii beside Sadim's frame.

**How to apply.**

- SaqrCorp/SadimBrowser #128 builds all five (`extensions/wasl/extension/panel/`,
  `theme/browser/themes/shared/sadim/sidebar.css` with `patches/0178`, `tabs/`, `homepage/lib/`). This repository's
  code still has the earlier panel, the + alone and the spaces + until it is ported (`AGENTS.md` section 7: Tabs,
  Wasl, Search and the new tab).
- A new sidebar page or add-on panel takes the same look. A new Wasl element is steel unless it is Wasl's mark, send,
  the account or the browse switch.
- Check a frame or sidebar change in both layouts, in English and Arabic. In the sidebar layout a fresh profile shows
  one new tab button (`tabs/tests/check_browser.py` in #128).
