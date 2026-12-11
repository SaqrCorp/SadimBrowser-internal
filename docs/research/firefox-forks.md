# Firefox forks: how they are built and what they look like

Date: 2026-12-10. Research for Sadim, a planned Firefox ESR 153.9.0 fork built in GitHub Actions.

This file extends `docs/RESEARCH.md` sections 3.2 and 3.3. It does not repeat their table (base, patch tool,
lag, people) or the Tor and LWN quotes. Claims carry a source number from the list at the end. Every source was
opened on 2026-12-10. Anything not confirmed in a source is marked UNVERIFIED.

## Method

- Engineering: read each fork's repository files, CI workflows, docs and release notes through raw file URLs and the
  GitHub, Codeberg and GitLab APIs. Patch counts come from repository trees and the GitLab compare API.
- UI: downloaded the official Linux x86_64 builds into `/tmp/codesmith/forks/`, unpacked without root, and ran each
  on an Xvfb display (`:81`, 1600x1000) with a fresh profile (`--profile <dir> --no-remote`), a window of 1366x820
  and `intl.locale.requested` set in `user.js`. Each browser was killed after capture.
- Builds tested: Zen 1.26b (Firefox 162.0), Floorp 12.21.5 (Firefox 162.0), LibreWolf 162.0-1, Mullvad Browser
  16.0.4 (Firefox 153.9.0esr) [14] [29] [41] [52].
- Not downloaded: Waterfox and Tor Browser (lower priority). Tor Browser shares its base with Mullvad Browser, so the
  Mullvad captures show most of that base.
- Arabic: Zen, LibreWolf and Mullvad ship `ar` in their built-in locale list (`res/multilocale.txt` in `omni.ja`).
  Floorp ships `en-US` only, so its Arabic run used Mozilla's Firefox 162.0 `ar.xpi` [59], which matches Floorp's
  Firefox 162.0 base.

## Summary table

| Fork | Rebase unit | Own changes (counted 2026-12-10) | Updater | Windows installer and signing | Shipped Mozilla's 2026-12-08 security release |
| --- | --- | --- | --- | --- | --- |
| Zen | `surfer.json` version bump, PR opened by a workflow | 287 `.patch` files plus 1,947 own files in `src/` | Firefox MAR updater, own key, manifests in a Git repository | Firefox's stub installer; signed in a separate repository, signer UNVERIFIED | 1.26b on 2026-12-10 |
| Floorp | Floorp-Runtime, a full Firefox tree synced daily | 30 runtime patches plus 33 `omni.ja` patches; features in TypeScript | Firefox MAR updater, own host; MAR signing not found | Tauri stub installer signed through SignPath | 12.21.5 on 2026-12-09 |
| LibreWolf | Mozilla's signed source tarball plus `patches.txt` | 61 patches; settings in `librewolf.cfg` | None on Linux; MAR updater on macOS; WinUpdater on Windows | Own NSIS script; signed by OSSign | 162.0-1 on 2026-12-07 (UTC 20:24) |
| Waterfox | Full Mozilla tree in one repository | Not countable (one merged tree) | Firefox MAR updater, own keys, own update server | Signed with jsign and Azure | No release between 2026-12-06 and 2026-12-10 |
| Tor Browser | One Git branch per ESR point release | About 125 shared and 93 Tor commits | Firefox MAR updater, own keys, `aus1.torproject.org` | Own NSIS script; Authenticode on a separate signing machine | 16.0.4 on 2026-12-08 |
| Mullvad Browser | Same as Tor, one branch per ESR point release | About 125 shared and 27 Mullvad commits | Firefox MAR updater, own keys, `cdn.mullvad.net` | Same NSIS script and signing flow as Tor | 16.0.4 on 2026-12-08 |

## Zen Browser

### Engineering

**Base and rebase.** Zen follows Firefox release, not ESR. `surfer.json` pins `"version": "162.0"` and a candidate
version and build number [1]. A scheduled workflow runs every Tuesday at 04:59 UTC, checks Mozilla's release
candidate and calls the sync workflow [5]. The sync workflow runs `npm run sync` (`scripts/update_ff.py`, which calls
`surfer update` and records the latest `firefox-l10n` commit), imports external patches, runs `npm run import` to
check that every patch applies, opens a tracking issue "Sync upstream Firefox to version ..." and opens a pull request
on branch `chore/upstream-sync`. The PR body says either that all patches applied or that some did not [3] [4].
A person reviews and merges [3].

**Patch set.** The `dev` tree holds 287 `.patch` files: 123 in `browser/`, 41 in `toolkit/`, 32 in `layout/`, 21 in
`dom/`, 16 in `widget/` and 8 under `src/external-patches/`. The other 1,947 files in `src/` are Zen's own code,
1,489 of them in `src/zen/` (workspaces, split view, compact mode, glance, mods, welcome and more) [12]. Preferences are not
patches: they live in YAML files under `prefs/` (`firefox/`, `zen/`, `privatefox/`, `fastfox/`), compiled by a
Rust tool `ffprefs` (`npm run ffprefs`) [2] [11]. The prefs README says some came from Betterfox [11].

**Build and CI.** Build times and runners are in `docs/RESEARCH.md` section 3.5. Added here: the Windows job runs on
`blacksmith-16vcpu-ubuntu-2404` for release x86_64 and on `blacksmith-8vcpu-ubuntu-2404` otherwise, cross-compiling
with Visual Studio files and Wine under `~/win-cross` [9] [10]. PGO profiles are cached and reused per Firefox version
and branch [6]. Release builds set `MOZILLA_OFFICIAL=1`, thin cross-language LTO and `--disable-crashreporter` [8].

**Packaging.** Windows: `zen.installer.exe` and `zen.installer-arm64.exe`, produced by Firefox's packaging with
`MOZ_STUB_INSTALLER=1` set when cross-compiling [9] [10]. Signed Windows files come back from a separate repository,
`zen-browser/windows-binaries`, described as "used for the signing process" [6] [13]. Who signs and with what
certificate: UNVERIFIED. Linux: a `.tar.xz`, an AppImage built with `appimagetool` and a `uruntime` runtime, with
`gh-releases-zsync` update information so AppImage tools can fetch deltas [6], and a Flatpak (a `prepare-flatpak`
job [6]; Flathub lists `app.zen_browser.zen` at 1.25.1b on 2026-12-10 [58]).

