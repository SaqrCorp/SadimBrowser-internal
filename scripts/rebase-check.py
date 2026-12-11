#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Check that Sadim's files still fit an extracted Firefox source tree.

scripts/rebase.sh runs this after fetching a new ESR version. scripts/apply.sh
stops at the first problem; this collects every problem first, so one run
lists all the work a rebase needs:

1. patches/README.md has a reason for every patch (scripts/check-patches.py).
2. Every patch applies, in name order, on a copy of the files it touches.
   Fuzz is a warning: patch accepts it, but the patch should be refreshed.
3. Every theme/ icon replaces a file Firefox still has, and no theme/**/sadim/
   file collides with a new Firefox file (both whole-file copies).
4. Every l10n/ overlay file has its original, every message id in it still
   exists, and Mozilla's Arabic has no unknown form of «لسان».
5. Every preference name in settings/prefs.js still appears in the source
   (a warning: a renamed pref silently does nothing).
6. Mozilla's unofficial branding, the base of Sadim's, still exists; the files
   in it that Sadim does not replace are listed.
7. scripts/apply.sh itself runs on the tree (the authority; it changes the
   tree, so it runs last).

Usage: rebase-check.py <firefox-source> [--report FILE] [--title TEXT]
       [--platform linux-x86_64]
Exit status: 0 when nothing failed (warnings allowed), 1 otherwise.
"""

import argparse
import importlib.util
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def plural(n, word):
    return f"{n} {word}" if n == 1 else f"{n} {word}s"


def load(name):
    """Import one of the dash-named scripts next to this one."""
    spec = importlib.util.spec_from_file_location(name.replace("-", "_"), REPO / "scripts" / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class Report:
    def __init__(self):
        self.rows = []  # (check, status, detail)
        self.notes = []  # (title, text) shown below the table

    def add(self, check, status, detail="", note=None):
        self.rows.append((check, status, detail))
        if note:
            self.notes.append((check, note.strip()))

    def count(self, status):
        return sum(1 for r in self.rows if r[1] == status)

    def markdown(self, title):
        failed, warned, passed = self.count("fail"), self.count("warn"), self.count("pass")
        if failed:
            verdict = f"**{failed} failed**, {plural(warned, 'warning')}, {passed} passed."
        elif warned:
            verdict = f"**Applies**, with {plural(warned, 'warning')}; {passed} passed."
        else:
            verdict = f"**Applies cleanly**: all {passed} checks passed."
        out = [f"## {title}", "", verdict, "", "| Check | Result | Detail |", "| --- | --- | --- |"]
        label = {"pass": "pass", "warn": "warning", "fail": "FAIL", "info": "info"}
        for check, status, detail in self.rows:
            out.append(f"| {check} | {label[status]} | {detail.replace('|', '/')} |")
        for check, text in self.notes:
            out += ["", f"<details><summary>{check}</summary>", "", "```text", text, "```", "", "</details>"]
        return "\n".join(out) + "\n"


def check_readme(report):
    found, files = load("check-patches").problems()
    if found:
        report.add("patches/README.md", "fail", plural(len(found), "problem"), "\n".join(found))
    else:
        report.add("patches/README.md", "pass", f"a reason for each of {len(files)} patches")


def patch_targets(text):
    paths = set()
    for line in text.splitlines():
        m = re.match(r"^(?:---|\+\+\+) (?:a|b)/(\S+)", line)
        if m:
            paths.add(m.group(1))
    return paths


def check_patches(src, report):
    """Apply every patch in order on a scratch copy of the files it touches."""
    patches = sorted((REPO / "patches").glob("*.patch"))
    with tempfile.TemporaryDirectory() as scratch:
        scratch = Path(scratch)
        for p in patches:
            for rel in patch_targets(p.read_text(encoding="utf-8", errors="replace")):
                if (src / rel).is_file():
                    (scratch / rel).parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(src / rel, scratch / rel)
        for p in patches:
            run = subprocess.run(
                ["patch", "--directory", str(scratch), "--strip=1", "--forward", "--batch", "--input", str(p)],
                capture_output=True, text=True)
            out = (run.stdout + run.stderr).strip()
            fuzz = re.findall(r"with fuzz (\d+)", out)
            offsets = re.findall(r"offset (-?\d+) lines?", out)
            name = f"`patches/{p.name}`"
            if run.returncode != 0:
                failed = re.findall(r"Hunk #\d+ FAILED at \d+", out)
                missing = re.findall(r"can't find file to patch", out)
                if "Reversed (or previously applied)" in out:
                    detail = "already applied: is this tree patched?"
                else:
                    detail = ", ".join(failed) or ("a file it patches is gone" if missing else "does not apply")
                report.add(name, "fail", detail, out)
            elif fuzz:
                report.add(name, "warn", f"applies with fuzz {max(map(int, fuzz))}; refresh it", out)
            elif offsets:
                report.add(name, "pass", f"applies, {plural(len(offsets), 'hunk')} moved")
            else:
                report.add(name, "pass", "applies")


def check_theme(src, report):
    theme = REPO / "theme"
    icons = sorted(f for f in theme.rglob("*.svg") if "sadim" not in f.relative_to(theme).parts)
    own = sorted(f for f in theme.rglob("*") if f.is_file() and "sadim" in f.relative_to(theme).parts)
    gone = [str(f.relative_to(theme)) for f in icons if not (src / f.relative_to(theme)).is_file()]
    if gone:
        report.add("`theme/` icons", "fail", f"{len(gone)} of {len(icons)} target files are gone",
                   "Firefox renamed or removed these; find the new path and update scripts/sync-icons.mjs:\n"
                   + "\n".join(gone))
    else:
        report.add("`theme/` icons", "pass", f"all {len(icons)} replace a file Firefox still has")
    taken = [str(f.relative_to(theme)) for f in own if (src / f.relative_to(theme)).exists()]
    if taken:
        report.add("`theme/**/sadim/`", "fail", f"{plural(len(taken), 'file')} would overwrite a new Firefox file", "\n".join(taken))
    else:
        report.add("`theme/**/sadim/`", "pass", f"{len(own)} new files, none taken by Firefox")


def check_l10n(src, report):
    tool = load("apply-l10n")
    base = REPO / "l10n"
    l10n_root = src / "l10n-base"
    for locale_dir in sorted(p for p in base.iterdir() if p.is_dir()):
        locale = locale_dir.name
        problems, ids = [], 0
        if locale != "en-US" and not (l10n_root / locale).is_dir():
            report.add(f"`l10n/{locale}/`", "fail", "Mozilla's translation was not fetched",
                       f"run scripts/fetch-l10n.sh <source> {locale}")
            continue
        for overlay in sorted(locale_dir.rglob("*.ftl")):
            rel = overlay.relative_to(locale_dir)
            target = tool.target_for(src, l10n_root, locale, rel)
            if not target.is_file():
                problems.append(f"{rel}: no original at {target.relative_to(src)}")
                continue
            have = tool.entries(target.read_text(encoding="utf-8").splitlines())
            for ident in tool.entries(overlay.read_text(encoding="utf-8").splitlines()):
                ids += 1
                if ident not in have:
                    problems.append(f"{rel}: '{ident}' is no longer in {target.relative_to(src)}")
        if problems:
            report.add(f"`l10n/{locale}/`", "fail", f"{plural(len(problems), 'original')} gone",
                       "Mozilla renamed or removed these strings; move the overlay to the new id:\n"
                       + "\n".join(problems))
        else:
            report.add(f"`l10n/{locale}/`", "pass", f"{ids} messages, each still in Firefox")
        if locale == "ar":
            unknown = set()
            for path in sorted((l10n_root / locale).rglob("*.ftl")):
                for word in tool.TAB_WORD.findall(path.read_text(encoding="utf-8")):
                    if tool.tab_word(word) is None:
                        unknown.add(word)
            if unknown:
                report.add("Arabic «تبويب»", "fail", f"{plural(len(unknown), 'unknown form')} of «لسان»",
                           "Add each form to scripts/apply-l10n.py after a native reading:\n"
                           + " ".join(sorted(unknown)))
            else:
                report.add("Arabic «تبويب»", "pass", "every form of «لسان» is known")


def check_prefs(src, report):
    names = sorted(set(re.findall(r'^\s*pref\("([^"]+)"', (REPO / "settings/prefs.js").read_text(encoding="utf-8"),
                                  re.M)))
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as pattern:
        pattern.write("\n".join(names) + "\n")
        pattern.flush()
        includes = [f"--include=*.{ext}" for ext in ("js", "mjs", "jsm", "yaml", "cpp", "h", "rs", "py", "toml",
                                                    "json", "xhtml", "html", "inc")]
        run = subprocess.run(["grep", "-rhoF", *includes, "--exclude-dir=l10n-base", "--exclude-dir=obj-sadim",
                              "--exclude-dir=sadim", "-f", pattern.name, str(src)],
                             capture_output=True, text=True)
    seen = set(run.stdout.split())
    missing = [n for n in names if n not in seen]
    if missing:
        report.add("`settings/prefs.js`", "warn", f"{len(missing)} of {len(names)} names not found in the source",
                   "A pref Firefox no longer reads does nothing; check each and remove or rename it:\n"
                   + "\n".join(missing))
    else:
        report.add("`settings/prefs.js`", "pass", f"all {len(names)} names appear in the source")


def check_branding(src, report):
    unofficial = src / "browser/branding/unofficial"
    if not unofficial.is_dir():
        report.add("Branding base", "fail", "browser/branding/unofficial is gone; scripts/apply.sh copies it")
        return
    ours = REPO / "branding/sadim"
    # Build files stay Mozilla's; the prefs file is written from settings/prefs.js.
    build_files = {"moz.build", "jar.mn", "Makefile.in", "firefox-branding.js"}
    kept = sorted(str(f.relative_to(unofficial)) for f in unofficial.rglob("*")
                  if f.is_file() and f.name not in build_files and not (ours / f.relative_to(unofficial)).exists())
    if kept:
        report.add("Branding base", "info", f"{plural(len(kept), 'file')} of Mozilla's unofficial branding kept as is",
                   "Check none of these is new artwork or a Mozilla name:\n" + "\n".join(kept))
    else:
        report.add("Branding base", "pass", "Sadim replaces every file")


def run_apply(src, platform, report):
    run = subprocess.run([str(REPO / "scripts/apply.sh"), str(src), platform], capture_output=True, text=True)
    out = (run.stdout + run.stderr).strip()
    tail = "\n".join(out.splitlines()[-25:])
    if run.returncode == 0:
        report.add("`scripts/apply.sh`", "pass", f"ran on the tree ({platform})")
    else:
        errors = [l for l in out.splitlines() if l.startswith("error") or "FAILED" in l or "Reversed" in l]
        report.add("`scripts/apply.sh`", "fail", errors[0] if errors else f"exit status {run.returncode}", tail)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src", type=Path)
    ap.add_argument("--report", type=Path)
    ap.add_argument("--title", default="Rebase check")
    ap.add_argument("--platform", default="linux-x86_64")
    a = ap.parse_args()
    src = a.src.resolve()
    report = Report()
    check_readme(report)
    for step in (check_patches, check_theme, check_l10n, check_prefs, check_branding):
        step(src, report)
    run_apply(src, a.platform, report)
    text = report.markdown(a.title)
    if a.report:
        a.report.write_text(text, encoding="utf-8")
    print(text)
    sys.exit(1 if report.count("fail") else 0)


if __name__ == "__main__":
    main()
