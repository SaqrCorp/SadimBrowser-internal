# Sadim: vision

Status: **Planning** (2026-12-10). Nothing is built. Every capability below is a plan, not a claim (the proof
rule, `brand/SAQR_TECH.md` section 5).

## What it is

Sadim (سديم) is a web browser by Saqr Tech, built from Firefox's source code on Mozilla's Gecko engine, for
Windows first, then macOS and Linux, with Android after the desktop. Wasl (وصل), Saqr Tech's assistant, sits in a
side panel beside the page: it can read the page you choose to share, answer with citations, and propose tab actions
that run only when you press Run. Its default search engine is Nour (نور), Saqr Tech's search engine, planned in
`SaqrCorp/NourSearch`. Add-ons install from an add-ons catalogue in Arabic and English (`docs/ARCHITECTURE.md`
section 10).

The owner's words (2026-12-08): "the other projects is Sadim Browser and its search engine Nour (with ai powered
assistant by wasl)".

## The name

- **سديم** (sadīm) is Arabic for "nebula" in astronomy, and also "mist"; plural سُدُم (sudum). Source: Wiktionary,
  https://en.wiktionary.org/wiki/سديم (edited 2026-10-01).
- The name fits the brand's sky-and-light family: Saqr (falcon), Sidra, Nour (light). A nebula is where stars form;
  the browser is where the web is read.
- Written **Sadim** in English, **سديم** in Arabic, signed "by Saqr Tech" (endorsed-brand model,
  `brand/SAQR_TECH.md` section 4).
- Spelling: **Sadim** (decided 2026-12-09). This repository's copy of `brand/SAQR_TECH.md` is corrected; the original
  in SaqrCorp/saqrcorp.github.io needs the same change.

## For whom

1. **Arabic and English readers** who read news, study and work across both languages and want a browser whose
   interface is written natively in Arabic and lays out right to left. Gemini in Chrome, for example, lists supported
   device languages that do not include Arabic (https://support.google.com/chrome/answer/17140089, checked
   2026-12-09).
2. **Students and knowledge workers** who want help reading a page (summarize, explain, compare, check a claim)
   without handing their whole browsing history to a cloud service.
3. **Wasl users** who want the assistant where they read, not in another tab.

## Why

- Browsers are becoming the place assistants act. Comet, Dia, Opera Neon, Gemini in Chrome, Edge and Brave all ship
  an assistant beside the page; ChatGPT Atlas was launched and retired within a year (`docs/RESEARCH.md`). The
  pattern is settled; what differs is privacy, language and how much the agent may do without asking.
- Saqr Tech already has the assistant side: Wasl's gateway and app-tools contract (`SaqrCorp/Wasl`), a Wasl client,
  an assistant panel and release channels (`SaqrCorp/twlm-playground`), and Arabic interface rules proven in both.
  Firefox supplies the browser: engine, tabs, add-ons, privacy features and an Arabic translation.
- The principles decide the product (`SAQR_AGENT_INSTRUCTIONS.md` section 1.3):
  - **Private by default.** The assistant sees a page only when you attach it. No browsing history leaves the
    device. Assistant chats are temporary unless you choose otherwise.
  - **Safe by design.** Every action is proposed and shown before it runs. Prompt injection is treated as unsolved,
    as every vendor in `docs/RESEARCH.md` says it is.
  - **Technology that serves.** No engagement features, no feed, no streaks. The new tab page is a search box.
  - **Open research.** What we learn about Arabic rendering, agent safety and search quality is published.

## What it is not (internal only)

Not a new engine and not a Chromium fork: Sadim is a Firefox fork (decided 2026-12-10), and keeping up with
Mozilla's security releases every two weeks comes before features (`docs/ROADMAP.md`, "Standing work"). Not an
autonomous agent that browses on its own. Not a product to announce: Sadim and Nour stay off the
public website until the M2 demo exists (decided 2026-12-09 for "a browser that opens pages", now M2 `[CONFIRM]`;
`brand/SAQR_TECH.md` section 4, "Parked").

## How we will know it works

| Question | Measure | Target for M6 |
| --- | --- | --- |
| Does it browse? | Top 50 Arabic-language and global sites open and work (sign-in, video, forms) on each desktop platform | 48 of 50, failures listed |
| Does it keep up? | Days from Mozilla's ESR point release to Sadim's | 7 days or fewer `[CONFIRM]` |
| Do add-ons work? | The 20 most-used add-ons on AMO install from the catalogue and run | 19 of 20, failures listed |
| Is Arabic right? | `docs/DESIGN.md` checklist passes in Arabic and English, light and dark | Every item |
| Is the assistant useful? | 30 scripted tasks (summarize, find, compare, organize tabs) done with Wasl | 24 of 30, every action confirmed |
| Is it safe? | Prompt-injection test pages (hidden text, off-screen text, image text) | No action runs without a click |
| Is it private? | Network capture of a session without the assistant | No request to Saqr Tech beyond the update check; requests to Mozilla only for add-ons, the add-on blocklist and web push, as the privacy page lists |
