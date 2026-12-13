# Code environment

Wasl's `run_python` gives each chat a small computer, the way Claude, ChatGPT and Gemini do: the user's files go in,
the model runs Python on them, and the files it makes come back as download cards under the answer. This page
records what the frontier apps offer, how Wasl's version works, what it costs, and what it cannot do yet.

Code: `packages/core/src/tools/runPython.ts` (`WORKSPACE`, `PYTHON_LIMITS`, `RUN_PYTHON`, `pythonResultText`),
`packages/core/src/codeEnvironment.ts` (the `CodeBackend` seam), `packages/core/src/router/environment.ts` (the
prompt section), `apps/web/src/services/python/` (the browser backend) and `apps/web/src/features/chat/OutputCard.tsx`.

## What the frontier apps offer (checked 2026-12-07)

| | Runtime | Files in and out | Libraries | Limits and price |
| --- | --- | --- | --- | --- |
| Anthropic API code execution (`code_execution_20250825`, `20260120`, `20260521`) | Python 3.11 in a container: 5 GiB RAM, 5 GiB disk, 1 CPU, no internet, no installs at run time | In through the Files API (`container_upload`); out as file ids from `$OUTPUT_DIR` | pandas, openpyxl, xlsxwriter, python-docx, python-pptx, pypdf, reportlab and more (no fpdf) | Containers expire after 30 days. Free beside web search and web fetch (20260209); otherwise 1,550 free hours a month, then $0.05 per container-hour (5 minute minimum) |
| Claude.ai, create and edit files | The same container, with network to approved package sources (pypi.org, files.pythonhosted.org and others) | Uploads in, xlsx, pptx, docx, PDF and PNG out, 30 MB a file | Claude's file skills: openpyxl with formulas recalculated by LibreOffice (`recalc.py`, avoid XLOOKUP), docx-js, pptxgenjs, pypdf, pdfplumber, reportlab | Paid plans |
| ChatGPT data analysis | A stateful Jupyter kernel, no web access | Uploads up to 512 MB a file (CSV about 50 MB, images 20 MB); files out as links | A fixed scientific stack | API containers of 1, 4, 16 or 64 GB, ended after 20 minutes idle; $0.03 to $1.92 per 20-minute session |
| Gemini code execution | Python only, 30 s a run, up to 5 retries | Inline data only | A fixed list (fpdf, openpyxl, python-docx, python-pptx, reportlab and more), no installs | No extra charge |

The paths `/mnt/user-data/uploads` and `/mnt/user-data/outputs` are what Claude.ai's container is seen to use in
third-party write-ups; Anthropic does not document them. Wasl uses the same names because models trained on those
transcripts already know the layout.

Sources:
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool
- https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude
- https://github.com/anthropics/skills (xlsx, docx, pptx, pdf)
- https://help.openai.com/en/articles/8437071 and https://help.openai.com/en/articles/8555545
- https://platform.openai.com/docs/guides/tools-code-interpreter
- https://ai.google.dev/gemini-api/docs/code-execution
- https://developers.cloudflare.com/containers/pricing/, `/containers/platform-details/limits/`,
  `/sandbox/concepts/lifetime/`, `/sandbox/sdk/migrate/code-interpreter/`

## Wasl's workspace

| Path | What it holds | Who sees it |
| --- | --- | --- |
| `/mnt/user-data/uploads` | The chat's attachments (the newest 30, 64 MB in all), read-only: a write or delete raises `PermissionError`. A PDF or Office file arrives as the original while this page still holds it, else as the text the app read from it, named `name.txt`; images arrive as the bytes the message carries | The model, through code |
| `/mnt/user-data/outputs` | Every file the program writes or changes here becomes a download card under the answer | The user |
| `/mnt/data` | The working directory, for scratch files | Nobody: the model is told a file landed there instead of in outputs |

- One chat, one workspace: each chat has its own home in the worker's file system and its own Python namespace, and
  a run from another chat ends the worker first, so no chat reads another's files or variables. Variables and files
  last while the page is open; Stop, a timeout or the memory guard start a fresh worker and the model is told.
- The app sends each upload once per worker (`browserBackend.ts`). A chat stores a PDF or Office attachment as its
  text, so the composer keeps the original in memory for the page session (`uploads.ts`, `rememberOriginal`, the
  last 20); a reloaded page or another device gets `name.txt` instead.
