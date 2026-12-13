# Enter adds a new line by default

- Owner (2026-12-06): make "Enter to send" off by default, so Enter never sends until the user clicks Send.
- The setting is now `enterSends` (synced, `SyncedSettingsSchema`), default `false` on every device. It replaced
  `enterToSend`, which defaulted to on with a keyboard: every device and account had stored that default, so only a
  new name lets it go. `enterToSend` is no longer read; zod strips it from older clients' saves.
- Off: Enter adds a line, the Send button or Ctrl/Cmd+Enter sends (`Composer.tsx`, its prop is still `enterToSend`).
  On: Enter sends, Shift+Enter adds a line. `defaultSettings` lost its `coarse` option (only this used it).
