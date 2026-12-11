/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Settings, Languages: the Regional group ("Regional", «إقليمي»). Sadim's
 * defaults are the same for everyone; every regional feature is a switch
 * here, off by default for every user and every interface language (owner,
 * 2026-12-11, docs/research/international.md).
 *
 * A switch shows only when its preference has a default, so a feature's
 * switch appears in the build that ships the feature. Imported by Firefox's
 * languages.mjs and listed in the pane's groups
 * (patches/0134-sadim-settings-regional.patch).
 */

import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";
import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";

// Optional, because a language pack from addons.mozilla.org has no Sadim
// strings, and a missing required file would put the whole page in English.
// Missing messages fall back to English one by one.
document.l10n.addResourceIds([
  { path: "browser/sadim/international.ftl", optional: true },
]);

const exists = pref =>
  Services.prefs.getPrefType(pref) != Ci.nsIPrefBranch.PREF_INVALID;

// The Hijri dates preference is defined by the features PR (#19); the first
// name that exists wins.
const HIJRI_PREF = ["sadim.regional.hijri.enabled", "sadim.dates.hijri"].find(
  exists
);

// Cards on the new tab; their switches live on the new tab's customise panel
// too, so the group links there.
const NEW_TAB_PREFS = [
  "sadim.regional.prayerTimes.enabled",
  "sadim.regional.ramadan.enabled",
  "sadim.regional.news.enabled",
];

// Firefox's bidi.numeral: 0 shows digits as written, 2 shows Arabic-Indic
// digits after Arabic text and Western digits elsewhere.
const BIDI_NUMERAL_CONTEXTUAL = 2;
const BIDI_NUMERAL_NOMINAL = 0;

/**
 * One switch per regional feature, in the order the group shows them.
 * Each `onUserChange` runs after the preference is set.
 */
const SWITCHES = [
  {
    id: "sadimRegionalHijri",
    pref: HIJRI_PREF,
    l10nId: "sadim-regional-hijri",
    // Today's date in the Hijri calendar, so the user sees what they turn on.
    l10nArgs: {
      today: new Intl.DateTimeFormat(Services.locale.appLocaleAsBCP47, {
        calendar: "islamic-umalqura",
        dateStyle: "long",
      }).format(new Date()),
    },
  },
  {
    id: "sadimRegionalDigits",
    pref: "sadim.regional.arabicIndicDigits",
    l10nId: "sadim-regional-digits",
    onUserChange(value) {
      Services.prefs.setIntPref(
        "bidi.numeral",
        value ? BIDI_NUMERAL_CONTEXTUAL : BIDI_NUMERAL_NOMINAL
      );
    },
  },
  {
    id: "sadimRegionalFrancoArabic",
    pref: "sadim.regional.francoArabic.enabled",
    l10nId: "sadim-regional-franco-arabic",
  },
  {
    id: "sadimRegionalPrayerTimes",
    pref: NEW_TAB_PREFS[0],
    l10nId: "sadim-regional-prayer-times",
  },
  {
    id: "sadimRegionalRamadan",
    pref: NEW_TAB_PREFS[1],
    l10nId: "sadim-regional-ramadan",
  },
  {
    id: "sadimRegionalNews",
    pref: NEW_TAB_PREFS[2],
    l10nId: "sadim-regional-news",
  },
  {
    id: "sadimRegionalSponsored",
    pref: "sadim.regional.sponsored.enabled",
    l10nId: "sadim-regional-sponsored",
  },
].filter(s => s.pref && exists(s.pref));

Preferences.addAll(SWITCHES.map(s => ({ id: s.pref, type: "bool" })));

for (let s of SWITCHES) {
  Preferences.addSetting({
    id: s.id,
    pref: s.pref,
    onUserChange: s.onUserChange,
  });
}

Preferences.addSetting({
  id: "sadimRegionalNewTab",
  visible: () => NEW_TAB_PREFS.some(exists),
  onUserClick(event) {
    event.preventDefault();
    window.browsingContext.topChromeWindow.openTrustedLinkIn(
      "about:newtab",
      "tab"
    );
  },
});

SettingGroupManager.registerGroups({
  sadimRegional: {
    l10nId: "sadim-regional-header",
    iconSrc: "chrome://browser/content/preferences/sadim/globe.svg",
    headingLevel: 2,
    items: [
      ...SWITCHES.map(s => ({
        id: s.id,
        l10nId: s.l10nId,
        l10nArgs: s.l10nArgs,
        control: "moz-toggle",
      })),
      {
        id: "sadimRegionalNewTab",
        l10nId: "sadim-regional-new-tab",
        control: "moz-box-link",
      },
    ],
  },
});
