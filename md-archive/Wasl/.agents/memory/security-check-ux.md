# The security check says what it is doing

Owner's complaint (2026-12-07): on sign-in the Cloudflare checkbox appeared a second or two late, below the
Continue button, under a line saying "One moment"; people pressed Continue, got a grey button, and thought sign-in
was broken.

- The widget (`apps/web/src/features/auth/Turnstile.tsx`) sits right above each email-first screen's button
  (`check` slot in `EmailFirstSteps.tsx`), not under the form. It stays `interaction-only`, with
  `size: flexible` and `language` set to the app's locale.
- One line always says where the check is: spinner (immediately once a request waits, else after 3 s), "Tick the
  box below to continue" on `before-interactive-callback`, "Security check done" with a token, retry after 15 s
  stuck or on an error, a notice when the script fails or the browser is unsupported.
- A request waiting on the check (`useTurnstile().pending`) turns the button into "Waiting for the security
  check" and rings and scrolls the checkbox into view.
- `EmailFirst.run` takes a function and sends again once on `turnstile_failed` with a fresh token; never for
  Google (the pop-up must open straight from the click).
- `renew()` only resets when the held token is the one a request used: a new screen's widget (the check moves
  with the screen, so it remounts) already made a fresh one.
- `preloadTurnstile()` from the `useAccount` bootstrap when signed out without guest chat, so the script is cached
  before the form. With guest chat on, nothing of Turnstile loads with the page: a guest's check runs on Send
  (`useBotCheck`, `GuestCheck`; see `guest-chat.md`).
- The console's "OTS parsing error: Size of decompressed WOFF 2.0 ..." is Turnstile's challenge frame, not Wasl's
  fonts (all checked with fontTools, 2026-12-09).
- Test: `apps/web/test/components.test.tsx` "asks for the tick ...", `emailFirst.test.tsx` "sends again ...".
  Cloudflare test site key `3x00000000000000000000FF` forces the checkbox for screenshots.
