---
name: Security audit, December 2026
description: What the 2026-12-05 audit checked, what it changed, and the rules that keep those fixes holding.
---
Rule: every write route that stores data has a per-account rate limit and a per-account byte cap, and stored
copies that outlive their chat (shared conversations, share links) count against a cap of their own. An account
whose email nobody proved is reset of every way in (password, sessions, two-step verification, codes) and of its
settings when the owner proves the address, by Firebase or by a password reset. A client-tool ticket is bound to
the whole request, not only the call. Guests never get the gateway's JavaScript sandbox. Python runs one worker
per chat, ends on sign-out, and is off on the desktop (Tauri puts no CSP on the worker script).

Why: a full audit against OWASP's LLM Top 10 (2025), Firebase token checks, SSRF bypass lists, mermaid and
pdf.js CVEs, and the 2025 GitHub Actions supply-chain attacks. Found: Firebase linking let whoever signed up first
with someone's email keep a password and session (account pre-hijacking); feedback samples and share links
could fill D1 without limit; short search words made FTS5 merge every account's terms (migration 13 adds prefix
indexes); a run_python ticket bought a second free answer to any prompt; Python in one chat could read another
chat's or the previous account's files; Deploy could run from any branch. Verified sound: token signature,
`iss`/`aud`/`exp`, PBKDF2 with pepper, session hashing and rotation, TOTP replay guard, SSRF guards (http/https
on 80/443, `2000::/3` only, per-hop redirect checks, connect-time DNS check on Node), tool-output fencing,
mermaid 12 strict, pdf.js 6 without eval, CSP without `unsafe-inline`, all actions pinned by SHA, `npm audit`
clean.

How to apply: give a new storing route a limit in `server/src/auth/rateLimit.ts` (and `userCounterKeys`) and a
byte cap before it ships. Known open gaps: the code preview can still reach the network through WebRTC from a
nested frame (the preview page only removes the constructors); repository settings must keep the `production`
environment limited to `main` with `CLOUDFLARE_API_TOKEN` as its secret, which [code]smith cannot set.
