# The "+" tools menu

- `apps/web/src/features/composer/ToolsMenu.tsx` and `styles/tools-menu.css`: one menu for attaching, Web search and
  Think (`menuitemcheckbox` rows) and "Writing tools" (a second panel listing `SLASH_COMMANDS`). Modelled on ChatGPT,
  Gemini and Open WebUI. The "/" modes and the Web search and Think chips stay; the menu is a second way in.
- Picking a writing tool calls the composer's `pickCommand`, so it sets the same mode (chip, placeholder) and
  `wasl.slash.recent` order as "/". Add a mode to `SKILL_IDS` and `slash.ts` and it shows in both places
  (see slash-modes.md).
- Phone (≤ 768px): a bottom sheet with a grip and 44px rows. The new-chat composer's entrance animation uses
  `backwards`, not `both`: a leftover transform made the sheet pin to the composer instead of the screen bottom.
- Rows guests cannot use (web search, Think without a thinking model) are hidden, not disabled; a disabled web search
  row (not set up) shows why under it.
- Tests: `apps/web/test/toolsMenu.test.tsx`.
