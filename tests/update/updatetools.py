# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Helpers shared by the update tests: make, read and respin MAR files.

Test code only. Needs the Python `mar` tool (scripts/requirements-updates.txt).
"""

import importlib.util
import io
import lzma
import os
import re
import subprocess
from pathlib import Path

from mardor.writer import MarWriter

REPO = Path(__file__).resolve().parents[2]


def load_make_update_xml():
    spec = importlib.util.spec_from_file_location("make_update_xml", REPO / "scripts" / "make-update-xml.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


mux = load_make_update_xml()

XZ_FILTERS = [{"id": lzma.FILTER_LZMA2, "preset": 6}]


def xz(data):
    """Compress one MAR member the way make_full_update.sh does (xz, CRC64)."""
    return lzma.compress(data, format=lzma.FORMAT_XZ, check=lzma.CHECK_CRC64, filters=XZ_FILTERS)


def make_package(root, version="153.9.0", build_id="20261202012535", name="sadim"):
    """A small stand-in for an unpacked Sadim package."""
    app = Path(root) / name
    (app / "defaults" / "pref").mkdir(parents=True)
    ini = f"[App]\nVendor=SaqrTech\nName=Sadim\nVersion={version}\nBuildID={build_id}\n"
    (app / "application.ini").write_text(ini)
    (app / "platform.ini").write_text(f"[Build]\nBuildID={build_id}\nMilestone={version}\n")
    (app / "defaults" / "pref" / "channel-prefs.js").write_text('pref("app.update.channel", "dev");\n')
    (app / "sadim-bin").write_bytes(bytes(range(256)) * 64)
    (app / "precomplete").write_text('remove "sadim-bin"\nremove "application.ini"\n')
    return app


def make_mar(package, out, channel_id, version=None):
    """A complete MAR of `package`, with an updatev3.manifest as Mozilla writes it."""
    package = Path(package)
    files = sorted(p.relative_to(package).as_posix() for p in package.rglob("*") if p.is_file())
    lines = ['type "complete"']
    for f in files:
        verb = "add-if-not" if f == "defaults/pref/channel-prefs.js" else "add"
        lines.append(f'{verb} "{f}" "{f}"' if verb == "add-if-not" else f'{verb} "{f}"')
    manifest = ("\n".join(lines) + "\n").encode()
    if version is None:
        version = re.search(r"^Version=(.+)$", (package / "application.ini").read_text(), re.M).group(1)
    with open(out, "w+b") as f, MarWriter(f, productversion=version, channel=channel_id) as m:
        m.add_fileobj(io.BytesIO(xz(manifest)), "updatev3.manifest", compress=None, flags=0o644)
        for name in files:
            m.add_fileobj(io.BytesIO(xz((package / name).read_bytes())), name, compress=None, flags=0o644)
    return Path(out)


BUILD_ID_LINE = re.compile(rb"^BuildID=\d+$", re.M)


def respin(mar_in, mar_out, build_id):
    """Copy a complete MAR with a new build ID in application.ini and platform.ini.

    This is how a rollback ships (docs/RELEASING-UPDATES.md): the same files,
    the same version, a newer build ID. Every other member is copied byte for
    byte, so the manifest and the binaries stay exactly as the build made them.
    The result is unsigned.
    """
    mar = mux.read_mar(mar_in)
    changed = 0
    with open(mar_out, "w+b") as f, MarWriter(f, productversion=mar["version"], channel=mar["channel"]) as m:
        for name, (offset, length, flags) in mar["entries"].items():
            raw = mar["data"][offset : offset + length]
            if name.rsplit("/", 1)[-1] in ("application.ini", "platform.ini"):
                text = mux.read_member(mar, name)
                text, n = BUILD_ID_LINE.subn(b"BuildID=" + build_id.encode(), text)
                if n != 1:
                    raise ValueError(f"{name} has {n} BuildID lines")
                raw = xz(text)
                changed += 1
            m.add_fileobj(io.BytesIO(raw), name, compress=None, flags=flags)
    if changed < 1:
        raise ValueError("no application.ini in the MAR")
    return Path(mar_out)


def replace_certs(binary, pairs):
    """Swap certificate bytes compiled into an updater, as Mozilla's
    tools/update-verify/release/replace-updater-certs.py does.

    pairs: [(old_der_bytes, new_der_bytes)], each the same length. For local
    tests only: it lets a built updater trust a throwaway test key.
    """
    data = Path(binary).read_bytes()
    for old, new in pairs:
        if len(old) != len(new):
            raise ValueError(f"certificates differ in length ({len(old)} and {len(new)} bytes)")
        if data.count(old) != 1:
            raise ValueError(f"expected the old certificate once in {binary}, found it {data.count(old)} times")
        data = data.replace(old, new)
    Path(binary).write_bytes(data)


def make_test_keys(directory, like):
    """A throwaway key and certificate the same size as the certificate `like`.

    Runs scripts/make-mar-keys.sh, whose fixed serial, validity and subject
    length make every certificate the same size. The keys live only in
    `directory`, which the caller deletes.
    """
    directory = Path(directory)
    env = {**os.environ, "SADIM_MAR_KEY_LABEL": "Test only, throwaway"}
    subprocess.run([str(REPO / "scripts" / "make-mar-keys.sh"), str(directory)], check=True, env=env, capture_output=True)
    cert = (directory / "release_primary.der").read_bytes()
    if len(cert) != len(Path(like).read_bytes()):
        raise ValueError("test certificate size differs from the committed one")
    return directory / "release_primary.key.pem", directory / "release_primary.der"
