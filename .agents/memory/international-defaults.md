---
name: international-defaults
description: Sadim's defaults are international for everyone; every regional feature is optional, and since 2026-12-18 (owner) regional features show and turn on only in MENA (regional-by-os-region.md).
---

# Defaults are international; regional features are optional and off

**Update, owner 2026-12-18 (`regional-by-os-region.md`).** Regional features now show and turn on only in MENA, by
the system's regional format or the Region choice in Settings, Languages. In MENA the Hijri date and Franco-Arabic
help start on, as defaults never written into the profile, and prayer times, Ramadan times and regional sponsored
shortcuts show and stay off; elsewhere none of them shows. That replaces "off everywhere, including in the Middle East
and North Africa", "Nothing turns on from the system region" and "never 'on in MENA'" below. The rest stands:
localisation is not a regional feature, and Arabic-Indic digits are a choice, never set by the region. Built in
SaqrCorp/SadimBrowser #133, not yet in this repository.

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

**Where they live.** One Settings section, "Regional" / «إقليمي», owned by the `iiGreenFOXYT/international` pull
request, and the new tab's customise panel, one click each. Settings' Built into Sadim has no Regional tile (owner,
2026-12-18: "its not main thing but still does exsit in settings just remove its shortcut"); the section stays in
Settings, Languages. A first-run page may offer them later as unticked choices (installer pull request). Nothing
turns on from the system region, the IP address or the language.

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
