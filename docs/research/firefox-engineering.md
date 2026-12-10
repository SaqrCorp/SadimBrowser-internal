# How Mozilla builds, packages, signs, updates and releases Firefox

Date: 2026-12-10. Research for Sadim (a Firefox ESR 153.9.0 fork, built in GitHub Actions on Linux, cross-compiling
Windows). Research only: nothing here was built or run for Sadim.

This file extends `docs/RESEARCH.md` sections 3 and 4. It does not repeat them. Already covered there: the release
cadence and ESR dates (3.1), how other forks work (3.2), trademarks and Mozilla's services (3.4), build hardware and
Zen's build times (3.5), signing prices, SignPath, SmartScreen, GitHub Releases and R2 limits (4).

## How to read this file

- **Source tree citations** look like `toolkit/mozapps/update/updater/moz.build:67`. They point at the unpacked
  Firefox 153.9.0 tarball in `/tmp/codesmith/ff/firefox-153.9.0/`. Every cited file was compared byte for byte with
  the `FIREFOX_153_9_0esr_RELEASE` tag on GitHub and was identical, so the line numbers hold at
  `https://github.com/mozilla-firefox/firefox/blob/FIREFOX_153_9_0esr_RELEASE/<path>#L<line>`. The full list of file
  URLs is in "Sources". Searchfox's `firefox-esr153` tree follows the branch head, which is already 153.10.0, so
  line numbers there can drift.
- **Web sources** were opened on 2026-12-10. wiki.mozilla.org sits behind a bot check; its pages were read through
  the MediaWiki API (`https://wiki.mozilla.org/api.php?action=parse&page=<title>&prop=wikitext`).
  support.mozilla.org did not load at all (a "Client Challenge" page); facts that only it states are marked.
- **Live checks**: Balrog (`aus5.mozilla.org`), Bouncer (`download.mozilla.org`), archive.mozilla.org, Mozilla's APT
  repository and the Taskcluster API were queried directly. Their answers are quoted with the request.
- **UNVERIFIED** marks anything not confirmed from a source opened for this file.

## 1. Build

### 1.1 mach and the official mozconfig chain

- Everything goes through `./mach`: `mach build`, `mach package`, `mach repackage installer|mar|msix|deb|flatpak`,
  `mach package-multi-locale` (`python/mozbuild/mozbuild/mach_commands.py:3864`).
- Mozilla's shipped Windows build reads `browser/config/mozconfigs/win64/release`, which sources, in order,
  `build/mozconfig.win-common`, `browser/config/mozconfigs/win64/common-win64` (sets
  `--target=x86_64-pc-windows-msvc` and `build/mozconfig.clang-cl`), `.../common-opt`, then adds
  `--enable-official-branding`.
- `common-opt` is where the official-only settings live: `--enable-update-channel=${MOZ_UPDATE_CHANNEL}`, the Safe
  Browsing key file `--with-google-safebrowsing-api-keyfile=${APIKEYDIR}/sb-gapi.data` (line 13), the location key
  file, and `export MOZILLA_OFFICIAL=1` (line 18).
- `build/mozconfig.common` pulls in `mozconfig.automation`, `mozconfig.rust` (`--enable-rust-simd`) and
  `mozconfig.cache` (sccache). When a PGO profile is present it sets `MOZ_LTO=cross` and
  `--enable-profile-use=cross` (lines 25 to 30).
- `MOZILLA_OFFICIAL` matters beyond the name: it is the default for `MOZ_TELEMETRY_REPORTING`
  (`toolkit/moz.configure:1124`), for `MOZ_INCLUDE_SOURCE_INFO` (`toolkit/moz.configure:80`) and implies
  `--enable-release` (`moz.configure:180`).
- The update channel is free text, lower-cased, default `default` (`build/moz.configure/init.configure:1211`). Several
  behaviours key off the exact channel name: which MAR certificates are compiled in (section 3.2), whether a 32-bit
  Windows build requires the stub installer (`browser/moz.configure:27` to `48`, only nightly, nightly-try, aurora,
  beta, release), and whether autoconfig scripts run sandboxed
  (`extensions/pref/autoconfig/src/nsReadConfig.cpp:157`, sandboxed on beta and release only). Locally the stub is
  built only with `export MOZ_STUB_INSTALLER=1` (InstallerBuild.html, section 2.1). ESR ships no stub: the 153.8.0esr
  win64 folder on archive.mozilla.org holds only `Firefox Setup 153.8.0esr.exe` and `.msi`.
- An app can carry its own version files with `--with-version-file-path` (`build/moz.configure/init.configure:1039`).
  Without it the app version is `browser/config/version.txt` (153.9.0) and the display version
  `browser/config/version_display.txt` (153.9.0esr); `MOZ_ESR` is set when the display version ends in `esr`
  (same file, line 1166).

### 1.2 Toolchains

- Mozilla does not use system compilers in CI. Each toolchain is a Taskcluster task whose output (a `.tar.zst`) is
  indexed and fetched by build tasks. The Windows shippable build fetches `linux64-clang`, `linux64-rust-cross`,
  `linux64-nasm`, `linux64-node`, `linux64-cbindgen`, `linux64-wine`, `nsis`, `linux64-upx`, `linux64-7zz`, `vs`,
  `winappsdk-...`, `dxc-...`, `onnxruntime-...` and others (`taskcluster/kinds/build/windows.yml:565` to `584`).
- Versions on ESR 153: `linux64-clang` is the alias of `linux64-clang-21` (`taskcluster/kinds/toolchain/clang.yml:225`),
  built from LLVM 21.1.8 (`taskcluster/kinds/fetch/toolchains.yml:401`). Rust for cross builds is
  `linux64-rust-cross-1.94`, a repack of Rust 1.94.1 with the `x86_64-pc-windows-msvc` target
  (`taskcluster/kinds/toolchain/rust.yml:139`). The minimum Rust accepted by configure is 1.90.0
  (`python/mozboot/mozboot/util.py:16`).
- `--enable-bootstrap` downloads the toolchains marked `local-toolchain` from Mozilla's Taskcluster index into
  `~/.mozbuild` (`build/moz.configure/bootstrap.configure:77` to `115`). This is how a fork gets the same clang, Wine
  and NSIS as Mozilla without building them. How long Mozilla keeps old toolchain artifacts in the index:
  UNVERIFIED (matters once ESR 153 is near its end).
- Docs: "Rust repacks are handled by repack_rust.py, which downloads prebuilt tarballs from the Rust project";
  clang is built by `build-clang.py`. https://firefox-source-docs.mozilla.org/build/buildsystem/toolchains.html
  (redirects to source.firefox.dev/docs).

### 1.3 The Windows SDK cross build

- Mozilla builds the shipped Windows Firefox on Linux: `win64-shippable/opt` runs on `b-linux-docker-xlarge-amd`
  (`taskcluster/kinds/build/windows.yml:530`, `547`) with `script: mozharness/scripts/fx_desktop_build.py`.
- The Visual Studio and Windows SDK files come from the `win64-vs2026` toolchain (alias `vs`,
  `taskcluster/kinds/toolchain/misc.yml:692`), which runs `get_vs.py` on `build/vs/vs2026.yaml`. That YAML lists
  each Microsoft download by URL and SHA-256, generated for VS major 18 with MSVC 14.50 and `Win11SDK_10.0.26100`
  (`build/vs/vs2026.yaml:1` to `30`).
- Configure finds them as a "sysroot": `WINSYSROOT`, bootstrapped from the `vs` toolchain when not set
  (`build/moz.configure/windows-toolchain.configure:80`). The docs: `get_vs.py` "is automatically invoked by the
  bootstrapping mechanism". https://firefox-source-docs.mozilla.org/build/buildsystem/toolchains.html
- Installers are also made on Linux: `repackage-win64-shippable/opt` ran on `b-linux` (5.6 minutes, section 1.6),
  using the `nsis`, `upx` and `7zz` toolchains. The installer docs still say "You'll also need to be on a Windows
  machine" for a local `mach package`; that refers to local builds, not CI.
  https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/InstallerBuild.html

### 1.4 PGO and LTO

- Local interface: `ac_add_options MOZ_PGO=1`, which builds instrumented, runs `build/pgo/profileserver.py`, then
  rebuilds with the profile. https://firefox-source-docs.mozilla.org/build/buildsystem/pgo.html
- In CI it is three tasks. For Windows the instrumented build is cross-compiled on Linux
  (`taskcluster/kinds/instrumented-build/kind.yml:464`, `mozconfig-variant: profile-generate`, which sets
  `--enable-profile-generate=cross` in `browser/config/mozconfigs/win64/profile-generate`). The training run must run
  on real Windows: `generate-profile-win64-shippable/opt` uses `worker-type: b-win2022`
  (`taskcluster/kinds/generate-profile/kind.yml:229` to `238`). The final build fetches `profdata.tar.xz` and sets
  `TASKCLUSTER_PGO_PROFILE_USE=1` (`taskcluster/gecko_taskgraph/transforms/build.py:164` to `197`), which turns on
  `MOZ_LTO=cross` in `build/mozconfig.common:26`.
- The training corpus: layout and form pages, SunSpider, Talos singletons, Speedometer, Web Audio, image decoding,
  JetStream 3 (pgo.html above).
- LTO modes: `--enable-lto` accepts `full`, `thin`, `cross` (`build/moz.configure/lto-pgo.configure:245`).

