---
name: The new-chat home is built from the moment, the account's context and anonymous topic counts
description: The new-chat home is built from the moment, the account's context and anonymous topic counts.
---
Rule: the home greeting, welcome line, Today strip and suggestions (`features/home/`) work locally first (time of day, weekend,
season, next task, recent chat) and only then add the model's welcome (`POST /api/welcome`, cached per
account and day part, memories only when memory is on) and "Popular on Wasl" (`GET /api/suggestions`: a fixed topic
list in `packages/core/src/topics.ts`, counts only in `topic_daily`, shown at 5+ accounts, kept 30 days, never from
temporary chats or accounts without usage sharing). No raw user text is ever shown to other users.

Why: the owner asked for a welcoming, context-aware home like the big assistants, with trends that are filtered and
well formatted (2026-12-06).

How to apply: new suggestions go into the catalog with en/ar label and prompt. No holiday, festival or religious
chips (`no-occasions.md`).

Layout (2026-12-06, owner found the first version messy): date eyebrow, first-name title, one welcome line with no
greeting of its own, composer, Today pills, card grid. The date is Gregorian only.

Second pass (2026-12-06, owner still found it messy): one row of starting points (Today pills + suggestion pills)
under the composer, the guest bot check and terms under the composer instead of above it, and on a phone the
composer at the bottom with the row scrolling sideways above it (like the big assistants' apps). Check with real
screenshots at 1440 px and a Pixel 7 in en and ar before calling the home done.

Written prompts (2026-12-06, owner: the chips were static and ignored context): the welcome call also writes up to
three prompts (`WelcomeResponse.prompts`) only when the account has something of its own (recent chats, memories or
a reminder: `wantsPrompts`); they lead the first round with a sparkles icon and push catalogue chips on the same
topic out. They are this account's own text, never shown to anyone else. Keep literal example phrases and word
counts out of `PROMPTS_TASK`: examples leaked into Arabic replies and counts made gpt-oss reason for hundreds of
tokens.

Occasions removed (2026-12-07, owner decision): no occasions, Ramadan card, Hijri date or prayer times on the home
or anywhere else. See `no-occasions.md`.
