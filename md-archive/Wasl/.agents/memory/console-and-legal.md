# Console hygiene and the legal pages switch

- A visit should log nothing. Zod 4 probes `new Function` when an object schema is built; under our CSP that is a
  `securitypolicyviolation` even though Zod catches it. `packages/core/src/zodSetup.ts` sets `jitless` and must stay
  the first import of `packages/core/src/index.ts`; `package.json` `sideEffects` lists it so the bundler keeps it.
  Building a schema in the web app before core loads brings the violation back.
- The app's start-up check is `GET /api/auth/session` (200, `account: null` signed out). Do not go back to
  `/api/auth/me` there: its 401 is a console error on every signed-out visit. `/api/auth/me` stays for callers
  that need the 401.
- Permissions-Policy: only features browsers recognise (`bluetooth` was a warning). Keep `server/src/app.ts` and
  `apps/web/public/_headers` the same.
- The owner's switches live in `server/src/store/switches.ts` (`inspector_guard` on by default, `legal_pages` off).
  Add a new on/off switch there and in `packages/core/src/adminSwitches.ts`, with a section built on
  `features/admin/SwitchControl.tsx`.
- Legal pages off: no links anywhere (`useLegalShown`/`useLegalHref`), the server 302s non-admins, the sitemap
  leaves them out. A new link to a legal page must go through `useLegalHref`.
- An answer's Wasl faces the answer (`character.css`, `.message--assistant[dir]` after the page-wide rule).
