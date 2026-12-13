# Help center, Contact us and the installed app

- Added 2026-12-07 (`iiGreenFOXYT/user-friendly`). Help lives in `features/help/` and is lazy; open it from the
  sidebar's Help row or the right-click menu (`useAppMenu` takes a `help` action now, not a mailto).
- Help copy is `help.*` keys in both catalogues. Each claim must match the code and the privacy policy (allowances
  from `ACCOUNT_LIMITS`, the training exception, what offline does). The offline answer says the app opens and says
  it is offline; it does not show chats offline (the account API is not cached, on purpose).
- Contact us is `POST /api/feedback/contact`, migration 24 `contact_messages` (23 is the status page). Not behind "Improve Wasl with my feedback" and not filtered by `IMPROVE_ON` in /admin: the
  person sent it. 365 days, deleted with the account, 5 an hour. Named in the privacy policy (what we keep, who sees
  it, how long) in both languages.
- `public/sw.js` now has a fetch handler. Never cache `/api`, `/pyodide` (HTTP-cached, too large), `/preview` (its
  own CSP) or `.map`; never keep an HTML answer under `/assets/` (the single-page fallback). Bump `SHELL_CACHE` when
  caching changes. Registered by `startPwa` after `load`, production web only; push opt-in registers the same file.
- The install card shows only with a real way to install (Chrome's kept prompt, or iOS steps), never on a first
  visit, after two kept chats, twice at most, 30 days apart. Do not make it louder: it sits under the starting points.
- First-load budget: keep KaTeX, the router, QuickJS, live sources and rare dialogs out of the initial chunks.
  `@wasl/core` is `sideEffects: false`, so a new module there with side effects at import must say so. Lazy panels
  mean tests use `findBy*` after opening them. Measure with the cold-load method in docs/ARCHITECTURE.md.

2026-12-07: see [portals.md](portals.md). The Help dialog is gone: the Help center is the page `/help` with an address per article.
