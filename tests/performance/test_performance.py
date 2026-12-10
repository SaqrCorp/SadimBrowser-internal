# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Check the memory saver, the energy saver and their Settings rows in a built Sadim.

Setup as tests/bench/bench.py (selenium from tests/bench/requirements.txt, geckodriver, an X display).
Run:
  .venv/bin/python tests/performance/test_performance.py --binary /path/to/sadim/sadim \\
      --geckodriver /path/to/geckodriver --display :77
Needs the network (Wikipedia and example.com). Exits non-zero on the first failed check.
"""
import argparse, os, time
from selenium import webdriver
from selenium.webdriver.firefox.options import Options
from selenium.webdriver.firefox.service import Service

MODULES = "moz-src:///browser/components/sadimperformance/"


def start(a):
    o = Options()
    o.binary_location = a.binary
    o.set_preference("sadim.memorysaver.enabled", True)
    o.set_preference("sadim.memorysaver.timeoutMinutes", 15)
    o.set_preference("sadim.energysaver.enabled", True)
    o.set_preference("sadim.energysaver.mode", "lowbattery")
    o.set_preference("sadim.energysaver.lowBatteryPercent", 20)
    env = dict(os.environ, DISPLAY=a.display)
    # Chrome-context scripts need --allow-system-access (geckodriver 0.36 and later).
    svc = Service(a.geckodriver, service_args=["--allow-system-access"], env=env)
    return webdriver.Firefox(options=o, service=svc)


def chrome(d, js, *args):
    with d.context(d.CONTEXT_CHROME):
        return d.execute_async_script("const done = arguments[arguments.length - 1];"
                                      "(async () => {" + js + "})().then(done, e => done('ERROR ' + e + e.stack));",
                                      *args)


def check(name, ok, detail=""):
    print(("ok   " if ok else "FAIL ") + name, detail)
    if not ok:
        raise SystemExit(1)


def memory_saver(d):
    d.get("https://en.wikipedia.org/wiki/Nebula")
    time.sleep(3)
    d.execute_script("window.scrollTo(0, 2400)")
    time.sleep(1)
    r = chrome(d, f"""
      const {{ SadimMemorySaver }} = ChromeUtils.importESModule("{MODULES}SadimMemorySaver.sys.mjs");
      const sp = Services.scriptSecurityManager.getSystemPrincipal();
      const first = gBrowser.selectedTab;
      const kept = gBrowser.addTab("https://example.com/", {{ triggeringPrincipal: sp }});
      const pinned = gBrowser.addTab("https://ar.wikipedia.org/", {{ triggeringPrincipal: sp }});
      const current = gBrowser.addTab("about:robots", {{ triggeringPrincipal: sp }});
      await new Promise(r => setTimeout(r, 5000));
      gBrowser.pinTab(pinned);
      gBrowser.selectedTab = current;
      await new Promise(r => setTimeout(r, 500));
      Services.perms.addFromPrincipal(kept.linkedBrowser.contentPrincipal, "sadim-unload", Services.perms.DENY_ACTION);
      // Each tab was last selected 20 minutes ago.
      for (const t of [first, kept, pinned]) t._lastAccessed = Date.now() - 20 * 60 * 1000;
      const count = await SadimMemorySaver.check();
      await new Promise(r => setTimeout(r, 500));
      const s = t => ({{ pending: t.hasAttribute("pending"), discarded: t.hasAttribute("discarded"),
                        description: t.getAttribute("aria-description") }});
      return {{ count, first: s(first), kept: s(kept), pinned: s(pinned), current: s(current) }};
    """)
    check("memory saver ran", isinstance(r, dict), r)
    check("one tab unloaded", r["count"] == 1, r)
    check("the unused tab is unloaded and marked", r["first"]["pending"] and r["first"]["discarded"], r["first"])
    check("screen readers hear it", bool(r["first"]["description"]), r["first"])
    check("a site on the list stays", not r["kept"]["pending"], r["kept"])
    check("a pinned tab stays", not r["pinned"]["pending"], r["pinned"])
    check("the selected tab stays", not r["current"]["pending"], r["current"])
    chrome(d, "gBrowser.selectedTab = gBrowser.visibleTabs.find(t => t.hasAttribute('discarded'));"
              "await new Promise(r => setTimeout(r, 5000));")
    for handle in d.window_handles:
        d.switch_to.window(handle)
        if "Nebula" in d.title:
            break
    check("the page comes back at its scroll position", d.execute_script("return window.scrollY") == 2400)
    description = chrome(d, "return gBrowser.selectedTab.getAttribute('aria-description');")
    check("the description goes when it loads", description is None, description)


def energy_saver(d):
    r = chrome(d, f"""
      const {{ SadimEnergySaver }} = ChromeUtils.importESModule("{MODULES}SadimEnergySaver.sys.mjs");
      const read = () => [SadimEnergySaver.active, Services.prefs.getIntPref("layout.frame_rate"),
                          Services.prefs.getIntPref("dom.timeout.throttling_delay"), window.gReduceMotion];
      // Wait for the battery: init() reads it asynchronously after startup.
      for (let i = 0; i < 50 && !SadimEnergySaver.battery; i++) await new Promise(r => setTimeout(r, 100));
      const real = SadimEnergySaver.battery;
      SadimEnergySaver.setBatteryForTesting({{ charging: false, level: 0.5 }});
      const half = read();
      SadimEnergySaver.setBatteryForTesting({{ charging: false, level: 0.15 }});
      const low = read();
      SadimEnergySaver.setBatteryForTesting({{ charging: true, level: 0.15 }});
      const charging = read();
      return {{ real, half, low, charging }};
    """)
    check("energy saver ran", isinstance(r, dict), r)
    check("the battery is read", r["real"] is not None, r)
    check("off above the threshold", r["half"] == [False, -1, 30000, False], r["half"])
    check("on at 15%", r["low"] == [True, 30, 10000, True], r["low"])
    check("off again when charging, defaults restored", r["charging"] == [False, -1, 30000, False], r["charging"])


def settings(d):
    d.get("about:preferences#tabsBrowsing")
    time.sleep(3)
    ids = d.execute_script("return ['sadimMemorySaver', 'sadimMemorySaverTimeout', 'sadimMemorySaverExceptions',"
                           " 'sadimEnergySaver', 'sadimEnergySaverMode', 'sadimEnergySaverStatus']"
                           ".filter(id => !document.getElementById(id));")
    check("Settings shows every row", ids == [], ids)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--binary", required=True)
    ap.add_argument("--geckodriver", default="geckodriver")
    ap.add_argument("--display", default=":77")
    a = ap.parse_args()
    d = start(a)
    try:
        memory_saver(d)
        energy_saver(d)
        settings(d)
    finally:
        d.quit()


if __name__ == "__main__":
    main()
