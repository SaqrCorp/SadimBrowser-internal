<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/twlm-wordmark-white.png">
    <img src="public/twlm-wordmark-dark.png" alt="TinyWorkLM">
  </picture>
</p>

<h1 align="center">TWLM Playground</h1>

<p align="center">
  Run and evaluate TinyWorkLM (TWLM) models on your own machine, and see exactly what the model produced.
</p>

<p align="center">
  <a href="https://github.com/SaqrCorp/twlm-playground/releases">Download</a>
  ·
  <a href="#documentation">Documentation</a>
  ·
  <a href="https://github.com/SaqrCorp/twlm-playground/issues/new/choose">Report an issue</a>
  ·
  <a href="LICENSE">License (Apache-2.0)</a>
</p>

<p align="center">
  <a href="https://github.com/SaqrCorp/twlm-playground/actions/workflows/ci.yml"><img src="https://github.com/SaqrCorp/twlm-playground/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
</p>

![A playground run in TWLM Playground](docs/images/playground.png)

*A playground run against a random-weight test model. The output contains no
JSON, so the run is labelled Parse Error and the raw output is kept.*

## What it is

TWLM Playground is a desktop application for running and evaluating
TinyWorkLM (TWLM) models locally. TWLM is a family of small language models
from Saqr Corp, trained to turn a plain-language request into a structured
tool call. The app loads a model into a bundled Python runtime, sends it your
requests, and shows the raw output next to the parsed result.

