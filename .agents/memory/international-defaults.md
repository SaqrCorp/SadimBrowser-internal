---
name: international-defaults
description: Sadim's defaults are international for everyone; every regional feature is optional and off by default.
---

# Defaults are international; regional features are optional and off

**Rule.** Owner, 2026-12-11: keep Arabic, the Hijri date and every feature the region needs, but make Sadim
international and compare it on the international market. Defaults are international everywhere, including in the
Middle East and North Africa. Every regional feature is optional and off by default.

Regional features, all off until the user turns them on:

- Hijri date next to the Gregorian date (new tab clock, history, downloads)
- Prayer times and qibla, with the calculation method named
- Ramadan mode (iftar and suhoor in the new tab clock)
- Arabic-Indic digits (٠١٢٣) instead of Western digits
- Franco-Arabic (Arabizi) help in the address bar
- Arabic news on the new tab
- Regional sponsored tiles

**Exception (owner, 2026-12-13).** Retype in Arabic and English (`sadim.regional.layoutFix.enabled`) is on by
default. It sits in the Regional section, but it shows nothing unless a text field holds text typed in the wrong
keyboard layout, so it adds nothing for anyone else (`decisions-2026-12-13.md`).

**Where they live.** One Settings section, "Regional" / «إقليمي», owned by the `iiGreenFOXYT/international` pull
request, and the new tab's customise panel, one click each. A first-run page may offer them later as unticked choices
(installer pull request). Nothing turns on from the system region, the IP address or the language.

**Localisation is not a regional feature.** The interface language follows the system: an Arabic system gets the
native Arabic interface, fully right to left, and any other system gets English until Sadim ships its language.
The default search region follows the locale. Both are localisation and stay on.

**Why.** Sadim competes with Edge, Brave, Opera and Chrome for every user (`docs/RESEARCH.md` section 14). A
regional block that is on by default looks like a regional product to everyone else and costs space on the new tab.

**How to apply.**

- A new regional feature gets a default of off in `settings/prefs.js` and a row in the Regional section; never
  "on in MENA", never tied to `browser.search.region`, the IP or `intl.locale.requested`.
- Check: a fresh profile on an Arabic system shows the Arabic interface with no Hijri date, prayer times, Ramadan
  block or Arabic-Indic digits; a fresh profile on an English system shows the same blocks off.
- Writing: research may name other browsers; user-facing copy never does.
