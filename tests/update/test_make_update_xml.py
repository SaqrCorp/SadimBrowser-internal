# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Unit tests for scripts/make-update-xml.py.

Run: python3 -m unittest discover -s tests/update -p 'test_*.py'
"""

import copy
import hashlib
import json
import shutil
import subprocess
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

from updatetools import REPO, make_mar, make_package, mux, respin

URL = "https://github.com/SaqrCorp/SadimBrowser/releases/download/v153.9.0-1/sadim-153.9.0.linux-x86_64.complete.mar"
DETAILS = "https://github.com/SaqrCorp/SadimBrowser/releases/tag/v153.9.0-1?lang=%LOCALE%"


class MakeUpdateXmlTest(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.tmp)
        self.mar = make_mar(make_package(self.tmp / "pkg"), self.tmp / "u.mar", "sadim-release")

    def run_script(self, *args):
        return subprocess.run(
            ["python3", str(REPO / "scripts" / "make-update-xml.py"), *args],
            capture_output=True,
            text=True,
        )

    def test_inspect_reads_the_mar(self):
        facts = mux.inspect(self.mar, "sadim-release")
        data = self.mar.read_bytes()
        self.assertEqual(facts["appVersion"], "153.9.0")
        self.assertEqual(facts["buildID"], "20261202012535")
        self.assertEqual(facts["signatures"], 0)
        self.assertEqual(facts["size"], len(data))
        self.assertEqual(facts["hashValue"], hashlib.sha512(data).hexdigest())

    def test_wrong_channel_is_refused(self):
        with self.assertRaisesRegex(mux.MarError, "sadim-dev"):
            mux.inspect(self.mar, "sadim-dev")

    def test_version_mismatch_is_refused(self):
        bad = make_mar(self.tmp / "pkg" / "sadim", self.tmp / "bad.mar", "sadim-release", version="153.8.0")
        with self.assertRaisesRegex(mux.MarError, "application.ini says 153.9.0"):
            mux.inspect(bad, "sadim-release")

    def test_not_a_mar(self):
        junk = self.tmp / "junk.mar"
        junk.write_bytes(b"PK\x03\x04" + b"\0" * 64)
        with self.assertRaises(mux.MarError):
            mux.read_mar(junk)

    def test_write_produces_mozilla_update_xml(self):
        out = self.tmp / "update.xml"
        r = self.run_script(
            "write", "--mar", str(self.mar), "--channel-id", "sadim-release", "--url", URL,
            "--display-version", "153.9.0-1", "--details-url", DETAILS, "--output", str(out),
        )
        self.assertEqual(r.returncode, 0, r.stderr)
        root = ET.parse(out).getroot()
        self.assertEqual(root.tag, "updates")
        (update,) = root
        self.assertEqual(update.get("appVersion"), "153.9.0")
        self.assertEqual(update.get("buildID"), "20261202012535")
        self.assertEqual(update.get("displayVersion"), "153.9.0-1")
        self.assertEqual(update.get("type"), "minor")
        self.assertTrue(update.get("detailsURL").endswith("lang=en-US"))
        (patch,) = update
        self.assertEqual(patch.get("type"), "complete")
        self.assertEqual(patch.get("URL"), URL)
        self.assertEqual(int(patch.get("size")), self.mar.stat().st_size)

    def test_http_url_is_refused(self):
        r = self.run_script(
            "write", "--mar", str(self.mar), "--channel-id", "sadim-release", "--url", "http://example.org/a.mar",
            "--display-version", "1", "--details-url", DETAILS,
        )
        self.assertEqual(r.returncode, 1)
        self.assertIn("https", r.stderr)

    def test_channels_json_records_current_and_previous(self):
        channels = self.tmp / "channels.json"
        shutil.copy(REPO / "updates" / "channels.json", channels)
        args = ["--channel-id", "sadim-release", "--url", URL, "--display-version", "153.9.0-1", "--details-url", DETAILS,
                "--channels", str(channels), "--channel", "release", "--target", "Linux_x86_64-gcc3", "--output", str(self.tmp / "x.xml")]
        self.assertEqual(self.run_script("write", "--mar", str(self.mar), *args).returncode, 0)
        before_rollout = json.loads((REPO / "updates" / "channels.json").read_text())["channels"]["release"]["rollout"]
        data = json.loads(channels.read_text())
        slots = data["channels"]["release"]["targets"]["Linux_x86_64-gcc3"]
        self.assertEqual(slots["current"]["buildID"], "20261202012535")
        self.assertIsNone(slots["previous"])
        self.assertEqual(data["channels"]["release"]["rollout"], before_rollout)

        # A respin: same version, newer build ID. The old one becomes previous.
        newer, _ = respin(self.mar, self.tmp / "respin.mar", "20261210120000")
        self.assertEqual(self.run_script("write", "--mar", str(newer), *args).returncode, 0)
        slots = json.loads(channels.read_text())["channels"]["release"]["targets"]["Linux_x86_64-gcc3"]
        self.assertEqual(slots["current"]["buildID"], "20261210120000")
        self.assertEqual(slots["previous"]["buildID"], "20261202012535")

        # The same build again, or an older one, is refused: no downgrades.
        r = self.run_script("write", "--mar", str(self.mar), *args)
        self.assertEqual(r.returncode, 1)
        self.assertIn("not newer", r.stderr)

    def test_committed_channels_json_is_valid(self):
        config = json.loads((REPO / "updates" / "channels.json").read_text())
        mux.validate_channels(config)
        self.assertEqual(sorted(config["channels"]), ["dev", "release"])

    def test_validate_rejects_bad_rollout_and_http(self):
        config = json.loads((REPO / "updates" / "channels.json").read_text())
        for bad in (101, -1, 2.5, True, "25"):
            c = copy.deepcopy(config)
            c["channels"]["release"]["rollout"] = bad
            with self.assertRaises(ValueError):
                mux.validate_channels(c)
        release = {"appVersion": "153.9.0", "displayVersion": "x", "buildID": "20261202012535", "detailsURL": DETAILS,
                   "url": "http://x/a.mar", "size": 1, "hashFunction": "sha512", "hashValue": "aa"}
        c = copy.deepcopy(config)
        c["channels"]["dev"]["targets"]["Linux_x86_64-gcc3"] = {"current": release, "previous": None}
        with self.assertRaisesRegex(ValueError, "https"):
            mux.validate_channels(c)

    def test_versions(self):
        self.assertEqual(mux.compare_versions("153.10.0", "153.9.0"), 1)
        self.assertEqual(mux.compare_versions("153.9", "153.9.0"), 0)
        self.assertTrue(mux.is_newer({"appVersion": "153.9.0", "buildID": "2"}, "153.9.0", "1"))
        self.assertFalse(mux.is_newer({"appVersion": "153.8.0", "buildID": "9"}, "153.9.0", "1"))

    @unittest.skipUnless(shutil.which("node"), "node not installed")
    def test_worker_renders_the_same_bytes(self):
        """The Worker and this script must agree on update.xml, byte for byte."""
        release = {"appVersion": "153.9.0", "displayVersion": "153.9.0-1 \"q\" & <a>", "buildID": "20261202012535",
                   "detailsURL": DETAILS, "url": URL + "?a=1&b=2", "size": 97775940, "hashFunction": "sha512",
                   "hashValue": "ab" * 64}
        for locale in ("en-US", "ar", "fr"):
            script = (
                "import('./updates/worker/src/update.js').then(m => process.stdout.write("
                f"m.updateXml(JSON.parse(process.argv[1]), {json.dumps(locale)})))"
            )
            node = subprocess.run(["node", "-e", script, json.dumps(release)], cwd=REPO, capture_output=True, text=True, check=True)
            self.assertEqual(node.stdout, mux.update_xml(release, locale))
        node = subprocess.run(["node", "-e", "import('./updates/worker/src/update.js').then(m => process.stdout.write(m.updateXml(null)))"],
                              cwd=REPO, capture_output=True, text=True, check=True)
        self.assertEqual(node.stdout, mux.update_xml(None))


if __name__ == "__main__":
    unittest.main()
