# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Compare Sadim with the Firefox ESR it is built from, and with other browsers, on one machine.

Setup (Linux, an X display such as Xvfb :77, sudo for dropping the page cache):
  python3 -m venv .venv && .venv/bin/pip install -r tests/bench/requirements.txt
  geckodriver (version in docs/DEPENDENCIES.md) next to this file or given with
  --geckodriver; for a Chromium browser such as Brave, the chromedriver of its
  Chromium version with --chromedriver; xdotool installed
Run:
  .venv/bin/python tests/bench/bench.py --display :77 --out results.json \\
      sadim=/path/to/sadim/sadim stock=/path/to/firefox/firefox \\
      brave=chromium:/opt/brave.com/brave/brave --chromedriver /path/to/chromedriver
A build is name=path for a Gecko browser and name=chromium:path for a Chromium one.
browserbench.org can stall a run (a 503 mid-run on 2026-12-10); serve Speedometer's release/3.1 branch
(github.com/WebKit/Speedometer) locally and pass --speedometer-url http://127.0.0.1:8765/?startAutomatically=true.
Results are written after every measure, so a failure keeps what was measured.
For a budget check: no other build or browser running (check uptime and ps), --cpus 0-3 so every browser runs on
the same cores, and at least --starts 10 --pageload 10 --speedometer 7. Every measure is reported as the median and
the interquartile range (q1, q3).
Measures, interleaving the builds: cold start to first window (page cache
dropped), memory (PSS) with five sites open, Speedometer 3.1, page load time
on five Arabic and English sites, the ten-site smoke list, and startup console
errors (Gecko only).
"""
import argparse, json, os, re, shutil, statistics, subprocess, tempfile, time
from pathlib import Path
from selenium import webdriver
from selenium.webdriver.chrome.options import Options as ChromeOptions
from selenium.webdriver.chrome.service import Service as ChromeService
from selenium.webdriver.firefox.options import Options
from selenium.webdriver.firefox.service import Service

HERE = Path(__file__).parent
FIVE = ["https://www.wikipedia.org/", "https://github.com/mozilla-firefox/firefox",
        "https://www.bbc.com/news", "https://www.aljazeera.net/", "https://developer.mozilla.org/en-US/"]
SMOKE = ["https://www.wikipedia.org/", "https://ar.wikipedia.org/", "https://github.com/", "https://www.bbc.com/",
         "https://www.aljazeera.net/", "https://developer.mozilla.org/", "https://www.youtube.com/",
         "https://news.ycombinator.com/", "https://www.gov.uk/", "https://stackoverflow.com/"]
# Page load: Arabic and English news, reference and search pages, each loaded on a fresh profile.
PAGES = ["https://ar.wikipedia.org/wiki/%D8%B3%D8%AF%D9%8A%D9%85", "https://en.wikipedia.org/wiki/Nebula",
         "https://www.aljazeera.net/", "https://www.bbc.com/arabic", "https://www.bbc.com/news"]
SPEEDOMETER = "https://browserbench.org/Speedometer3.1/?startAutomatically=true"
PREFS = {"devtools.console.stdout.chrome": True, "browser.dom.window.dump.enabled": True,
         "browser.shell.checkDefaultBrowser": False}


def env(display):
    e = dict(os.environ, DISPLAY=display, MOZ_DISABLE_CONTENT_SANDBOX="0")
    e.pop("WAYLAND_DISPLAY", None)
    return e


DRIVERS = {"gecko": HERE / "geckodriver", "chromium": HERE / "chromedriver"}
# Chromium's first-run, default-browser and keyring prompts would stall a run.
CHROMIUM_ARGS = ["--no-first-run", "--no-default-browser-check", "--password-store=basic"]


def kind(binary):
    """A build is a path (Gecko) or chromium:path."""
    return ("chromium", binary[len("chromium:"):]) if binary.startswith("chromium:") else ("gecko", binary)


def driver(binary, display, log):
    k, path = kind(binary)
    if k == "chromium":
        o = ChromeOptions()
        o.binary_location = path
        for arg in CHROMIUM_ARGS:
            o.add_argument(arg)
        svc = ChromeService(str(DRIVERS["chromium"]), log_output=open(log, "a"), env=env(display))
        return webdriver.Chrome(options=o, service=svc)
    o = Options()
    o.binary_location = path
    for k, v in PREFS.items():
        o.set_preference(k, v)
    svc = Service(str(DRIVERS["gecko"]), log_output=open(log, "a"), env=env(display))
    return webdriver.Firefox(options=o, service=svc)


def browser_pid(d):
    """The browser's main process: Gecko reports it; for Chromium, chromedriver's child."""
    if "moz:processID" in d.capabilities:
        return d.capabilities["moz:processID"]
    out = subprocess.run(["ps", "-e", "-o", "pid=,ppid="], capture_output=True, text=True).stdout
    kids = [int(p) for p, pp in (line.split() for line in out.split("\n") if line.strip())
            if int(pp) == d.service.process.pid]
    return kids[0]


def tree(pid):
    out = subprocess.run(["ps", "-e", "-o", "pid=,ppid="], capture_output=True, text=True).stdout
    kids = {}
    for line in out.split("\n"):
        if line.strip():
            p, pp = map(int, line.split())
            kids.setdefault(pp, []).append(p)
    todo, seen = [pid], []
    while todo:
        p = todo.pop()
        seen.append(p)
        todo += kids.get(p, [])
    return seen


def pss_mb(pid):
    total = 0
    for p in tree(pid):
        try:
            m = re.search(r"^Pss:\s+(\d+) kB", Path(f"/proc/{p}/smaps_rollup").read_text(), re.M)
            total += int(m.group(1)) if m else 0
        except OSError:
            pass
    return total / 1024


def cold_start(binary, display, profile):
    k, path = kind(binary)
    args = [path, f"--user-data-dir={profile}", *CHROMIUM_ARGS, "about:blank"] if k == "chromium" else \
        [path, "--profile", profile, "--no-remote", "about:blank"]
    subprocess.run(["sudo", "sh", "-c", "sync; echo 3 > /proc/sys/vm/drop_caches"], check=True)
    t0 = time.monotonic()
    proc = subprocess.Popen(args, env=env(display), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    # First mapped window of the process, polled every 10 ms.
    while subprocess.run(["xdotool", "search", "--onlyvisible", "--pid", str(proc.pid)],
                         env=env(display), capture_output=True).returncode != 0:
        if time.monotonic() - t0 > 120:
            raise TimeoutError("no window")
        time.sleep(0.01)
    ms = (time.monotonic() - t0) * 1000
    proc.terminate()
    proc.wait(timeout=60)
    return ms


def memory(binary, display, log):
    d = driver(binary, display, log)
    try:
        d.get(FIVE[0])
        for url in FIVE[1:]:
            d.switch_to.new_window("tab")
            d.get(url)
        time.sleep(30)
        return pss_mb(browser_pid(d))
    finally:
        d.quit()


def speedometer(binary, display, log):
    d = driver(binary, display, log)
    try:
        d.set_window_size(1280, 900)
        d.get(SPEEDOMETER)
        time.sleep(3)
        d.execute_script("const b = document.querySelector('.start-tests-button');"
                         "if (b && !location.hash.includes('running')) b.click();")
        deadline = time.time() + 1800
        while time.time() < deadline:
            text = d.execute_script("const e = document.querySelector('#result-number');"
                                    "return e ? e.textContent.trim() : '';")
            if text and re.match(r"^[\d.]+$", text):
                return float(text)
            time.sleep(10)
        raise TimeoutError("Speedometer did not finish")
    finally:
        d.quit()


def page_load(binary, display, log):
    """Median load time in ms (navigation start to the load event) of PAGES, each on a fresh profile."""
    times = {}
    for url in PAGES:
        d = driver(binary, display, log)
        try:
            d.set_page_load_timeout(90)
            d.get(url)
            nav = d.execute_script("const n = performance.getEntriesByType('navigation')[0];"
                                   "return n ? [n.loadEventEnd, n.domContentLoadedEventEnd] : null;")
            times[url] = round(nav[0]) if nav and nav[0] > 0 else None
        except Exception:  # noqa: BLE001
            times[url] = None
        finally:
            d.quit()
    return times


def smoke(binary, display, log, shots):
    d = driver(binary, display, log)
    rows = []
    try:
        d.set_page_load_timeout(60)
        for i, url in enumerate(SMOKE):
            t0 = time.monotonic()
            try:
                d.get(url)
                ok = d.execute_script("return document.readyState") == "complete" and \
                    not d.current_url.startswith("about:neterror") and bool(d.title)
                rows.append({"url": url, "ok": ok, "title": d.title[:60], "s": round(time.monotonic() - t0, 1)})
            except Exception as e:  # noqa: BLE001
                rows.append({"url": url, "ok": False, "error": str(e)[:120]})
    finally:
        d.quit()
    return rows


def console_errors(binary, display, workdir):
    """Start once on a fresh profile with chrome console output on stdout; keep error lines."""
    profile = tempfile.mkdtemp(dir=workdir)
    Path(profile, "user.js").write_text("".join(f'user_pref("{k}", {json.dumps(v)});\n' for k, v in PREFS.items()))
    proc = subprocess.Popen([binary, "--profile", profile, "--no-remote", "about:blank"], env=env(display),
                            stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    time.sleep(25)
    proc.terminate()
    out, _ = proc.communicate(timeout=60)
    keep = [l for l in out.splitlines() if re.search(r"error|exception|warn|not found|failed", l, re.I)]
    return keep


def spread(xs):
    """Median and interquartile range (inclusive quartiles)."""
    xs = sorted(xs)
    if len(xs) < 2:
        return {"median": xs[0] if xs else None, "q1": None, "q3": None, "n": len(xs)}
    q1, _, q3 = statistics.quantiles(xs, n=4, method="inclusive")
    return {"median": statistics.median(xs), "q1": round(q1, 2), "q3": round(q3, 2), "n": len(xs)}


def main():
    global SPEEDOMETER
    ap = argparse.ArgumentParser()
    ap.add_argument("--display", default=":77")
    ap.add_argument("--out", default="results.json")
    ap.add_argument("--starts", type=int, default=7)
    ap.add_argument("--memory", type=int, default=3)
    ap.add_argument("--speedometer", type=int, default=3)
    ap.add_argument("--pageload", type=int, default=3)
    ap.add_argument("--only", default="start,memory,speedometer,pageload,smoke,console")
    ap.add_argument("--geckodriver", default=str(DRIVERS["gecko"]))
    ap.add_argument("--chromedriver", default=str(DRIVERS["chromium"]))
    ap.add_argument("--speedometer-url", default=SPEEDOMETER)
    ap.add_argument("--cpus", default="", help="pin the run, and so every browser, to these cores, e.g. 0-3")
    ap.add_argument("builds", nargs="+")
    a = ap.parse_args()
    SPEEDOMETER = a.speedometer_url
    if a.cpus:
        cores = set()
        for part in a.cpus.split(","):
            lo, _, hi = part.partition("-")
            cores.update(range(int(lo), int(hi or lo) + 1))
        os.sched_setaffinity(0, cores)  # inherited by the drivers and the browsers they start
    DRIVERS.update(gecko=Path(a.geckodriver), chromium=Path(a.chromedriver))
    builds = dict(b.split("=", 1) for b in a.builds)
    only = a.only.split(",")
    work = tempfile.mkdtemp(prefix="bench-")
    res = {n: {"version": subprocess.run([kind(p)[1], "--version"], capture_output=True, text=True,
                                         env=env(a.display)).stdout.strip()}
           for n, p in builds.items()}

    def save():
        Path(a.out).write_text(json.dumps(res, indent=1, ensure_ascii=False))

    if "start" in only:
        profiles = {}
        for n, p in builds.items():
            profiles[n] = tempfile.mkdtemp(dir=work)
            cold_start(p, a.display, profiles[n])  # first run creates the profile; not counted
            res[n]["start_ms"] = []
        for _ in range(a.starts):
            for n, p in builds.items():
                res[n]["start_ms"].append(round(cold_start(p, a.display, profiles[n])))
        save()
    for key, fn, runs in (("memory_mb", memory, a.memory), ("speedometer", speedometer, a.speedometer)):
        if key.split("_")[0] not in only:
            continue
        for n in builds:
            res[n][key] = []
        for _ in range(runs):
            for n, p in builds.items():
                v = fn(p, a.display, f"{work}/{n}-gecko.log")
                res[n][key].append(round(v, 2))
                print(n, key, v, flush=True)
                save()
    if "pageload" in only:
        for n in builds:
            res[n]["pageload_ms"] = {url: [] for url in PAGES}
        for _ in range(a.pageload):
            for n, p in builds.items():
                for url, ms in page_load(p, a.display, f"{work}/{n}-driver.log").items():
                    res[n]["pageload_ms"][url].append(ms)
                print(n, "pageload", flush=True)
                save()
        for n in builds:
            rounds = zip(*res[n]["pageload_ms"].values())
            # One sum of the five sites per round, kept only when every site loaded in that round.
            res[n]["pageload_ms_round_sums"] = [sum(r) for r in rounds if None not in r]
            per_site = {url: statistics.median(v) for url, v in
                        ((u, [x for x in xs if x is not None]) for u, xs in res[n]["pageload_ms"].items()) if v}
            res[n]["pageload_ms_site_medians"] = per_site
            # The sum of the per-site medians, comparable only when every build loaded every site.
            res[n]["pageload_ms_median"] = round(sum(per_site.values())) if len(per_site) == len(PAGES) else None
    if "smoke" in only:
        for n, p in builds.items():
            res[n]["smoke"] = smoke(p, a.display, f"{work}/{n}-gecko.log", None)
    if "console" in only:
        for n, p in builds.items():
            if kind(p)[0] == "gecko":
                res[n]["console"] = console_errors(p, a.display, work)
    for n in builds:
        for k in ("start_ms", "memory_mb", "speedometer", "pageload_ms_round_sums"):
            if res[n].get(k):
                res[n][k + "_median"] = statistics.median(res[n][k])
                res[n][k + "_spread"] = spread(res[n][k])
    Path(a.out).write_text(json.dumps(res, indent=1, ensure_ascii=False))
    print(json.dumps({n: {k: v for k, v in r.items() if k.endswith("_spread")} for n, r in res.items()}, indent=1))


if __name__ == "__main__":
    main()
