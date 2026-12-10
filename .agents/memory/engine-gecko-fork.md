---
name: engine-gecko-fork
description: Sadim is a Firefox fork on Gecko with an add-ons store; keeping up with Mozilla's security releases comes before features.
---

# Sadim is a Firefox fork on Gecko

**Rule.** Sadim is built from Firefox's source on Mozilla's Gecko engine (owner, 2026-12-10). Not Chromium, not
Tauri, not a system WebView, not a new engine. It has an add-ons store: either Saqr Tech's own or an existing
open-source store reskinned as Sadim's. The proposed shape, still `[CONFIRM]`: Firefox ESR as the base, and a Sadim
catalogue in Arabic and English over addons.mozilla.org's API, with Mozilla hosting and signing every add-on.

**Why.** The owner wants add-ons on desktop and Android. On 2026-12-09 the plan chose Tauri on the system WebView
because the operating system patches the engine, but that left no add-ons outside Windows. A Gecko fork gives
WebExtensions on desktop and, through GeckoView, Android. The price is that Sadim must ship every Mozilla security
release itself, every two weeks, with a team of one and no local build machine.

**How to apply.**

- Never propose moving off Gecko, or a Chromium or WebView engine, without a new owner decision.
- Put Sadim's work in this order: preferences and policies, built-in add-ons (the Wasl panel is one), branding,
  front-end patches, and C++ or Rust patches only with the owner's decision. A small patch set is what makes the
  yearly ESR rebase possible.
- The ESR point release (every two weeks) ships before any feature work. The first rebase window is ESR 175.0
  (2027-06-29) to the end of ESR 153 (2027-09-21).
- Never call Sadim "Firefox" or use Firefox's logo; replace every `brand.ftl` value; keep the "not officially
  associated with Mozilla" statement.
- Keep add-on signing on. Built-in add-ons in the omni jar need no Mozilla signature; every other add-on does.
- Builds run on Blacksmith Linux runners, Windows cross-compiled; nothing builds on the owner's computer.
- Details: `docs/ARCHITECTURE.md` sections 1, 3, 10 and 11; sources in `docs/RESEARCH.md` sections 3 and 6.
