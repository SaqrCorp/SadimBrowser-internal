---
name: Side panel tabs, pill and open_file
description: How the document side panel holds tabs for documents and attached files, folds to a pill, resizes, and how the model reads chat files with open_file.
---
Rule: the side panel (`features/documents/DocumentContext.tsx`) holds `PanelTab`s (`panelTabs.ts`): a document in an
answer (`messageId`, `index`) or a user attachment (`slot` image or file, `index`). Tabs show the user's files first,
then Wasl's (`orderTabs`). `panelEntries(messages)` is the single list of chat files: it names them uniquely
(" (2)"), feeds `ChatRequest.files` (`chatFileInfos`) and answers `open_file` (`openFileRunner`), so the name the
model asks for is the tab that opens. Escape and the fold button set `collapsed` (the pill, `PanelPill`), never
close; `close()` drops every tab. Width lives in `wasl.panel.width`, set with `setProperty('--document-width')`
(CSP: no style attribute), clamped by `clampWidth(width, roomBeside(el))` (window minus the open sidebar, chat keeps
400px). The code preview calls `minimize`, and closes itself while `usePanelOpen()` is true.

Why: the owner asked (2026-12-06) for a resizable panel that folds to a curved pill, tabs with close buttons grouped
by who added the file, proper PDF and Word display, charts inside documents, and for the model to re-read chat files
and control the panel.

How to apply: a new kind of tab needs a `PanelTab` variant, `tabContent`, a view in `PanelViews.tsx`, an icon in
`iconOf`, and (if the model should read it) an entry in `panelEntries` with a `ChatFileKind`. Open tabs from outside
React with `showInPanel` (`panelBus.ts`). `.app__main` is `display: contents`, so percentages on the panel resolve
against the whole app row: clamp in JS, not with `%` in CSS. The open_file prompt text and `openFileResultText` live
in `@wasl/core` (`tools/openFile.ts`, "# Files in this chat" in `systemPrompt.ts`); the ticket hash covers `files`.

Look (2026-12-06, owner asked to improve the panel UI): no "You"/"Wasl" text labels in the tab strip (they crowded
it and were cut at narrow widths); a thin `.document-tabs__divider` parts the groups. The wide-screen panel has a
hairline border and elevation-1; the title clamps to two lines; `.document__icon` hides when tabs are shown.
