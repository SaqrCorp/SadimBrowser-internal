---
name: Account security is opt-in, fails closed, and never weakens an enrolled account
description: How Turnstile, email verification, password reset and two-step verification are switched and guarded.
---
Rule: Turnstile, email verification, password reset and two-step verification are each off until
`WASL_CONFIG.accounts` turns them on, and the gateway refuses to start when one is on without its secret or
binding (`TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, the `EMAIL` send_email binding). When a check cannot run
(Siteverify down, email not sent) the request is refused, never let through. An account that turned on
two-step verification keeps it even if the server stops offering enrolment; turning it off is always allowed
and needs the password and a code. Reset and resend answers never say whether an email has an account.

Why: a site key without its secret, or a Siteverify outage treated as a pass, would look protected while
accepting every bot. Switching an offer off must not quietly drop a factor someone relies on. Telling apart
known and unknown emails turns the reset form into an account finder.

How to apply: a new check gets its own `accounts` key, a startup check for what it needs, and a 503 (not a
pass) when its provider fails. Every code a person types is single use, short lived, limited per code and per
account, and stored only as a hash, except the TOTP secret, which the server must read. Anything that proves a
new secret (password change, reset, enabling two-step) ends the sessions and sign-in challenges that predate
it. Keep `https://challenges.cloudflare.com` the only third-party origin in the CSPs.

A state change that a check depends on is made by one conditional statement that names what was checked, and
the rest of the work runs only when it changed a row: enabling two-step verification updates `totp` with
`WHERE enabled_at IS NULL AND secret = ?` alone, answers 409 when `changes !== 1`, and only then replaces the
recovery codes and ends sessions (a batch would run its other statements even when the guard matched nothing).
A Turnstile pass needs the form's action and an allowed hostname; only Cloudflare's test secrets skip that.
Paths that differ by whether an email has an account do the same database work (reset confirm checks a code
against an id no account has). A refused send gives back the rate-limit turn it took, so retrying is not a 429.

Limits against bulk accounts and guessing are on for every accounts deployment, unlike the checks above:
per-email sign-in backoff, second-factor guesses per day, reset requests per day, IPv6 /48 counters, daily
message budgets, the smaller allowances of new accounts and the service-wide sign-up caps (`accounts.limits`
tunes them, with defaults that keep an older config working). Counters with a day window use keys starting
`day:` so `staleAttempts` keeps them a day; a new day-long counter must use that prefix or it is pruned after an
hour. Service-wide counters are charged after the per-address ones and Turnstile, so a refused bot spends
nothing everyone shares. Never change or remove `PASSWORD_PEPPER` once set: peppered hashes stop verifying.
A taken email at sign-up answers like a new account only with verification required; with it off the 409
stays, because an account that answered 201 but could never sign in would strand a real person.
Firebase sign-in (`accounts.firebase`) follows the same rules. The gateway checks every Firebase ID token itself
(`auth/firebaseToken.ts`: RS256 against Google's JWKS, the project's `iss` and `aud`, `exp`, `iat`,
`auth_time`, a subject) and answers 503 `firebase_unavailable` when Google's keys cannot be fetched, never a
pass. Only a token with `email_verified` true gets a session. An account is matched by `users.firebase_uid`,
and by email only when Firebase verified that email and the account is not linked to another Firebase user:
linking by an unverified email would hand any account to whoever registers its address at Firebase. Wasl's
session stays the source of truth: the app signs out of Firebase after the exchange, Turnstile and two-step
verification still apply, and an account without a Wasl password (`password_hash` '') proves itself for
deletion with an ID token from a sign-in in the last five minutes (a refreshed token keeps its old
`auth_time`). The Firebase config is public web config only; it never needs a secret.
