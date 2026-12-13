---
name: Owner accounts get allowances and developer mode
description: What accounts.admins unlocks besides the insights page, and why it stays gated on the gateway.
---
Rule: an account in `accounts.admins` with a verified email gets 2,000 messages a day (`ADMIN_MESSAGES_PER_DAY`),
300 chat requests per 10 minutes (`ADMIN_CHAT_LIMIT`), the full storage allowance at once, and developer mode.
Developer mode is a synced setting (`developerMode`), but the gateway decides: it sends the `debug` event (system
prompt, tools, token room, turns) only when `isAdmin` holds for the request's account, whatever the app sends.

Why: the owner (karemyossry147@gmail.com) asked for more room and dev features in the chat. The debug event
carries the hidden system prompt, so the check must stay on the gateway; the allowances keep a ceiling in case an
admin session leaks.

How to apply: new owner-only behaviour goes through `isAdmin`/`isAdminAccount` (server/src/auth/admin.ts), never a
client flag alone. Keep `Message.dev` out of model requests, Markdown exports and share snapshots.
