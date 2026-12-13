# Backup models are shown as External

Decided 2026-12-07 by the owner.

- Users never see the word "backup" for the models with `role: "fallback"` (Groq, Workers AI). They are "External"
  («خارجي»): models from other companies that answer when the beta models are offline.
- The gateway's configured names may still say "(backup)" (`WASL_CONFIG` is a secret). `modelName` in
  `apps/web/src/hooks/useModels.ts` strips a trailing parenthetical naming a backup and the chat passes
  `model.external` ("{name} (External)"). Beta models keep their own names and the Beta badge.
- The home page's Wasl stays in its usual state while the beta models are offline and only an external model would
  answer: `Home` has no `standby` prop. Only `offline` (nothing would answer) and `disconnected` change its face.
  The in-chat face while an external model takes over (`activity.ts`, `backup: 'standby'`) is unchanged.
- Code, config keys and admin internals keep `fallback` and `backup` as names; only user-facing words changed.
- The status page's part for them is "Additional models" («نماذج إضافية»; owner, 2026-12-09), never "Backup".
