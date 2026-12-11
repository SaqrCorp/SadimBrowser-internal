# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
"""Static checks for the requirements in docs/SECURITY.md.

Each test names the requirement it checks (R1, R2, ...). They read the
repository only: no Firefox source, no network, no build. Run them with
  python3 -m unittest discover -s tests/security -v
"""

import re
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
PREF = re.compile(r'^\s*pref\(\s*"([^"]+)"\s*,\s*(.+?)\s*(?:,\s*(locked|sticky)\s*)?\)\s*;\s*$')


def prefs(path):
    """{name: (value, attr)} for every pref() line; later lines win, as in Firefox."""
    found = {}
    for line in (REPO / path).read_text(encoding="utf-8").splitlines():
        if line.lstrip().startswith("pref("):
            m = PREF.match(line)
            assert m, f"{path}: cannot parse {line!r}"
            found[m.group(1)] = (m.group(2), m.group(3))
    return found


BUILD_GATE = """      (github.event_name != 'pull_request' ||
      (contains(github.event.pull_request.labels.*.name, 'build') &&
      (github.event.action != 'labeled' || github.event.label.name == 'build'))) &&
"""

FORK_GATE = """      (github.event_name != 'pull_request' ||
      github.event.pull_request.head.repo.full_name == github.repository)
"""


def label_gate_problems(text):
    """Why a build workflow would build a pull request push without the "build" label or from a fork, or cancel a
    running build."""
    problems = []
    if "    types: [opened, synchronize, reopened, labeled]\n" not in text:
        problems.append("pull_request must also run on labeled, so adding the label starts a build")
    build = text.split("\n  build:\n", 1)[-1].split("\n    runs-on:", 1)[0]
    gate = build.split("    if: >-\n", 1)[-1].split("\n    #", 1)[0] + "\n"
    if BUILD_GATE not in gate:
        problems.append("the build job must carry the label gate")
    if FORK_GATE not in gate:
        problems.append("the build job must never run for a pull request from a fork")
    if "format('-idle-{0}', github.run_id)" not in text.split("\nconcurrency:\n", 1)[-1].split("\n\n", 1)[0]:
        problems.append("a run that will not build needs a concurrency group of its own")
    return problems


def added_lines(patch):
    return [l[1:] for l in patch.read_text(encoding="utf-8").splitlines() if l.startswith("+") and not l.startswith("+++")]


class LockedPrefs(unittest.TestCase):
    """R1, R3, R4: the locks that protect the user exist and hold their values."""

    REQUIRED = {
        # R3: add-on signing
        "xpinstall.signatures.required": "true",
        "extensions.langpacks.signatures.required": "true",
        "extensions.experiments.enabled": "false",
        "extensions.blocklist.enabled": "true",
        # R4: no data upload, no studies, no remote code from Mozilla's update service
        "datareporting.policy.dataSubmissionEnabled": "false",
        "datareporting.healthreport.uploadEnabled": "false",
        "datareporting.usage.uploadEnabled": "false",
        "app.shield.optoutstudies.enabled": "false",
        "app.normandy.enabled": "false",
        "nimbus.rollouts.enabled": "false",
        "extensions.systemAddon.update.enabled": "false",
        # R1: attach-only, Firefox's chatbot sidebar sends no page by itself
        "browser.ml.chat.page": "false",
        "browser.ml.chat.menu": "false",
        "browser.ml.chat.shortcuts": "false",
        "browser.ml.chat.shortcuts.smartwindow": "false",
        "browser.ml.pageAssist.enabled": "false",
        "browser.smartwindow.enabled": "false",
    }

    def setUp(self):
        self.locked = prefs("settings/locked-prefs.js")
        self.defaults = prefs("settings/prefs.js")

    def test_every_line_is_locked(self):
        for name, (_, attr) in self.locked.items():
            self.assertEqual(attr, "locked", f"{name} in settings/locked-prefs.js is not locked")

    def test_required_locks(self):
        for name, value in self.REQUIRED.items():
            self.assertIn(name, self.locked, f"{name} must be locked")
            self.assertEqual(self.locked[name][0], value, f"{name} must be locked to {value}")

    def test_defaults_do_not_contradict_locks(self):
        for name, (value, _) in self.defaults.items():
            if name in self.locked:
                self.assertEqual(value, self.locked[name][0], f"settings/prefs.js sets {name} unlike its lock")

    def test_defaults_lock_nothing(self):
        for name, (_, attr) in self.defaults.items():
            self.assertIsNone(attr, f"{name}: locks belong in settings/locked-prefs.js")

    def test_apply_appends_locks(self):
        apply = (REPO / "scripts/apply.sh").read_text(encoding="utf-8")
        self.assertIn('cat "$repo/settings/locked-prefs.js"', apply)
        self.assertIn("scripts/check-prefs.py", apply)

    def test_no_autoconfig_or_shipped_policies(self):
        # Autoconfig runs a script with the browser's rights; a shipped
        # policies.json would make Settings say the browser is managed.
        for path in ["settings/prefs.js", "settings/locked-prefs.js"]:
            self.assertNotIn("general.config", (REPO / path).read_text(encoding="utf-8"), path)
        shipped = [p for p in REPO.rglob("policies.json") if ".git" not in p.parts]
        self.assertEqual(shipped, [], "Sadim ships no policies.json (docs/SECURITY.md, Locked defaults)")