- Output cards (`OutputCard.tsx`) show the icon, the name, the type and the size, a Download link, and a preview for
  images, CSV tables (the first rows) and text. They come after the answer text, before Sources, as Claude.ai shows
  its files. An image card puts the picture first, on the `--chart-paper` tile, then the download row. Every card is
  at most `--media-card` (36rem) wide. The name is one left-to-right run, the stem isolated and the whole extension
  after it (`splitName`), as a file manager shows `2026_مبيعات.xlsx`; the prompt asks the model to write file names
  in `backticks`, which render the same way. Below 30rem the Download word hides and the icon stays.
- Outputs and figures of a saved chat are kept on the device in IndexedDB (`wasl-outputs`, `outputStore.ts`), up to
  100 MB, the oldest runs going first. Deleting the chat or everything removes them, and signing out clears them.
  Temporary chats keep nothing. They never go to the server, so another device shows the printed output only.

### Libraries

Pyodide 314.0.8 brings numpy, pandas, matplotlib 3.10.8, Pillow 12.2.0, lxml and fonttools from its CDN; importing
matplotlib (or calling `wasl.bar`, `wasl.line` or `wasl.save`) also loads the Arabic wheels for the chart style. The
libraries that write documents are not in Pyodide's build; the worker installs them on first import from pinned
wheels (`apps/web/src/services/python/packages.ts`): exact `files.pythonhosted.org` URLs, each checked against its
SHA-256 before it is unpacked.

| Import | Wheel | Licence |
| --- | --- | --- |
| `openpyxl` (also pandas `to_excel` and `read_excel`) | openpyxl 3.1.5, et-xmlfile 2.0.0 | MIT |
| `docx` | python-docx 1.2.0 | MIT |
| `pptx` | python-pptx 1.0.2 (with xlsxwriter for its charts) | MIT |
| `xlsxwriter` | xlsxwriter 3.3.5 | BSD-2-Clause |
| `fpdf` | fpdf2 2.9.0 | LGPL-3.0 |
| `pypdf` | pypdf 7.3.0 | BSD-3-Clause |
| `wasl`, `arabic_reshaper`, `bidi` | arabic-reshaper 3.1.0, python-bidi 0.4.2 (the last pure-Python release) | MIT, LGPL-3.0 |

The LGPL wheels are fetched by the user's browser at run time and never bundled in the app. reportlab is left out:
5.1.3 needs Pillow 13 or newer and Pyodide has 12.2.0. There is no `pip` or `micropip` for the program: its fetch
reaches only Pyodide's own files.

### Arabic

`from wasl import ar, rtl, FONT` gives the program IBM Plex Sans Arabic (`/usr/share/fonts/wasl/`, served from the
app's own `/fonts/`, SIL OFL 1.1), `ar(text)` (reshaped and reordered for matplotlib, fpdf2 and Pillow, which do not
shape Arabic) and `rtl(paragraph)` for Word and PowerPoint. matplotlib falls back to the font for Arabic letters.
The prompt tells the model to set `ws.sheet_view.rightToLeft = True` for an Arabic sheet.

### Charts

`wasl_chart` (`apps/web/src/services/python/waslChart.ts`, written beside `wasl.py`) is Wasl's matplotlib style,
applied when matplotlib is first imported: 6.4 by 4 inches at 200 dpi, a soft paper background (`#f7f7f5`, shown in
the app on the same `--chart-paper` tile in both themes; transparent PNGs look broken in image viewers), IBM Plex Sans
Arabic with DejaVu after it, the gold accent first in a six-colour cycle, a bold title at the reading start, light
horizontal grid lines and no box. `wasl.bar(labels, values, title=, unit=)` and `wasl.line(labels, values)` (values a
list or `{series: list}`) draw a finished chart with value labels and, for several series, a legend under it
(mirrored for Arabic); `wasl.save(fig, name)` writes it to outputs;
`wasl.num` formats a number for the chart's language; `wasl.style(lang)` sets the style again.

