#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Read a complete MAR and write the update.xml that offers it.

    make-update-xml.py info  --mar FILE --channel-id ID
    make-update-xml.py write --mar FILE --channel-id ID --url URL
                             --display-version V --details-url URL
                             [--open-url URL] [--download FILE ...]
                             [--output FILE]
                             [--channels updates/channels.json
                              --channel NAME [--channel NAME ...]
                              --target BUILD_TARGET]
    make-update-xml.py rollout --channels updates/channels.json
                               --channel NAME [--rollout N] [--halt on|off]

Everything in update.xml comes from the MAR itself: the version and build ID
from its application.ini, the size and SHA-512 from its bytes. The MAR's
product information block must name the expected MAR channel ID and the same
version as application.ini, so a dev MAR never lands on the release channel.

`--channels` also records the MAR as the target's current release in
updates/channels.json, in each `--channel`, which the update Worker
(updates/worker/) serves; the old current release becomes the previous one.
`write` never changes a rollout or a halt: `rollout` does, in a reviewed pull
request (docs/RELEASING-UPDATES.md, .github/workflows/rollout.yml).

`--open-url` is the page Firefox opens once after the update (the update log);
%LOCALE% in it becomes en-US or ar, and Firefox itself fills %OLD_VERSION%.
Each `--download` is an installer or package published beside the MAR, in the
same folder of the same release; its name, address, size and SHA-256 go into
channels.json for the website's download page (site/).

