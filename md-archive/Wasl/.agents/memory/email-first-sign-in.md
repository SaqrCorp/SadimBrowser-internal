---
name: Email-first sign-in
description: Sign-in asks for the email first and POST /api/auth/start picks the next form; it must never tell more than sign-up, and Turnstile stays invisible.
---
Rule:
- `POST /api/auth/start` answers `password`, `signup` or `either`. With `accounts.signup` false it is always
  `password`; with `emailVerification: "required"` always `either` (sign-up hides taken emails there). It never
  tells more than sign-up already does. Turnstile action `login`; own counters `START_IP_LIMIT` (30) and
  `START_IP48_LIMIT` (120) per 15 minutes, charged before Turnstile. A 404 other than `accounts_off` means an
  older gateway: the app treats it as `either`.
- One flow (`features/auth/EmailFirst.tsx`) for both backends: `CredentialsForm` (Wasl passwords) and
  `FirebaseCredentials` pass an `AuthBackend`. A Firebase sign-up whose email Firebase already knows tries the
  same password, else throws `AccountExists`, which moves to the password step with `auth.existsNotice`.
- Forms are `noValidate`: the app's own messages (`auth.error.bad_email`, `password_empty`, `weak_password`),
  because browser bubbles speak the browser's language, not the app's.
- The email on later steps is a read-only `autocomplete="username"` input (`EmailChip`) so password managers
  save the right account; the first screen's field is `username` too, not `email`.
- Turnstile is `interaction-only` everywhere; submit awaits `useTurnstile().nextToken()`.
- Resend buttons wait `RESEND_SECONDS` (60), matching the server's one-a-minute email limit.
- `.auth__account-email` needs `inline-size: 0` with `flex: 1`: an input's own width follows the font's average
  glyph, and in Arabic that pushed the whole card wider than its frame.

Why: owner (2026-12-07, via the launch bundle): "modernize login and sign-up to frontier level with good error
handling". Production runs Firebase with Turnstile and no email sending; Turnstile was a visible box on every
form and the Arabic UI showed English validation bubbles.

How to apply: keep the start answer no more revealing than sign-up when changing either route; add email-code
sign-in, passkeys, a remembered device, NFKC and `PASSWORD_MIN` 15 from the "Later" table in `docs/AUTH_FLOW.md`.