class AssistantBoundary(unittest.TestCase):
    """R1 attach-only and R2 no page to chrome, as far as the repository can show them."""

    # Added-line patterns that would open a path from a web page into the
    # browser's privileged code. A patch that needs one must be listed in
    # ALLOWED with its reason and a test, and docs/SECURITY.md updated.
    FORBIDDEN = {
        "contentaccessible": "makes a chrome package loadable by web pages",
        "registerWindowActor": "a window actor can receive messages from content",
        "addMessageListener": "a message listener can answer a page",
        "RPMAddMessageListener": "an about: page message listener",
        "exportFunction": "exposes a privileged function to page script",
        "wrappedJSObject": "reaches into page objects from privileged code",
        "experiment_apis": "privileged Experiment API",
        "URI_SAFE_FOR_UNTRUSTED_CONTENT": "lets web content load an about: page",
        "externally_connectable": "lets a web page message an add-on",
        "runtime.onMessageExternal": "an add-on answering other senders",
    }
    ALLOWED = {}  # {(patch name, pattern): reason}

    def test_patches_open_no_page_to_chrome_path(self):
        for patch in sorted((REPO / "patches").glob("*.patch")):
            for line in added_lines(patch):
                for pattern, why in self.FORBIDDEN.items():
                    if pattern in line and (patch.name, pattern) not in self.ALLOWED:
                        self.fail(f"{patch.name} adds {pattern} ({why}): {line.strip()}")

    def test_wasl_provider_is_https_and_matches_prefs(self):
        patch = (REPO / "patches/0003-wasl-provider.patch").read_text(encoding="utf-8")
        urls = re.findall(r'^\+\s*"(https?://[^"]+)",\s*$', patch, re.M)
        self.assertEqual(len(urls), 1, "0003 adds exactly one provider")
        self.assertTrue(urls[0].startswith("https://"), urls[0])
        provider = prefs("settings/prefs.js")["browser.ml.chat.provider"][0].strip('"')
        self.assertEqual(provider, urls[0])
        self.assertEqual(prefs("settings/prefs.js")["browser.ml.chat.providers"][0], '"wasl"')

    def test_default_sites_are_https(self):
        sites = prefs("settings/prefs.js")["browser.newtabpage.activity-stream.default.sites"][0].strip('"')
        for url in filter(None, sites.split(",")):
            self.assertTrue(url.startswith("https://"), url)


class Patches(unittest.TestCase):
    def test_each_patch_has_a_reason(self):
        readme = (REPO / "patches/README.md").read_text(encoding="utf-8")
        for patch in sorted((REPO / "patches").glob("*.patch")):
            self.assertIn(f"`{patch.name}`", readme, f"{patch.name} has no row in patches/README.md")

    def test_patch_numbers_are_unique(self):
        numbers = [p.name[:4] for p in (REPO / "patches").glob("*.patch")]
        self.assertEqual(len(numbers), len(set(numbers)), sorted(numbers))


