/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Settings, Languages: the Dates group with one checkbox, Hijri dates
 * (sadim.dates.hijri), and today's Hijri date under it so the user sees what
 * they turn on. Imported by Firefox's languages.mjs and listed in the pane's
 * groups (patches/0093-sadim-settings-dates.patch).
 */

import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";
import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";

const { SadimDates, HIJRI_PREF } = ChromeUtils.importESModule(
  "moz-src:///browser/components/sadimfeatures/SadimDates.sys.mjs"
);

window.MozXULElement.insertFTLIfNeeded("browser/sadim/features.ftl");

Preferences.addAll([{ id: HIJRI_PREF, type: "bool" }]);

Preferences.addSetting({
  id: "sadimHijriDates",
  pref: HIJRI_PREF,
});

SettingGroupManager.registerGroups({
  sadimDates: {
    l10nId: "sadim-dates-header",
    iconSrc: "chrome://browser/skin/sadim/icons/calendar-days.svg",
    headingLevel: 2,
    items: [
      {
        id: "sadimHijriDates",
        l10nId: "sadim-dates-hijri",
        get l10nArgs() {
          return { today: SadimDates.todayHijri() };
        },
      },
    ],
  },
});
