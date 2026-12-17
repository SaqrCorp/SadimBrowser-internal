# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""What a fresh profile starts with, read from the final branding prefs file.

scripts/apply.sh writes browser/branding/sadim/pref/firefox-branding.js as
settings/prefs.js, then the first-run screens, then settings/locked-prefs.js;
Firefox reads it after firefox.js and a later default wins. These tests build
the same file and read it the same way, so a block that sets a pref again
further down cannot quietly undo a decision. Owner, 2026-12-11.
Run: python3 -m unittest discover -s tests/defaults
"""

import json
import re
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
PREF = re.compile(r'^\s*pref\(\s*"([^"]+)"\s*,\s*(.+?)\s*(?:,\s*locked\s*)?\)\s*;\s*$')


def final_prefs():
    lines = (REPO / "settings/prefs.js").read_text(encoding="utf-8").splitlines()
    lines += (REPO / "settings/locked-prefs.js").read_text(encoding="utf-8").splitlines()
    found = {}
    for line in lines:
        m = PREF.match(line)
        if m:
            found[m.group(1)] = json.loads(m.group(2))
    return found


class FreshProfile(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.prefs = final_prefs()

    def test_horizontal_tabs(self):
        # Tabs above the address bar are the default, the Arc-style sidebar one switch away
        # (.agents/memory/two-tab-layouts.md, 2026-12-17).
        self.assertIs(self.prefs["sidebar.verticalTabs"], False)
        # The address bar stays in the toolbar at the top (owner, 2026-12-16): no setting moves it into the sidebar.
        self.assertNotIn("sadim.tabs.addressInSidebar", self.prefs)
        # Focus mode replaced compact mode (.agents/memory/focus-mode.md): off, with the spec's delays.
        self.assertNotIn("sadim.tabs.compact", self.prefs)
        self.assertIs(self.prefs["sadim.focus.enabled"], False)
        self.assertEqual(self.prefs["sadim.focus.revealDelay"], 200)
        self.assertEqual(self.prefs["sadim.focus.hideDelay"], 300)
        self.assertIs(self.prefs["sadim.focus.revealOnLine"], True)
        self.assertIs(self.prefs["sadim.focus.revealOnEdge"], False)
        self.assertIs(self.prefs["sadim.focus.hintShown"], False)
        placements = json.loads(self.prefs["browser.uiCustomization.state"])["placements"]
        self.assertIn("urlbar-container", placements["nav-bar"])
        self.assertIn("tabbrowser-tabs", placements["TabsToolbar"])
        self.assertEqual(placements["vertical-tabs"], [])

    def test_tab_layout_is_set_once(self):
        text = (REPO / "settings/prefs.js").read_text(encoding="utf-8")
        for name in ("sidebar.verticalTabs", "browser.uiCustomization.state"):
            self.assertEqual(text.count(f'pref("{name}"'), 1, name)

    def test_first_run_preselects_horizontal_tabs(self):
        for screen in json.loads((REPO / "settings/firstrun.json").read_text(encoding="utf-8")):
            for tile in screen.get("content", {}).get("tiles", []) or []:
                if not isinstance(tile, dict):
                    continue
                choices = {d["id"]: d for d in tile.get("data", [])}
                if "top" not in choices:
                    continue
                self.assertEqual(tile["selected"], "top", screen["id"])
                self.assertEqual(tile["data"][0]["id"], "top", screen["id"])
                self.assertIs(choices["top"]["action"]["data"]["pref"]["value"], False)
                self.assertIs(choices["side"]["action"]["data"]["pref"]["value"], True)

    def test_no_empty_bookmarks_toolbar(self):
        self.assertEqual(self.prefs["browser.toolbars.bookmarks.visibility"], "never")

    def test_no_default_or_pinned_tiles(self):
        self.assertEqual(self.prefs["browser.newtabpage.activity-stream.default.sites"], "")
        self.assertNotIn("browser.newtabpage.pinned", self.prefs)
        self.assertEqual(json.loads(self.prefs["sadim.newtab.siteLabels"]), {})
        self.assertFalse(self.prefs.get("browser.topsites.useRemoteSetting", True))
        self.assertFalse(self.prefs.get("browser.topsites.contile.enabled", True))
        sites = json.loads((REPO / "newtab/tippytop/sites.json").read_text(encoding="utf-8"))
        self.assertFalse([s for s in sites if "aljazeera.net" in s["domains"]])

    def test_new_tab_hero(self):
        # Sadim's own new tab (owner, 2026-12-17): the picture of the day, the plain mark and the search box, and a row
        # of cards at the bottom (Today with the time and the weather, SShield once it has blocked something this week,
        # Where you left off once there is something to resume); shortcuts off, news off behind its card's offer.
        self.assertEqual(self.prefs["sadim.home.background"], "daily")
        self.assertIs(self.prefs["browser.newtabpage.activity-stream.hideLogo"], False)
        self.assertIs(self.prefs["sadim.home.clock"], True)
        self.assertIs(self.prefs["sadim.home.weather"], True)
        self.assertIs(self.prefs["browser.newtabpage.activity-stream.feeds.topsites"], False)
        self.assertIs(self.prefs["sadim.home.news"], False)
        self.assertIs(self.prefs["sadim.home.news.offer"], True)
        self.assertIs(self.prefs["sadim.home.resume"], True)
        # SShield's card counts this week by default; clearing history clears the count unless unticked
        # (owner, 2026-12-17; patches/0163).
        self.assertEqual(self.prefs["sadim.home.shield.period"], "week")
        self.assertIs(self.prefs["privacy.clearHistory.sadimShieldCount"], True)
        self.assertIs(self.prefs["privacy.clearOnShutdown_v2.sadimShieldCount"], True)
        self.assertEqual(self.prefs["sadim.shield.server"], "https://sadim-shield.sqr.workers.dev/")
        self.assertIs(self.prefs["sadim.home.shield"], True)
        self.assertNotIn("sadim.home.stats", self.prefs)
        self.assertEqual(self.prefs["sadim.home.city"], "")

    def test_dns_over_https_only_from_settings(self):
        # Off, and Mozilla's regional rollout cannot turn it on (docs/AUDIT-2026-12.md S7).
        self.assertEqual(self.prefs["network.trr.mode"], 0)
        self.assertIs(self.prefs["doh-rollout.enabled"], False)

    def test_no_network_geolocation(self):
        # No Wi-Fi networks posted to a location service Sadim has no key for (S8).
        self.assertEqual(self.prefs["geo.provider.network.url"], "")

    def test_no_region_lookup(self):
        self.assertEqual(self.prefs["browser.region.network.url"], "")
        self.assertIs(self.prefs["browser.region.update.enabled"], False)

    def test_unloaded_tabs_and_compact_density(self):
        # docs/research/browser-ux-feedback.md, A4 and B1.
        self.assertIs(self.prefs["browser.tabs.fadeOutUnloadedTabs"], True)
        self.assertIs(self.prefs["browser.compactmode.show"], True)


if __name__ == "__main__":
    unittest.main()