class BuildInputs(unittest.TestCase):
    """R5: every download is checked; scripts fail closed."""

    def test_shell_scripts_fail_closed(self):
        for script in sorted((REPO / "scripts").glob("*.sh")):
            head = script.read_text(encoding="utf-8").splitlines()[:30]
            self.assertIn("set -euo pipefail", head, f"{script.name} lacks set -euo pipefail")

    def test_nothing_pipes_the_network_into_a_shell(self):
        pattern = re.compile(r"(curl|wget)[^\n|]*\|\s*(sudo\s+)?(ba|z)?sh\b")
        files = list((REPO / "scripts").glob("*")) + list((REPO / ".github/workflows").glob("*.yml"))
        for path in files:
            if path.is_file():
                text = path.read_text(encoding="utf-8")
                # Join continued lines so "curl ... \\\n | sh" is caught.
                self.assertIsNone(pattern.search(text.replace("\\\n", " ")), f"{path.name} pipes a download into a shell")

    def test_python_requirements_are_hashed(self):
        lines = (REPO / "scripts/requirements.txt").read_text(encoding="utf-8").replace("\\\n", " ").splitlines()
        reqs = [l for l in lines if l.strip() and not l.lstrip().startswith("#")]
        self.assertTrue(reqs)
        for req in reqs:
            self.assertRegex(req, r"^[A-Za-z0-9_.-]+==[0-9][^ ]* ", req)
            self.assertIn("--hash=sha256:", req, req)

    def test_user_agent_matches_firefox(self):
        # M8: a Sadim/<version> user agent singles out Sadim's users and
        # hides the install button on addons.mozilla.org.
        # Configure takes MOZ_APP_UA_NAME only from the project, so a patch sets it.
        patch = (REPO / "patches/0010-ua-name.patch").read_text(encoding="utf-8")
        self.assertIn('+imply_option("MOZ_APP_UA_NAME", "Firefox")', patch)

    def test_source_and_tool_pins(self):
        fetch = (REPO / "scripts/fetch-source.sh").read_text(encoding="utf-8")
        self.assertIn('mozilla_fpr="14F26682D0916CDD81E37B6D61B7B526D98F0353"', fetch)
        self.assertEqual(fetch.count('verify "$work/'), 2, "both the tarball and SHA256SUMS are verified")
        icons = (REPO / "scripts/sync-icons.mjs").read_text(encoding="utf-8")
        self.assertRegex(icons, r"const COMMIT = '[0-9a-f]{40}';")
        rustup = (REPO / "scripts/install-rustup.sh").read_text(encoding="utf-8")
        self.assertRegex(rustup, r'sha256="[0-9a-f]{64}"')
        self.assertIn("sha256sum --check", rustup)