It is built for people who train, test or integrate TWLM models and want to
check their behaviour on their own machine, with no account and no cloud
service. Optionally, an assistant built on
[Wasl](https://wasl.sqr.workers.dev), Saqr Tech's chat service, explains your
runs and results and can operate the playground for you, with a Wasl account
or a short guest session.

## Contents

- [Project status](#project-status)
- [Features](#features)
- [Download and install](#download-and-install)
- [Quick start](#quick-start)
- [Build from source](#build-from-source)
- [Repository layout](#repository-layout)
- [Documentation](#documentation)
- [Community](#community)
- [License and acknowledgements](#license-and-acknowledgements)

## Project status

TWLM Playground is an **early release (`0.1.0`)**. Expect breaking changes
between versions; see [CHANGELOG.md](CHANGELOG.md).

- **Development builds.** Every push to `main` publishes a pre-release on the
  `dev` channel, tagged `v<version>-dev.<commit>`.
- **No published model yet.** The first TWLM model is not yet published on
  Hugging Face, so the **Available** list in the Models Hub may be empty.
  Until it is, import a local model folder (see [Model folders](#model-folders)).
- **Unsigned builds.** Releases are currently not code signed (macOS builds
  are ad-hoc signed and not notarized), so your operating system warns you
  the first time you open the app. The
  [install steps](#download-and-install) explain how to continue. Signing
  turns on once the release workflow has certificates
  ([docs/RELEASING.md](docs/RELEASING.md)).

## Features

### Models

- **Models Hub.** Lists the TWLM models published under the
  [SaqrCorp organization on Hugging Face](https://huggingface.co/SaqrCorp) and
  downloads their model files from a pinned commit. Every file is checked
  against the size Hugging Face reports, and weight files against the SHA-256
  hash it publishes, before they are moved into place. An interrupted download
  is reported as incomplete.
- **Local import.** Import a model folder from disk. Only model files are
  copied.
- **One model at a time.** The loaded model stays resident in memory until
  you eject it or load another.

### Labs

Each workspace has six labs, shown as subtabs:

| Lab | What it does |
|---|---|
| **Playground** | Send a request to the loaded model, with optional tool definitions (add them by hand, paste JSON or start from a template). See the parsed result, the raw output, the exact prompt sent, and a token-by-token view of the prompt. |
| **JSON Schema** | Ask the model for a strict JSON contract and check whether the output parses. |
| **Model Arena** | Run one prompt with two generation presets side by side, each with its own temperature, token limit and seed. |
| **Batch Eval** | Import a set of prompts (CSV, JSON, JSONL or plain text), run them in order, see latency percentiles, and export the results. |
| **Diagnostics** | Total generations, average latency, throughput, recent latency distribution and the runtime status. |
| **Experiments** | The history of saved runs across your workspaces, with filters and the full input and output of each run. |

### Wasl assistant

Open the assistant with **Assistant** above the labs or Ctrl/Cmd+J. Connect
first in **Preferences → Wasl** by signing in or starting a guest session.
The assistant answers questions about the open workspace: why a run ended in
`parse_error` or `unparseable`, the TWLM tool-call format, Arena and Batch
Eval figures. It can suggest prompts and draft eval sets.

It can also act. It proposes an action as a card: open a lab, put a prompt in
a lab, run a prompt (loading a named full model first), run the Batch Eval,
compare two presets in the Arena, write the eval set, or export the results.
Nothing runs until you press **Run**; **Dismiss** tells the assistant it did
not. Reading the workspace is the one action that runs on its own. Each
result goes back to the assistant, which answers or proposes the next step,
up to six per answer, and **Stop** ends it at any point. Outcomes are the
labs' own: `valid`, `parse_error`, `unparseable`, `error`, or `cancelled`.

The Arena compares two generation presets on the one loaded model. To
compare two models, the assistant runs the prompt on each in turn. Every run
uses the full models on this device; Wasl models are never a run target.
Accounts that sign in with Google are not supported yet. When a Wasl server
sends credits with its models, such as "Built with Llama",
**Preferences → Wasl** shows them under the model list.

### Honest results

- Raw output is always kept exactly as the model produced it.
- Each run is labelled `valid`, `parse_error`, `unparseable` or `error`.
  Output is parsed only when the loaded model declares a format.
- Generation accepts an explicit seed, and each result records the seed it was
  run with (none when no seed was set).
- The app shows the tool call a model produced. It never runs it.

### Workspaces and tabs

- **Welcome tab** with a **Get started** checklist of first-use tasks, your
  recent workspaces and useful links.
- **Browser-style tabs.** Reorder, pin and group tabs, give groups a name and
  colour, collapse them, and reopen a closed tab.
- **Custom icons** for tabs and tab groups, chosen from a built-in set or
  uploaded as an image.
- **Saved automatically.** Workspaces and their run history are saved to
  `~/.twlm/projects/`.
- **Keyboard shortcuts** for running a prompt, opening, closing and switching
  tabs, renaming and toggling the sidebar. The full list is in
  **Preferences → General**.

### Interface

- **English and Arabic.** In Arabic the whole interface is mirrored right to
  left.
- **Light and dark themes**, and a window scale of 90%, 100% or 110%.
- **Setup check.** On first launch the app verifies the Python runtime, the
  inference engine and the local model folder, and reports each one.

### Updates and installers

- **Release channels.** The app checks GitHub Releases for newer builds on
  the channel you choose in **Preferences → Updates** (Stable, Development,
  Alpha or Beta). A channel is listed once a release has been published on
  it. On Stable the app installs signed updates in place; on the other
  channels it links to the release page.
- **Branded Windows installers**, with TWLM artwork on the setup pages and an
  English or Arabic setup language.

### Privacy

The app has no telemetry and needs no account. It makes these network
requests, all over HTTPS:

- the model catalogue and model downloads, from Hugging Face,
- the release and update check, from GitHub, and
- only if you connect to Wasl: sign-in, the model list and your assistant
  messages, to the Wasl server you set (and to Google's sign-in service for Wasl
  accounts created through Firebase).

Requests to a model on this device and its output stay on your machine. An
assistant message sends your text and the interface language to the Wasl
server. Unless you remove the workspace context chip, it also sends a summary
of the open workspace of at most 6,000 characters: the workspace name, model
id, sampling, tool names, the current prompt, recent outputs and eval
results, with file paths removed. The result of an action you run goes back
the same way. Messages are temporary chats, with no memory, no
personalization, no time zone and no region. The session token is kept by the app in
`~/.twlm/wasl.json`, readable only by your user. Set `HF_TOKEN` in the
environment to authenticate Hugging Face requests.

## Download and install

Installers are published on the
[Releases page](https://github.com/SaqrCorp/twlm-playground/releases).

| Platform | File | How to install |
|---|---|---|
| Windows (x64) | `TWLM Playground_<version>_x64-setup.exe` or `TWLM Playground_<version>_x64_en-US.msi` | Run the installer. |
| macOS (Apple Silicon) | `TWLM Playground_<version>_aarch64.dmg` | Open the disk image and drag the app to **Applications**. |
| macOS (Intel) | `TWLM Playground_<version>_x64.dmg` | Open the disk image and drag the app to **Applications**. |
| Linux (x64) | `.AppImage` | `chmod +x` the file, then run it. |
| Linux (x64), Debian or Ubuntu | `.deb` | `sudo apt install ./<file>.deb` |
| Linux (x64), Fedora or openSUSE | `.rpm` | `sudo dnf install ./<file>.rpm` or `sudo zypper install ./<file>.rpm` |

The installers bundle their own Python runtime with a CPU build of PyTorch,
so you do not need Python installed. Inference runs on the CPU.

A release lists only the builds that succeeded for it. If your platform is
missing, use an earlier release or [build from source](#build-from-source).
The macOS Intel installer is built only when the release workflow has an
Intel runner ([docs/RELEASING.md](docs/RELEASING.md#the-macos-intel-build)),
so recent Development builds do not include it.

### Opening an unsigned build

- **Windows.** SmartScreen shows "Windows protected your PC". Choose
  **More info**, then **Run anyway**, if you trust the source.
- **macOS.** Gatekeeper blocks the first launch. After that first attempt,
  open **System Settings → Privacy & Security** and choose **Open Anyway**. If
  macOS reports the app as damaged, remove the quarantine flag, at your own
  risk:

  ```sh
  xattr -dr com.apple.quarantine "/Applications/TWLM Playground.app"
  ```

- **Linux.** The packages are not signed, so a package manager that checks
  signatures may ask you to confirm the install.

If you would rather not bypass these warnings, build from source.

## Quick start

1. **Open the app.** On first launch the setup check verifies the Python
   runtime, the inference engine and the local model folder. Choose
   **Launch TWLM Playground** when it finishes.
2. **Get a model.** Open **Models Hub** from the sidebar. Download a model
   from **Available**, or choose **Import folder** to add a model folder from
   disk.
3. **Load it.** In **On this device**, choose **Load**. The status bar shows
   the model and its state.
4. **Send a request.** In the **Playground** lab, type a request such as
   "Set a timer for 10 minutes" and press **Enter** (**Shift+Enter** adds a
   new line). To test tool calling, add a tool from a template first.
5. **Read the result.** Compare the parsed result with the raw output and the
   prompt sent. Then try the other labs from the subtabs.

The **Welcome** tab lists the same first-use tasks in its **Get started**
checklist.

Model files, workspaces, the catalogue cache, logs and settings are stored in
`~/.twlm/`.

### Model folders

A model folder contains `config.json`, the weights (`*.safetensors`), the
tokenizer (`tokenizer.model`) and, optionally, a `twlm-manifest.json`. The
manifest declares the prompt template, the output format, the context window
and the default generation parameters. Loading a model applies those
defaults to the playground; you can change them per playground under
**Parameters**.

## Build from source

### Prerequisites

| Tool | Version |
|---|---|
| Node.js | 22 or newer (CI uses 22) |
| npm | 10 or newer |
| Rust | stable |
| Python | 3.10 or newer (CI uses 3.12) |

You also need the Tauri system dependencies for your OS:

- **Linux (Debian or Ubuntu):**
  `sudo apt-get install -y libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf`
- **macOS:** Xcode Command Line Tools (`xcode-select --install`).
- **Windows:** WebView2 and a Rust toolchain with a working C/C++ linker.

See the Tauri [prerequisites guide](https://v2.tauri.app/start/prerequisites/)
for details.

### Run in development

```sh
git clone https://github.com/SaqrCorp/twlm-playground.git
cd twlm-playground
npm ci --legacy-peer-deps

python3 -m venv .venv
.venv/bin/pip install -r runtime/requirements.txt   # Windows: .venv\Scripts\pip

npm run tauri:dev
```

To use a different Python interpreter, set `TWLM_PYTHON` to its path.

### Build an installer

```sh
npm run tauri:build
```

This freezes the Python runtime with PyInstaller (`npm run build:python`) and
writes the installers for your platform to
`src-tauri/target/release/bundle/`. A local build ends with a note about a
missing updater private key; that is expected
([docs/RELEASING.md](docs/RELEASING.md#building-locally)).

### Run the checks

```sh
npm run lint                         # TypeScript strict typecheck
npm run lint:eslint                  # ESLint
npm test                             # TypeScript, React and Python tests
ruff check                           # Python lints
(cd src-tauri && cargo clippy --all-targets -- -D warnings && cargo test --lib)
```

CI runs the same checks on every pull request. See
[CONTRIBUTING.md](.github/CONTRIBUTING.md#checks).

## Repository layout

```text
src/            React + TypeScript renderer (app shell, labs, services, i18n)
src-tauri/      Rust host: Tauri commands, model store, downloads, sidecar, updater
runtime/        Python inference sidecar and its packaging scripts
tests/          TypeScript, React and Python test suites
scripts/        Build, release and maintenance scripts
docs/           Architecture, dependencies, releasing and style guides
public/         Brand assets and release notes shown in the app
.github/        CI and release workflows, community files, issue templates
```

### How it works

```mermaid
flowchart LR
  UI["Renderer<br/>React + TypeScript"] -- "typed Tauri commands" --> Host["Rust host<br/>Tauri v2"]
  Host -- "HTTP on 127.0.0.1<br/>per-launch bearer token" --> Py["Inference sidecar<br/>Python + PyTorch"]
  Host --> Store[("~/.twlm<br/>models, projects")]
  Host -- "HTTPS" --> Net["Hugging Face<br/>GitHub Releases"]
  Host -. "HTTPS, optional" .-> Wasl["Wasl server<br/>sign-in, assistant chat"]
```

- The **renderer** (`src/`) has no filesystem, shell or Python access. It can
  only call the commands the Rust host exposes. File dialogs run in the host,
  so the renderer never names a file path.
- The **Rust host** (`src-tauri/`) owns the model store, downloads and hash
  checks, workspace files, file dialogs, update checks and the sidecar
  process.
- The **inference sidecar** (`runtime/`) loads one model at a time and serves
  it over loopback HTTP, authenticated with a token generated at each launch.
- The optional **Wasl client** (`src-tauri/src/wasl/`) signs in and streams
  the assistant's answers. The session token stays in the Rust host; the
  renderer never sees it. Actions the assistant proposes run in the renderer,
  through the same commands as the labs, only after you confirm them.

The full picture is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Documentation

| Document | What it covers |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Process model, layers, persistence, security boundaries and the full repository tree |
| [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md) | Every dependency and the reason it exists |
| [docs/RELEASING.md](docs/RELEASING.md) | Release channels, version stamping, signing secrets and the updater manifest |
| [docs/STYLE.md](docs/STYLE.md) | Interface and copy rules |
| [runtime/README.md](runtime/README.md) | The Python inference sidecar and how it is packaged |
| [CHANGELOG.md](CHANGELOG.md) | Changes in each release |
| [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md) | Development setup, checks and pull requests |
| [.github/SECURITY.md](.github/SECURITY.md) | Reporting a vulnerability, threat model and release verification |
| [.github/SUPPORT.md](.github/SUPPORT.md) | Where to ask for help and what to include |
| [.github/GOVERNANCE.md](.github/GOVERNANCE.md) | Roles and how decisions are made |
| [.github/CODE_OF_CONDUCT.md](.github/CODE_OF_CONDUCT.md) | Community standards |

## Community

Contributions are welcome. Start with
[CONTRIBUTING.md](.github/CONTRIBUTING.md).

- **Questions and bug reports:** [SUPPORT.md](.github/SUPPORT.md)
- **Security problems:** report them privately as described in
  [SECURITY.md](.github/SECURITY.md), not in a public issue.
- **Code of conduct:** [CODE_OF_CONDUCT.md](.github/CODE_OF_CONDUCT.md)
- **Decision-making:** [GOVERNANCE.md](.github/GOVERNANCE.md)

## License and acknowledgements

Copyright 2026 Saqr Tech for Software and Technology Development.

TWLM Playground is licensed under the
[Apache License, Version 2.0](LICENSE). See [NOTICE](NOTICE) for attribution
and third-party material.

The Saqr, Saqr Corp, Saqr Tech, TWLM and TinyWorkLM names and logos are brand
marks of Saqr Corp and are not covered by the license (Apache-2.0, Section 6).

- **Icons:** [Saqr Icons](https://github.com/SaqrCorp/icons.saqrtech.github.io),
  licensed under CC BY 4.0. See
  [ATTRIBUTION.md](src/components/icons/ATTRIBUTION.md).
- **Fonts:** Sora, JetBrains Mono and IBM Plex Sans Arabic, bundled through
  [Fontsource](https://fontsource.org) under the SIL Open Font License 1.1.
- **Built with** [Tauri](https://tauri.app), [React](https://react.dev) and
  [PyTorch](https://pytorch.org). The full list is in
  [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md).
