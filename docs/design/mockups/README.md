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

To render again (Playwright 1.61.1 and Pillow; do not commit `node_modules`):

```sh
cd docs/design/mockups/tools && npm install --no-save playwright@1.61.1
node render.mjs newtab,states en-light,ar-dark        # writes ../<screen>-<variant>.webp
node record-motion.mjs sidebar,menu                   # writes ../motion/<demo>-<variant>.webp
DISPLAY=:91 node frame-times.mjs                      # needs a display, e.g. Xvfb :91
```
