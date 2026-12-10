#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Apply Sadim's Fluent overlays from l10n/<locale>/ onto Firefox's strings.

An overlay file has the path its original has in Mozilla's l10n repository
(firefox-l10n), for example l10n/en-US/browser/browser/aboutDialog.ftl. Each
message or term in it replaces the one with the same id in the original; the
rest of the original stays. A missing original file or id is an error, so a
rebase that renames a string fails here instead of shipping Firefox's words.

en-US lives in the source tree: firefox-l10n's browser/browser/x.ftl is
browser/locales/en-US/browser/x.ftl. Other locales live in an l10n checkout
given with --l10n-root, laid out as <root>/<locale>/<path>.

Usage: apply-l10n.py <firefox-source> [--l10n-root DIR] [--locale LOCALE ...]
"""

import argparse
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
ENTRY = re.compile(r"^(-?[A-Za-z][A-Za-z0-9_-]*)[ \t]*=")


def entries(lines):
    """Map each message or term id to its (start, end) line range."""
    found = {}
    i = 0
    while i < len(lines):
        m = ENTRY.match(lines[i])
        if not m:
            i += 1
            continue
        end = i + 1
        # An entry continues over indented and blank lines.
        while end < len(lines) and (lines[end].strip() == "" or lines[end][0] in " \t"):
            end += 1
        while end > i + 1 and lines[end - 1].strip() == "":
            end -= 1
        found[m.group(1)] = (i, end)
        i = end
    return found


def target_for(src, l10n_root, locale, rel):
    if locale == "en-US":
        top, rest = rel.parts[0], Path(*rel.parts[1:])
        return src / top / "locales" / "en-US" / rest
    if l10n_root is None:
        sys.exit(f"error: l10n/{locale} needs --l10n-root")
    return l10n_root / locale / rel


def apply_file(overlay, target):
    if not target.is_file():
        sys.exit(f"error: {overlay.relative_to(REPO)}: no original at {target}")
    over = overlay.read_text(encoding="utf-8").splitlines()
    lines = target.read_text(encoding="utf-8").splitlines()
    have = entries(lines)
    # Replace from the bottom up so earlier ranges stay valid.
    replacements = []
    for ident, (start, end) in entries(over).items():
        if ident not in have:
            sys.exit(f"error: {overlay.relative_to(REPO)}: '{ident}' not in {target}")
        replacements.append((have[ident], over[start:end], ident))
    for (start, end), new, ident in sorted(replacements, key=lambda r: r[0][0], reverse=True):
        lines[start:end] = new
    target.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return [r[2] for r in replacements]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("src", type=Path)
    parser.add_argument("--l10n-root", type=Path)
    parser.add_argument("--locale", action="append")
    args = parser.parse_args()

    base = REPO / "l10n"
    locales = args.locale or sorted(p.name for p in base.iterdir() if p.is_dir())
    for locale in locales:
        for overlay in sorted((base / locale).rglob("*.ftl")):
            rel = overlay.relative_to(base / locale)
            target = target_for(args.src, args.l10n_root, locale, rel)
            ids = apply_file(overlay, target)
            print(f"{locale}: {rel}: {', '.join(ids)}")


if __name__ == "__main__":
    main()