Standard library only, so it runs in the build job with the system Python.
Formats: docs/research/firefox-engineering.md sections 4.2, 4.3 and 7.3.
"""

import argparse
import bz2
import configparser
import hashlib
import json
import lzma
import os
import struct
import sys

# The locales Sadim ships; a details URL may hold %LOCALE%, filled with the
# client's locale when it is one of these, else the first.
LOCALES = ("en-US", "ar")
# application.ini sits at the root on Windows and Linux, here on macOS.
APP_INI_NAMES = ("application.ini", "Contents/Resources/application.ini")
PRODUCT_INFO_BLOCK = 1


class MarError(Exception):
    pass


def read_mar(path):
    """Return a MAR's product information, signature count and index.

    Layout: modules/libmar/src/mar_private.h and mar_read.c. Both Mozilla's
    `mar` and the Python `mar` tool write the signed layout, with a signature
    count of zero before signing.
    """
    with open(path, "rb") as f:
        data = f.read()
    if data[:4] != b"MAR1":
        raise MarError(f"{path} is not a MAR file")
    (index_offset,) = struct.unpack(">I", data[4:8])
    if index_offset > len(data) - 4:
        raise MarError(f"{path}: index offset {index_offset} is past the end")
    file_size, sig_count = struct.unpack(">QI", data[8:20])
    if file_size != len(data):
        raise MarError(f"{path}: header says {file_size} bytes, file has {len(data)}")
    pos = 20
    for _ in range(sig_count):
        _algorithm, size = struct.unpack(">II", data[pos : pos + 8])
        pos += 8 + size
    (sections,) = struct.unpack(">I", data[pos : pos + 4])
    pos += 4
    channel = version = None
    for _ in range(sections):
        size, block = struct.unpack(">II", data[pos : pos + 8])
        if block == PRODUCT_INFO_BLOCK:
            fields = data[pos + 8 : pos + size].split(b"\0")
            channel, version = fields[0].decode(), fields[1].decode()
        pos += size
    (index_size,) = struct.unpack(">I", data[index_offset : index_offset + 4])
    pos, end = index_offset + 4, index_offset + 4 + index_size
    entries = {}
    while pos < end:
        offset, length, flags = struct.unpack(">III", data[pos : pos + 12])
        name_end = data.index(b"\0", pos + 12)
        entries[data[pos + 12 : name_end].decode()] = (offset, length, flags)
        pos = name_end + 1
    if channel is None:
        raise MarError(f"{path} has no product information block (MAR channel ID and version)")
    return {"channel": channel, "version": version, "signatures": sig_count, "entries": entries, "data": data}


def read_member(mar, name):
    offset, length, _flags = mar["entries"][name]
    raw = mar["data"][offset : offset + length]
    if raw.startswith(b"\xfd7zXZ\x00"):
        return lzma.decompress(raw)
    if raw.startswith(b"BZh"):
        return bz2.decompress(raw)
    return raw


def app_info(mar):
    for name in APP_INI_NAMES:
        if name in mar["entries"]:
            ini = configparser.ConfigParser(interpolation=None)
            ini.read_string(read_member(mar, name).decode("utf-8"))
            return {"version": ini["App"]["Version"], "buildID": ini["App"]["BuildID"]}
    raise MarError("the MAR has no application.ini")


def inspect(path, channel_id):
    """Check a MAR against the expected channel ID and return its facts."""
    mar = read_mar(path)
    app = app_info(mar)
    if mar["channel"] != channel_id:
        raise MarError(f"{path} is for MAR channel {mar['channel']!r}, expected {channel_id!r}")
    if mar["version"] != app["version"]:
        raise MarError(
            f"{path}: product information says version {mar['version']}, application.ini says {app['version']}"
        )
    if "updatev3.manifest" not in mar["entries"]:
        raise MarError(f"{path} has no updatev3.manifest; it is not a complete update")
    return {
        "channelID": mar["channel"],
        "appVersion": app["version"],
        "buildID": app["buildID"],
        "signatures": mar["signatures"],
        "files": len(mar["entries"]),
        "size": len(mar["data"]),
        "hashFunction": "sha512",
        "hashValue": hashlib.sha512(mar["data"]).hexdigest(),
    }


def compare_versions(a, b):
    """Compare dotted numeric versions such as 153.9.0; -1, 0 or 1."""
    pa = [int(x) for x in a.split(".")]
    pb = [int(x) for x in b.split(".")]
    width = max(len(pa), len(pb))
    pa += [0] * (width - len(pa))
    pb += [0] * (width - len(pb))
    return (pa > pb) - (pa < pb)


def is_newer(release, version, build_id):
    """True when `release` is an update for a client at version and build ID.

    The client offers an update only when it is a higher version, or the same
    version with another build ID (UpdateService.sys.mjs updateIsAtLeastAsOldAs);
    Sadim only ever ships newer build IDs, so equal versions compare build IDs.
    """
    order = compare_versions(release["appVersion"], version)
    if order:
        return order > 0
    return int(release["buildID"]) > int(build_id)


def attr(value):
    """An XML attribute value in double quotes, escaped as update.js does."""
    text = str(value).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")
    return f'"{text}"'


def details_for(template, locale):
    return template.replace("%LOCALE%", locale if locale in LOCALES else LOCALES[0])


def update_xml(release, locale=LOCALES[0]):
    """The update.xml for one release, or `<updates/>` for None.

    updates/worker/src/update.js renders the same bytes; tests check both.
    """
    head = '<?xml version="1.0" encoding="UTF-8"?>\n'
    if release is None:
        return head + "<updates/>\n"
    open_url = release.get("openURL")
    fields = [
        ("appVersion", release["appVersion"]),
        ("buildID", release["buildID"]),
        ("detailsURL", details_for(release["detailsURL"], locale)),
        ("displayVersion", release["displayVersion"]),
        ("type", "minor"),
    ]
    if open_url is not None:
        fields = [("actions", "showURL"), *fields[:4], ("openURL", details_for(open_url, locale)), fields[4]]
    update = " ".join(f"{k}={attr(v)}" for k, v in fields)
    patch = " ".join(
        f"{k}={attr(v)}"
        for k, v in (
            ("type", "complete"),
            ("URL", release["url"]),
            ("hashFunction", release["hashFunction"]),
            ("hashValue", release["hashValue"]),
            ("size", release["size"]),
        )
    )
    return f"{head}<updates>\n  <update {update}>\n    <patch {patch}/>\n  </update>\n</updates>\n"


RELEASE_KEYS = {
    "appVersion": str,
    "displayVersion": str,
    "buildID": str,
    "detailsURL": str,
    "url": str,
    "size": int,
    "hashFunction": str,
    "hashValue": str,
}


DOWNLOAD_KEYS = {"name": str, "url": str, "size": int, "sha256": str}


def validate_downloads(where, downloads):
    if not isinstance(downloads, list):
        raise ValueError(f"channels.json: {where}.downloads must be a list")
    for item in downloads:
        for key, kind in DOWNLOAD_KEYS.items():
            if not isinstance(item.get(key), kind) or isinstance(item.get(key), bool):
                raise ValueError(f"channels.json: {where}.downloads[].{key} must be {kind.__name__}")
        if not item["url"].startswith("https://"):
            raise ValueError(f"channels.json: {where}.downloads[].url must be https")
        if len(item["sha256"]) != 64 or any(c not in "0123456789abcdef" for c in item["sha256"]):
            raise ValueError(f"channels.json: {where}.downloads[].sha256 must be 64 lowercase hex digits")


def download_entry(path, mar_url):
    """A file published in the same release folder as the MAR at `mar_url`."""
    name = os.path.basename(path)
    digest = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            digest.update(block)
    return {
        "name": name,
        "url": mar_url.rsplit("/", 1)[0] + "/" + name,
        "size": os.path.getsize(path),
        "sha256": digest.hexdigest(),
    }


def validate_channels(config):
    """Raise ValueError unless `config` is a valid updates/channels.json."""
    if not isinstance(config.get("product"), str):
        raise ValueError("channels.json: product must be a string")
    channels = config.get("channels")
    if not isinstance(channels, dict) or not channels:
        raise ValueError("channels.json: channels must be a non-empty object")
    for name, channel in channels.items():
        rollout = channel.get("rollout")
        if not isinstance(rollout, int) or isinstance(rollout, bool) or not 0 <= rollout <= 100:
            raise ValueError(f"channels.json: {name}.rollout must be a whole number from 0 to 100")
        if not isinstance(channel.get("halt"), bool):
            raise ValueError(f"channels.json: {name}.halt must be true or false")
        targets = channel.get("targets")
        if not isinstance(targets, dict):
            raise ValueError(f"channels.json: {name}.targets must be an object")
        for target, slots in targets.items():
            for slot in ("current", "previous"):
                release = slots.get(slot)
                if release is None:
                    continue
                for key, kind in RELEASE_KEYS.items():
                    if not isinstance(release.get(key), kind):
                        raise ValueError(f"channels.json: {name}.{target}.{slot}.{key} must be {kind.__name__}")
                if not release["url"].startswith("https://"):
                    raise ValueError(f"channels.json: {name}.{target}.{slot}.url must be https")
                open_url = release.get("openURL")
                if open_url is not None and not (isinstance(open_url, str) and open_url.startswith("https://")):
                    raise ValueError(f"channels.json: {name}.{target}.{slot}.openURL must be an https string")
                if "downloads" in release:
                    validate_downloads(f"{name}.{target}.{slot}", release["downloads"])
            current, previous = slots.get("current"), slots.get("previous")
            if previous and not current:
                raise ValueError(f"channels.json: {name}.{target} has a previous release but no current one")
            if previous and not is_newer(current, previous["appVersion"], previous["buildID"]):
                raise ValueError(f"channels.json: {name}.{target}.current must be newer than previous")


def record_release(config, channel, target, release):
    """Make `release` the target's current release; the old one becomes previous."""
    if channel not in config["channels"]:
        raise ValueError(f"channels.json has no channel {channel!r}")
    slots = config["channels"][channel]["targets"].setdefault(target, {"current": None, "previous": None})
    current = slots.get("current")
    if current is not None:
        if not is_newer(release, current["appVersion"], current["buildID"]):
            raise ValueError(
                f"{release['appVersion']} build {release['buildID']} is not newer than the current "
                f"{current['appVersion']} build {current['buildID']}; a rollback is the old code with a newer build ID"
            )
        slots["previous"] = current
    slots["current"] = release
    validate_channels(config)
    return config


