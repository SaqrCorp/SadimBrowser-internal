---
name: Chat addresses and share links stay private by default
description: How /c/ addresses, the Share dialog, the shared page and Continue in my chat are built, and the privacy rules they must keep.
---
Rule:
- A saved chat's address is `/c/<chatId>` (`apps/web/src/app/useChatRoute.ts`); a new or temporary chat is `/`, and
  the desktop app keeps `/`. The address is only a name: the chat still comes from the account or the device, so an
  id the list does not hold, or a 404 on opening, shows "This chat is not available" (`ChatMissing`), the same for
  another account's chat and one that never existed. Never say whose it is or that it exists.
- `/?chat=<id>` from older notifications still opens a chat (`chatIdFromUrl`); `chatUrl` writes `/c/`.
- One function builds a public copy: core `buildSnapshot`. The gateway publishes with it and the Share dialog's
  preview draws it through `SharedView`, the shared page's own view. Never build a second preview path.
- Defaults (`DEFAULT_SHARE_OPTIONS`): text and sources, continue allowed, no expiry; name, pictures and files, and
  steps are off. Links from before the options exist read as `LEGACY_SHARE_OPTIONS` (no continue).
- A copy never carries the account's id or email, the chat id, reasoning, developer details, checks, ratings,
  errors, memories or tasks; steps never include `PRIVATE_TOOLS` or app tools.
- A whole-chat link with no `messageId` is pinned to `lastShared(chat)` when made; `PATCH` (Update link) rebuilds
  the copy from the chat as it is now at the same address. Later messages never join on their own.
- Another account's link is 404, never 403. The public copy is `no-store` with `x-robots-tag: noindex, nofollow`
  and `SHARE_READ_IP_LIMIT`; clone charges `SHARE_CLONE_LIMIT` before the lookup. Owner data routes answer
  `no-store` through `OWNER_DATA` in `server/src/app.ts` unless they set a cache header themselves.
- Continue in my chat goes through `/?fork=<shareId>` (`app/useForkShare.tsx`): clone for an account, a choice
  (local copy or sign in, which keeps `?fork`) for a guest, dropped in device mode; the parameter leaves the
  address once handled. The copy (`chatFromShare`) has fresh ids and no tie to the link, its chat or the sharer.

Why (2026-12-07): the owner asked for per-chat URLs only the owner can open, a Share dialog with a live preview and
settings, a shared page with "Continue in my chat", and a privacy review (docs/SECURITY.md, "Share links and chat
addresses review").

How to apply: a new share setting goes into `ShareOptionsSchema`, `sharedMessage` in core `share.ts`, the dialog's
`ShareOptions.tsx`, both languages and the privacy table in docs/SECURITY.md, with a core test that the default
leaves it out. A new owner data route goes into `OWNER_DATA`. Tests: `packages/core/test/share.test.ts`,
`server/test/shareLinks.test.ts`, `apps/web/test/share.test.tsx`.

Live cards in a copy (2026-12-07): `ShareOptions.cards` (default on in `DEFAULT_SHARE_OPTIONS`; a stored option set
or an old client without it parses as off, and `LEGACY_SHARE_OPTIONS.cards` is off) puts a step's `result.card` on
`SharedMessage.cards`, only for an ok result and only when `shareableCard` allows its source: weather (MET Norway),
alerts (GDACS, USGS), currency (exchange-api) and OpenLigaDB football. Never stock (Twelve Data's display licence
is per signed-in viewer) or API-Football and football-data.org (keyed, terms per account). The shared page draws
them frozen: `SharedView` wraps them in `LiveApiContext.Provider value={null}`, so they never refresh and show
"As of". Answer scope labels the asked message "Question"; the dialog opened from an answer lists that answer's
links first (`answerLinks`) and folds the chat's others. The page footer names "Wasl", never the model id.