**Updater.** Zen uses Firefox's MAR updater with its own key. `scripts/mar_sign.sh` generates a 4096-bit RSA key
and a self-signed certificate with no expiry, then copies the DER certificate over `release_primary.der`,
`release_secondary.der`, `dep1.der`, `dep2.der` and `xpcshellCertificate.der` in
`toolkit/mozapps/update/updater/` [7]. The deploy job runs `signmar` with the key from GitHub secrets
(`ZEN_SIGNING_PRIVATE_KEY_PEM_BASE64`, `ZEN_MAR_SIGNING_PASSWORD`) inside a protected environment
(`Deploy-Release`), verifies the MARs, then commits the update manifests to a separate repository,
`zen-browser/updates-server` [6]. The commit message says: "To stop this build being offered, revert this commit,
which puts the previous manifests back" [6]. The update host is `updates.zen-browser.app` [1].

**Defaults.** Build flags clear `MOZ_TELEMETRY_REPORTING`, `MOZ_DATA_REPORTING` and `MOZ_SERVICES_HEALTHREPORT` [8].
`privatefox/privacy.yaml` turns off telemetry, Normandy, studies and crash report submission, and
`privatefox/disablemozilla.yaml` locks off Mozilla VPN promotion and "More from Mozilla" [11]. The mozconfig also
clears `MOZ_REQUIRE_SIGNING` with the comment "Allow loading unsigned extensions" [8]. Sadim must not copy that line
(see the last section). A Safe Browsing key is read from a file when present (already in `docs/RESEARCH.md` 3.4).

**Shortcuts.** Zen documents its shortcuts and lets users rebind them in Settings; a red outline and a "Conflict
with another shortcut" warning show when a binding is taken [15]. Examples: Alt+Ctrl+C compact mode, Alt+Ctrl+Q and
Alt+Ctrl+E previous and next workspace, Alt+Ctrl+V vertical split, Ctrl+K search, Alt+Shift+Ctrl+C copy URL as
Markdown, Shift+Ctrl+X switch text direction, Shift+Ctrl+J Browser Console [15].

### UI and UX

[Zen onboarding, step 3 of 8, English](../GALLERY.md) (`docs/research/img/zen-onboarding-en-2026-12-10.png`)

- **First run.** A full-window welcome over a slowly moving green gradient: "Welcome to a calmer internet" in a heavy
  sans-serif with one arrow button. The gradient moved between two captures six seconds apart. Then eight steps on a
  white card: import ("NO, start fresh." preselected), space colours, search engine (Google, Bing, DuckDuckGo),
  ad blocking (installs uBlock Origin, "YES" preselected), pinned apps (with "Skip for now"), default browser
  ("NO, still exploring my options." preselected) and "All set? Let's get rolling!". Each step has Back, one
  decision and one blue Next button. The welcome stayed at 1200x720 when the window was resized; it did not follow
  the new size.
- After the welcome it opens `zen-browser.app` pages in a folder named "zen basics".

[Zen new tab, English](../GALLERY.md) (`docs/research/img/zen-newtab-en-2026-12-10.png`)

- **New tab.** Ctrl+T does not open a page. It opens a floating search box over the current page with four
  suggestions (Wikipedia, YouTube, Reddit, Add-ons for Firefox). Escape closes it and no tab is left behind.
