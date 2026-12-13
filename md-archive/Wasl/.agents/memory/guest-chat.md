---
name: Guest chat is a short trial that never becomes an account by the back door
description: How guests chat before signing up, what they may not use, and where their chats live.
---
Rule: guest chat is off until `accounts.guest.messages` is above 0, and only exists with accounts required. A
guest session reaches `/api/chat` and nothing else: `readToken` ignores the `guest.` bearer and the guest cookie
has its own name, so every account route answers 401. On the gateway a guest's request loses web search,
link reading (`fetch_url`), personalization, project instructions and memory, and the sandbox counts per address. Each guest message is charged to day counters
(`day:` keys) per session, per address, per IPv6 /48 and for the whole service, in that order, so a guest over
their own allowance never spends the service's. A session is started only after its own address limits and
Turnstile (action `guest`). Guest chats live in the `wasl-guest` IndexedDB database, never in `wasl` (which holds
the desktop's local Ollama chats), and move into the account at the next sign-in on that browser, with the
guest's projects moved first. The app hides project instructions from guests, and the gateway drops them too.

Why: guests cost the same model time as accounts with none of the accountability, so every guest message is
bounded by something a script cannot reset by clearing cookies (the address, the /48, the service). Web search
spends the gateway's own search quota, and personalization and memory are account data. Keeping the desktop's
device chats apart from guest chats stops local chats from being uploaded at sign-in.

How to apply: a new guest-reachable feature needs an explicit reason and its own counter; check `c.get('guest')`
in the route, not the absence of a user. Keep `guestStatus` reading the same counters `guestCounters` charges.
A new day counter for guests starts with `DAY_PREFIX`, or `staleAttempts` prunes it after an hour. On the web, a
guest's session status is `guest` (not `signed-out`), and `signIn`, `signInWithFirebase` and
`completeSecondFactor` accept both.

The bot check runs only when the guest sends (owner, 2026-12-09: the home showed Cloudflare's box to every visitor).
Never draw a Turnstile widget, load its script or call `preloadTurnstile` on a guest's page load; the script may be
fetched once the guest types (`GuestApi.prefetch`). Send before a session exists keeps the message in the box
(`useGuestSend`: `onSend` returns false, then the composer's own submit once the session exists), the token comes
from `useBotCheck` (`execution: 'execute'`, `appearance: 'interaction-only'`), and a box shows only when Cloudflare
wants a person, in `GuestCheck` above the composer; a failure keeps the message with Try again. One token per
day-long session (`POST /api/guest/session`), never per message; `ensure` shares one check between sends. A new
action that needs a check when it is sent uses `useBotCheck`, not a widget drawn ahead of time.
