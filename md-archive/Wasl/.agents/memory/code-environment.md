---
name: Code environment: uploads in, outputs as download cards
description: How run_python's per-chat workspace is laid out, what the user sees, and what must not change.
---
Rule: `run_python` has one workspace per chat, laid out like Claude's container (`WORKSPACE` in
`packages/core/src/tools/runPython.ts`): `/mnt/user-data/uploads` holds the chat's attachments read-only,
`/mnt/user-data/outputs` holds deliverables, `/mnt/data` is scratch. Only files in outputs reach the user, as
download cards after the answer text (`OutputCard.tsx`); a file saved elsewhere is named to the model as unseen.
The prompt section (`router/environment.ts`) is outputs-first and about 300 tokens; it goes in only when
`run_python` is offered, and a short "not available" note goes in when the app cannot run Python.

Why: the open models Wasl serves follow the layout they saw in Claude transcripts, and an outputs folder lets the
app show exactly the deliverables instead of every scratch file. Small models read the section on every message,
so each line costs.

How to apply:
- Keep `WORKSPACE`, the prompt, `RUN_PYTHON`'s description, `pythonResultText` and the worker's `HELPERS` paths in
  step; they are separate strings.
- Document libraries come only from the pinned wheels in `apps/web/src/services/python/packages.ts` (exact URL and
  SHA-256, fetched by the worker, never by the program). Never give the program micropip or a wider fetch.
- Outputs stay on the device (`wasl-outputs` IndexedDB, 100 MB); deleting a chat, "Delete everything" and
  sign-out remove them; temporary chats keep nothing. Never upload them to the gateway without a design for
  quota and deletion.
- matplotlib 3.11 shapes Arabic itself; `wasl.ar()` pre-shapes for 3.10. The test that pins matplotlib below 3.11
  must be revisited, not silenced, when Pyodide moves.
- Charts: Wasl's matplotlib style and `polish` live in `apps/web/src/services/python/waslChart.ts`; `polish` runs on
  every `savefig` and must stay idempotent and never fail a save. Importing matplotlib loads the Arabic wheels
  (`CHARTS` kit in `packages.ts`). The chart background is solid paper (`--chart-paper`), not transparent. Keep the
  prompt section under `packages/core/test/codeEnvironment.test.ts`'s length limit; it prefers ```` ```chart ````.
- `WASL_CONFIG.codeEnvironment.backend: "container"` is refused at startup until the container backend exists
  (`docs/CODE_ENVIRONMENT.md` has the design and costs).
