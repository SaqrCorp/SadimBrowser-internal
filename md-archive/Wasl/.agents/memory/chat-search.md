---
name: Chat search reads one account's index, folded like Arabic is typed
description: How full-text search of hosted chats is kept, scoped and folded, and the migration-number rule it introduced.
---
Rule: the FTS5 index `message_search` (migration 11, `server/src/db/searchIndex.ts`) is kept only by the triggers
on `messages`; store code never writes it. It is external content (tokens only, the text stays in `messages.body`)
and every row carries the account's owner token. A search names that token in the MATCH and the join checks
`messages.user_id`; both stay. Query words are folded with the same `SEARCH_DROP` and `SEARCH_FOLD` tables as the
index, split on anything that is not a letter or digit and quoted, so user text is never FTS5 syntax. Snippets
are cut from the stored text in `store/search.ts`, never with FTS5's `snippet()`, which would show the folded
spelling. The search is for accounts only (guests and device chats filter on the device) and has its own counter.

Migrations: numbers can be reserved for parallel work. A reserved slot is `null` in `MIGRATIONS` until its feature
lands, and `migrate` runs every migration whose number `schema_version` lacks, so a lower number landing after a
higher one still runs. Migrations in reserved slots must not depend on each other.

Why (2026-12-05): account chats are listed without messages, so the sidebar could only search titles. The
`unicode61` tokenizer treats harakat as word breaks (كَتَبَ became three one-letter tokens) and does not fold
hamza alefs or ta marbuta, so Arabic needed its own fold before indexing. Features were built on parallel
branches with reserved migration numbers; the old `MAX(version)` loop would have skipped a lower number that
landed later.

How to apply: changing the fold tables, the tokenizer or the view needs a new migration that drops and rebuilds
the index (the old triggers would delete with the old values). A new path that writes message text must go through
the `messages` table. Never `VACUUM` without a `rebuild` after it (the index is keyed by `messages.rowid`).
