---
name: Hosted data and privacy
description: Where chat content lives on the hosted service and on the desktop, and what may happen to it.
---
Rule:
- On the hosted web service (`accounts.mode: "required"`), chats live in the signed-in user's account on Saqr
  Tech servers (one row per message), with their synced settings, share links and feedback.
- In local Ollama mode on the desktop, and on a gateway with accounts off, chats stay on the device in IndexedDB.
- Chat content is sent only to the connection the user chose: their Wasl server or local Ollama. Never to
  analytics, logs, third-party services or any other endpoint.
- Users can export every chat and delete everything: all chats (Settings, Data) and the whole account with all
  of its data (Settings, Account).
- Temporary chats are never written to either store, and the gateway never logs message content.
- Hosted data lives in Cloudflare D1 (or `node:sqlite` on a Node host), reached only by the gateway. Do not move
  it to Firebase or any store with a client SDK: `docs/DEPLOYMENT.md` explains why D1 replaced that plan.
  Firebase Authentication may sign people in (`accounts.firebase`); it sees the email and name, never chats.
- Beta models on notebook endpoints process chat content on Kaggle or Colab machines. That is the chosen
  connection's model, so it is allowed, but the app must say so (Beta badge, model descriptions).
- Saved memories are part of synced settings: in the export file, removed with the account, and cleared in
  Settings. Temporary chats never read or propose memories.
- The Privacy Policy, Terms and Acceptable Use Policy (`apps/web/src/features/legal/content/*.{en,ar}.md`,
  served at `/privacy`, `/terms`, `/acceptable-use`) state these rules to users. They must stay true to the
  code: what is stored, for how long, which processors see it (Cloudflare, the search engines, Resend, Kaggle or Colab).

Why: "private by default" is a Saqr Tech principle. Hosted accounts store chats so they follow the user across
devices; that is only acceptable when the data stays with the chosen service and the user can take it out or
remove it at any time.

How to apply: keep `useChats` from passing temporary chats to a `ChatStore`. Do not add a request that carries
message text anywhere but the active transport or the account API. Any analytics are aggregate counts with no
content. Every new kind of stored data must be included in account deletion (filtered by `user_id`) and, where
it is the user's content, in the export. Share links stay snapshots without images or attached files. A change
to stored data, retention or processors updates `privacy.en.md` and `privacy.ar.md` in the same commit.