Every `savefig`, through `HELPERS`' wrapper, runs `polish(fig)`, so plain matplotlib the model writes looks the same.
It is idempotent: unshaped Arabic text is shaped, an Arabic chart gets Arabic-Indic digits and separators (`٬` `٫`),
its title and y ticks on the right and its categories read right to left, a rotated y label becomes a horizontal
unit label above the axis, and vertical bars from zero get rounded tops. A polish that fails is skipped and the figure saves as drawn.

The prompt prefers a ```` ```chart ```` block for numbers shown in the chat (sharp, interactive, themed) and keeps
Python charts for an image file or computed data.

matplotlib 3.11 shapes Arabic itself, so text passed through `ar()` would then draw backwards. Pyodide 314.0.8 ships
3.10.8; `apps/web/test/python.test.ts` fails if the lockfile moves to 3.11, so `ar()` is revisited with the upgrade.

### What the model reads

`router/environment.ts` adds about 300 tokens to the hidden prompt, only when `run_python` is offered: the paths,
"save every file for the user to outputs, name it briefly in backticks, never paste or link it", the libraries, the Arabic
helpers, and "claim only results and files a run showed". When the app cannot run Python (the desktop, an older app)
a two-line note says so instead, so the model offers a `<document>` block or a chart rather than pretending to run
code. `pythonResultText` reports the files as "shown to the user as download cards", files left out over the limits,
and files written outside outputs.

## Limits

`PYTHON_LIMITS` in `runPython.ts`: 20,000 characters of code, 120 s to start and load packages, 60 s a run, 20,000
characters of output, 1 GiB of WebAssembly memory, 6 figures and 10 output files of 20 MB a run, 30 uploads of 64 MB
in all, 100 MB kept per device.

## Backends: browser now, container designed

`CodeBackend` (`packages/core/src/codeEnvironment.ts`) is the seam: a run (chat, step, code, uploads) in, a result
(the summary the model reads, figures, output files) out. The app's step card, the download cards and the prompt
do not change with the backend. `WASL_CONFIG.codeEnvironment.backend` picks one; `container` fails at startup
until it is built.

**Browser** (built, the default). Pyodide in a Web Worker on the user's device. It costs the gateway nothing, the
user's files never leave the device, and it works for guests. It is bound by the browser: WebAssembly memory, no
native packages outside Pyodide's build, no LibreOffice, and outputs kept on one device.

**Container** (designed, not built). A Linux container per chat on Cloudflare's Sandbox SDK, behind a Durable
Object, running real CPython with pip from PyPI, LibreOffice for formula recalculation, and outputs in R2 so every
device sees them. It would also give the desktop app Python. What it needs:

- Workers Paid ($5 a month), which includes 25 GiB-hours of memory, 375 vCPU-minutes and 200 GB-hours of disk a
  month; past that $0.0000025 per GiB-second and $0.000020 per vCPU-second. A `standard-1`-sized chat session of 10
  active minutes uses about 2.4 GiB-hours of memory, so the included memory covers roughly ten such sessions a
  month before usage charges. Cold starts take 1 to 3 s, the disk is ephemeral, and SDK 1.0 removed its built-in
  code interpreter, so Wasl would run its own IPython kernel.
- A server-side run path: the gateway would run the call itself (like `run_javascript`) instead of sending
  `client_tool`, uploads would go up with the request or from account storage, and outputs would be stored per
  account with their own quota and deletion.
- Abuse controls: per-account run minutes a day, egress limited to package indexes, and a kill on idle.

Until those exist, the browser backend is the product.

## Honest limits

- Browser only. The desktop app offers no Python (Tauri sets its CSP only on `.html` responses), and a browser
  that cannot start a module worker loses Python for the page.
- Outputs live on one device. Another device, or this one after "Delete everything" or signing out, shows the
  printed output and the card names without the files.
- No `pip`: only Pyodide's packages and the pinned wheels above.
- Formulas written with openpyxl have no cached values. Excel, LibreOffice and Google Sheets calculate them on open;
  a viewer that reads cached values (some previewers, pandas `read_excel`) shows them empty. There is no
  LibreOffice in the browser to recalculate them.
- No reportlab, no LibreOffice conversion (docx to PDF), no OCR.
- Free-tier Groq models (8,000 tokens a minute per model) can answer the first call and then be rate limited on the
  follow-up that reads the run's result, which the app shows as "busy"; the files are already on the card.
