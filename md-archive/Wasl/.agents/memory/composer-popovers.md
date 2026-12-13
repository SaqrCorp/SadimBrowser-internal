---
name: Composer popovers sit above the whole composer; no backup-model notice
description: The model picker and the "+" menu are placed against the composer form, and the notice above it hides while one is open; a backup model answering shows no notice.
---
Rule: `.model-picker` and `.tools-menu` are not positioned, so their cards are placed against `.composer`
(position: relative), above (or, on a new chat, below) the whole box, never over typed text. While either card is
open, `.chat-notices` above the composer is `visibility: hidden` (`:has()` in chat.css). `ChatNotices` shows "No
model is online" only when `offlineChoice` is `none`; a backup answering (`kind: 'backup'`) shows nothing
(`chat.backupWillAnswer` is gone). On a phone (max-width 768px) both are the same bottom sheet: fixed to the foot,
full width, grip, scrim shadow, `tools-menu-sheet-in/out` animations. The standby face (`standby`) still uses `offlineChoice`.

Why: the owner reported (2026-12-06) the Auto card covering the composer text and the notice peeking out around it
and under the "+" menu, and asked to remove "The usual models are offline, so the backup model will answer".

Later the same day the owner asked to fix the picker's size on phones (a narrow card): it became the sheet.

How to apply: a new composer popover goes against `.composer` too (and a phone sheet like these two) and joins the `:has()` list that hides the notices.

Stacking: `.composer` has `view-transition-name: composer`, which creates a stacking context, so the cards' own
z-index cannot lift them over siblings outside it. `.chat__composer` therefore has `z-index: calc(var(--z-menu) + 1)`,
above the answers' sticky fade (`.messages::after`, z-index 1) and `.prompt-nav` (z-menu). Without it the fade washed
out the bottom of the Auto card in a long chat (owner report, 2026-12-06).