### 1.5 sccache

- Mozilla's CI caches C, C++ and Rust compilations in per-level, per-region cloud buckets; `build/mozconfig.cache`
  picks the bucket from the worker location and sets `CCACHE=sccache`, `SCCACHE_VERBOSE_STATS=1`
  (lines 75 to 91). Try (level 1) cannot write the caches release builds read.
  https://firefox-source-docs.mozilla.org/build/buildsystem/sccache.html
- "Builds that use profile data can't use it". The task generator refuses the combination: "use-sccache is
  incompatible with use-pgo" (`taskcluster/gecko_taskgraph/transforms/build.py:195`).
- For GitHub Actions, sccache has its own backend: `SCCACHE_GHA_ENABLED=on`, needing `ACTIONS_RESULTS_URL` and
  `ACTIONS_RUNTIME_TOKEN`; "In case sccache reaches the rate limit of the service, the build will continue".
  https://github.com/mozilla/sccache/blob/main/docs/GHA.md . Zen's mozconfig uses it with
  `--with-ccache=sccache` and `RUSTC_WRAPPER=sccache`.
  https://raw.githubusercontent.com/zen-browser/desktop/dev/configs/common/mozconfig

### 1.6 Build times on Mozilla's CI (measured 2026-12-10)

From the Taskcluster API, task group `Un_GtcjkR0aybOcBsXBVnA` (an `esr153` push on 2026-12-10, found through index
`gecko.v2.mozilla-esr153.shippable.latest.firefox.win64-opt`). Machine sizes from Mozilla's worker pool file.

| Task | Worker | Machine | Minutes |
| --- | --- | --- | --- |
| `instrumented-build-win64-shippable/opt` | b-linux-docker-amd | GCP c3d-standard-16 | 46.2 |
| `generate-profile-win64-shippable/opt` | b-win2022 | Windows Server 2022 | 22.7 |
| `build-win64-shippable/opt` (PGO + cross LTO) | b-linux-docker-xlarge-amd | GCP c3d-standard-60 | 54.7 |
| `repackage-win64-shippable/opt` (installer, MAR) | b-linux | | 5.6 |
| `build-signing-win64-shippable/opt` | gecko-3-signing | | 1.3 |
| `build-win64/debug` (sccache, no PGO) | b-linux-docker-amd | c3d-standard-16 | 37.0 |
| `build-linux64-shippable/opt` | b-linux-docker-xlarge-amd | c3d-standard-60 | 45.3 |

- The shipped Windows build is about two hours of serial task time (46 + 23 + 55 minutes) before repackaging, on 16
  and 60 vCPU machines. A Mozilla release engineer in 2018: building "with our complete test suite for all platforms
  takes about 5 hours". https://hacks.mozilla.org/2018/03/shipping-a-security-update-of-firefox-in-less-than-a-day/
- Sources: https://firefox-ci-tc.services.mozilla.com/tasks/groups/Un_GtcjkR0aybOcBsXBVnA ,
  https://raw.githubusercontent.com/mozilla-releng/fxci-config/main/worker-pools.yml (pool
  `b-linux-docker{suffix}-amd`: `c3d-standard-16-lssd`, `-large` 30, `-xlarge` 60).

## 2. Packaging

### 2.1 Windows: four installer types

- "We build four different kinds of installers, the Stub Installer, the Full Installer, an MSI package which wraps
  the full installer, and an MSIX package." `helper.exe` holds the uninstaller and the post-update routine.
  https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/index.html
- Files: `browser/installer/windows/nsis/installer.nsi` (full installer, 1,804 lines), `stub.nsi` and `stub.nsh`
  (stub), `uninstaller.nsi` (helper.exe), `shared.nsh` (shortcuts, registry, default browser, post-update),
  `defines.nsi.in` (names and URLs), `maintenanceservice_installer.nsi`, `telemetry.nsh` (install ping); shared
  macros in `toolkit/mozapps/installer/windows/nsis/common.nsh` (8,407 lines).
- Build: `mach package` makes the app package, then `nsis_stage` and `nsis_build` compile the scripts; the 7-Zip SFX
  module is run through UPX and concatenated with a 7z archive of the app and `setup.exe`. Signing happens after that
  in Mozilla's automation (InstallerBuild.html above).
- Branding inputs live in the branding directory: `branding.nsi`, `wizHeader.bmp`, `wizHeaderRTL.bmp`,
  `wizWatermark.bmp`, icons, a `stubinstaller/` folder (`browser/branding/unofficial/`).

### 2.2 Per-user versus machine install

- `installer.nsi:32` is `RequestExecutionLevel user`. Without command-line options the installer then asks for
  elevation itself (`common.nsh:5516`, `${ElevateUAC}`). Installing the maintenance service "always requires
  elevated privileges" (`common.nsh:5467` to `5470`).
- Scope is decided by a write test, not a choice in the UI: `installer.nsi:429` writes a test value to
  `HKLM\Software\Mozilla`; on failure `$RegHive` is `HKCU` and everything goes per user. The docs: "both installers
  automatically select a scope based on whether they have the privileges needed to perform a machine scope
  installation ... rejecting [the UAC prompt] will mean that the installer doesn't see that user as an administrator
  and will perform a per-user installation."
  https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/StubConfig.html
- Default folder: `$PROGRAMFILES64\${BrandFullName}\` (`installer.nsi:161`). The stub falls back to
  `%LOCALAPPDATA%\${BrandFullName}\` when it cannot write there (`stub.nsh:1508` to `1516`).
- Silent and scripted installs: `/S`, `/InstallDirectoryPath=`, `/InstallDirectoryName=`, `/TaskbarShortcut`,
  `/DesktopShortcut`, `/StartMenuShortcut`, `/PrivateBrowsingShortcut`, `/MaintenanceService`,
  `/RemoveDistributionDir`, `/PreventRebootRequired`, `/OptionalExtensions`, `/RegisterDefaultAgent`, `/INI=` (an
  `[Install]` section), `/ExtractDir=`.
  https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/FullConfig.html

### 2.3 What the uninstaller removes

- Philosophy: "remove everything that the installer creates, and nothing that it doesn't". It removes the
  installer's registry entries "even ones only used by very old installer versions", files listed as owned by the
  app, the `distribution` directory, updater temp folders, cancels BITS jobs, and uninstalls the maintenance service
  if this was its last user. "Note that profiles and any other user-generated files (e.g., crash reports) are
  specifically not uninstalled."
  https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/Helper.html
- In the script (`uninstaller.nsi`, section at line 413): runs `firefox.exe --backgroundtask uninstall` (line 425);
  runs `default-browser-agent.exe uninstall`, which also removes the Background Update scheduled task (lines 427 to
  433); deletes the `StartMenuInternet`, `FirefoxHTML`, `FirefoxURL` and `AppUserModelId` keys in HKLM and HKCU (529
  to 675); removes `updates`, `updated`, `distribution` (607 to 617); removes listed files
  (`un.RemovePrecompleteEntries`, 678), `channel-prefs.js`, `update-settings.ini`, `install.log`,
  `postSigningData`; removes the folder only if empty (707).
- It writes `HKCU\Software\Mozilla\Firefox\Uninstalled-<channel> = True` (line 738) so a later reinstall offers a
  profile reset. The key path is hard-coded to Mozilla and Firefox.

### 2.4 Default browser and first run

- At the end of an install the installer launches `firefox.exe -first-startup` (`installer.nsi:986`, `1003`). That
  flag runs `FirstStartup.sys.mjs`, which lets the installer wait until the first window appears
  (`toolkit/modules/FirstStartup.sys.mjs`, header comment; `browser/components/BrowserContentHandler.sys.mjs:675`).
- Since Windows 10 the installer cannot make itself the default: "neither SetAsDefaultAppUser nor
  SetAsDefaultAppGlobal is effective because the default programs settings can only be modified by the Windows
  settings app". They still write the registry entries that put the browser in the system's list (Helper.html above;
  macros in `shared.nsh:39` and `1481`). The browser itself sets the default later through the UserChoice keys
  (`browser/components/shell/ShellService.sys.mjs:296` to `339`), with the default browser agent's help.
- The stub installer offers a profile clean-up ("paveover" or "reinstall" prompt) when an existing default profile
  is more than 2 versions old (StubConfig.html above).

### 2.5 Localized installer strings and right-to-left

- One installer per locale. `defines.nsi.in:26` sets a single `AB_CD`. English strings are in
  `browser/locales/en-US/installer/` (`custom.properties`, `mui.properties`, `nsisstrings.properties`,
  `override.properties`). Arabic comes from Mozilla's l10n repository (the Arabic checkout next to this tree,
  `l10n-base/ar/browser/installer/`, has both `.properties` and `.ftl` files; it is not part of Mozilla's source
  tarball). Strings use `$BrandShortName` and `$BrandFullName`, which come from `MOZ_APP_DISPLAYNAME` and
  `branding.nsi`, not from Fluent.
- RTL: `toolkit/mozapps/installer/windows/nsis/locales.nsi:11` has `!define ar_rtl`;
  `preprocess-locale.py:141` writes `RTL` into the generated `baseLocale.nlf`; `installer.nsi:185` to `189` uses
  `wizHeaderRTL.bmp` for RTL locales; the stub and uninstaller also branch on `${AB_CD}_rtl` (`stub.nsh:285`,
  `uninstaller.nsi:178`). The font for `ar` is Segoe UI (`locale-fonts.nsh:30`).
- Arabic Firefox keeps the Latin brand: `-brand-short-name = Firefox` in `l10n-base/ar/browser/branding/official/brand.ftl:21`.

### 2.6 Hard-coded Mozilla values a fork must change in the installer

`defines.nsi.in`: `AppName "Firefox"` (23), `DDEApplication` and `AppRegName "Firefox"` (33, 34),
`BrandProductName` (37), `CERTIFICATE_NAME "Mozilla Corporation"` and `CERTIFICATE_ISSUER` (56 to 61, used by the
maintenance service to trust `updater.exe`), `TELEMETRY_BASE_URL https://incoming.telemetry.mozilla.org/submit`
(150, the install and uninstall pings). `branding.nsi` (official): `BrandFullName "Mozilla Firefox"`,
`CompanyName`, `URLInfoAbout`, `URLUpdateInfo`, the stub's download URLs on `download.mozilla.org`, and
`CertNameDownload`, the signer the stub expects on the full installer it downloads (line 30). `uninstaller.nsi:738`
(registry key). `browser/moz.configure:14` `MOZ_APP_VENDOR "Mozilla"`, which "impacts profile location"
(`toolkit/moz.configure:21` to `25`): without a new vendor and app name a fork shares `%APPDATA%\Mozilla\Firefox`.

