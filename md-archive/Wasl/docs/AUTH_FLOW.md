# Sign-in and sign-up flow

How Wasl signs people in, why it looks the way it does, and what is left for later. Written 2026-12-07 after
comparing the sign-in pages of ChatGPT, Claude and Gemini with current guidance (sources at the end).

## The flow

```mermaid
flowchart TD
  E[Email screen: email, Continue, Continue with Google] -->|POST /api/auth/start| N{next}
  N -->|password| P[Welcome back: email chip, password, Forgot password]
  N -->|signup| S[Create your account: email chip, name, password with its rule]
  N -->|either| X[Enter your password, with Create an account]
  P --> T[Two-step code, when the account has one]
  P --> F[Reset: code or Firebase link]
  S --> V[Check your email, when verification is on]
```

1. **Email first.** The first screen asks only for the email (`autocomplete="username"`), with Google beside it
   when Firebase is on. `POST /api/auth/start` answers which form follows. ChatGPT, Gemini and Claude all start
   this way; it lets the second screen be either a password or a sign-up form without a tab to pick.
2. **The email stays visible** as a read-only chip with "Change" on every later screen. It is a real
   `username` input, so password managers save and fill the right account.
3. **One rule for passwords**, shown before anything is sent and ticked once met (10 characters, `PASSWORD_MIN`),
   with a line saying a short phrase works well. No composition rules (NIST 800-63B-4).
4. **Show password** and a **Caps Lock** warning on every password field (`PasswordField`).
5. **The app checks inputs itself.** Forms use `noValidate`: the browser's validation bubbles speak the browser's
   language, so an Arabic interface showed English bubbles. Empty or malformed email, empty password and a short
   password get Wasl's own messages (`auth.error.bad_email`, `password_empty`, `weak_password`).
6. **Turnstile is invisible** (`appearance: "interaction-only"`) on every form. Submit waits for a token
   (`useTurnstile().nextToken()`); after 4 s a quiet status line says the check is still running, and Cloudflare
   draws a checkbox only when it wants one. A guest's message is not a form: its check runs only on Send
   (`useBotCheck`, `execution: "execute"`), nothing of Turnstile loads with the page, and a box shows above the
   composer only when Cloudflare wants a person (docs/ARCHITECTURE.md, "Guest chat").
7. **Resend cooldowns.** "Send a new code" and "Send the link again" wait 60 s, counting down in their label
   (`useCooldown`, `ResendButton`), matching the server's one-a-minute limit instead of failing against it.
8. **Coming back keeps the email.** Returning from two-step sign-in or a reset opens the password step with the
   address already filled.
9. **Old accounts on Firebase.** An account made with a Wasl password before Firebase has no Firebase user, so
   Firebase's reset link never arrives. The reset screen says so and offers "Create an account with this email":
   once the address is confirmed, sign-in links that account by email and its chats are there.

## What `/api/auth/start` reveals

Telling a returning email from a new one is the trade every email-first sign-in makes (OWASP lists it as
acceptable when the sign-up form already reveals it). Wasl's sign-up already does: 409 `email_taken` with
verification off, and Firebase's own sign-up. So the route never tells more than sign-up:

| Config | Answer |
| --- | --- |
| `accounts.signup` false | always `password` |
| `accounts.emailVerification` "required" (sign-up hides taken emails) | always `either`: the form offers both |
| otherwise | `password` if the email has an account, else `signup` |

It costs a solved Turnstile check (action `login`) where one is configured and has its own per-address budget:
`START_IP_LIMIT` 30 and `START_IP48_LIMIT` 120 per 15 minutes, charged before Turnstile. A gateway without the
route (404 other than `accounts_off`) is treated as `either`, so an older server still works.

On Firebase, the answer comes from Wasl's own users. A Firebase sign-up that never confirmed its email has no
Wasl account yet, so it gets the sign-up form; the same password then carries on with that Firebase user, and a
different one moves to the password step with "This email already has a Wasl account".

## Later

| Item | Why not now | Cost |
| --- | --- | --- |
| Email code or link sign-in (Claude's default, one of ChatGPT's options) | Production sends no email: Resend's free tier needs an owned sending domain, Cloudflare Email Service reaches any recipient only on Workers Paid, and Firebase email-link sign-in is capped at 5 a day on the free Spark plan | Domain (about $10 a year) with Resend free, or Workers Paid ($5 a month), or Firebase Blaze (pay as you go) |
| Passkeys (ChatGPT, Google) | Needs a WebAuthn library and a credentials table; a separate change | Free |
| Remember this device for two-step sign-in | Needs a device token table and a settings row to revoke it | Free |
| NFKC-normalise passwords on the server before hashing | Changes what existing hashes were made from; needs a fallback check at sign-in | Free |
| Raise `PASSWORD_MIN` from 10 to 15 for password-only accounts | NIST 800-63B-4 asks 15 without a second factor (8 with one); ChatGPT asks 12. Existing passwords would still sign in | Free |

## Sources

- Claude, "Log in to your Claude account": https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account
- OpenAI, "Why can't I log in to ChatGPT?": https://help.openai.com/en/articles/7426629-why-cant-i-log-in-to-chatgpt
- OpenAI, "Passkeys to secure your OpenAI account": https://help.openai.com/en/articles/20001039-passkeys-to-secure-your-openai-account
- Google Account Help, passkeys: https://support.google.com/accounts/answer/13548313
- NIST SP 800-63B-4, passwords: https://pages.nist.gov/800-63-4/sp800-63b.html
- Firebase Authentication limits: https://firebase.google.com/docs/auth/limits
- Firebase email link sign-in and email enumeration protection: https://firebase.google.com/docs/auth/web/email-link-auth
- Cloudflare Turnstile widget configurations: https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/widget-configurations/
- web.dev, sign-in form best practices: https://web.dev/articles/sign-in-form-best-practices
- web.dev, SMS OTP form best practices (one-time-code fields): https://web.dev/articles/sms-otp-form
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
