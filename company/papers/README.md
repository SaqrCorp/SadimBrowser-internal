# Company papers

Five papers about Saqr Tech for the owner to send or keep, each in English and Arabic. Internal until the owner sends
them.

| Paper | Source | PDF | Pages (EN, AR) |
| --- | --- | --- | --- |
| Feasibility study: what exists, what it costs, the proof gates before registration, in plain words | `feasibility-study.en.html`, `feasibility-study.ar.html` | `pdf/feasibility-study.en.pdf`, `pdf/feasibility-study.ar.pdf` | 9, 9 |
| Revenue strategy: the ranked sources of money, 30, 60 and 90 days, marketing with no budget, the first 100 users, first posts and a letter of intent, the gates | `revenue-strategy.en.html`, `revenue-strategy.ar.html` | `pdf/revenue-strategy.en.pdf`, `pdf/revenue-strategy.ar.pdf` | 9, 9 |
| Investor memo | `investor-memo.en.html`, `investor-memo.ar.html` | `pdf/investor-memo.en.pdf`, `pdf/investor-memo.ar.pdf` | 7, 7 |
| Co-founder brief | `cofounder-brief.en.html`, `cofounder-brief.ar.html` | `pdf/cofounder-brief.en.pdf`, `pdf/cofounder-brief.ar.pdf` | 7, 7 |
| Keep running without paid tools: one sheet, what keeps working when Blacksmith and [code]smith stop and the monthly check | `keep-running.en.html`, `keep-running.ar.html` | `pdf/keep-running.en.pdf`, `pdf/keep-running.ar.pdf` | 2, 2 |

No paper plans money before Saqr Tech is registered as a company with at least two partners, or income paid to the
founder as a person (owner's rule, `md-archive/Wasl/.agents/memory/registration-first.md`).

The Arabic papers are written in Arabic, not translated from the English line by line, and say the same things.

## The source rule

Every fact carries a `<cite data-s="key">` whose key is in `sources.json`: a repository file, a live page or a
dated audit, with the date it was read. Something built and switched off is labelled so; something not built is
labelled Planned («مخطط»). A claim with no source was left out; `UNSOURCED.md` lists each one, so the owner can
add it back with a source.

## Files

| Path | What it is |
| --- | --- |
| `*.html` | The papers. Edit these |
| `paper.css` | A4 layout, type, tables, tags; Inter for Latin, IBM Plex Sans Arabic for Arabic |
| `sources.json` | Every source: English and Arabic title, the file or address, the date read |
| `build.mjs` | Numbers the citations in order of first use, writes the Sources list, writes Arabic-Indic digits in Arabic text (code, links and `.ltr` keep Western digits), refuses a page with an em or en dash or an unknown source key, then prints each paper to `pdf/` |
| `assets/shots/` | The investor memo's screenshots of Wasl and Nour's results, 1280 by 800, taken 2026-12-15, saved as 1400 px JPEGs |
| `assets/fonts/` | The woff2 faces from Fontsource with their OFL texts (`docs/DEPENDENCIES.md`) |
| `assets/brand/mark.svg` | Saqr Tech's mark for the cover |
| `UNSOURCED.md` | Claims left out because no source could be found |

## Rebuild

The build uses Playwright's Chromium. Playwright is not a dependency of this repository; install it in a folder
outside it and run the script from there:

```sh
mkdir -p /tmp/papers && cd /tmp/papers
npm install playwright@1.61.1 && npx playwright install chromium
node <repo>/company/papers/build.mjs                      # all of them
node <repo>/company/papers/build.mjs cofounder-brief.ar   # one
```

Look at every page after a change: a section that runs a few lines over its page leaves a nearly empty page.
