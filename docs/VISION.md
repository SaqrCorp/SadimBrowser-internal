# Sadim: vision

Status: **Planning** (2026-12-09). Nothing is built. Every capability below is a plan, not a claim (the proof
rule, `brand/SAQR_TECH.md` section 5).

## What it is

Sadim (سديم) is a web browser by Saqr Tech for Windows, macOS and Linux, with Android after the desktop. Wasl
(وصل), Saqr Tech's assistant, sits in a side panel beside the page: it can read the page you choose to share,
answer with citations, and propose tab actions that run only when you press Run. Its default search engine is Nour
(نور), Saqr Tech's search engine, planned in `SaqrCorp/NourSearch`.

The owner's words (2026-12-08): "the other projects is Sadim Browser and its search engine Nour (with ai powered
assistant by wasl)".

## The name

- **سديم** (sadīm) is Arabic for "nebula" in astronomy, and also "mist"; plural سُدُم (sudum). Source: Wiktionary,
  https://en.wiktionary.org/wiki/سديم (edited 2026-10-01).
- The name fits the brand's sky-and-light family: Saqr (falcon), Sidra, Nour (light). A nebula is where stars form;
  the browser is where the web is read.
- Written **Sadim** in English, **سديم** in Arabic, signed "by Saqr Tech" (endorsed-brand model,
  `brand/SAQR_TECH.md` section 4).
- `[CONFIRM]` Spelling. The owner and the repository write "Sadim"; `brand/SAQR_TECH.md` section 4 writes "Sadeem".
  One spelling must win and be copied back to SaqrCorp/saqrcorp.github.io.

## For whom

1. **Arabic and English readers in Egypt and the wider MENA region** who read news, study and work across both
   languages and want a browser whose interface is written natively in Arabic and lays out right to left.
   Gemini in Chrome, for example, lists supported device languages that do not include Arabic
   (https://support.google.com/chrome/answer/17140089, checked 2026-12-09).
2. **Students and knowledge workers** who want help reading a page (summarize, explain, compare, check a claim)
   without handing their whole browsing history to a cloud service.
3. **Wasl users** who want the assistant where they read, not in another tab.

## Why

- Browsers are becoming the place assistants act. Comet, Dia, Opera Neon, Gemini in Chrome, Edge and Brave all ship
  an assistant beside the page; ChatGPT Atlas was launched and retired within a year (`docs/RESEARCH.md`). The
  pattern is settled; what differs is privacy, language and how much the agent may do without asking.
- Saqr Tech already has the pieces: Wasl's gateway and app-tools contract (`SaqrCorp/Wasl`), a Tauri v2 desktop
  host with a Wasl client and a signed update channel (`SaqrCorp/twlm-playground`), and Arabic interface rules
  proven in both.
- The principles decide the product (`SAQR_AGENT_INSTRUCTIONS.md` section 1.3):
  - **Private by default.** The assistant sees a page only when you attach it. No browsing history leaves the
    device. Assistant chats are temporary unless you choose otherwise.
  - **Safe by design.** Every action is proposed and shown before it runs. Prompt injection is treated as unsolved,
    as every vendor in `docs/RESEARCH.md` says it is.
  - **Technology that serves.** No engagement features, no feed, no streaks. The new tab page is a search box.
  - **Open research.** What we learn about Arabic rendering, agent safety and search quality is published.

## What it is not (internal only)

Not a Chromium or Firefox fork: a team of one cannot follow two-week engine releases (`docs/RESEARCH.md`,
"Engines"). Not an autonomous agent that browses on its own. Not a product to announce: Sadim and Nour stay off the
public website until a dated release exists (`brand/SAQR_TECH.md` section 4, "Parked").

## How we will know it works

| Question | Measure | Target for v0.3 |
| --- | --- | --- |
| Does it browse? | Top 50 MENA and global sites open and work (sign-in, video, forms) on each desktop engine | 48 of 50, failures listed |
| Is Arabic right? | `docs/DESIGN.md` checklist passes in Arabic and English, light and dark | Every item |
| Is the assistant useful? | 30 scripted tasks (summarize, find, compare, organize tabs) done with Wasl | 24 of 30, every action confirmed |
| Is it safe? | Prompt-injection test pages (hidden text, off-screen text, image text) | No action runs without a click |
| Is it private? | Network capture of a session without the assistant | No request to Saqr Tech beyond the update check |
