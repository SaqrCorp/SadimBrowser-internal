---
name: Long files stay on the device; long chats draw only what is near the view
description: A long attachment's whole text lives in IndexedDB wasl-files and the chat keeps its start; chats over 40 messages draw slots; never a root :has().
---
Rule: a text attachment over `ATTACHMENT_LIMITS.inlineChars` (or past `inlineTotal` for the message) is kept whole in
IndexedDB `wasl-files` by SHA-256 (`services/files/fileStore.ts`), and the message stores only its start plus `local`.
Requests send that start on the newest turn and only `<file name chars/>` after; `open_file` reads the whole text from
the device. Never put a kept file's whole text back into a stored chat, a share or an older turn, and read it through
`keptText` or `useKeptText` wherever the whole file matters. Chats over `WINDOW_FROM` (40) messages draw only the
messages near the view (`features/chat/window/`); query messages by `[data-role]` and call `mountMessage` before
jumping to one. Never key a page rule on a root `:has()`: use an attribute like `html[data-frame="app"]`.

Why (2026-12-08, the owner's request): long PDFs and pastes made every save, sync and request carry the whole file
again, and a 600-message chat took 2.3 s to open with 93,507 nodes. Profiling showed `html:has(.app)` restyled the
whole page on every streamed word (about 5 s an answer); the attribute took that to 0.1 s, and windowing took the open
to about 225 ms and 2,243 nodes. Account chat reads were measured (1,000 messages: about 6 ms parse and validation),
so no paged read was added.

Left for later: images still travel inline as data URLs (fitHistory drops older ones from requests); `open_file` has
`part` and `find` but no page range.
