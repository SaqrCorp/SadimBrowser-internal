---
name: Connect Sadim signs in through the website, with a one-time code and PKCE
description: The Sadim add-on never takes a password; /connect asks, a 5-minute code travels in /connect/done's fragment, and the cookieless trade gives a bearer session labelled sadim.
---
Rule: the Sadim add-on signs in only through `/connect` (`packages/core/src/connect.ts`). Allow (`POST /api/auth/connect`)
needs the website's cookie session, the Origin check and a verified email, and refuses a bearer session. The code is
kept only as a SHA-256 in `connect_codes` with the account, client and PKCE S256 challenge for 5 minutes, deleted as it
is read, spent by a wrong verifier, and one `invalid_code` answers wrong, used and expired. It travels only in
`/connect/done`'s fragment, which that page never sends. `POST /api/auth/connect/token` is the one path in
`NO_COOKIE_PATHS` (`server/src/auth/middleware.ts`) and must never read a cookie. The contract (paths, bodies, the
fragment's `code`, `error=access_denied` and `state`) is what the Sadim add-on is written against: change it only
together with SaqrCorp/SadimBrowser.

Why (2026-12-12): an add-on page cannot run Turnstile, so it cannot use `/api/auth/login`, and people are often signed
in on the website already (Google through Firebase). Refusing a bearer session at Allow keeps a stolen token from
trading itself for fresh ones past the 90-day end of every session.

How to apply: a new client goes in `CONNECT_CLIENTS` with its names, becomes a `SESSION_CLIENTS` entry (Security's
label and icon in `SessionsSection.tsx`), and needs its name in the done fragment before `/connect/done` can say whom
it signed in. Keep `/connect/done` free of account reads and API calls.
