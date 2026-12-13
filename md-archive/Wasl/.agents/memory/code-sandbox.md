---
name: The code sandbox computes and nothing else
description: What run_javascript and run_python may and may not reach.
---
Rule: `run_javascript` runs in QuickJS WebAssembly (`packages/core/src/sandbox/quickjs.ts`) with no network,
files, timers, modules or host objects; only `console` is bridged, guest to host. The console is guest
JavaScript that formats each line and cuts it to the output room left before the one host function sees it,
with the built-ins it uses captured before user code runs; never move formatting back to the host, where
`console.log(hugeString)` in a loop would copy each string into gateway memory. Each run gets a fresh
runtime with time, memory, stack and output caps (`SANDBOX_LIMITS`). It is read-only, so it runs after the
usual schema check and review without asking the user.

Why: the model writes the code, and prompt injection from a web page or file can steer it. With nothing to
reach, the worst a program can do is waste its own 3 seconds. QuickJS in WebAssembly works the same on Node,
Workers and in the browser, and needs only `'wasm-unsafe-eval'`, never `'unsafe-eval'`.

How to apply: never bridge `fetch`, storage, user data or secrets into the guest. A sandbox with any of those
is a tool with side effects and needs user confirmation. Raising limits needs a reason in the PR and a matching
change to the numbers stated in `systemPrompt.ts`.

Rule (run_python): Python runs in the user's browser (Pyodide in a dedicated module worker,
`apps/web/src/services/python/worker.ts`), never on the gateway. The worker guards itself before Pyodide loads:
`fetch` reaches only Pyodide's own pinned paths (this origin's `/pyodide/v<version>/` and the CDN's
`/pyodide/v<version>/full/`), never `/api` or any other URL; XHR, WebSocket, EventSource, nested workers,
`importScripts`, IndexedDB, caches, storage, locks and service workers are removed; the CSP blocks `eval`. The
worker itself (never the program) fetches the pinned document wheels from `files.pythonhosted.org`, by exact URL
and SHA-256 (`packages.ts`). Only the attachments of the chat's messages on screen go into
`/mnt/user-data/uploads`, read-only (see code-environment.md); chat history, settings, memories and tokens never
enter the worker. The gateway reviews the call like any tool and hands it over as `client_tool`;
the follow-up with `clientResult` answers only from that result and is free once, through a ticket in `attempts`
bound to the owner (account, guest session or address), the chat id, the step and the exact call; anything else
is charged. Never key a ticket by step id alone: a replay from another account would then be free.

Why: the worker runs in the app's origin, so with `fetch` it could call the account API with the user's cookie.
Prompt injection could steer the program; the guard is what keeps it a calculator. Workers isolates share no
memory, which is why the call is a continuation (stream ends, app re-asks) and not an awaited endpoint.

How to apply: never widen the fetch allow-list beyond Pyodide's version-pinned paths, never pass the session or
other chats into the worker, and keep `PYTHON_LIMITS` and the prompt in `systemPrompt.ts` in step. Any new client
tool goes in `CLIENT_TOOLS`, gets the same review, and must be read-only or ask the user first.