- **Sidebar.** Tabs are vertical in a 186 px left column on a flat light grey (#E9E9E9). Back, forward and reload
  sit at the top of the column, then the address, the space name, a folder, "New Tab" and the tabs. There is no top
  toolbar; the page starts 8 px from the window edge with rounded corners. Rows are about 40 px tall.

[Zen new tab, Arabic](../GALLERY.md) (`docs/research/img/zen-newtab-ar-2026-12-10.png`)

- **Arabic.** The sidebar moves to the right and the search box mirrors. Some Zen strings stay English: "Space",
  "Welcome!" and, in settings, "Zen Settings". Firefox's own Arabic calls a tab «لسان» ("لسان جديد"). On first start
  Firefox Translations offered English to Arabic for the welcome page.

[Zen settings home, Arabic](../GALLERY.md) (`docs/research/img/zen-settings-ar-2026-12-10.png`)

- **Settings.** Firefox 162's card layout with Zen's entries added at the top ("Zen Settings", "Zen Mods"). The
  default-browser card still shows Firefox's fox illustration. In Arabic the navigation moves right and the search
  field and cards mirror. Firefox's Arabic sign-in strings read «لج» and «لست والجًا».

## Floorp

### Engineering

**Base and rebase.** Floorp is two repositories. Floorp-Runtime is a full Firefox tree; its README says that a
"pull-upstream" action overwrites every directory except `.git`, `.github`, `.gitmodules` and `noraneko/` with
Firefox source [22]. The pull workflow runs daily at 11:40 UTC, clones `mozilla-firefox/firefox`, compares
`browser/config/version.txt` and opens a PR titled with MAJOR, MINOR or PATCH [19]. `runtime-upstream.json` records
the upstream commit and tree (`162.0`, tracking `refs/heads/release`) and, for each Floorp patch, the SHA-256 of every
patched file [18]. The Floorp repository pins the runtime build in `floorp-runtime.lock.json` (ref `daily-1220`,
commit, tree, and a hash of each file it depends on) [16], and a weekly workflow checks for drift between the lock
and the tracking ref [26].

**Patch set.** 30 `.patch` files for the runtime under `.github/patches/floorp-runtime/` and 33 under
`tools/patches/`, which `package.yml` checks against `omni.ja` with `sync-omnijar-patches.py --verify` [17] [24].
Features (workspaces, panel sidebar, mouse gestures, split view, PWA, settings) are TypeScript in
`browser-features/`, built with Deno [17]. Local builds: `deno install`, then `deno task feles-build dev`, which
launches a browser with hot reload; 40 GB of disk is required [28].

**Build and CI.** The runtime builds on `ubuntu-latest` with a 360-minute timeout, sccache and added swap
(`docs/RESEARCH.md` 3.5) [20]. Packaging is an artifact build on top of the prebuilt runtime
(`--enable-artifact-builds`) [24].

**Packaging.** Windows: a stub installer written with Tauri (`static/installers/stub-win64-installer`), built on
`windows-latest` and signed through SignPath (`signpath/github-action-submit-signing-request`, policy
`release-signing`) [23]; SignPath is listed as a sponsor [27]. A full `floorp-windows-x86_64.installer.exe` is also
published [25]. Linux: `.tar.xz`, a DEB published to a PPA over FTP [24] [25], and Flathub `one.ablaze.floorp` at
12.21.5 [58]. Publishing needs an approval environment (`Deploy-to-installer-release`) and rejects "unsigned,
validation, or inconsistent release bundles" [25].

**Updater.** Full MARs are made with Mozilla's `make_full_update.sh` [24]. The update URL is written into
`UpdateUtils.sys.mjs` by `sed`: `updates.floorp.app/browser/stable/<platform>/` for release and the GitHub `beta`
release for beta [24]. `Floorp-Projects/Floorp-Updates` is described as the update distribution repository (in
Japanese) [24]. I found no `signmar` step in `package.yml` [24]. The runtime's Windows mozconfig sets
`--enable-unverified-updates` [21], and the shipped Linux build's `update-settings.ini` says
`ACCEPTED_MAR_CHANNEL_IDS=None` (read from the 12.21.5 tarball). Whether Floorp's updater checks MAR signatures at all:
UNVERIFIED, and the evidence points to no.

**Defaults.** The runtime clears `MOZ_TELEMETRY_REPORTING` and keeps the crash reporter with an empty
`--with-crashreporter-url` [21]. Floorp's privacy and policy files beyond this: UNVERIFIED.

**Shortcuts.** A "Keyboard Shortcuts" page in Floorp Hub lists actions (Go Back, Go Forward, ...) with "Not set"
and an Add button; custom shortcuts need a restart (seen in the 12.21.5 build).

### UI and UX

[Floorp onboarding, English](../GALLERY.md) (`docs/research/img/floorp-onboarding-en-2026-12-10.png`)

- **First run.** Three tabs open: "Welcome to Floorp", the Floorp blog and the privacy policy. The welcome page is
  split: a deep purple panel (#21113F) with a large white heading on one side, and on the other a step bar (Welcome,
  Language, Features, Floorp Hub, Preferences, Support, Finish) with a violet underline (#5309E8 on the accent
  chip). The Language step offers a display language list and "Use System Language". A notification bar says Lepton
  designs are "temporarily deprecated during the Nova UI transition".
- **Chrome density.** Tab strip, toolbar, bookmarks row and the notification bar take the top 162 px of 820, about a
  fifth of the window. A 40 px icon rail sits on the right: bookmarks, history, downloads, notes, translate, Floorp,
  add panel, then extensions, passwords and settings at the bottom.

[Floorp new tab, English](../GALLERY.md) (`docs/research/img/floorp-newtab-en-2026-12-10.png`)

- **New tab.** A full-bleed landscape photo, a clock card (19:28, Thu 12/10), the wordmark, a translucent search
  field and a tile row. The first tile is "Cubesoft (Sponsor)", pinned. Google is the default search.

[Floorp panel sidebar, English](../GALLERY.md) (`docs/research/img/floorp-sidebar-en-2026-12-10.png`)

- **Sidebar.** Clicking a rail icon opens a 400 px panel (bookmarks here) with float and close buttons; the new tab
  layout reflows and the tiles wrap.

[Floorp new tab, Arabic (Firefox 162.0 language pack)](../GALLERY.md) (`docs/research/img/floorp-newtab-ar-2026-12-10.png`)

- **Arabic.** Firefox's chrome turns Arabic and mirrors; the rail moves left. Floorp's own strings stay English
  ("Search or enter URL", "Add site", the Lepton notice), although the repository has an `i18n/ar-SA` folder [17].
  The likely cause is `ar` against `ar-SA` (UNVERIFIED). The clock's date renders as "1012/" instead of 10/12, and
  English sentences end with the full stop on the wrong side (".Lepton-based designs ... meantime"): English text in
  a right-to-left box without direction isolation.

[Floorp Hub settings, Arabic](../GALLERY.md) (`docs/research/img/floorp-settings-ar-2026-12-10.png`)

- **Settings.** Floorp Hub (`about:hub`) replaces the settings home: a purple navigation column (Home, Tab &
  Appearance, Panel Sidebar, Mouse Gestures, Workspaces, Backup (Alpha), Keyboard Shortcuts, Web Apps, Command
  Palette), "Welcome, Floorp User" with a waving hand, and illustrated cards. In Arabic the layout mirrors but every
  Hub string stays English, and the card chevrons still point right.

## LibreWolf

### Engineering

**Base and rebase.** LibreWolf follows Firefox release [30]. The Codeberg repositories are mirrors of
`librewolf.dev`, LibreWolf's own Forgejo [41]. The `Makefile` downloads Mozilla's source tarball (or a release
candidate from the `candidates/` directory), checks its `.asc` signature with `gpg --verify`, unpacks it, runs
`scripts/patch.sh`, and packs a LibreWolf source tarball with SHA-256 and SHA-512 sums and an optional GPG
signature [32]. `patch.sh` copies `mozconfig.new`, themes, icons, search config dumps, the MAR certificates,
`librewolf.cfg`, `policies.json` and `local-settings.js`, then applies each file listed in `assets/patches.txt` in
order with `patch -p1` [33].

**Patch set.** `assets/patches.txt` lists 61 patches, 13 of them under `ui-patches/` [31]. Names state their
purpose, for example `disable-data-reporting-at-compile-time.patch`, `remove-pingsender.patch`,
`remove-openai.patch`, `jit-permission.patch`, `webgl-permission.patch`, `updater.patch` [31]. Most behaviour is
not a patch: `librewolf.cfg` is 1,036 lines with 94 `lockPref`, 308 `defaultPref` and 25 `pref` calls, grouped
into Privacy, Networking, Fingerprinting, Security, Region, Behavior and Extensions sections and versioned
(`librewolf.cfg.version` 8.6) [36].

**Build and CI.** `bsys6` builds every target from Docker images (`Dockerfile.linux`, `.windows`, `.macos`) on a
self-hosted Forgejo runner named `epsilon` [38] [39]. Windows is cross-compiled from Linux (`WINSYSROOT` under
`$MOZBUILD/win-cross/vs`) [39]. PGO profile data is checked in per platform (`linux.profdata`, `windows.profdata`,
`macos.profdata`) [38]. Build times: UNVERIFIED.

**Packaging.** Windows: an NSIS `setup.exe` from LibreWolf's own `setup.nsi`, a portable zip, an MSIX for the
Microsoft Store and a Chocolatey package [30] [39]. The FAQ says Windows binaries are signed by OSSign, "a project
aiming to provide free code signatures for open source projects", shown as "OSSign (Scheibling Consulting AB)" in
the UAC prompt [40]; `sign_exe.sh` calls `ossign -t pecoff` [39]. Linux: tarball, `.deb` and `.rpm` repositories at
`repo.librewolf.net`, AppImage with `.zsync`, Flathub `io.gitlab.librewolf-community`, and Arch and Gentoo
packages [30] [58]. Releases are GPG-signed by "LibreWolf Maintainers <gpg@librewolf.net>" [40].

**Updater.** The FAQ says LibreWolf "does not have auto-update capabilities, and therefore it relies on package
managers or users to apply them" [40]. The macOS answer differs: "LibreWolf can automatically download and install
updates on macOS" [40]. The source shows how: `updater.patch` changes the update URL to
`https://update.librewolf.net/%BUILD_TARGET%/%CHANNEL%/update.xml` [35], `patch.sh` copies `marsigner.der` and
`marsigner2.der` over `release_primary.der` and `release_secondary.der` [33], `macos.mozconfig` adds
`--enable-updater` [39], `generate_mar.sh` signs the MAR with `signmar` from an NSS database holding the
`marsigner-2026` key, and `release.sh` fills an `update.xml` template and uploads it to an S3 update bucket [39].
The default mozconfig has `--disable-updater` [34] and the shipped `policies.json` sets `DisableAppUpdate: true` and
`AppUpdateURL: https://localhost` [37]. How the macOS build lifts that policy: UNVERIFIED. On Windows the installer
bundles LibreWolf WinUpdater, a separate program (`winupdater.sh`, `setup.sh`) [39].

**Defaults.** Compile time: `MOZ_TELEMETRY_REPORTING`, `MOZ_DATA_REPORTING`, `MOZ_SERVICES_HEALTHREPORT` and the
crash reporter are off; `--disable-default-browser-agent`, `--enable-hardening`,
`--enable-proxy-bypass-protection` [34]. The mozconfig also clears `MOZ_REQUIRE_SIGNING` [34]. `librewolf.cfg`:
`privacy.resistFingerprinting` on, letterboxing off but exposed, sanitize on shutdown, Safe Browsing off, search
suggestions off, telemetry locked off [36]. `policies.json`: `DisableTelemetry`, `DisableFirefoxStudies`,
`DisableRemoteImprovements`, `NoDefaultBookmarks`, `SkipTermsOfUse`, `HttpsOnlyMode`, uBlock Origin force-installed,
language packs blocked through `ExtensionSettings`, and `AIControls` blocking `SidebarChatbot`, `SmartWindow`,
`SmartTabGroups`, `LinkPreviewKeyPoints`, `PDFAltText`, `SpeechRecognition` and `CustomWidgets` while leaving
`Translations` available [37]. The FAQ lists the connections it keeps (CRLite, tracking protection lists, Remote
Settings for the GPU blocklist, add-on updates, a WebSocket to Mozilla's push server) [40].

**Release speed.** "Updates usually come within three days from each upstream stable release, at times even the
same day" [40]. 162.0-1 was published 2026-12-07 at 20:24 UTC [41], before Mozilla's release day of 2026-12-08
(`docs/RESEARCH.md` 3.1).

### UI and UX

[LibreWolf new tab, English](../GALLERY.md) (`docs/research/img/librewolf-newtab-en-2026-12-10.png`)

- **First run.** No onboarding. The first window is the new tab: a pale lavender page (#F7F6FB), the logo and
  wordmark, one white rounded "Search the web" field with the DuckDuckGo icon, and a violet edit button (#764EDD)
  in the corner. The address bar placeholder later reads "Search with DuckDuckGo No-AI". The toolbar shows the
  uBlock Origin shield. With resist fingerprinting on, the first window opened at 1600x912 (a rounded size).

[LibreWolf bookmarks sidebar, English](../GALLERY.md) (`docs/research/img/librewolf-sidebar-en-2026-12-10.png`)

- **Sidebar.** Firefox's sidebar (Ctrl+B). When the sidebar narrows the page, the wordmark is dropped and only the
  logo stays.

[LibreWolf new tab with vertical tabs, Arabic](../GALLERY.md) (`docs/research/img/librewolf-newtab-ar-2026-12-10.png`)

- **Arabic, with vertical tabs on.** Firefox's vertical tabs move to the right and the toolbar mirrors. The logo
  lockup mirrors too (wordmark left of the icon). A prompt appears over the new tab: changing the language setting
  to English makes you harder to identify; request English pages? (Firefox's resist fingerprinting prompt; the FAQ
  says LibreWolf makes users "appear to websites as a en-US user" [40]).

[LibreWolf settings home, English](../GALLERY.md) (`docs/research/img/librewolf-settings-en-2026-12-10.png`)

- **Settings.** Firefox 162's card layout with a violet selected row and focus ring. The Account card says "Account
  settings are unavailable" and offers an "Enable Firefox Sync" checkbox that "Requires restart": sync is off until
  the user turns it on.

## Waterfox

No screenshots (not downloaded). Engineering only.

- **Base and tree.** One repository holds the whole Mozilla tree plus a `waterfox/` directory (`browser`, `build`)
  and builds with the usual `./mach` commands [53] [54]. The ESR base and the move to ESR 153 are in
  `docs/RESEARCH.md` 3.2.
- **CI.** Workflows `build.yml`, `sign.yml`, `publish.yml`, `pipeline.yml` run on Namespace runners
  (`namespace-profile-linux-md`, `namespace-profile-windows-md`) with 120-minute timeouts [56]. Release builds use a
  bootstrapped clang 23 and LTO [54]. Build times: UNVERIFIED.
- **Updater.** Waterfox ships its own MAR certificates, `release_primary.der` and `release_secondary.der`, in
  `waterfox/browser/branding/mar-signing/`. Its README says: "Either corresponding private key can sign an update",
  and "Before switching signing keys, distribute the new public certificate in a browser update signed with a key
  that installed browsers already trust" [55]. Update XML must carry the signed file's size, because signing makes the
  file larger [55]. Developer builds accept unsigned updates from `http://127.0.0.1:8000/update.xml`
  (`--enable-unverified-updates` only in that branch of the config) [54] [55]. The signing job takes an Azure MAR
  key id and the publish job talks to an update server through `AUS_BASE_URL` and `AUS_ADMIN_TOKEN` secrets [56].
  The server software and host name: UNVERIFIED.
- **Windows signing.** `sign.yml` sets up jsign and requests a token for `https://codesigning.azure.net`, which is
  Azure Artifact Signing [56].
- **Defaults.** Crash reporter off, update agent off, `MOZ_TELEMETRY_REPORTING` cleared, and `MOZ_REQUIRE_SIGNING`
  cleared [54].
- **Linux.** Flathub `net.waterfox.waterfox` at 6.7.10 [58].
- **Security releases.** 6.7.5, 6.7.6 and 6.7.7 notes link Mozilla advisories 2026-100, 2026-108 and 2026-120;
  6.7.8, 6.7.9 and 6.7.10 cite none, and no release came between 2026-12-06 and 2026-12-10, after ESR 153.9.0
  shipped on 2026-12-08 [57].

## Tor Browser

No screenshots. Mullvad Browser below shares its base.

- **Rebase unit.** Tor keeps one Git branch per Firefox ESR point release. For ESR 153 the `tor-browser` repository
  has `tor-browser-153.0a1-16.0-1` and `-2` (work started on Nightly), then `tor-browser-153.0esr-16.0-1` and one
  branch for each point release up to `tor-browser-153.9.0esr-16.0-1` [48]. The whole commit stack is rebased onto
  each Mozilla tag, then built.
- **Patch set.** The GitLab compare API listed 295 commits on `tor-browser-153.9.0esr-16.0-1` that are not in
  `FIREFOX_153_9_0esr_BUILD1`: 125 prefixed `BB` (Base Browser, shared with Mullvad), 93 `TB` (Tor only), 53 Mozilla
  bug commits (backports and uplifts) and 24 others such as "Add CI for Base Browser", "Firefox preference
  overrides." and "Tor Browser strings" [48]. The API flagged its file list as timed out, so treat the count as
  approximate. Each commit names its issue number, and `fixup!` commits appear on the branch [48] [49].
- **Build system.** `tor-browser-build` is "Framework for building Tor Browser reproducibly" [42]. It uses rbm, a
  Perl tool configured in YAML templates that builds in containers or chroots, checks GPG signatures on Git tags and
  can build remotely [43] [50]. The Firefox project config lists the people allowed to sign tags (`gpg_keyring`,
  `tag_gpg_id: 1`) and builds in a container [44]. Every toolchain is a project built from source in the same
  framework (clang, gcc, rust, mingw-w64-clang, nasm, node, nsis, osslsigncode, rcodesign, yubihsm-shell and
  more) [42]. Build times: UNVERIFIED.
- **Versions in config.** Stable (`maint-16.0`): `firefox_platform_version: '153.9.0'`, `browser_rebase: 1`,
  `browser_build: 2` [44]. Alpha (`main`): `browser_series: '17.0'`, `firefox_platform_version: '158.0a1'`,
  `upstream_firefox_commit: FIREFOX_NIGHTLY_158_END` [44], matching the move of the alpha off ESR quoted in
  `docs/RESEARCH.md` 3.3.
- **Updater.** `updater_url: 'https://aus1.torproject.org/torbrowser/update_3/'`, MAR channel ids
  `torbrowser-torproject-<channel>`; `marsigner.der` is swapped in only for test builds with an
  `override_updater_url` [44]. Update responses are generated by a tool in the repository
  (`tools/update-responses`) [45].
- **Signing.** Scripts in `tools/signing/` sign Tor Browser, Mullvad Browser and Tor VPN. They sync builds to a
  separate Linux signing machine, sign MARs there with `signmar` after prompting for the NSS password, sign Windows
  files with Authenticode (`linux-signer-authenticode-signing`), sign macOS with `rcodesign`, and make GPG
  signatures [45]. Use of a YubiHSM for any of these keys: UNVERIFIED (the `yubihsm-shell` project exists [42]).
- **Windows installer.** Own NSIS scripts: `browser-install.nsi`, `browser-portable.nsi`, `postupdate.nsi`, with
  icons for Tor and Mullvad channels [46].
- **Release speed.** 16.0.4 on 2026-12-08: "Rebase stable onto 153.9.0esr" and "Backport Security Fixes from
  Firefox 162", the same day Mozilla shipped [47].

## Mullvad Browser

### Engineering

- **Shared base.** Built by the same `tor-browser-build` with a `mullvadbrowser` project override
  (`gitlab.torproject.org/tpo/applications/mullvad-browser`) [44]. The branch
  `mullvad-browser-153.9.0esr-16.0-1` carries about 213 commits over `FIREFOX_153_9_0esr_BUILD1`: the same 125 `BB`
  commits, 27 `MB` commits plus a fixup, and the 53 Mozilla bug commits [49].
- **Updater.** `updater_url: 'https://cdn.mullvad.net/browser/update_responses/update_1/'`, channel prefix
  `mullvadbrowser-mullvad` [44]. The shipped build's `update-settings.ini` accepts
  `mullvadbrowser-mullvad-release` (read from the 16.0.4 tarball). "Updates are verified using the open source NSS
  library, instead of relying on OS crypto" [51]. MARs and installers are signed on Tor's signing machine
  (`*.mullvadbrowser` scripts) and published to GitHub (`publish-github.mullvadbrowser`) [45]; GitHub lists 16.0.4
  with a `.asc` per file [52]. Flathub has `net.mullvad.MullvadBrowser` 16.0.4, not marked verified [58].
- **Defaults** [51]. Private browsing always on; `privacy.resistFingerprinting` and letterboxing on (window content
  rounded to multiples of 200x100 px); security levels Standard, Safer, Safest backed by NoScript; New identity
  button; DuckDuckGo with no suggestions; telemetry and crash reporting off at compile time and `pingsender`
  removed; Mullvad DoH with no fallback; no password manager; no Safe Browsing; HTTPS-Only in all windows;
  uBlock Origin with two extra lists; compile options include `--disable-system-policies` ("give users complete
  control of their browser"), `--disable-eme`, `--enable-bundled-fonts`, `--disable-default-browser-agent`. New
  Firefox features are audited before they are enabled ("No un-audited features").
- **Languages.** The hard-facts page lists "No multilanguage support" as a difference from Tor Browser [51], yet the
  16.0.4 build lists 22 locales including `ar` in `multilocale.txt` and showed an Arabic interface when `ar` was
  requested. The page is dated 2026-01-13 and may be out of date.

### UI and UX

[Mullvad Browser new tab, English](../GALLERY.md) (`docs/research/img/mullvad-newtab-en-2026-12-10.png`)

- **First run and new tab.** No onboarding steps. The new tab is a blue vertical gradient (#205B9B to #143860), the
  logo and "MULLVAD BROWSER" wordmark, one line "Developed in collaboration between the Tor Project and Mullvad VPN"
  with yellow links, and a darker footer band (#1C2733) with two lines. No search field on the page; the address
  bar is the only input. The first window opened at 1400x885, a rounded size.

[Mullvad Browser new tab and bookmarks sidebar, Arabic](../GALLERY.md) (`docs/research/img/mullvad-newtab-sidebar-ar-2026-12-10.png`)

- **Arabic and sidebar.** Chrome and sidebar mirror; the sidebar opens on the right. One footer line stays English
  with its question mark and full stop on the wrong side ("Curious to learn more about the browser?"). The bookmarks
  search placeholder reads «علامات البحث», a literal phrase that reads as "search marks" rather than "search
  bookmarks" (Firefox's Arabic string).

[Mullvad Browser settings home, English](../GALLERY.md) (`docs/research/img/mullvad-settings-en-2026-12-10.png`)

- **Settings.** ESR 153 already has the new card layout, with a dismissible notice "Same settings, new look!".
  The home is "Profiles" with the default-browser card and import. In "Privacy and security" the checkbox "Clear
  cookies and site data every time you close Mullvad Browser" is checked and greyed: a locked default shown, not
  hidden.

## What Sadim takes, adapts and leaves out

### Rebase procedure

Take Tor's unit and LibreWolf's inputs, and Zen's automation.

- **One branch per ESR point release**, as Tor does [48]: `sadim-153.9.0esr-1`, then `sadim-153.10.0esr-1`. The
  branch holds Mozilla's tag plus Sadim's patches applied in order. A failed apply blocks only that branch.
- **Start from Mozilla's signed source tarball** and verify the `.asc`, as LibreWolf's `Makefile` does [32]. Record
  the tarball's SHA-256 next to the version, as Floorp's lock file records hashes [16] [18].
- **A scheduled workflow opens the rebase PR**, as Zen's does [3] [5]: check `whattrainisitnow.com` or the archive
  for a new ESR, bump `version.txt`, apply every patch, open a tracking issue and a PR that states which patches
  failed. A person merges. Security point releases skip feature review.
- Draft of the script the workflow runs (`scripts/rebase.sh`, proposed, not written):

```sh
# rebase.sh <esr-version>   e.g. 153.10.0
set -eu
v="$1"
base="https://archive.mozilla.org/pub/firefox/releases/${v}esr/source"
curl -fLO "$base/firefox-${v}esr.source.tar.xz"
curl -fLO "$base/firefox-${v}esr.source.tar.xz.asc"
gpg --verify "firefox-${v}esr.source.tar.xz.asc" "firefox-${v}esr.source.tar.xz"
tar -xf "firefox-${v}esr.source.tar.xz"
cd "firefox-${v}"
failed=""
while read -r p; do
  [ -z "$p" ] && continue
  patch -p1 --dry-run -i "../patches/$p" >/dev/null && patch -p1 -i "../patches/$p" || failed="$failed $p"
done < ../patches/series
cp -r ../branding/sadim browser/branding/sadim
echo "failed:${failed:- none}"
[ -z "$failed" ]
```

- **The ESR 175 move** (2027-06-29 to 2027-09-21, `AGENTS.md` section 7) follows Tor's pattern: start a
  `sadim-175.0a1` branch on Nightly or Beta months early, as Tor did with `153.0a1-16.0-1` and `-2` [48].

### Patch-set discipline

- **Prefer, in order: a pref, a policy, a built-in add-on, then a patch.** LibreWolf keeps 61 patches by putting
  most behaviour in 1,036 lines of `librewolf.cfg` [31] [36]. Zen's 287 patches and 1,947 own files show where
  feature work in the tree leads [12].
- **One patch per change, named for what it does**, as LibreWolf names its files [31], listed in
  `patches/series`, with a line in `patches/README.md` (already a Sadim rule).
- **Prefix by layer**, as Tor uses `BB` and `TB` [48]: `SB` for branding and Mozilla services, `SP` for privacy,
  `SW` for the Wasl panel's hooks. The prefix shows what can be dropped first.
- **Record the patched files' hashes** per Mozilla version, as `runtime-upstream.json` does [18], so a rebase shows
  which patches touch files Mozilla changed.
- **Leave out** Floorp's runtime-plus-artifact split [22] [24] (two repositories and two pipelines for a small
  team) and Zen's YAML-to-prefs compiler [2] (a plain `.cfg` is enough).

### Updater

- **Take:** Firefox's MAR updater with Sadim's own keys, as Zen, LibreWolf (macOS), Waterfox, Tor and Mullvad do
  [7] [33] [55] [44]. Replace `release_primary.der` and `release_secondary.der` with two different Sadim
  certificates, as Waterfox does [55], not one copied five times as Zen's script does [7]. Keep the second key
  offline for rotation, and follow Waterfox's rule: ship a new certificate inside an update signed with a key
  installs already trust [55].
- **Take:** manifests as files in their own repository, published by commit, rolled back by revert, as Zen does
  [6]. Serve them from Cloudflare R2 while the repository is private (`docs/RESEARCH.md` section 4).
- **Take:** sign MARs in a job behind a protected GitHub environment with a required reviewer, as Zen's
  `Deploy-Release` [6] and Floorp's `Deploy-to-installer-release` [25] do. Later, move signing off CI to a separate
  machine, as Tor does [45]. Verify every MAR with `signmar -v` before publishing [6] [39].
- **Leave out:** `--enable-unverified-updates` in any shipped build (Floorp-Runtime [21]; Waterfox only in
  development [54]), and LibreWolf's "no updater on Linux and Windows" [40]: Sadim users on Windows need updates
  without a package manager.

### Locked defaults

- **Take:** compile-time removal of telemetry, as LibreWolf [34], Zen [8] and Mullvad [51] do
  (`MOZ_TELEMETRY_REPORTING=`, `MOZ_DATA_REPORTING=`, crash reporter off, `pingsender` removed).
- **Take:** a `policies.json` modelled on LibreWolf's [37]: `DisableTelemetry`, `DisableFirefoxStudies`,
  `DisableRemoteImprovements`, `SkipTermsOfUse`, `NoDefaultBookmarks`, and `AIControls` blocking `SidebarChatbot`
  and `SmartWindow` so Wasl is the one assistant (matches `AGENTS.md`).
- **Take:** an autoconfig file with `lockPref` for the few prefs that must never change (telemetry,
  `xpinstall.signatures.required` true), versioned like `librewolf.cfg.version` [36].
- **Take:** Mullvad's way of showing a locked setting: checked and greyed in Settings, not hidden.
- **Leave out:** clearing `MOZ_REQUIRE_SIGNING` (Zen [8], LibreWolf [34], Waterfox [54]). Sadim keeps add-on
  signing on.
- **Leave out:** resist fingerprinting by default. It reports UTC, forces a light theme, rounds the window and
  asks Arabic users to request English pages [40] [51] (seen in the LibreWolf Arabic capture). Offer a stricter
  mode instead, later.

### Packaging

- **Windows:** start with Firefox's own NSIS installer from `./mach package`, as Zen does [9] [10]; a custom NSIS
  script (LibreWolf [39], Tor [46]) or a Tauri stub (Floorp [23]) is more to maintain. Signing options to add to
  `docs/RESEARCH.md` section 4: OSSign, used by LibreWolf [40], and Azure Artifact Signing through jsign, used by
  Waterfox [56]. OSSign's terms: UNVERIFIED.
- **Linux, later:** tarball first; AppImage with zsync update information is one job in Zen's workflow [6].

### UI ideas, in Saqr Tech's style

Gold (#DAA842) marks one thing at a time on ink (#14171D), warm white (#FFFFFF) and slate (#535B68)
(`SAQR_AGENT_INSTRUCTIONS.md` 2.1). None of the looks below is copied; each idea is restated in that palette.

- **Onboarding: one decision per step with honest preselections** (Zen preselects "start fresh" and "not default"
  and offers Back on every step). Sadim: four steps at most (language, import, search with Nour, Wasl on or off),
  ink primary button, a gold progress mark, no animated background. Zen's moving gradient and noise texture are left
  out (motion with no meaning; `docs/DESIGN.md`).
- **New tab: one field and nothing else**, as LibreWolf and Mullvad show. Leave out Floorp's photo backgrounds,
  clock and sponsored tile. Sadim: warm white or ink, the Sadim mark, one search field with a gold focus ring.
- **Ctrl+T as a floating search** (Zen) is worth a prototype; it removes an empty tab. Keep the standard new tab
  page reachable for people who expect it.
- **Vertical tabs:** Zen's 186 px column with no top bar gives the page the most room; Firefox 162 and ESR 153
  already have vertical tabs. Sadim: Firefox's vertical tabs on by default with Wasl in the same sidebar, not a
  rebuilt tab strip.
- **Chrome height:** Floorp uses a fifth of the window for chrome and notices; Mullvad about a tenth. Sadim keeps
  one toolbar row and no default bookmarks row.
- **Settings:** keep Firefox's card layout (ESR 153 has it, seen in Mullvad) and add one Sadim section, as Zen does,
  instead of a second settings app like Floorp Hub.
- **Shortcuts:** publish the full list in both languages, as Zen does [15], and warn on conflicts. Pick the Wasl
  attach shortcut against that list (Ctrl+Shift+J is the Browser Console [15]).
- **Gold near blue:** Mullvad pairs a yellow accent with saturated blue. Sadim keeps gold on ink or warm white only,
  so the two do not read alike.

### Arabic and right-to-left: rules from what broke

- Every string Sadim adds ships in Arabic in the same release. Zen ("Space", "Zen Settings") and Floorp (all of Hub,
  the onboarding and the new tab) left their own strings in English while Firefox's were Arabic.
- Map locale codes exactly (`ar`, not only `ar-SA`); Floorp's Arabic folder did not load for `ar` (cause UNVERIFIED).
- Isolate direction for every mixed run: Floorp's date showed "1012/" and English sentences lost their full stops to
  the wrong side; Mullvad's footer line did the same.
- Mirror direction icons (Floorp's card chevrons did not); do not mirror the logo lockup (LibreWolf's did).
- Review Firefox's Arabic strings that users see often and override where `docs/DESIGN.md` differs: «لسان» for tab,
  «لج» and «لست والجًا» for sign in, «علامات البحث» for search bookmarks.

## Image files

All in `docs/research/img/`, 1366x820 except the Zen onboarding capture (1200x720, the welcome did not resize).

1. `zen-onboarding-en-2026-12-10.png`
2. `zen-newtab-en-2026-12-10.png`
3. `zen-newtab-ar-2026-12-10.png`
4. `zen-settings-ar-2026-12-10.png`
5. `floorp-onboarding-en-2026-12-10.png`
6. `floorp-newtab-en-2026-12-10.png`
7. `floorp-newtab-ar-2026-12-10.png`
8. `floorp-sidebar-en-2026-12-10.png`
9. `floorp-settings-ar-2026-12-10.png`
10. `librewolf-newtab-en-2026-12-10.png`
11. `librewolf-newtab-ar-2026-12-10.png`
12. `librewolf-sidebar-en-2026-12-10.png`
13. `librewolf-settings-en-2026-12-10.png`
14. `mullvad-newtab-en-2026-12-10.png`
15. `mullvad-newtab-sidebar-ar-2026-12-10.png`
16. `mullvad-settings-en-2026-12-10.png`

## Sources

All opened on 2026-12-10.

Zen Browser

1. https://raw.githubusercontent.com/zen-browser/desktop/dev/surfer.json
2. https://raw.githubusercontent.com/zen-browser/desktop/dev/package.json
3. https://raw.githubusercontent.com/zen-browser/desktop/dev/.github/workflows/sync-upstream.yml
4. https://raw.githubusercontent.com/zen-browser/desktop/dev/scripts/update_ff.py
5. https://raw.githubusercontent.com/zen-browser/desktop/dev/.github/workflows/check-candidate-release.yml
6. https://raw.githubusercontent.com/zen-browser/desktop/dev/.github/workflows/build.yml
7. https://raw.githubusercontent.com/zen-browser/desktop/dev/scripts/mar_sign.sh
8. https://raw.githubusercontent.com/zen-browser/desktop/dev/configs/common/mozconfig
9. https://raw.githubusercontent.com/zen-browser/desktop/dev/configs/windows/mozconfig
10. https://raw.githubusercontent.com/zen-browser/desktop/dev/.github/workflows/windows-release-build.yml
11. https://raw.githubusercontent.com/zen-browser/desktop/dev/prefs/README.md ,
    https://raw.githubusercontent.com/zen-browser/desktop/dev/prefs/privatefox/privacy.yaml ,
    https://raw.githubusercontent.com/zen-browser/desktop/dev/prefs/privatefox/disablemozilla.yaml ,
    https://raw.githubusercontent.com/zen-browser/desktop/dev/prefs/zen/welcome.yaml
12. https://api.github.com/repos/zen-browser/desktop/git/trees/dev?recursive=1
13. https://raw.githubusercontent.com/zen-browser/windows-binaries/main/README.md
14. https://api.github.com/repos/zen-browser/desktop/releases?per_page=3
15. https://docs.zen-browser.app/user-manual/shortcuts

Floorp

16. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/floorp-runtime.lock.json
17. https://api.github.com/repos/Floorp-Projects/Floorp/git/trees/main?recursive=1
18. https://raw.githubusercontent.com/Floorp-Projects/Floorp-Runtime/nora-0.2.0/.github/runtime-upstream.json
19. https://raw.githubusercontent.com/Floorp-Projects/Floorp-Runtime/nora-0.2.0/.github/workflows/misc-pull-upstream.yml
20. https://raw.githubusercontent.com/Floorp-Projects/Floorp-Runtime/nora-0.2.0/.github/workflows/common-build.yml
21. https://raw.githubusercontent.com/Floorp-Projects/Floorp-Runtime/nora-0.2.0/.github/workflows/mozconfigs/windows-x86_64.mozconfig
22. https://raw.githubusercontent.com/Floorp-Projects/Floorp-Runtime/nora-0.2.0/README.md
23. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/.github/workflows/build_installers.yml
24. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/.github/workflows/package.yml ,
    https://api.github.com/repos/Floorp-Projects/Floorp-Updates
25. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/.github/workflows/publish_release.yml ,
    https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/.github/workflows/package_and_publish_release.yml
26. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/.github/workflows/firefox_runtime_candidate.yml
27. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/README.md
28. https://docs.floorp.app/docs/building/linux/
29. https://api.github.com/repos/Floorp-Projects/Floorp/releases?per_page=3

LibreWolf

30. https://codeberg.org/librewolf/source/raw/branch/main/README.md
31. https://codeberg.org/librewolf/source/raw/branch/main/assets/patches.txt ,
    https://codeberg.org/api/v1/repos/librewolf/source/git/trees/main?recursive=true
32. https://codeberg.org/librewolf/source/raw/branch/main/Makefile
33. https://codeberg.org/librewolf/source/raw/branch/main/scripts/patch.sh
34. https://codeberg.org/librewolf/source/raw/branch/main/assets/mozconfig.new
35. https://codeberg.org/librewolf/source/raw/branch/main/patches/updater.patch
36. https://codeberg.org/librewolf/source/raw/branch/main/settings/librewolf.cfg
37. https://codeberg.org/librewolf/source/raw/branch/main/settings/distribution/policies.json
38. https://codeberg.org/api/v1/repos/librewolf/bsys6/git/trees/master?recursive=true
39. https://codeberg.org/librewolf/bsys6/raw/branch/master/ files: `assets/windows.mozconfig`,
    `assets/macos.mozconfig`, `assets/update.xml`, `src/setup.sh`, `src/winupdater.sh`, `src/package.sh`,
    `src/release.sh`, `src/update.sh`, `src/utils/sign_exe.sh`, `src/utils/generate_mar.sh`,
    `src/exports/setup_signing.sh`, `.forgejo/workflows/build-release.yml`
40. https://librewolf.net/docs/faq/
41. https://codeberg.org/api/v1/repos/librewolf/bsys6/releases?limit=2 ,
    https://codeberg.org/api/v1/repos/librewolf/source

Tor Browser and Mullvad Browser

42. https://gitlab.torproject.org/api/v4/projects/tpo%2Fapplications%2Ftor-browser-build (description) and its
    `repository/tree` for `/`, `projects`, `tools`
43. https://gitlab.torproject.org/tpo/applications/tor-browser-build , file `README` (main)
44. https://gitlab.torproject.org/tpo/applications/tor-browser-build , file `projects/firefox/config` on `main` and
    `maint-16.0`
45. https://gitlab.torproject.org/tpo/applications/tor-browser-build , `tools/signing/README`,
    `tools/signing/linux-signer-signmars` and the `tools/signing` tree
46. https://gitlab.torproject.org/tpo/applications/tor-browser-build , tree `projects/browser/windows-installer`
47. https://blog.torproject.org/new-release-tor-browser-1604/
48. https://gitlab.torproject.org/api/v4/projects/tpo%2Fapplications%2Ftor-browser/repository/branches?search=tor-browser-153 ,
    https://gitlab.torproject.org/api/v4/projects/tpo%2Fapplications%2Ftor-browser/repository/compare?from=FIREFOX_153_9_0esr_BUILD1&to=tor-browser-153.9.0esr-16.0-1
49. https://gitlab.torproject.org/api/v4/projects/tpo%2Fapplications%2Fmullvad-browser/repository/compare?from=FIREFOX_153_9_0esr_BUILD1&to=mullvad-browser-153.9.0esr-16.0-1
50. https://rbm.torproject.org/
51. https://mullvad.net/en/browser/hard-facts
52. https://api.github.com/repos/mullvad/mullvad-browser/releases?per_page=2 ,
    https://mullvad.net/en/download/browser/linux-x86_64/latest (redirect to cdn.mullvad.net)

Waterfox

53. https://raw.githubusercontent.com/BrowserWorks/waterfox/current/README.md
54. https://raw.githubusercontent.com/BrowserWorks/waterfox/current/.mozconfig ,
    https://raw.githubusercontent.com/BrowserWorks/waterfox/current/waterfox/build/mozconfig.common
55. https://raw.githubusercontent.com/BrowserWorks/waterfox/current/waterfox/browser/branding/mar-signing/README.md
56. https://raw.githubusercontent.com/BrowserWorks/waterfox/current/.github/workflows/build.yml ,
    `sign.yml`, `publish.yml`, `pipeline.yml` in the same directory
57. https://api.github.com/repos/BrowserWorks/waterfox/releases?per_page=6

Other

58. https://flathub.org/api/v2/appstream/ for `app.zen_browser.zen`, `one.ablaze.floorp`,
    `io.gitlab.librewolf-community`, `net.mullvad.MullvadBrowser`, `net.waterfox.waterfox`
59. https://ftp.mozilla.org/pub/firefox/releases/162.0/linux-x86_64/xpi/ar.xpi
