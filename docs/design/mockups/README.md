# Mockups

HTML and CSS mockups of Sadim and Nour on the tokens in `docs/design/SYSTEM.md`, for study and review. They are not
built into Sadim or Nour.

- Open any page in a browser with `?lang=en|ar&theme=light|dark&density=regular|compact&motion=full|reduced`.
- `system.css` holds the tokens and shared pieces, `frame.js` the browser frame and the tab list, `nour.css` and
  `nour.js` Nour's pages. `motion.html?demo=<name>` plays one motion; press Space to step through it.
- `<screen>-<lang>-<theme>.webp` are the renders; `motion/` holds the motion recordings.
- Icons are Saqr Icons at the commit `scripts/sync-icons.mjs` pins (`assets/icons/`, with their licences;
  `tools/build-icons.py` bundles them into `assets/icons.js`). Site icons in `assets/sites/` are the sites' own, used
  to show real tabs. Photos in `assets/images/` are from Wikimedia Commons, credited in `assets/images/CREDITS.md`.
- Headlines, snippets and article text are sample text written for the mockups, not quotes.
- `glass-frame.html` (2026-12-16) shows the Arc-style sidebar on glass over the picture of the day and the focused
  new tab; the sidebar was the default window from 2026-12-16 until the owner put tabs back on top on 2026-12-17
  (`.agents/memory/decisions-2026-12-17.md`). Its values are copied from `tokens.css`, `browser.css`, `tabs/tabs.css`
  and `homepage/lib/home.css`, each named in the page; its picture is `assets/images/potd-nilgiris.jpg` (credited in
  `assets/images/CREDITS.md`). Render it at 1366x768 with `?lang=en|ar&theme=light|dark`.
- `everywhere.html` with `everywhere.css` and `everywhere.js` (owner, 2026-12-17) is one style across every screen:
  `?screen=<name>&lang=en|ar&theme=light|dark&layout=vertical|horizontal`; the layout is horizontal (tabs on top)
  unless a screen or `layout=vertical` asks for the sidebar. Screens: `newtab`, `newtab-on`, `newtab-sidebar`,
  `customise`, `settings-general`, `settings-privacy`, `performance`, `menu`, `tabmenu`, `pagemenu`, `sitepanel`,
  `downloads`, `history`, `find`, `private`, `tor`, `firstrun-1` to `firstrun-3`, `wasl`, `error`, `vpn`,
  `arcimport`, `splitview`, `tabsearch`, `reader`, `sidebar`, `quickwindow`, and focus mode's reading line: `focus`,
  `focus-hint`, `focus-grow`, `focus-tabs`, `focus-typing`, `focus-sidebar`, `focus-sidebar-grow`. Glass only on the
  sidebar layout and the new tab; the horizontal layout is flat. `window.EV` exposes `focusHint`, `grown` and
  `tabShelf` to play the focus mode motion (`docs/design/SYSTEM.md` section 5.3). Render at 1366x768.

To render again (Playwright 1.61.1 and Pillow; do not commit `node_modules`):

```sh
cd docs/design/mockups/tools && npm install --no-save playwright@1.61.1
node render.mjs newtab,states en-light,ar-dark        # writes ../<screen>-<variant>.webp
node record-motion.mjs sidebar,menu                   # writes ../motion/<demo>-<variant>.webp
DISPLAY=:91 node frame-times.mjs                      # needs a display, e.g. Xvfb :91
node check-contrast.mjs newtab,newtab-on             # WCAG contrast of the new tab's text over the real picture
```
