---
name: Right-click menu and inspector guard
description: Wasl's own context menu and the owner's deterrent against the browser's developer tools; what each must keep doing and what the guard can never promise.
---
Rule:
- Right-click menu (`features/contextMenu/`): parts of the page call `useContextMenu().open(e, items, label)` from
  their own `onContextMenu`; anything unclaimed gets the app menu from `Shell`. The browser's menu stays in text
  fields, editable text, on links, with Shift held and for a touch long press (`wantsNativeMenu`, `fromTouch`), and
  inside an open modal `dialog`. The Menu key and Shift+F10 open it at the focused element. Items, look and keys come
  from `Menu.tsx` (`MenuItems`, `useMenuNavigation`); a picked item returns focus first, then runs.
- Inspector guard (`features/guard/`): on unless the owner turns it off in /admin (`app_settings` key
  `inspector_guard`, 30 s cache, `/api/info` `inspectorGuard`, also on without a database). `InspectorGuard.tsx`
  imports `run.ts` only when on and the visitor is not exempt: an admin account, `import.meta.env.DEV`, a loopback
  host, the desktop app, a device marked in /admin (`localStorage` `wasl.devtools`), and touch-only devices.
- Detection is one `debugger;` timed every 3 s (`PAUSE_MS` 150), never a loop, skipped while the tab is hidden; a
  size gap over 160 px only confirms a pause (`observe`). Open: network gate locked (in-flight fetches aborted),
  Python reset, React unmounted, `wall.ts` warning in every language. Closed again: `location.reload()`.
- The production build must keep the statement: `minify: { compress: { dropDebugger: false } }` in
  `apps/web/vite.config.ts`. Check with `grep debugger apps/web/dist/assets/run-*.js` after a toolchain upgrade.

Why: owner (2026-12-07) asked for a ChatGPT-class right-click menu and for inspecting the site to be blocked with a
full-page warning, admins and developers excepted. Research: devtools-detect (archived 2026, size gap 160 px, false
positives on zoom and side panels, misses undocked tools); debugger timing is defeated by deactivating breakpoints;
the console-formatting timing trick also fires under Puppeteer and Playwright (CDP), so it is not used.

How to apply: never describe the guard as protection. Anything that must stay secret or must not be done stays on
the server. Do not add a `debugger` loop, console clearing or other tricks that hurt real users or accessibility
tools. Public pages (`/s/:id`, legal pages) are not guarded. Limits are in `docs/SECURITY.md`, "Inspector guard".