### 2.7 MSIX

- "Firefox's built-in updater is always fully disabled in MSIX packages"; updates come from the Store or the admin's
  tooling. `repackage-msix` turns the signed ZIP into an MSIX; signing uses "the same certificates that sign binaries
  for other jobs". https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/MSIX.html
- Template: `browser/installer/windows/msix/AppxManifest.xml.in` (identity at line 18, `runFullTrust`). An MSIX must
  be signed to install outside developer mode (same page, "In order to install try builds locally, you must trust
  this certificate").
- Mozilla submits MSIX to the Microsoft Store during RC week and rolls it out at 25% then 100% (release checklist,
  section 5).

### 2.8 Linux

| Format | How Mozilla makes it | Files and facts | Source |
| --- | --- | --- | --- |
| Tarball | `target.tar.xz` from the build, GPG-signed (section 3.3) | One per locale on archive.mozilla.org | `taskcluster/gecko_taskgraph/util/signed_artifacts.py:121` |
| .deb | `mach repackage deb` (`python/mozbuild/mozbuild/repackaging/deb.py`), pushed by `beetmover-apt` | APT repo `https://packages.mozilla.org/apt`, suite `mozilla`, `main`, amd64 and arm64; packages `firefox`, `firefox-esr` (153.7.0esr to 153.9.0esr listed on 2026-12-10), `firefox-beta`, `firefox-devedition`, `firefox-nightly`; repository signed by a Google Artifact Registry key `35BAA0B33E9EB396F59CA838C0BA5CE6DC6315A3` | `https://packages.mozilla.org/apt/dists/mozilla/Release`, `.../main/binary-amd64/Packages` |
| Flatpak | Not built from a Flathub manifest. `mach repackage flatpak` turns the tarball into a Flatpak on `org.freedesktop.Platform` 25.08 with base app `org.mozilla.firefox.BaseApp` (`flatpak.py:25` to `28`, `browser/installer/linux/app/flatpak/metadata.in`); `release-flatpak-push` uploads it to Flathub for beta and release only (`taskcluster/kinds/release-flatpak-push/kind.yml:20`, channels `beta` and `stable`). No ESR Flatpak. `github.com/flathub/org.mozilla.firefox` returns 404. Flathub lists Firefox 162.0 by Mozilla, verified | `build/docs/flatpak.rst`, `https://flathub.org/api/v2/appstream/org.mozilla.firefox` |
| Snap | Built from source with Canonical's `snapcraft.yaml` (`SOURCE_REPO=https://github.com/canonical/firefox-snap/`, `taskcluster/docker/snap-coreXX-build/run.sh:15`); the CI copy strips PGO and cross LTO (lines 100 to 102). Release management promotes the store snap with a 25% phased rollout | release checklist (section 5) |

- On Linux the updater cannot elevate: "We do provide a Linux package repository ... These are the most highly
  recommended ways of updating on Linux." https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/Concepts.html
- Background updates exist on Windows only; "support for Linux and other Unix variants is not planned".
  https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/BackgroundUpdates.html

## 3. Signing

### 3.1 Authenticode (Windows)

- Mozilla signs through Autograph, a signing service, from `signing` tasks. Windows formats:
  `gcp_prod_autograph_authenticode_202412` for `setup.exe` and for every binary inside `target.zip`, plus
  `gcp_prod_autograph_widevine` for the zip (`taskcluster/gecko_taskgraph/util/signed_artifacts.py:95` to `113`);
  the stub uses `..._202412_stub` (`taskcluster/gecko_taskgraph/transforms/repackage_signing.py:32` to `35`).
  "authenticode signing takes individual binaries or a zipfile. We sign the individual file or internals of the
  zipfile, skipping any already-signed files". https://firefox-source-docs.mozilla.org/taskcluster/signing.html
- Order: binaries are signed first, then the installer and the MAR are built from the signed files, then the
  installer is signed (`repackage-signing`) and the MAR is signed (`mar-signing`). Same page.
- Cert levels separate keys: `dep-signing` (try, on-push), `nightly-signing`, `release-signing`, requested by scope.
  Same page.
- The signer matters at runtime, not only for SmartScreen: the maintenance service runs `updater.exe` only if its
  Authenticode signer matches names stored in the registry at install time (`CERTIFICATE_NAME`,
  `CERTIFICATE_ISSUER`, `defines.nsi.in:56` to `61`; check in
  `toolkit/mozapps/update/common/registrycertificates.cpp:36`). Changing the issuer forced a watershed update in
  Firefox 127 (section 4.6).
- On Linux, `osslsigncode` ("OpenSSL-based Authenticode signing for PE, CAB, CAT, MSI, APPX") can sign Windows files;
  active on 2026-12-10. https://github.com/mtrojnar/osslsigncode . Mozilla does not use it (it uses Autograph).

### 3.2 MAR signing and the updater certificates

- The updater compiles two public certificates into itself, chosen by channel
  (`toolkit/mozapps/update/updater/moz.build:67` to `85`): `release_primary.der` and `release_secondary.der` for
  `beta`, `release`, `esr`; `nightly_aurora_level3_*.der` for nightly channels; **`dep1.der` and `dep2.der` for every
  other channel name**. `gen_cert_header.py` turns each `.der` into a C byte array header.
- Verification (`toolkit/mozapps/update/updater/archivereader.cpp:73` to `95`): the MAR must verify against the
  primary or else the secondary certificate. Two slots let a key be replaced without stranding users.
- Algorithm: only signature algorithm ID 2 is accepted (`modules/libmar/verify/mar_verify.c:261`), which is RSA
  PKCS#1 with SHA-384 (`modules/libmar/sign/mar_sign.c:92`). Mozilla's certificates are 4096-bit RSA. `openssl x509`
  on `release_primary.der` shows subject `CN = Release MAR signing key 1` and `Not After : Mar 13 12:54:50 2017 GMT`,
  so expiry is ignored; the certificate is only a container for the public key (inference from a 2017 certificate
  still in a 2026 build).
- The signature check can be turned off at build time with `--enable-unverified-updates`
  (`build/moz.configure/update-programs.configure:46`), which also sets `DISABLE_UPDATER_AUTHENTICODE_CHECK`.
- Mozilla signs MARs with `gcp_prod_autograph_hash_only_mar384` (`taskcluster/gecko_taskgraph/transforms/mar_signing.py:27`):
  the signer receives only the hash.
- Tools: the in-tree host `mar` is built with `NO_SIGN_VERIFY` (`modules/libmar/tool/moz.build:21`); signing needs
  `signmar` (`moz.build:24`, a target program, so a Windows `.exe` in a Windows cross build) with an NSS database:
  `mar -d NSSConfigDir -n certname -s archive.mar out_signed_archive.mar` (`modules/libmar/tool/mar.c:45` to `48`).
  Mozilla publishes Linux `mar` and `mbsdiff` per release (for example
  `https://archive.mozilla.org/pub/firefox/candidates/153.8.0esr-candidates/build1/mar-tools/linux64/`). Mozilla's
  docs recommend the Python tool for manual work: https://github.com/mozilla-releng/build-mar (PyPI `mar` 3.2.1). It
  creates signed MARs from a PEM key (`mar -J -c complete.mar -k private.key -H nightly -V 123 files`), verifies
  (`-v` with `-k`), and does hash-only signing (`--hash sha384`, `--add-signature`).
  https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/MarFiles.html
- MAR limits: at most 8 signatures, at most 500 MB, no signature over 2048 bytes (MarFiles.html).

### 3.3 GPG for Linux tarballs, source and checksums

- Linux `target.tar.xz`, the source tarball and `SHA256SUMS`/`SHA512SUMS` get detached `.asc` signatures from the
  `gcp_prod_autograph_gpg` format (`signed_artifacts.py:45`, `121`; signing.html: "results in a detached .asc
  signature file").
- The key is published as `KEY` next to each release. Checked on 2026-12-10: primary
  `14F26682D0916CDD81E37B6D61B7B526D98F0353` ("Mozilla Software Releases <release@mozilla.com>", 2015); signing
  subkeys rotate about every two years; the 2025-03-13 subkey was revoked on 2026-08-06 and replaced by one valid to
  2028-08-05. `gpg --verify firefox-153.9.0esr.source.tar.xz.asc` gave "Good signature", made 2026-12-02 by subkey
  `827E658608679618CD349F93678E455D76767AA3`.

### 3.4 Add-on signing for system and built-in add-ons

- Which add-ons need which signature (`toolkit/mozapps/extensions/internal/XPIDatabase.sys.mjs:447` to `474`):
  system add-ons in the `features` location (`DIR_SYSTEM_ADDONS`, `XPIProvider.sys.mjs:89`) "must be signed by the
  system key" (certificate OU "Mozilla Components", `XPIInstall.sys.mjs:876`); add-ons installed through Normandy may
  also use "Mozilla Extensions"; **built-in add-ons (`app-builtin-addons`) and temporary add-ons "do not require
  signing"**; on Linux, `/usr/{lib,share}/mozilla/extensions` also skips signing.
- System add-ons are updated through Balrog: `extensions.systemAddon.update.url` points at
  `https://aus5.mozilla.org/update/3/SystemAddons/...` (`browser/app/profile/firefox.js:55`), enabled at line 56.
- Langpacks are signed by Mozilla (`gcp_prod_autograph_langpack`, `signed_artifacts.py:84`).

## 4. Updates

### 4.1 The update URL

- The URL is not a pref any more ("app.update.url was removed in Bug 1568994", `browser/app/profile/firefox.js:156`).
  It is compiled into `application.ini`:
  `URL=https://@MOZ_APPUPDATE_HOST@/update/6/%PRODUCT%/%VERSION%/%BUILD_ID%/%BUILD_TARGET%/%LOCALE%/%CHANNEL%/%OS_VERSION%/%SYSTEM_CAPABILITIES%/%DISTRIBUTION%/%DISTRIBUTION_VERSION%/update.xml`
  (`build/application.ini.in:55`).
- The host is hard-coded: `appini_defines["MOZ_APPUPDATE_HOST"] = "aus5.mozilla.org"`, overridden only if
  `CONFIG["MOZ_APPUPDATE_HOST"]` is set (`build/moz.build:95` to `97`). In 153.9.0 no configure option sets that
  value (only these two files mention it), so a fork patches `build/moz.build` or `application.ini.in`.
- Variables are filled by `UpdateUtils.formatUpdateURL` (`toolkit/modules/UpdateUtils.sys.mjs:74` to `115`):
  `PRODUCT`, `VERSION`, `BUILD_ID`, `BUILD_TARGET` (OS + ABI, for example `WINNT_x86_64-msvc-x64`), `OS_VERSION`,
  `LOCALE`, `CHANNEL`, `PLATFORM_VERSION`, `SYSTEM_CAPABILITIES`, `DISTRIBUTION`, `DISTRIBUTION_VERSION`, each
  URI-encoded.
- `getUpdateURL` (`toolkit/mozapps/update/UpdateService.sys.mjs:5459`) lets the `AppUpdateURL` and `AppUpdatePin`
  policies override it, and appends `force=1` for a foreground check (the user pressing Check for updates, line
  5492), `mig64=1`, and `pin=`.
- The request bypasses and does not fill the cache (`LOAD_BYPASS_CACHE`, `INHIBIT_CACHING`) and uses `beConservative`
  TLS (lines 5611 to 5620). It is a plain `XMLHttpRequest`; nothing there forbids redirects.

### 4.2 update.xml

- A live Balrog answer on 2026-12-10 for ESR 153.8.0 (its real build ID `20261117185949`) on Windows x64:

```xml
<updates>
  <update appVersion="153.9.0" buildID="20261202012535"
          detailsURL="https://www.firefox.com/en-US/firefox/153.9.0/releasenotes/"
          displayVersion="153.9.0esr" type="minor">
    <patch type="complete" URL="https://download.mozilla.org/?product=firefox-153.9.0esr-complete&amp;os=win64&amp;lang=en-US"
           hashFunction="sha512" hashValue="d6bf11e0...ce52c" size="97775940"/>
    <patch type="partial" URL="https://download.mozilla.org/?product=firefox-153.9.0esr-partial-153.8.0esr&amp;os=win64&amp;lang=en-US"
           hashFunction="sha512" hashValue="020d4c6a...14083" size="14530274"/>
  </update>
</updates>
```

  Request: `https://aus5.mozilla.org/update/6/Firefox/153.8.0/20261117185949/WINNT_x86_64-msvc-x64/en-US/esr/Windows_NT%2010.0.0.0.19045.0%20(x64)/ISET:SSE4_2,MEM:16000/default/default/update.xml`.
  With an unknown build ID the same request returned only the complete patch. The release channel answer for 161.0
  added `actions="showURL"` and an `openURL` to a What's New page.
- What the client reads (`UpdateService.sys.mjs:2350` to `2425`): `appVersion`, `buildID`, `displayVersion`,
  `detailsURL`, `type`, `channel`, `promptWaitTime`, `unsupported` (an update element with `unsupported` and no patch
  is how desupport reaches the client, line 2369), and per patch `type`, `URL`, `size`.
- The client checks the downloaded size against `size` (`_verifyDownload`, `UpdateService.sys.mjs:6054` to `6077`).
  `hashFunction` and `hashValue` are not read anywhere in `toolkit/mozapps/update/` outside docs and tests. In 153
  integrity rests on the exact size and the MAR signature.
- A minimal valid file is in `tools/update-programs/mach_commands.py:121` to `128` (`mach update serve`).

### 4.3 Which updates the client accepts (no downgrades)

- Client side: an update is skipped when its version is lower, or equal with the same build ID
  (`updateIsAtLeastAsOldAs`, `UpdateService.sys.mjs:1956` to `1964`). The same version with a different build ID is
  offered.
- Updater side: after the signature, `VerifyProductInformation` (`updater.cpp:3335`) checks the MAR channel ID
  against `ACCEPTED_MAR_CHANNEL_IDS` and refuses a MAR whose product version is lower than the running app
  (`VERSION_DOWNGRADE_ERROR`, `archivereader.cpp:119` to `165`). Equal is allowed.
- Profiles also refuse downgrades: browsers build with `MOZ_BLOCK_PROFILE_DOWNGRADE` (`browser/moz.configure:9`),
  overridable with `--allow-downgrade` (`toolkit/xre/nsAppRunner.cpp:2210`).

### 4.4 Channel file and update-settings.ini

- `defaults/pref/channel-prefs.js` holds only `pref("app.update.channel", "@MOZ_UPDATE_CHANNEL@");`
  (`browser/app/profile/channel-prefs.js:9`). The channel is read from the default branch only, so a profile cannot
  change it; `app.partner.*` prefs append `-cck-<name>` (`UpdateUtils.sys.mjs:38` to `60`). Full MARs keep the user's
  copy (`add-if-not "defaults/pref/channel-prefs.js"`, MarFiles.html). On macOS the file is gone (a watershed in
  109.0.1, section 4.6).
- `update-settings.ini` in the install folder: `[Settings]` `ACCEPTED_MAR_CHANNEL_IDS=@ACCEPTED_MAR_CHANNEL_IDS@`
  (`build/update-settings.ini:11`), "If you modify this file updates may fail". Values come from the env options
  `MAR_CHANNEL_ID` and `ACCEPTED_MAR_CHANNEL_IDS` (`build/moz.configure/update-programs.configure:138` to `152`) and
  are compiled into the updater too (`updater-common.build:132`). Mozilla's values: `firefox-mozilla-esr` for ESR,
  `firefox-mozilla-release`, and beta accepts `firefox-mozilla-beta,firefox-mozilla-release`
  (`taskcluster/kinds/build/kind.yml:75` to `98`).
- `make_full_update.sh` stamps the version and channel into the MAR: `mar_command="$MAR -V ${MOZ_PRODUCT_VERSION:?} -H ${MAR_CHANNEL_ID:?}"`
  (`tools/update-packaging/make_full_update.sh:44`); it xz-compresses each file and writes `updatev3.manifest`
  (lines 99 to 113). `mach repackage mar` wraps it (`python/mozbuild/mozbuild/repackaging/mar.py:29`).

### 4.5 Complete and partial MARs

- "A complete MAR contains an entire installation ... A partial MAR contains only the changes between one version
  and another"; Mozilla makes partials "for the previous four versions released (including point versions)"; a
  partial whose input files do not match falls back to the complete MAR. MarFiles.html (above).
- Observed: `https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/update/win64/en-US/` has the complete MAR and
  partials from 153.5.0, 153.5.1, 153.6.0, 153.7.0, 153.8.0. Sizes: complete 97,775,940 bytes, partial from 153.8.0
  14,530,274 bytes (about 15%).
- Partials: the old "Funsize" service used `mbsdiff`; Mozilla now uses Zucchini (`partials-zucchini` kind,
  `tools/update-packaging/make_incremental_zucchini.py`) except on ESR, which still uses the legacy partials ("ESR
  release types (esr*) ... use legacy partials"). https://firefox-source-docs.mozilla.org/taskcluster/partials.html ,
  https://wiki.mozilla.org/ReleaseEngineering/Funsize

### 4.6 Balrog

- "Periodically, these applications check for updates by pinging an URL which contains information about both the
  application running, and details of the system it is running on. If Balrog finds an update ... it returns a simple
  XML response". https://firefox-source-docs.mozilla.org/update-infrastructure/index.html
- Model (https://mozilla-balrog.readthedocs.io/en/latest/database.html ): **Rules** match request fields (product,
  version with operators like `<43.0.1`, buildID, buildTarget, locale, channel with globs, osVersion, distribution,
  instructionSet, memory, jaws, mig64) and point to a **Release** (`mapping`). The highest `priority` match wins.
- **backgroundRate**: "if the request has a query parameter force=1 then the background rate is ignored"; otherwise
  "backgroundRate is the percentage of requests which will be served using Mapping"; the rest get
  `fallbackMapping` (the previous release) or nothing. The dice roll is per request, not per user.
- Order of rules: main path lowest; special cases above; watersheds higher ("The older the watershed the higher the
  priority"); OS desupport highest. Example in the docs: release at backgroundRate 25 with a fallback to the previous
  release.
- **Signoffs**: changes to rules for a product and channel can require signoffs by role (for example 3 relman);
  scheduled changes, history tables "allow us to ... quickly roll back bad changes" (same page).
- **Watershed updates** force an intermediate version when the running one cannot take the latest directly: for
  example 56.0 and 57.0.4 "swapped to new MAR signing keys"; 109.0.1 rewrote `channel-prefs.js` on macOS; 127.0
  because "The issuer for our code-signing certificate changed, requiring an updated Mozilla Maintenance Service".
- **Desupport**: old OS users are moved to the `esr` channel or stop getting updates (list in update-infrastructure).
- In release promotion, balrog tasks submit MAR metadata, `release-balrog-submit-toplevel` points **test channels**
  at the new release, `release-final-verify` checks it after the CDN push, `release-balrog-scheduling` schedules the
  rule change, which "will need to be done in Balrog by multiple parties before the release is actually made live".
  https://firefox-source-docs.mozilla.org/taskcluster/balrog.html
- ESR majors move through the same service: on 2026-12-10, Balrog offered the last ESR 140 build (140.17.0, build
  `20260922124338`) a complete update straight to 153.9.0esr.

### 4.7 Maintenance service, BITS, staging and background update

- **Maintenance service**: lets updates install without a UAC prompt for machine-wide installs. "If the Maintenance
  Service is not available and elevation is needed to update, Firefox must show a UAC prompt every time it updates."
  Concepts.html. Built with `--enable-maintenance-service` (`update-programs.configure:187`); pref
  `app.update.service.enabled` (`firefox.js:166`).
- **Staging**: "it copies the installation into a different directory and updates the copy", swapped at restart;
  `app.update.staging.enabled` (`firefox.js:153`). Concepts.html.
- **BITS**: "On Windows, we use BITS by default for update downloads"; not used across users or with a proxy;
  `--enable-bits-download` (`toolkit/moz.configure:2174`), pref `app.update.BITS.enabled` (`firefox.js:172`).
- **Background update** (Windows): `firefox --backgroundtask backgroundupdate` runs from Task Scheduler every
  `app.update.background.interval` = 25200 s, 7 hours (`firefox.js:181`); first run downloads through BITS, second
  stages and installs. Conditions include: installed by an installer, user can write the install or use the
  maintenance service, BITS on, no proxy, no langpacks. BackgroundUpdates.html (above).
  **For an unelevated (per-user) install without the maintenance service it stays off** unless
  `app.update.background.allowUpdatesForUnelevatedInstallations` is true (`firefox.js:184` to `197`, default
  `false`; reason `SERVICE_REGISTRY_KEY_MISSING`, `toolkit/mozapps/update/BackgroundUpdate.sys.mjs:245` to `252`).
- Check interval while running: `app.update.interval` 21600 s (6 hours) in official branding
  (`browser/branding/official/pref/firefox-branding.js:11`), 86400 s in unofficial branding.

### 4.8 Rollbacks

- Mozilla never ships an older MAR. The Release Process Checklist: 24 hours after go-live "Only change Desktop update
  rate to 0% in Balrog if something is critical". Stopping the rate stops new offers; users already updated get the
  fix in a dot release. The checklist also deletes temporary rules "created to roll out a dot release at 100% to the
  affected version". https://wiki.mozilla.org/Release_Management/Release_Process_Checklist_Documentation
- Code facts that force this: section 4.3. A "rollback" build must be the same version with a newer build ID, or a
  higher version.

### 4.9 How update tests run

- **update-verify** runs before every release except Nightly. It applies each MAR to every older build back to the
  last watershed and diffs the result against a fresh install of the new version. "All tests are performed on
  Linux, with the updater from the older version's Linux package", including Windows and macOS MARs. It does not
  test Balrog rules, the updater binary or the update UI.
  https://firefox-source-docs.mozilla.org/tools/update-verify/index.html . To run Mozilla's Linux updater against
  other keys, `tools/update-verify/release/replace-updater-certs.py` swaps the embedded `.der` bytes in the binary.
- **update-test** (`taskcluster/kinds/update-test/kind.yml`, runs on release, beta and `esr153`): `./mach update-test`
  installs an older build on real Windows 10, Windows 11 and macOS workers and applies the real update with
  Marionette driving the About dialog (`testing/update/test_apply_update.py`; `--channel` defaults to
  `release-localtest`, `testing/update/mach_commands.py:345`; a `--test-type Background` exists).
- QA signs off "update tests on release-localtest", then on `release-cdntest` after the CDN push, then on release
  (checklist).

## 5. Release process

- **Trains**: firefox-main builds Nightly every 12 hours; every 2 weeks Merge Day moves it to firefox-beta; Beta
  builds three times a week ("5 betas every cycle"); "At the end of the Beta cycle, a final build is validated by our
  QA and tagged for release". https://wiki.mozilla.org/Release_Management/Release_Process ,
  https://firefox-source-docs.mozilla.org/contributing/pocket-guide-shipping-firefox.html
- **Milestones** (pocket guide): feature complete Nightly W1 Friday; string freeze Nightly W2 Wednesday; security
  uplift deadline Beta W2 Tuesday; RC build Beta W2 Thursday; go-live Release W1 Tuesday 6am PT "to 25% of Release
  users"; 100% on Release W1 Thursday; a planned dot release one week after go-live.
- **Calendar**: whattrainisitnow.com replaced the wiki calendar ("This page will soon be deprecated"). Its API gives
  each milestone; Firefox 163: merge day 2026-12-03, betas 1 to 9 from 2026-12-07 to 2027-01-06 (holidays stretch the
  cycle), RC go-to-build 2027-01-07, release 2027-01-12, dot release 2027-01-19.
  https://whattrainisitnow.com/api/release/schedule/?version=163
- **ESR**: "Major updates are rolled out once per year ... Minor updates are shipped in sync with the Firefox Release
  schedule and generally only contain security and select quality fixes" (pocket guide). ESR 153 dates from
  https://whattrainisitnow.com/api/esr/releases/ : 153.0 on 2026-07-21 (same day as 140.13.0), then a point release
  with each Firefox release, plus 153.5.1 on 2026-10-20 (a dot release). What lands on ESR: "Security and some major
  stability fixes", tracked with `approval-mozilla-esrX`, `status-esrX`.
  https://wiki.mozilla.org/Release_Management/ESR_Landing_Process . Mozilla's ESR life-cycle page on SUMO did not
  load (UNVERIFIED here).
- **Dot releases**: driven by "an important-enough driver"; the release manager decides what rides along (pocket
  guide; checklist "Dot Release Uplifts").
- **Chemspills**: "a security-driven rapid release ... with only the necessary patch(es), as fast as possible"; a
  list of past chemspills from 2015 to May 2025 (pwn2own 2025 fixed in 138.0.4, ESR 128.10.1, ESR 115.23.1).
  https://wiki.mozilla.org/Release_Management/Chemspill . In 2018 a Pwn2Own fix shipped to Nightly, Beta, ESR and
  release in under 22 hours; builds took about 5 hours, then QA ran a written test plan on each channel; Mozilla
  avoids shipping releases on Pwn2Own day. Hacks post (section 1.6).
- **QA and sign-offs**: QA signs off beta 1 build 2 "the day after"; update tests on `release-localtest` in RC week;
  update and functional tests on `release-cdntest` before go-live; another round on release. Release notes go live in
  Nucleus 15 to 30 minutes before go-live. Balrog rule changes need a second release manager's signoff. Checklist
  (above).
- **Ship It** ("Mozilla's internal tool for managing the releases of Firefox and other products",
  https://github.com/mozilla-releng/shipit ): release managers create the release, "Promote RC", schedule "push to
  CDN", then "Schedule push to release at 25%"; merge automation for Merge Day also runs from Ship It (checklist).
- **Release promotion**: "allows us to ship the same compiled binaries that we've already tested". Phases: build,
  promote (localize, make MARs, fill candidates directories), push (to the release directory), ship ("often at a
  limited rollout percentage"). https://firefox-source-docs.mozilla.org/taskcluster/release-promotion.html
- **Bouncer** (`download.mozilla.org`, https://github.com/mozilla-services/go-bouncer ): stable product aliases that
  302 to the CDN. Checked: `?product=firefox-153.9.0esr-complete&os=win64&lang=en-US` redirects to
  `.../releases/153.9.0esr/update/win64/en-US/firefox-153.9.0esr.complete.mar`;
  `?product=firefox-esr-latest-ssl&os=win64&lang=ar` redirects to the Arabic `Firefox Setup 153.9.0esr.exe`. Balrog's
  patch URLs are Bouncer URLs, so MAR downloads already follow redirects.

## 6. Security and privacy defaults relevant to a fork

- **Enterprise policies**: `policies.json` in a `distribution` folder next to the executable (Windows and Linux) or
  `Firefox.app/Contents/Resources/distribution` (macOS); also Group Policy, Intune, macOS profiles; schema in
  `policies-schema.json`. https://mozilla.github.io/policy-templates/ ,
  https://firefox-source-docs.mozilla.org/browser/components/enterprisepolicies/docs/index.html . Relevant policies:
  `AppUpdateURL`, `AppUpdatePin`, `DisableAppUpdate`, `DisableTelemetry`, `DisableSystemAddonUpdate`,
  `ExtensionSettings`, `Preferences` ("Set and lock preferences"). Any active policy shows "Your browser is being
  managed by your organization" in Settings (`browser/components/preferences/preferences.js:1072`,
  `managed-notice` in `preferences.ftl:48`).
- **Locked prefs without policies**: default pref files accept `pref("name", value, locked);` and `sticky`
  (`modules/libpref/parser/src/lib.rs:30`).
- **Autoconfig**: `general.config.filename` names a script in the install folder, with `pref`, `defaultPref`,
  `lockPref` (`extensions/pref/autoconfig/src/prefcalls.js:16` to `70`), sandboxed by default only on beta and
  release channels (`nsReadConfig.cpp:156` to `160`). Mozilla's SUMO page on it did not load (UNVERIFIED there).
- **Telemetry compile-out**: `MOZ_TELEMETRY_REPORTING` defaults to `MOZILLA_OFFICIAL` (`toolkit/moz.configure:1124`);
  `MOZ_DATA_REPORTING` follows it and the health report and Normandy flags (`toolkit/moz.configure:3494` to `3507`).
  The NSIS install and uninstall pings use a separate hard-coded URL (`defines.nsi.in:150`). Whether setting
  `MOZ_TELEMETRY_REPORTING=` (empty) with `MOZILLA_OFFICIAL=1` turns it off: UNVERIFIED (not run).
- **API keys**: key files via `--with-google-safebrowsing-api-keyfile`, `--with-mozilla-api-keyfile`, Google location,
  Bing, Pocket (`toolkit/moz.configure:1149` to `1162`); without a file the value is `no-<name>-key`
  (`build/moz.configure/keyfiles.configure:12`). Safe Browsing URLs carry `%GOOGLE_SAFEBROWSING_API_KEY%`
  (`modules/libpref/init/all.js:3377` to `3401`). Google's terms: `docs/RESEARCH.md` section 3.4.
- **Remote Settings**: default server `https://firefox.settings.services.mozilla.com/v1`, signatures verified
  (`toolkit/modules/AppConstants.sys.mjs:215` to `227`), overridable by `services.settings.server`
  (`services/settings/Utils.sys.mjs:83`); first-run data is shipped as JSON dumps in `services/settings/dumps/`
  ("A bot will update the files automatically"). Whether Mozilla allows forks to use its server: still UNVERIFIED
  (`docs/RESEARCH.md` 3.4).
- **System add-on updates** go to Balrog (`firefox.js:55`, section 3.4).

## 7. What Sadim takes, adapts and leaves out

Summary: take the build system, toolchains, NSIS scripts, updater, MAR format and update.xml format as they are.
Adapt names, keys, URLs and the install scope. Leave out Balrog, Autograph, Ship It, Bouncer, the maintenance
service, partial MARs, PGO, MSIX, Flatpak and Snap until there is a reason.

### 7.1 Per-user NSIS install, Sadim branding, Arabic and English

- **Take** Mozilla's full installer (`installer.nsi`, `uninstaller.nsi`, `shared.nsh`, `common.nsh`). It already
  handles HKCU installs, shortcuts, the `-first-startup` launch, the uninstaller's keep-the-profile rule and RTL.
- **Adapt for per-user only**: set `InstallDir` (`installer.nsi:161`) to a folder under `$LOCALAPPDATA` (the exact
  folder is a `[CONFIRM]`; `%LOCALAPPDATA%\Programs\Sadim` follows the Windows per-user convention, UNVERIFIED
  as a requirement); drop the `${ElevateUAC}` call at `common.nsh:5516` so no UAC prompt appears; build with
  `--disable-maintenance-service` (the service needs admin and trusts a signer name, `defines.nsi.in:56`).
  Patch file: `patches/00xx-sadim-installer-per-user.patch`.
- **Adapt the names**: `browser/branding/sadim/branding.nsi` (copy of `browser/branding/unofficial/branding.nsi`,
  with `BrandFullName "Sadim"`, `CompanyName "Saqr Tech"`, Sadim URLs, no `URLStubDownload*`), bitmaps
  `wizHeader.bmp`, `wizHeaderRTL.bmp` (a mirrored header for Arabic), `wizWatermark.bmp`, icons;
  `browser/branding/sadim/configure.sh` (`MOZ_APP_DISPLAYNAME=Sadim`); `defines.nsi.in` lines 23, 33, 34, 37
  (`AppName`, `DDEApplication`, `AppRegName`, `BrandProductName`); `uninstaller.nsi:738`; and in the mozconfig
  `--with-app-name=sadim`, `MOZ_APP_VENDOR`, `MOZ_APP_PROFILE` so Sadim never shares Firefox's profile folder
  (values `[CONFIRM]`).
- **Leave out**: the stub installer (Mozilla ships none for ESR; leave `MOZ_STUB_INSTALLER` unset), the
  install and uninstall telemetry pings (`defines.nsi.in:150`, `telemetry.nsh`; patch them out), MSI, MSIX.
- **Arabic and English**: Mozilla builds one installer per locale (`AB_CD`). Sadim ships two installers,
  `sadim-<version>-ar.exe` and `sadim-<version>-en-US.exe`, from one multi-locale app build
  (`mach package-multi-locale --locales ar en-US`). Arabic installer strings start from Mozilla's Arabic
  translation of `browser/installer/*.properties`, reviewed by a native writer (Sadim's invariant forbids machine
  translation). RTL needs nothing new: `ar_rtl` is already defined. Whether the Arabic installer shows "Sadim" or
  "سديم" is a `[CONFIRM]`: `$BrandShortName` is one value from `MOZ_APP_DISPLAYNAME`, so an Arabic brand needs a
  per-locale define in `branding.nsi`; that NSIS accepts it from a UTF-8 file is UNVERIFIED.

### 7.2 MAR signing with Sadim's own key

- **Keys**: generate two 4096-bit RSA keys offline. Commit only the public certificates, as
  `toolkit/mozapps/update/updater/release_primary.der` and `release_secondary.der` (replacing Mozilla's). The
  primary private key goes into a GitHub Actions secret (`SADIM_MAR_KEY_PRIMARY`, PEM); the secondary private key
  stays offline only, for recovery or rotation (the updater accepts either, `archivereader.cpp:89` to `92`). Offline
  copies of both in two places. Losing both strands every install.
- **Patch `toolkit/mozapps/update/updater/moz.build:67` to `85`** so every Sadim channel compiles the Sadim
  certificates. Otherwise a channel named `dev` silently compiles Mozilla's `dep1.der` and `dep2.der`, and Sadim's
  dev builds would refuse Sadim's MARs. (Alternative: also overwrite `dep1.der`, `dep2.der` and the nightly pair.)
- **Channel IDs**: `MAR_CHANNEL_ID=sadim-dev` and `ACCEPTED_MAR_CHANNEL_IDS=sadim-dev` for dev;
  `sadim-release` for release. A release build never accepts a dev MAR.
- **Signing in CI**: `MAR_CHANNEL_ID=... ./mach repackage mar` produces the complete MAR through
  `make_full_update.sh`, which calls `$MAR -V <version> -H <channel> -C <dir> -c output.mar <files>`. Pointing `MAR`
  at the Python `mar` (PyPI `mar` 3.2.1) with `-k <key.pem>` would produce a signed MAR in one step, since that tool
  takes the same `-V`, `-H`, `-C`, `-c` flags; this exact wrapping is UNVERIFIED (not run). The fallback is the
  hash-only flow Mozilla uses: `mar --hash sha384`, sign the hash with `openssl`, `mar --add-signature`. Verify every
  MAR in CI against the committed public certificate before upload. Script: `scripts/sign-mar.sh`; the key is
  written to a `RUNNER_TEMP` file and deleted in an `always()` step; the signing job runs only on tags from `main`
  with a protected environment.
- **Leave out**: `--enable-unverified-updates` (never in a shipped build), Autograph, Mozilla's hash-only signing
  service, Authenticode for now (unsigned until M9 per `docs/ARCHITECTURE.md` section 13; `osslsigncode` signs on
  Linux once a certificate exists).

### 7.3 A static update.xml with dev and release channels

- **URL**: patch `build/moz.build:95` to Sadim's update host, keeping Mozilla's path format so the server can read
  version, build ID, target and channel: `https://<sadim-update-host>/update/6/%PRODUCT%/%VERSION%/%BUILD_ID%/%BUILD_TARGET%/%LOCALE%/%CHANNEL%/...`.
  Host and domain `[CONFIRM]`. Do not use `policies.json` for this: it would show "managed by your organization".
- **File format**: Mozilla's, one `<update>` with one `complete` patch: `appVersion`, `displayVersion`, `buildID`,
  `type="minor"`, `detailsURL` (Sadim release notes, Arabic and English), and `URL`, exact `size`, `hashFunction`,
  `hashValue` (sha512, unused by the 153 client but kept for tools and humans). An empty `<updates/>` means "no
  update". Generated by `scripts/make-update-xml.py` from the signed MAR.
- **Hosting option A, Cloudflare Worker (free tier)**: `updates/worker/` (Worker) plus `updates/channels.json`
  (per channel and build target: the current release, the previous one, and a rollout percentage). The Worker parses
  the path, answers `<updates/>` for unknown channels, for the current build ID and for anything newer, and serves the
  MAR from R2 (`docs/RESEARCH.md` section 4) or GitHub Releases. Capacity arithmetic: Workers' free plan allows
  100,000 requests a day; at four checks a day per running install (6-hour interval) that is about 25,000 daily
  installs before the limit.
- **Hosting option B, GitHub Releases only** (once the repository is public): one release per channel used as a
  mailbox, for example tag `channel-release` with asset `update-WINNT_x86_64-msvc-x64.xml`, overwritten on each
  release; the URL template becomes `https://github.com/SaqrCorp/SadimBrowser/releases/download/channel-%CHANNEL%/update-%BUILD_TARGET%.xml`.
  GitHub serves assets through a 302 redirect; the update check is an `XMLHttpRequest` with no redirect restriction,
  but that it works end to end is UNVERIFIED (test in M2). No percentage rollout is possible here.
- **Channels**: `dev` (every merge to `main` that builds, for the owner and testers) and `release`. Each is a
  separate `--enable-update-channel` build with its own MAR channel ID. A `release-test` channel name served by the
  same Worker (like Mozilla's `release-localtest`) lets CI and the owner fetch the next release before users do,
  by switching `channel-prefs.js` in a test install.
- **Prefs to set** (patch `browser/app/profile/firefox.js` or Sadim's branding prefs; which file wins when both set
  a default is UNVERIFIED, so patching `firefox.js` is the safe choice):
  `app.update.background.allowUpdatesForUnelevatedInstallations` true (line 197; required for background updates of
  a per-user install without the maintenance service), `extensions.systemAddon.update.url` empty and
  `extensions.systemAddon.update.enabled` false (lines 55 and 56; Sadim cannot sign system add-ons and its built-in
  add-ons need no signature), `app.update.url.manual` and `app.update.url.details` to Sadim pages,
  `app.update.interval` 21600.
- **Leave out**: Balrog, Bouncer, partial MARs (complete MARs of about 98 MB are fine at Sadim's scale; add partials
  only if bandwidth costs appear), desupport rules, BITS tuning (left on; that BITS works against R2 or GitHub
  downloads is UNVERIFIED).

### 7.4 Staged rollout and rollback without Balrog

- **Staged rollout** in the Worker copies Balrog's per-request dice: if `force=1` is in the query (the user pressed
  Check for updates), always offer; otherwise offer when `Math.random() * 100 < rate`, else answer with the previous
  release or `<updates/>`. Arithmetic for a 25% rate and 4 checks a day: (0.75)^4 is about 32% of running installs
  still not offered after one day, (0.75)^8 about 10% after two. Mozilla's schedule is 25% at go-live and 100% 48
  hours later; Sadim can use the same two steps, edited in `updates/channels.json` by a pull request (the pull
  request review is the second signoff).
- **Static hosting (option B)** cannot do percentages. There, the staged step is the channel: `dev` first, then
  `release` after the owner's smoke list.
- **Rollback**: set the rate to 0 at once (one commit to `channels.json`, deployed by CI). Users already on the bad
  build need a new build: either the previous good source with the **same version and a newer build ID** (accepted by
  the client, `UpdateService.sys.mjs:1956` to `1964`, and by the updater, which only refuses a lower version), or a
  higher version. Never publish an older version: the updater refuses it (`archivereader.cpp:164`) and profiles
  block downgrades. A rollback must not undo a Mozilla security fix; if the bad change is Mozilla's, wait for or
  backport Mozilla's dot release.
- **Version scheme**: keep `MOZ_APP_VERSION` equal to the Firefox ESR version (153.9.0) so add-on compatibility and
  security advisories line up, and put Sadim's own build number in the display version and release notes. Sadim-only
  respins reuse the version with a new build ID. `--with-version-file-path` could give Sadim its own version files;
  its effect on add-on compatibility checks is UNVERIFIED, so it is left out for now.
- **Key rotation** is Sadim's only "watershed": ship a release whose `release_secondary.der` is the new key, wait
  until most installs have it, then sign with the new key.

### 7.5 What CI can afford to test

- **On every build (Linux, minutes)**: verify the MAR signature with the committed certificate and the product
  information (channel ID and version) with the Python `mar` tool; list the MAR (`mar -T`) and compare its files with
  the installer's contents; check `update.xml` against the MAR's size. Cost: negligible next to the 40 to 50 minute
  build.
- **On every release candidate, one real N to N+1 update on Windows** (the check Mozilla's `update-test` does):
  install the current release N silently and per user (`setup.exe /S`), switch its `channel-prefs.js` to
  `release-test`, point it at a local or Worker `update.xml` that offers N+1, then either drive the About dialog with
  Marionette (adapt `testing/update/test_apply_update.py`, MPL-2.0, into `tests/update/test_apply_update.py`) or
  run the update check and restart, and assert that `application.ini` now shows N+1's version and build ID and that
  the browser starts with the same profile. Workflow: `.github/workflows/update-test.yml` on a Windows runner. Time
  per run and whether Blacksmith's Windows runners or GitHub's hosted Windows runners fit the free minutes:
  UNVERIFIED (estimate, not measured: under 15 minutes).
- **Leave out**: Mozilla's update-verify across every older build back to a watershed (Sadim has one previous
  release to support at a time), the macOS and Linux update tests until those platforms ship.

### 7.6 sccache

- **Take** sccache with the GitHub Actions cache backend as Zen does: `SCCACHE_GHA_ENABLED=on`,
  `ac_add_options --with-ccache=sccache` in `mozconfigs/windows-x64`, `RUSTC_WRAPPER=sccache`, export
  `ACTIONS_RESULTS_URL` and `ACTIONS_RUNTIME_TOKEN` in a step. Release builds can use it because Sadim does not use
  PGO (Mozilla's rule: sccache and PGO do not mix). Use `SCCACHE_GHA_RW_MODE=READ_ONLY` on pull requests from forks.
- **Measure before deciding**: the first cold build's time and the cache size it writes (Blacksmith gives 25 GB per
  repository per week, `docs/RESEARCH.md` 3.5). Hit rate shows in the `SCCACHE STATS` block at the end of the build
  log (`SCCACHE_VERBOSE_STATS`). A new ESR point release changes many sources, so the warm-cache gain on release
  builds is UNVERIFIED; it should be larger on repeated dev builds of the same ESR version.
- **Leave out**: PGO and LTO for now. Mozilla's own PGO pipeline for Windows is about two hours of task time on 16,
  60 vCPU and Windows machines (section 1.6) and needs a Windows machine for the training run.

### 7.7 Files Sadim would add or patch

| Path | Add or patch | What |
| --- | --- | --- |
| `mozconfigs/windows-x64` | Add | `--target=x86_64-pc-windows-msvc`, `--enable-bootstrap`, `--with-branding=browser/branding/sadim`, `--enable-update-channel=${SADIM_CHANNEL}`, `--disable-maintenance-service`, `--with-app-name=sadim`, `MAR_CHANNEL_ID`, `ACCEPTED_MAR_CHANNEL_IDS`, `--with-ccache=sccache`, no API key files |
| `browser/branding/sadim/` | Add | `branding.nsi`, `configure.sh`, bitmaps incl. `wizHeaderRTL.bmp`, icons, `pref/firefox-branding.js`, `locales/*/brand.ftl` |
| `toolkit/mozapps/update/updater/release_primary.der`, `release_secondary.der` | Replace | Sadim public MAR certificates |
| `toolkit/mozapps/update/updater/moz.build` | Patch | Sadim certificates for every channel |
| `build/moz.build` | Patch | Update host (line 95) |
| `browser/app/profile/firefox.js` | Patch | Update and system add-on prefs (lines 55, 56, 197) |
| `browser/installer/windows/nsis/installer.nsi`, `defines.nsi.in`, `uninstaller.nsi`, `toolkit/mozapps/installer/windows/nsis/common.nsh` | Patch | Per-user folder, no elevation, Sadim names and registry keys, no install telemetry |
| `patches/README.md` | Update | One reason per patch (Sadim invariant) |
| `scripts/sign-mar.sh`, `scripts/make-update-xml.py` | Add | Sign and verify MARs; write `update.xml` |
| `updates/worker/`, `updates/channels.json` | Add | Update server, rollout rates, rollback switch |
| `tests/update/test_apply_update.py` | Add | Adapted from Mozilla's Marionette update test |
| `.github/workflows/build-windows.yml`, `release.yml`, `update-test.yml` | Add | Build with sccache; sign and publish; N to N+1 test |

## UNVERIFIED items in this file

- Retention of Mozilla's toolchain artifacts in the Taskcluster index for the life of ESR 153.
- `MOZ_TELEMETRY_REPORTING=` (empty) disabling telemetry when `MOZILLA_OFFICIAL=1`.
- `%LOCALAPPDATA%\Programs\Sadim` as a required convention; an Arabic brand name through an NSIS define.
- Python `mar` as a drop-in `MAR` for `make_full_update.sh` with `-k`.
- `update.xml` served through a GitHub Releases redirect; BITS downloads from R2 or GitHub.
- Which default pref file wins between `firefox.js` and branding prefs for the same pref.
- Effect of `--with-version-file-path` on add-on compatibility.
- Windows runner minutes for an N to N+1 update test.
- The warm-cache gain of sccache on ESR point-release builds.
- Removal of Sadim's scheduled background update task if the default browser agent is not built (the uninstaller
  relies on `default-browser-agent.exe uninstall`, `uninstaller.nsi:427` to `433`).
- SUMO pages (ESR life cycle, autoconfig, Linux install): did not load.
- Mozilla's permission for forks to use Remote Settings (carried over from `docs/RESEARCH.md`).

## Sources

Web pages (opened 2026-12-10):

- https://firefox-source-docs.mozilla.org/update-infrastructure/index.html
- https://mozilla-balrog.readthedocs.io/en/latest/database.html
- https://firefox-source-docs.mozilla.org/taskcluster/balrog.html
- https://firefox-source-docs.mozilla.org/taskcluster/partials.html
- https://firefox-source-docs.mozilla.org/taskcluster/signing.html
- https://firefox-source-docs.mozilla.org/taskcluster/release-promotion.html
- https://firefox-source-docs.mozilla.org/tools/update-verify/index.html
- https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/Concepts.html
- https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/BackgroundUpdates.html
- https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/MarFiles.html
- https://firefox-source-docs.mozilla.org/toolkit/mozapps/update/docs/SettingUpAnUpdateServer.html
- https://firefox-source-docs.mozilla.org/build/buildsystem/toolchains.html
- https://firefox-source-docs.mozilla.org/build/buildsystem/pgo.html
- https://firefox-source-docs.mozilla.org/build/buildsystem/sccache.html
- https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/index.html
- https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/InstallerBuild.html
- https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/StubConfig.html
- https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/FullConfig.html
- https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/Helper.html
- https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/MSIX.html
- https://firefox-source-docs.mozilla.org/browser/components/enterprisepolicies/docs/index.html
- https://firefox-source-docs.mozilla.org/contributing/pocket-guide-shipping-firefox.html
- https://wiki.mozilla.org/Release_Management/Release_Process (via the MediaWiki API)
- https://wiki.mozilla.org/Release_Management/Release_Process_Checklist_Documentation (via the API)
- https://wiki.mozilla.org/Release_Management/Chemspill (via the API)
- https://wiki.mozilla.org/Release_Management/ESR_Landing_Process (via the API)
- https://wiki.mozilla.org/Release_Management/Calendar (via the API)
- https://wiki.mozilla.org/ReleaseEngineering/Funsize (via the API)
- https://hacks.mozilla.org/2018/03/shipping-a-security-update-of-firefox-in-less-than-a-day/
- https://mozilla.github.io/policy-templates/
- https://whattrainisitnow.com/api/release/schedule/?version=163 , https://whattrainisitnow.com/api/esr/releases/
- https://github.com/mozilla-releng/build-mar (README, `src/mardor/cli.py`, `signing.py`), https://pypi.org/project/mar/
- https://github.com/mozilla-releng/shipit , https://github.com/mozilla-services/go-bouncer
- https://github.com/mozilla/sccache/blob/main/docs/GHA.md
- https://raw.githubusercontent.com/zen-browser/desktop/dev/configs/common/mozconfig
- https://raw.githubusercontent.com/mozilla-releng/fxci-config/main/worker-pools.yml
- https://firefox-ci-tc.services.mozilla.com/tasks/groups/Un_GtcjkR0aybOcBsXBVnA (Taskcluster API)
- https://github.com/mtrojnar/osslsigncode
- https://docs.github.com/en/repositories/releasing-projects-on-github/linking-to-releases
- https://flathub.org/api/v2/appstream/org.mozilla.firefox
- Live answers: `https://aus5.mozilla.org/update/6/Firefox/...` (section 4.2), `https://download.mozilla.org/?product=...`
  (section 5), `https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/` and `.../candidates/153.8.0esr-candidates/`,
  `https://packages.mozilla.org/apt/dists/mozilla/`
- Not loaded: https://support.mozilla.org/en-US/kb/firefox-esr-release-cycle and other SUMO pages (bot check)

Source tree files (Firefox 153.9.0; prefix each path with
`https://github.com/mozilla-firefox/firefox/blob/FIREFOX_153_9_0esr_RELEASE/`; each file was compared with the tag
and was identical):

- Build: `browser/config/mozconfigs/win64/release`, `.../common-opt`, `.../common-win64`, `.../profile-generate`,
  `build/mozconfig.common`, `build/mozconfig.cache`, `build/moz.configure/init.configure`,
  `build/moz.configure/bootstrap.configure`, `build/moz.configure/windows-toolchain.configure`,
  `build/moz.configure/lto-pgo.configure`, `build/moz.configure/keyfiles.configure`, `build/vs/vs2026.yaml`,
  `toolkit/moz.configure`, `browser/moz.configure`, `moz.configure`, `python/mozboot/mozboot/util.py`,
  `python/mozbuild/mozbuild/mach_commands.py`
- CI: `taskcluster/kinds/build/windows.yml`, `taskcluster/kinds/build/kind.yml`,
  `taskcluster/kinds/instrumented-build/kind.yml`, `taskcluster/kinds/generate-profile/kind.yml`,
  `taskcluster/kinds/toolchain/clang.yml`, `taskcluster/kinds/toolchain/rust.yml`,
  `taskcluster/kinds/toolchain/misc.yml`, `taskcluster/kinds/fetch/toolchains.yml`,
  `taskcluster/kinds/release-flatpak-push/kind.yml`, `taskcluster/kinds/update-test/kind.yml`,
  `taskcluster/gecko_taskgraph/transforms/build.py`, `taskcluster/gecko_taskgraph/transforms/mar_signing.py`,
  `taskcluster/gecko_taskgraph/transforms/repackage_signing.py`, `taskcluster/gecko_taskgraph/util/signed_artifacts.py`,
  `taskcluster/docker/snap-coreXX-build/run.sh`
- Installer: `browser/installer/windows/nsis/installer.nsi`, `uninstaller.nsi`, `stub.nsh`, `shared.nsh`,
  `defines.nsi.in`, `browser/branding/official/branding.nsi`, `browser/branding/unofficial/`,
  `toolkit/mozapps/installer/windows/nsis/common.nsh`, `locales.nsi`, `locale-fonts.nsh`, `preprocess-locale.py`,
  `browser/installer/windows/msix/AppxManifest.xml.in`, `browser/locales/en-US/installer/`,
  `python/mozbuild/mozbuild/repackaging/flatpak.py`, `deb.py`, `mar.py`, `browser/installer/linux/app/flatpak/metadata.in`,
  `build/docs/flatpak.rst`
- Updates and signing: `build/application.ini.in`, `build/moz.build`, `build/update-settings.ini`,
  `build/moz.configure/update-programs.configure`, `browser/app/profile/channel-prefs.js`,
  `browser/app/profile/firefox.js`, `browser/branding/official/pref/firefox-branding.js`,
  `browser/branding/unofficial/pref/firefox-branding.js`, `toolkit/modules/UpdateUtils.sys.mjs`,
  `toolkit/mozapps/update/UpdateService.sys.mjs`, `toolkit/mozapps/update/BackgroundUpdate.sys.mjs`,
  `toolkit/mozapps/update/updater/moz.build`, `updater-common.build`, `archivereader.cpp`, `updater.cpp`,
  `gen_cert_header.py`, `release_primary.der`, `release_secondary.der`, `toolkit/mozapps/update/common/registrycertificates.cpp`,
  `toolkit/components/maintenanceservice/moz.build`, `modules/libmar/sign/mar_sign.c`,
  `modules/libmar/verify/mar_verify.c`, `modules/libmar/tool/mar.c`, `modules/libmar/tool/moz.build`,
  `tools/update-packaging/make_full_update.sh`, `tools/update-programs/mach_commands.py`,
  `tools/update-verify/release/replace-updater-certs.py`, `testing/update/mach_commands.py`,
  `testing/update/test_apply_update.py`, `toolkit/xre/nsAppRunner.cpp`
- Add-ons, prefs, privacy: `toolkit/mozapps/extensions/internal/XPIDatabase.sys.mjs`, `XPIProvider.sys.mjs`,
  `XPIInstall.sys.mjs`, `modules/libpref/parser/src/lib.rs`, `modules/libpref/init/all.js`,
  `extensions/pref/autoconfig/src/nsReadConfig.cpp`, `extensions/pref/autoconfig/src/prefcalls.js`,
  `toolkit/modules/AppConstants.sys.mjs`, `services/settings/Utils.sys.mjs`, `services/settings/dumps/readme.md`,
  `browser/components/preferences/preferences.js`, `browser/components/shell/ShellService.sys.mjs`,
  `toolkit/modules/FirstStartup.sys.mjs`, `browser/components/BrowserContentHandler.sys.mjs`
