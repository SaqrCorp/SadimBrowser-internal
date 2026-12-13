# Wasl (وصل)

Wasl is an AI assistant for writing, study and everyday work, by Saqr Tech, on the web and as a desktop app. It
routes each message to the right model: TWLM proposes tool calls, a larger model checks them, and the chat model
answers. On the hosted service you sign in and your chats live in your account; with local models on the desktop
they stay on your device.

**Status:** beta. No Saqr GPU servers yet: beta models are served from Kaggle and Colab notebooks
(`notebooks/wasl_beta_host.ipynb`) that connect to the gateway, and development uses a labelled stand-in model
on Ollama.

## What it does today

- Chat with streaming answers, Markdown, code blocks with copy, tables and maths (KaTeX).
- Auto model choice or a specific model, with cloud and on-device badges; beta models show whether they are
  online, and Auto skips offline ones.
- Tools: calculator, current time, a JavaScript sandbox for exact calculations and data work, and web search
  when the server has a Brave key. Each tool step shows which model proposed it, which model checked it, and
  for code, the program and its output.
- Memory: Wasl can suggest remembering something you tell it; it is kept only when you press Save, and you can
  turn memory off, add, delete or clear memories in Settings.
- Attach images (for models that read them; large photos are scaled down first), text files, PDFs and Word,
  Excel and PowerPoint files (read to text in the browser); drag, paste or pick. A paste over 4,000 characters
  becomes a "Pasted text" attachment; any text attachment opens to show what the model receives.
- Accounts on the hosted service: sign in with email and password; chats and settings follow you between
  devices.
- Chat menu: rename, pin, export as Markdown, share a read-only link, delete. Thumbs up or down on answers.
- Personalization: the name you want to be called, a short note about yourself, how you want answers written
  and a response length. Answers use your device's local time and conventions.
- Dictation and read-aloud where the browser supports them.
- Sidebar with search and pinning; temporary chats that are never saved.
- Keyboard shortcuts (Ctrl or Cmd and `/` lists them).
- Arabic and English interfaces, light and dark themes, three text sizes.
- Export, import or delete all chats; delete the account and all of its data.
- Desktop app that can also talk to Ollama on your computer directly.

## Run it

Requires Node 24 and npm 11.

```sh
npm install
cp server/.env.example server/.env   # put a one-line WASL_CONFIG JSON in it (see server/wasl.config.example.json)
npm run dev:server                    # gateway on http://127.0.0.1:8787
npm run dev                           # app on http://localhost:5173
```

To use only local models, install [Ollama](https://ollama.com), pull a model, and run the desktop app:
`npm run desktop` (needs the [Tauri prerequisites](https://tauri.app/start/prerequisites/)). In Settings,
Connections choose "Models on this device". Local models are available in the desktop app only; the web app
always uses the server it was loaded from.

## Hosting

The gateway serves the web app and the API from one place. Its settings come from `WASL_CONFIG` (one line of
JSON, see `server/wasl.config.example.json`) plus one secret per `apiKeyEnv` and optionally `BRAVE_API_KEY`.

**Accounts.** Accounts are off unless `WASL_CONFIG` turns them on:

```json
"accounts": { "mode": "required", "signup": true }
```

With `"required"`, every chat needs a signed-in account and the gateway stores accounts, chats, settings, share
links and feedback in a database. `"signup": false` closes registration and keeps existing accounts working.
With `"off"` (the default) the gateway keeps no data and chats stay in each browser.

**Node with SQLite.** `npm run build && npm start`. The database is a SQLite file at `WASL_DB_PATH` (default
`server/data/wasl.db`), created and migrated at startup. The gateway listens on `127.0.0.1:8787` unless `HOST`
and `PORT` say otherwise; put it behind a TLS proxy.

**Cloudflare Workers with D1.** The full walkthrough (secrets, the deploy workflow, the beta notebooks and why
D1 rather than Firebase) is [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). In short:

```sh
cd server
npx wrangler d1 create wasl            # prints a database_id
# put that id in database_id in server/wrangler.toml (the committed value is a placeholder)
npx wrangler secret put WASL_CONFIG    # plus each apiKeyEnv and notebook secret, and BRAVE_API_KEY
cd ..
npm run build
npm run deploy -w @wasl/server
```

The D1 binding is `DB`; the gateway creates its tables on the first request.

**Desktop builds.** Set `VITE_WASL_SERVER_URL` to the hosted service's HTTPS address when building
(`npm run desktop:build`) to make it the desktop app's default connection. Without it the desktop app starts on
local Ollama. No hosted address is set yet.

More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), "Deploying".

## Documentation

- [AGENTS.md](AGENTS.md): repository map, invariants and where things live.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how a message is routed, storage, routes, security, deployment.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): Cloudflare Workers and D1 setup, automatic deploys, beta notebooks.
- [docs/MONETIZATION.md](docs/MONETIZATION.md): plans, pricing and payments.
- [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md) and [docs/ICON-LICENSES.md](docs/ICON-LICENSES.md).

Icons: Saqr Icons (https://icons.sqr.workers.dev/), based on Lucide. CC BY 4.0 and ISC.

© 2026 Saqr Tech for Software and Technology Development. All rights reserved.
