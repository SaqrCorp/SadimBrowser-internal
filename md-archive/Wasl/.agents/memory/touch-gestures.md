---
name: Touch gestures stay out of the browser's way
description: How the mobile drawer swipe and the long press are built, and what they must not break.
---
Rule:
- Gestures are pointer events with no library. The arithmetic (axis lock, edge guard, drawer start, progress,
  flick and projected release) is pure
  and tested in `apps/web/src/hooks/gestures.ts`; the DOM side is `features/sidebar/useDrawerSwipe.ts` and
  `hooks/useLongPress.ts`. Touch and pen only: a mouse has the buttons.
- An opening swipe starts anywhere in the chat (2026-12-07; it was a 32 px strip and too hard to hit), but
  never within 20 px of either side of the screen (`EDGE_GUARD`, `clearOfEdges`), where Safari's back and
  forward swipes and Android's back gesture live. `touchOwner.ts` (`leftToTarget`) leaves the touch to the page in
  dialogs, fields, sliders, the artifact and document panels, `data-own-swipe`, over a selection and in sideways
  scrollers (measured once at pointerdown). A press held `LONG_PRESS_MS` before moving stays text selection.
  Directions come from the frame's computed `direction`, so the swipe mirrors in right-to-left.
- Lock the axis after 10 px; a drag that is not clearly sideways is a scroll and is let go at once.
- The drawer follows the finger by writing only `drawer.style.translate` and `scrim.style.opacity` through the
  CSSOM (never a style attribute, never a custom property on the frame: that restyled the whole app per move).
  Measure the width once per gesture; no layout reads per move. `will-change` only while `data-gesture="drag"`.
- Release (`settlesOpen`): a flick of 0.25 px/ms goes its way however short, else project the position 120 ms
  ahead and compare with half. It settles over `--duration-base`, so reduced motion makes it instant.
- `touch-action: pan-y pinch-zoom` sits on the frame and on every vertical scroller the swipe can start in;
  without it the browser claims the drag and cancels it. Never on code blocks or tables, which pan sideways.
- Every scroller has `overscroll-behavior: contain` so the chat never pulls to refresh.
- A long press opens the same menu as the item's `...` button and cancels the touch's end, so the item does not
  also open and focus stays in the menu.

Why (2026-12-05): the owner asked for mobile gestures that feel native without breaking scrolling, the
browser's back swipe or the keyboard and screen-reader paths the drawer already had.

How to apply: a new gesture reuses `gestures.ts` (a bottom sheet uses the same functions on the block axis),
adds `touch-action` to the scroller it starts in, keeps a button or key for the same action, and gets a test
for its threshold and direction in `apps/web/test/gestures.test.tsx`.