class Workflows(unittest.TestCase):
    """R6: least privilege, pinned actions, no untrusted input in scripts."""

    def setUp(self):
        self.files = sorted((REPO / ".github/workflows").glob("*.yml"))
        self.assertTrue(self.files)

    def test_step_outputs_are_written(self):
        # An output nobody writes is an empty string, not an error: the Linux
        # build's update file once read steps.package.outputs.file while the
        # Package step wrote only files (run 48743279321). Every
        # steps.<id>.outputs.<name> a workflow reads must be written by a run
        # step with that id; outputs of a uses: step come from its action.
        for wf in self.files:
            text = wf.read_text(encoding="utf-8")
            steps = {}
            for block in re.split(r"(?m)^(?=\s+- (?:name|uses|id|run):)", text):
                m = re.search(r"(?m)^\s+(?:- )?id:\s*([\w-]+)\s*$", block)
                if not m:
                    continue
                if re.search(r"(?m)^\s+(?:- )?uses:", block):
                    steps[m.group(1)] = None
                elif "GITHUB_OUTPUT" in block:
                    steps[m.group(1)] = set(re.findall(r"""(?:echo |print\(f?)["']([A-Za-z_][\w-]*)=""", block))
                else:
                    steps[m.group(1)] = set()
            for sid, name in set(re.findall(r"steps\.([\w-]+)\.outputs\.([\w-]+)", text)):
                self.assertIn(sid, steps, f"{wf.name}: no step has id {sid}")
                if steps[sid] is not None:
                    self.assertIn(name, steps[sid], f"{wf.name}: step {sid} never writes output {name}")

    def test_actions_pinned_by_commit(self):
        for wf in self.files:
            for uses in re.findall(r"^\s*(?:-\s+)?uses:\s*(\S+)", wf.read_text(encoding="utf-8"), re.M):
                if uses.startswith("./"):
                    continue
                self.assertRegex(uses, r"^[\w.-]+/[\w./-]+@[0-9a-f]{40}$", f"{wf.name}: {uses} is not pinned by commit")

    def test_top_level_permissions_are_empty(self):
        for wf in self.files:
            self.assertRegex(wf.read_text(encoding="utf-8"), r"(?m)^permissions: \{\}$", f"{wf.name}: set permissions: {{}} at the top")

    def test_write_access_only_in_publish(self):
        for wf in self.files:
            text = wf.read_text(encoding="utf-8")
            self.assertNotIn("write-all", text, wf.name)
            writes = re.findall(r"(?m)^\s+([a-z-]+): write$", text)
            if wf.name in ("publish-draft.yml", "delete-draft.yml"):
                self.assertEqual(writes, ["contents"], wf.name)
            elif wf.name.startswith("build-"):
                # The call to publish-draft.yml grants what that job needs.
                self.assertEqual(writes, ["contents"], wf.name)
            elif wf.name == "release.yml":
                # Runs only on a v* tag: the two build calls (their publish job
                # is skipped for release) and the signing job, which stages the
                # draft release behind the protected release environment.
                self.assertIn('on:\n  push:\n    tags:\n      - "v*"\n', text)
                self.assertEqual(writes, ["contents"] * 3, wf.name)
                self.assertIn("    environment: release\n    permissions:\n      contents: write\n", text)
            elif wf.name == "upstream-check.yml":
                # The propose job opens the rebase pull request and issue; it never
                # runs for a pull request and checks out nothing.
                self.assertIn("if: github.event_name != 'pull_request' && needs.check.outputs.newer == 'true'", text)
                self.assertEqual(writes, ["pull-requests", "issues"], wf.name)
            else:
                self.assertEqual(writes, [], f"{wf.name} asks for write access")

    def test_no_privileged_triggers(self):
        for wf in self.files:
            text = wf.read_text(encoding="utf-8")
            self.assertNotIn("workflow_run", text, f"{wf.name} uses workflow_run")
            if wf.name != "delete-draft.yml":
                self.assertNotIn("pull_request_target", text, f"{wf.name} uses pull_request_target")

    def test_delete_draft_runs_no_pull_request_code(self):
        # The one pull_request_target workflow (R6.3): closed events only,
        # this repository's branches only, no checkout, no action at all, and
        # it deletes only drafts with the branch's exact name.
        text = (REPO / ".github/workflows/delete-draft.yml").read_text(encoding="utf-8")
        self.assertRegex(text, r"(?m)^  pull_request_target:\n    types: \[closed\]$")
        self.assertIn("if: github.event.pull_request.head.repo.full_name == github.repository", text)
        self.assertNotRegex(text, r"(?m)^\s*(-\s+)?uses:", "delete-draft.yml must use no action")
        self.assertNotIn("checkout", text.replace("checks out nothing", ""))
        self.assertIn("select(.draft and .name == env.RELEASE_NAME)", text)
        self.assertIn('RELEASE_NAME="Test build: $BRANCH"', text)

    def test_builds_trigger_on_every_code_folder(self):
        # A list of included paths misses every new top-level folder; builds
        # and security checks exclude documentation instead.
        for name in ("build-linux.yml", "build-windows.yml", "security.yml"):
            text = (REPO / ".github/workflows" / name).read_text(encoding="utf-8")
            block = text.split("  pull_request:\n", 1)[1].split("  workflow_dispatch:", 1)[0]
            self.assertIn("      - '**'\n", block, name)
            for line in re.findall(r"(?m)^      - (.+)$", block):
                ok = line in ("'**'", "docs/design/Branding.svg", "brand/sadim/**") or line.startswith("'!")
                self.assertTrue(ok, f"{name}: {line} narrows the trigger")

    def test_publish_stops_for_closed_pull_requests(self):
        text = (REPO / ".github/workflows/publish-draft.yml").read_text(encoding="utf-8")
        self.assertIn('pulls/$PR_NUMBER" --jq .state)" != "open"', text)

    def test_caches_are_scoped_to_their_branch(self):
        # Owner's decision, 2026-12-10 (R6.6): every cache key and restore-key
        # starts with the branch's hash, so no build falls back to a cache
        # another branch saved. The package handoff key is unique to its run.
        run_unique = (
            "steps.handoff.outputs.key",
            "steps.toolchains.outputs.cache-primary-key",
            "inputs.cache-key",
            # release.yml restores the builds' handoff keys and its own run's update test files.
            "needs.windows.outputs.cache-key",
            "needs.linux.outputs.cache-key",
            "${{ github.run_id }}",
        )
        for wf in self.files:
            text = wf.read_text(encoding="utf-8")
            for field, value in re.findall(r"(?m)^\s+(key|restore-keys):\s*(.+)$", text):
                if field == "key" and any(k in value for k in run_unique):
                    continue
                self.assertRegex(value, r"^[a-z0-9-]+-\$\{\{ env\.CACHE_SCOPE \}\}-", f"{wf.name}: {field}: {value}")
            if "CACHE_SCOPE" in text:
                self.assertIn("BRANCH: ${{ github.head_ref || github.ref_name }}", text, wf.name)
                self.assertIn("sha256sum | cut -c1-16", text, wf.name)

    def test_checkout_keeps_no_token(self):
        for wf in self.files:
            lines = wf.read_text(encoding="utf-8").splitlines()
            for i, line in enumerate(lines):
                if "actions/checkout@" in line:
                    block = "\n".join(lines[i : i + 6])
                    self.assertIn("persist-credentials: false", block, f"{wf.name}:{i + 1}")

    def test_jobs_have_timeouts(self):
        for wf in self.files:
            text = wf.read_text(encoding="utf-8")
            jobs = re.split(r"(?m)^  ([\w-]+):\n", text.split("\njobs:\n", 1)[1])[1:]
            for name, body in zip(jobs[::2], jobs[1::2]):
                if re.search(r"(?m)^    uses: ", body):
                    continue  # a reusable workflow call; the called job has its own
                self.assertRegex(body, r"(?m)^    timeout-minutes: \d+$", f"{wf.name}: job {name} has no timeout")

    def test_no_untrusted_expressions_in_scripts(self):
        # ${{ }} inside run: is pasted into the script before it runs, so
        # anything a pull request author controls must go through env: instead.
        risky = re.compile(r"\$\{\{[^}]*(github\.event\.|github\.head_ref|inputs\.)")
        for wf in self.files:
            in_run, indent = False, 0
            for n, line in enumerate(wf.read_text(encoding="utf-8").splitlines(), 1):
                stripped = line.lstrip()
                cur = len(line) - len(stripped)
                if in_run and stripped and cur <= indent:
                    in_run = False
                m = re.match(r"^(\s*)(?:-\s+)?run:\s*(.*)$", line)
                if m:
                    indent = len(m.group(1))
                    in_run = m.group(2).startswith(("|", ">"))
                    self.assertIsNone(risky.search(m.group(2)), f"{wf.name}:{n}")
                    continue
                if in_run:
                    self.assertIsNone(risky.search(line), f"{wf.name}:{n}: {line.strip()}")

    def test_builds_wait_for_the_build_label(self):
        # Builds were $67.89 of the repository's $68.77 on Blacksmith in the 30 days to 2026-12-11, nearly all from
        # pull request pushes (docs/ARCHITECTURE.md section 11): a pull request builds only while labelled "build",
        # and a pull request from a fork never builds (the repository is public since 2026-12-11).
        for name in ("build-linux.yml", "build-windows.yml"):
            text = (REPO / ".github/workflows" / name).read_text(encoding="utf-8")
            self.assertEqual(label_gate_problems(text), [], name)
            self.assertIn("  push:\n    branches: [main]\n", text, name)

    def test_a_missing_label_gate_is_caught(self):
        text = (REPO / ".github/workflows/build-linux.yml").read_text(encoding="utf-8")
        self.assertEqual(len(label_gate_problems(text.replace(BUILD_GATE, ""))), 1)
        self.assertEqual(len(label_gate_problems(text.replace(FORK_GATE, ""))), 1)
        self.assertEqual(len(label_gate_problems(text.replace("head.repo.full_name == github.repository)\n    #",
                                                              "head.repo.full_name != '')\n    #"))), 1)
        self.assertEqual(len(label_gate_problems(text.replace(", labeled]", "]"))), 1)
        self.assertEqual(len(label_gate_problems(text.replace("-idle-", "-"))), 1)

    def test_cheap_checks_run_without_the_label(self):
        # The branding art and Saqr Icons checks are their own small job, outside the gate.
        text = (REPO / ".github/workflows/build-windows.yml").read_text(encoding="utf-8")
        generated = text.split("\n  generated:\n", 1)[1].split("\n  build:\n", 1)[0]
        self.assertIn("runs-on: blacksmith-4vcpu-ubuntu-2404", generated)
        self.assertNotIn("if:", generated)
        for step in ("- name: Branding art", "- name: Saqr Icons"):
            self.assertIn(step, generated)
        self.assertIn("    needs: generated\n", text)

    def test_publish_skips_forks(self):
        for name in ("build-linux.yml", "build-windows.yml"):
            text = (REPO / ".github/workflows" / name).read_text(encoding="utf-8")
            self.assertIn("github.event.pull_request.head.repo.full_name == github.repository", text, name)


if __name__ == "__main__":
    unittest.main()
