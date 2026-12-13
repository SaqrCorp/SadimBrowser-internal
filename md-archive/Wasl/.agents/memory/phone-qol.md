---
name: Phone conveniences stay native, reversible and out of each other's way
description: How the message sheet, find in chat, slash shortcuts, swipe to delete, offline queue, vibration and density are built, and what they must not break.
---
Rule:
- The message actions sheet (`features/chat/sheet/`) is a `Dialog` with `closeOnBackdrop`. An action runs in
  `onClosed`, after focus is back on the page, so an edit box or a text selection it makes is not taken away
  again. Copy, copy as plain text and share run inside the tap instead: Safari refuses the clipboard and
  `navigator.share` a moment after the gesture. One long-press listener sits on `.messages__inner`
  (`pressedMessage` picks the message), so the memoised messages get no new props.
- Find in chat (`features/chat/find/`) paints with the CSS Custom Highlight API (`wasl-find`,
  `wasl-find-current`). It never wraps words in elements: React owns the answer's DOM and the CSP forbids inline
  styles. A match must sit within one text node. Without `CSS.highlights` the count and scrolling still work.
  The shortcut is Ctrl or Cmd+Shift+F, leaving the browser's own Ctrl+F alone.
- Slash commands (`features/composer/slash.ts`) are modes, not templates (see slash-modes.md): picking one puts a
  chip beside "+" and nothing in the box; the message carries `skills` and the gateway acts on them. Arabic names
  are one word each, since a command is typed as "/" and one word.
- Swipe to delete (`features/sidebar/useSwipeAction.ts`) goes towards the inline END. The open drawer closes
  with a swipe towards the start (`useDrawerSwipe` ignores the other way), so the two never fight. Deletion
  waits `UNDO_MS` (6 s) behind an Undo toast; the row is hidden meanwhile. A second swipe, `pagehide` or leaving
  the shell makes it final. Never "delete now, re-upsert on Undo": an account chat listed without its messages
  (`partial`) has nothing to put back.
- The offline queue reuses the message queue: while the browser is offline and the connection is a Wasl server,
  a send is queued and `useMessageQueue` holds until `online` fires. Local Ollama on the desktop needs no network.
- `haptic()` (`services/haptics.ts`) is module state set by the settings provider; it never throws and is a no-op
  without `navigator.vibrate` (iPhones). The Vibration switch shows only where the browser has it.
- Density changes tokens only (`--turn-gap`, `--block-gap`, `--bubble-pad-block`, `--leading-read` under
  `[data-density="compact"]`); `boot.js` sets the attribute before paint.

Why (2026-12-06): the owner asked for phone-first quality-of-life features that feel native in Arabic and
English without new config, while keeping the CSP, reduced motion and keyboard and screen-reader paths.

How to apply: a new message action is a `SheetActionId` with a rule in `sheetActionIds` and a test; a new
slash mode is an id in `SKILL_IDS`, a `SKILLS` entry in `router/skills.ts`, its pairs in `skillSets.ts`, and a row in
`SLASH_COMMANDS` with `slash.<id>`, `slash.<id>Hint` and `slash.<id>Placeholder` in both catalogues; a new list swipe reuses `useSwipeAction` and `swipeCommits`, and keeps a menu item for the same action.
