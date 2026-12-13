---
name: Feedback, donated conversations and usage data are opt-out switches with hard edges
description: What the feedback form, the shared conversations, the anonymous usage events and the insights page may keep, and what must stay out.
---
Rule: two synced settings gate everything Saqr Tech learns beyond the chats themselves, both on unless turned off:
`usageData` ("Share anonymous usage data") and `improveWithFeedback` ("Improve Wasl with my feedback"). The
gateway reads the account's own copy (`insights/consent.ts`; a missing value is on) as well as the app's request
flag. A usage event (`insights/telemetry.ts`) holds a closed list of fields and a random id the app makes afresh
each UTC day; never content, account ids, emails or addresses. Sharing a conversation is a checkbox off by default
on each rating, text only, emails and phone numbers redacted, capped at 256 KB; it outlives the chat but goes with
the account, from Settings, Data, or after 730 days. With `improveWithFeedback` off, every admin query and export
leaves the account out through `IMPROVE_ON`. Feedback and sharing are for accounts only. The insights page and
`/api/admin/*` answer 404 to anyone not in `accounts.admins` with a verified email. `samples.jsonl` never exports
answers whose model family is `other`.

Why: the privacy policy promised that nothing is used for training unless the user turns it on; the share
checkbox is that choice, made per conversation. Guests have no server-side chats, so a guest's sample would have no
delete path. An admin check on email alone would let whoever registers the owner's address first (verification
off) read every shared conversation. A rotating daily id counts active devices without building a history of one
person.

How to apply: a new usage field goes into the column list in `insights/telemetry.ts`, the SQL in `analytics.ts`
and the privacy pages in both languages, and must not carry text. A new place that reads `feedback` or
`feedback_samples` for anyone but the owner of the row joins `settings s` and filters with `IMPROVE_ON`. Anything
that would export samples for training keeps the `family != 'other'` filter. Change the legal pages
(`features/legal/content/privacy.*.md`, `terms.*.md`) in the same commit as what is collected or kept.