def set_rollout(config, channel, rollout=None, halt=None):
    """Change a channel's rollout percentage or halt switch."""
    if channel not in config["channels"]:
        raise ValueError(f"channels.json has no channel {channel!r}")
    if rollout is None and halt is None:
        raise ValueError("give --rollout, --halt or both")
    if rollout is not None:
        config["channels"][channel]["rollout"] = rollout
    if halt is not None:
        config["channels"][channel]["halt"] = halt
    validate_channels(config)
    return config


def load_channels(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def save_channels(path, config):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(config, f, indent=2, ensure_ascii=False)
        f.write("\n")
    os.replace(tmp, path)


def rollout_main(args):
    config = load_channels(args.channels)
    halt = None if args.halt is None else args.halt == "on"
    save_channels(args.channels, set_rollout(config, args.channel, args.rollout, halt))
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = parser.add_subparsers(dest="command", required=True)
    r = sub.add_parser("rollout")
    r.add_argument("--channels", required=True)
    r.add_argument("--channel", required=True)
    r.add_argument("--rollout", type=int, help="share of background checks offered the current release, 0 to 100")
    r.add_argument("--halt", choices=("on", "off"), help="on: the channel offers no update at all")
    for name in ("info", "write"):
        p = sub.add_parser(name)
        p.add_argument("--mar", required=True)
        p.add_argument("--channel-id", required=True, help="expected MAR channel ID, e.g. sadim-release")
    w = sub.choices["write"]
    w.add_argument("--url", required=True, help="https address the client downloads the MAR from")
    w.add_argument("--display-version", required=True)
    w.add_argument("--details-url", required=True, help="release notes; %%LOCALE%% becomes en-US or ar")
    w.add_argument("--open-url", help="page to open once after the update; %%LOCALE%% becomes en-US or ar")
    w.add_argument("--download", action="append", default=[], help="installer or package beside the MAR; repeat")
    w.add_argument("--output", help="update.xml to write (default: standard output)")
    w.add_argument("--channels", help="updates/channels.json to record the release in")
    w.add_argument("--channel", action="append", help="channel name in channels.json, e.g. release; repeat for more")
    w.add_argument("--target", help="build target, e.g. WINNT_x86_64-msvc-x64")
    args = parser.parse_args(argv)

    try:
        if args.command == "rollout":
            return rollout_main(args)
        facts = inspect(args.mar, args.channel_id)
        if args.command == "info":
            print(json.dumps(facts, indent=2))
            return 0
        if not args.url.startswith("https://"):
            raise ValueError("--url must be https")
        if args.open_url is not None and not args.open_url.startswith("https://"):
            raise ValueError("--open-url must be https")
        release = {
            "appVersion": facts["appVersion"],
            "displayVersion": args.display_version,
            "buildID": facts["buildID"],
            "detailsURL": args.details_url,
            "url": args.url,
            "size": facts["size"],
            "hashFunction": facts["hashFunction"],
            "hashValue": facts["hashValue"],
        }
        if args.open_url is not None:
            release["openURL"] = args.open_url
        if args.download:
            release["downloads"] = [download_entry(path, args.url) for path in args.download]
        xml = update_xml(release)
        if args.output:
            with open(args.output, "w", encoding="utf-8") as f:
                f.write(xml)
        else:
            sys.stdout.write(xml)
        if args.channels:
            if not (args.channel and args.target):
                raise ValueError("--channels needs --channel and --target")
            config = load_channels(args.channels)
            for channel in args.channel:
                record_release(config, channel, args.target, dict(release))
            save_channels(args.channels, config)
    except (MarError, ValueError, KeyError, OSError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
