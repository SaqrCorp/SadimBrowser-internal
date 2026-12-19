---
name: regional-by-os-region
description: Regional features show and turn on only in MENA (the Arab League, Iran and Turkey, without Israel; the same list in all three products), by the system's regional format or the Region choice in Settings, never the IP address or the interface language (owner, 2026-12-18); English copy never names Arabic, Arabic-only features or regional features; digits stay a choice. Replaces part of international-defaults.md; built in SaqrCorp/SadimBrowser #133, not yet in this repository.
---

# Regional features show and turn on only in MENA

**Rule.** Owner, 2026-12-18 (relayed in the task behind SaqrCorp/SadimBrowser #133; the bullets are that task's
wording, not a quote):

- Regional features turn on and show only for people in MENA. Sadim still suits people everywhere.
- Arabic copy may mention regional features. English, and every language but Arabic, never mentions Arabic,
  Arabic-only features or regional features.
- MENA is the Arab League countries plus Iran and Turkey, without Israel, and the same list in all three products (a
  second message that day, which also settles the Hijri date in Iran and Turkey). A person in Israel is elsewhere and
  can still pick a country in Settings, Region.
- It replaces the part of `international-defaults.md` (owner, 2026-12-11) that keeps every regional feature off
  everywhere, MENA included. The rest of that file stands: the interface language and the search region following
  the system are localisation, not regional features.

**MENA** is that list: the members of the Arab League (DZ BH KM DJ EG IQ JO KW LB LY MR MA OM PS QA SA SO SD SY TN AE
YE), then Iran and Turkey; not Israel. Nour's copy is SaqrCorp/NourSearch `worker/src/home/regional.ts` (its
`mena-defaults.md`).

**The region** is the country the system's regional format names, which Firefox reads once a session (Windows'
"Regional format", not "Country or region"; `LC_TIME` on Linux; the system locales when neither can be read), or the
country picked in Settings, Languages, Region ("Country or region": Automatic, then every country by name), which wins
in both directions and applies at once. Never the IP address, never the interface language, never a request. A locale
with no country ("ar") names none.

**Per feature, and how countries differ.**

| Feature | In MENA | Elsewhere | Why |
| --- | --- | --- | --- |
| Hijri date | Shown, on from the first start | Hidden, off | As on Nour (owner, 2026-12-15). Umm al-Qura is Saudi Arabia's official Hijri calendar, and across the Arab world the Hijri date sits beside the Gregorian one. Iran's civil calendar is the Solar Hijri and Turkey's the Gregorian; both stay in (owner, 2026-12-18) |
| Franco-Arabic help | Shown, on | Hidden, off | Arabic typed in Latin letters is common in Egypt, the Levant and the Gulf; the row shows only for such text |
| Retype in Arabic or English | Shown, on | Hidden, off | On by default since the owner's 2026-12-13 exception, now only in MENA; an Arabic interface elsewhere loses it `[CONFIRM]` |
| Prayer times and qibla | Shown, off | Hidden | Practice and method differ by country (below) |
| Ramadan times | Shown, off | Hidden | Only in Ramadan and only for people who fast |
| Regional sponsored shortcuts | Shown, off | Hidden, never shown | Ads stay opt-in (`sponsored-content.md`); the list address is empty |
| Arabic-Indic digits | The switch shows | The switch shows only in an Arabic interface | Never a region default: Egypt, the Gulf, the Levant and Iraq write ١٢٣, Morocco, Algeria and Tunisia write 123, Iran writes ۱۲۳. The default follows the interface language (owner, 2026-12-15) |
| Arabic news on the new tab | Removed | Removed | The switch never had a feature behind it |

Prayer methods follow the city's country (`METHOD_BY_COUNTRY` in `homepage/lib/SadimHomeRules.mjs`): SA and YE Umm
al-Qura; EG, SD, LY, SY, LB, IQ, JO and PS Egyptian; AE Dubai; QA, BH and OM Qatar; KW Kuwait; TR Diyanet; IR Tehran.
DZ, KM, DJ, MR, MA, SO and TN fall back to the Muslim World League (18° and 17°); Morocco's own 19° and 17° has no
preset `[CONFIRM]`.

**In code (SaqrCorp/SadimBrowser #133).** `features/SadimRegion.sys.mjs` runs before the first window
(`browser-before-ui-startup`, `patches/0090`) and whenever `sadim.region.choice` changes, and sets `sadim.region.mena`
on the default branch, so it never lands in a profile. A regional feature is on only while its own `sadim.regional.*`
pref and `sadim.region.mena` are both true, and Settings and the new tab draw the regional rows only while
`sadim.region.mena` is true. In MENA `MENA_DEFAULTS` (the Hijri date and Franco-Arabic help) are true on the same
default branch, set at each start and each change, and false elsewhere; nothing is written into the profile, so a user
value is only ever the person's choice and wins, an older build after a rollback reads its own defaults, and a policy
lock keeps its value (Firefox leaves a locked pref's default alone). Both prefs are `sticky` in `settings/prefs.js`, so
a choice equal to the default of the moment is still saved. The new tab drops a state older than the one it shows (each
carries `seq`), and the parent saves a regional row from it only while `sadim.region.mena` is true. This repository's
code is not ported yet (`AGENTS.md` section 7, Arabic and languages).

**Why.** Sadim competes for every user (`international-defaults.md`), and people in MENA get the region's features
without a trip to Settings. A regional row, or English copy that names Arabic, reads as a regional product to everyone
else. The regional format is a setting the person chose on the device: reading it needs no request, works offline and
is not moved by a VPN, and the interface language is not a place (an Arabic interface in Canada, an English one in
Dubai).

**How to apply.**

- A new regional feature checks its own pref and `sadim.region.mena`, shows its rows, switches and actions only in
  MENA, and starts off unless the owner adds it to `MENA_DEFAULTS`.
- Read the region from `SadimRegion`, never from the IP, `intl.locale.requested`, `browser.search.region` or a request.
- A regional default goes on the default branch, never into the profile, and never over the person's choice or a
  policy; its pref is `sticky`.
- English copy, and every language but Arabic, shown outside MENA (installer, website, README, Settings, the new tab)
  never names Arabic, Arabic-only features or regional features; Arabic copy may. Language names in the language list
  are localisation and stay.
- Digits stay a choice, never set by the region.
- The Region choice does not move the search region (`patches/0131`, `Region.home`) or the sponsored list's country
  (`SadimSponsored`'s `#country()`, which reads `Region.home`); joining them is a follow-up.
- Check: a fresh profile with a Canadian regional format shows the Region group ("Automatic (Canada)") and no Regional
  group, regional row, Hijri date or Franco-Arabic row; one with an Egyptian format shows the Regional group with the
  Hijri date and Franco-Arabic help on and prayer and Ramadan times off; picking Egypt on the first shows them at
  once, and picking Canada on the second hides them; an Israeli format (`he-IL`) behaves as the Canadian one.
- Open, `[CONFIRM]`: the English labels of the MENA-only rows (an English interface in Dubai reads "Show dates in the
  Hijri calendar"); Retype for an Arabic interface outside MENA.
