# Firefox release machinery: stub installer, post-update page, partials, forks

Date: 2026-12-11. Research for Sadim (Firefox ESR 153.9.0 fork). Research only; no repository change.

This file adds to `docs/research/firefox-engineering.md` sections 2 (2.1 installer types, 2.2 scope, 2.6 hard-coded
values), 3.2 (MAR signing), 4 (updates) and 5 (release process), and to `docs/research/firefox-forks.md`. It does not
repeat them; it cites them as "eng 4.7" or "forks, Zen". Firefox source paths are at tag `FIREFOX_153_9_0esr_RELEASE`
of `github.com/mozilla-firefox/firefox` (the tag exists; every file below returned HTTP 200 from
`raw.githubusercontent.com` at that tag) and line numbers are from those files. Claims not confirmed in an opened
source are marked UNVERIFIED.

## Firefox: stub installer

### What it is and when Mozilla builds it

- The stub is `setup-stub.exe`, compiled from `browser/installer/windows/nsis/stub.nsi` (`OutFile "setup-stub.exe"`,
  `stub.nsi:6`), which includes `stub.nsh` (`stub.nsi:33`), `stub_helpers.nsh` (`stub.nsi:34`) and
  `stub_shared_defs.nsh` (`stub.nsi:23`) [F1] [F2] [F3]. Almost all logic is in `stub.nsh` (1,581 lines); `stub.nsi`
  is 211 lines.
- Configure turns the stub on only for a Windows, **32-bit**, non-debug build on the `nightly`, `nightly-try`,
  `aurora`, `beta` or `release` channel: `requires_stub_installer` returns False when `have_64_bit`
  (`browser/moz.configure:34` to `35`) or when the channel is not in that list (`browser/moz.configure:36` to `37`),
  then `imply_option("MOZ_STUB_INSTALLER", True, ...)` (`browser/moz.configure:52`); in automation it also requires
  `USE_STUB_INSTALLER` in the environment (`browser/moz.configure:43` to `47`) [F11]. So **no ESR build makes a stub**,
  and one x86 stub serves every architecture (it picks the download, below).
- Confirmed on Mozilla's servers on 2026-12-11: `archive.mozilla.org/pub/firefox/releases/153.9.0esr/win32/en-US/`
  lists only `Firefox Setup 153.9.0esr.exe` and `.msi`; `.../162.0/win32/en-US/` lists `Firefox Installer.exe`.
  Bouncer: `?product=firefox-stub&os=win&lang=en-US` redirects to `.../162.0/win32/en-US/Firefox%20Installer.exe`;
  `?product=firefox-esr-stub&os=win&lang=en-US` returns HTTP 404 [F20]. This confirms eng 7.1 ("Mozilla ships none
  for ESR") from the source and the servers.
- Size: `Firefox Installer.exe` for 162.0 is **508,168 bytes** (en-US) and 508,424 bytes (ar) (`content-length` of
  HEAD requests to archive.mozilla.org, 2026-12-11) [F20]. The full installer it replaces is about 82 MB
  (`162.0/win32/en-US` listing shows `Firefox Setup 162.0.exe` at 82M) [F20].

### How it is built

- `mach package` on Windows with a ZIP package runs `$(MAKE) -C windows ZIP_IN=... installer`
  (`toolkit/mozapps/installer/packager.mk:139` to `141`) [F21b].
- The `$(CONFIG_DIR)/setup.exe::` rule runs makensis on `installer.nsi`, and also on `stub.nsi` when
  `MOZ_STUB_INSTALLER` is defined (`toolkit/mozapps/installer/windows/nsis/makensis.mk:55` to `62`) [F8].
- The `installer::` rule then calls `mach repackage installer` twice: once for the full installer with `--package`
  and `app.tag`, and, `ifdef MOZ_STUB_INSTALLER`, once with `--tag browser/installer/windows/stub.tag`,
  `--setupexe $(CONFIG_DIR)/setup-stub.exe`, the same `--sfx-stub` and no `--package`
  (`makensis.mk:64` to `82`). The output name is `$(PKG_STUB_BASENAME).exe`, where `PKG_STUB_BASENAME =
  $(PKG_BASENAME).installer-stub` (`toolkit/mozapps/installer/package-name.mk:23`) [F8] [F13].
- There is no "stub" flag on `mach repackage installer`. Its arguments are `--tag`, `--setupexe`, optional
  `--package`, `--output`, `--package-name`, `--sfx-stub`, `--use-upx` (`python/mozbuild/mozbuild/mach_commands.py:3119`
  to `3177`) [F10]. A stub is simply "no `--package`": `repackage_installer` only unzips a package when one is given
  and always copies `setupexe` next to it before `archive_exe` builds the 7-Zip SFX
  (`python/mozbuild/mozbuild/repackaging/installer.py:36` to `51`) [F9]. `stub.tag` tells the SFX to run
  `setup-stub.exe` (`browser/installer/windows/stub.tag:2` to `3`, `Title="Mozilla Firefox"`,
  `RunProgram="setup-stub.exe"`) [F12].
- Mozilla's CI does the same through the `installer-stub` package format: `mach repackage installer --tag
  {stub-installer-tag} --sfx-stub {sfx-stub}` with `setupexe: setup-stub.exe`, output `target.stub-installer.exe`
  (`taskcluster/gecko_taskgraph/transforms/repackage.py:299` to `310`), added when the task has the `stub-installer`
  attribute (`repackage.py:660` to `666`) [F14].
- Needs: 7-Zip (`archive_exe`, eng 2.1), the SFX module `other-licenses/7zstub/firefox/7zSD.Win32.sfx` (or ARM64)
  (`browser/installer/windows/Makefile.in:8` to `12`), UPX when `UPX` or `MOZ_AUTOMATION` is set (`makensis.mk:13`
  to `19`), the branding `stubinstaller/` files `bgstub.jpg`, `installing_page.css`, `profile_cleanup_page.css`
  (`Makefile.in:47` to `56`) and the HTML pages `nsis/content/installing.html`, `installing.js`,
  `profile_cleanup.html`, `profile_cleanup.js`, `stub_common.css`, `stub_common.js` (`Makefile.in:14` to `21`) [F7].
- NSIS plugins: the build copies 17 custom plugins for every installer, including `ApplicationID`, `CertCheck`,
  `ExecInExplorer`, `InetBgDL`, `nsJSON`, `UAC`, `WebBrowser` (`makensis.mk:31` to `49`) [F8]. The plugin calls in
  `stub.nsi`, `stub.nsh`, `stub_helpers.nsh` and `telemetry.nsh` are only `WebBrowser`, `InetBgDL`, `CertCheck`,
  `nsJSON`, `UAC`, `AppAssocReg` and NSIS's built-in `System` (counted with grep on 2026-12-11) [F1] [F2] [F3] [F17];
  `CityHash` is used through the common macro `InitHashAppModelId` (`common.nsh:7288`) [F18]. **`ExecInExplorer` and
  `ApplicationID` are not called by the stub.** The comment "Required Plugins" in `stub.nsh:5` to `10` lists
  AppAssocReg, CertCheck, InetBgDL, ShellLink, UAC and is incomplete (it omits WebBrowser and nsJSON).

### What it downloads, and from where

- The URL comes from the branding file. Official branding: `URLStubDownloadX86
  "https://download.mozilla.org/?os=win&lang=${AB_CD}&product=firefox-latest"`, `URLStubDownloadAMD64` with
  `os=win64`, `URLStubDownloadAArch64` with `os=win64-aarch64` (`browser/branding/official/branding.nsi:22` to `24`)
  [F4]. The unofficial branding has the same three (`browser/branding/unofficial/branding.nsi:17` to `19`) [F5]. On a
  beta channel `stub.nsh:242` to `255` replaces them with `product=firefox-beta-latest` [F2].
- So the stub downloads the **full installer** through Bouncer's `firefox-latest` alias, not a `-stub` product (the
  `-stub` product is how mozilla.org serves the stub itself). Checked: `?product=firefox-latest&os=win64&lang=en-US`
  redirects to `.../releases/162.0/win64/en-US/Firefox%20Setup%20162.0.exe` [F20].
- `URLStubDownloadAppend` adds `-f${FunnelcakeVersion}` to the product only when a funnelcake build defines it;
  otherwise it is empty (`defines.nsi.in:8` to `19`) [F6].
- `GetDownloadURL` (`stub.nsh:1335` to `1363`) picks the define for `$ArchToInstall` and appends
  `URLStubDownloadAppend` (`stub.nsh:1340` to `1346`); a `partner.ini` next to the stub with `[DownloadURL]
  AMD64/AArch64/X86` overrides it (`stub.nsh:1348` to `1359`, `PARTNER_INI "$EXEDIR\partner.ini"` at `stub.nsh:208`)
  [F2].
- Architecture (`GetArchToInstall`, `stub.nsh:1269` to `1333`): AArch64 if the machine is native ARM64 (1282 to
  1285); otherwise x86 unless the OS is native AMD64 (1287 to 1289), RAM is above 2 GB (`RAM_NEEDED_FOR_64BIT
  0x80000000`, `stub.nsh:201`; check at 1291 to 1297) and two Lenovo programs are absent (1299 to 1307); then AMD64
  (1309). With a `partner.ini` that only has an X86 URL it falls back to x86 (1311 to 1332) [F2].
- Language: there is no runtime choice. Each stub is built for one locale and the URL carries `lang=${AB_CD}`
  (`branding.nsi:22` to `24`) [F4]; `AB_CD` is one value per installer (eng 2.5). Right to left: `getTextDirection`
  returns `rtl` when `${AB_CD}_rtl` is defined (`stub.nsh:346` to `353`) and `.onGUIInit` mirrors the window
  (`stub.nsh:1568` to `1573`) [F2].
- Other network calls: `GetLatestReleasedVersion` fetches `https://product-details.mozilla.org/1.0/firefox_versions.json`
  with a half-second budget (`stub.nsh:1214` to `1233`) to decide the profile clean-up prompt; the `release` channel
  reads `LATEST_FIREFOX_VERSION` (`stub.nsh:1238` to `1249`) [F2]. At the end it sends an install ping
  (`SendPing`, `stub.nsh:741` to `796`; `nsJSON::Set /http ping` in `telemetry.nsh:48` to `54`) to
  `TELEMETRY_BASE_URL` `https://incoming.telemetry.mozilla.org/submit` (`defines.nsi.in:150`, `telemetry.nsh:66` to
  `68`), with `installer_type` `stub` (`telemetry.nsh:315` to `320`) [F6] [F17].

### What the user sees (one screen)

- Pages: `createProfileCleanup`, `createInstall`, `instfiles` (`stub.nsi:36` to `38`) [F1]. There is **no options
  page and no options button** in 153.9.0: the shortcuts choice `$CheckboxShortcuts` is set to 1 in `CommonOnInit`
  (`stub.nsh:1459`) and no page shows it [F2].
- Before any window: Windows 10 or later and SSE2 are required, else a message box and a help page
  (`stub.nsh:1382` to `1403`); then `${ElevateUAC}` asks for elevation if the user can elevate (`stub.nsh:1415` to
  `1416`, `NONADMIN_ELEVATE` at `stub.nsh:205`). With `/Prompt` on the command line a Yes/No task dialog asks first
  (`stub.nsi:153` to `160`) [F1] [F2].
- Optional clean-up page: only when an old default profile exists. "Re-install" when no install is found, "Update"
  (paveover) when the profile was last used more than two versions ago (`ShouldPromptForProfileCleanup`,
  `stub.nsh:1068` to `1201`; skip at `stub_helpers.nsh:15` to `18`) [F2] [F3]. Strings `STUB_CLEANUP_*`
  (`nsisstrings.properties:21` to `25`) [F16].
- Install page: an HTML page shown by the `WebBrowser` plugin (`stub.nsh:476` to `479`): background image, the label
  "Now installing…" (`STUB_INSTALLING_LABEL2`), a progress bar and three rotating blurbs (`installing.html:19` to
  `35`; blurbs change every 20 s, progress polled every 250 ms, `installing.js:7` to `44`) [F15] [F16]. Install,
  Back and Cancel buttons are hidden (`stub.nsh:414` to `425`).
- Progress bar steps: 0 to 300 of 500 for the download, to 475 for the install, to 500 when the browser window
  appears (`stub.nsh:194` to `197`) [F2]. Closing the window during the download shows "Do you want to install
  Firefox?" with Install and Cancel (`stub.nsi:177` to `207`; `STUB_CANCEL_PROMPT_*`,
  `nsisstrings.properties:43` to `46`) [F1] [F16].
- Default folder: `$PROGRAMFILES64\${BrandFullName}` for 64-bit (`stub.nsh:223` to `224`, set at 1405 to 1411), an
  existing install's folder if found (1418 to 1441), and `%LOCALAPPDATA%\${BrandFullName}\` when the folder is not
  writable (1508 to 1517; eng 2.2 already notes this) [F2].

### How it verifies the download

- **No hash.** After the download finishes, the stub opens the file read-only to stop changes (`stub.nsh:610` to
  `616`) and calls `CertCheck::CheckPETrustAndInfoAsync "$PLUGINSDIR\download.exe" "${CertNameDownload}"
  "${CertIssuerDownload}"` (`stub.nsh:625` to `627`) [F2].
- `OnCertCheck` waits up to 30 s (`PreinstallCertCheckMaxWaitSec 30`, `stub.nsh:167`; timeout at 648 to 653) and
  fails with `ERR_PREINSTALL_CERT_UNTRUSTED` (21), `_ATTRIBUTES` (22) or both (23) when Windows does not trust the
  Authenticode signature or the signer name or issuer differ (`stub.nsh:640` to `678`; codes at 119 to 133) [F2].
  The expected values are `CertNameDownload "Mozilla Corporation"` and `CertIssuerDownload "DigiCert Trusted G4 Code
  Signing RSA4096 SHA384 2021 CA1"` (`official/branding.nsi:29` to `31`; the unofficial branding has the same, lines
  24 to 26) [F4] [F5].
- Download retries: up to 9 retries 3 s apart, resuming on a dropped connection (`stub.nsh:155` to `161`, 520 to
  553) [F2].

### Hand-off to the full installer

- `LaunchFullInstaller` (`stub.nsh:680` to `739`) writes `$PLUGINSDIR\config.ini` with `[Install]`
  `InstallDirectoryPath`, `StartMenuShortcuts=true`, `TaskbarShortcut`, `DesktopShortcut`, `DesktopLauncher` and
  `MaintenanceService` (true only when built with the service and the user is an admin, 707 to 715 and 1462 to
  1473), then runs `Exec "download.exe /LaunchedFromStub /INI=$PLUGINSDIR\config.ini"` (`stub.nsh:737`) [F2].
- `/INI=` alone makes the full installer silent: "Any valid command-line option triggers a silent installation"
  (`common.nsh:5355` to `5362`) [F18]. `/LaunchedFromStub` stops the full installer from copying post-signing data
  and from sending its own ping, which the stub sends (`installer.nsi:764` to `772`, `1015` to `1024`) [F19].
- The stub watches `install.log` in the install folder; when the full installer releases it the install is done
  (`CheckInstall`, `stub.nsh:806` to `849`; timeout after about 240 s, `stub.nsh:176` to `180`). It then launches
  `firefox.exe -first-startup` (or `-reset-profile -migration -first-startup` after the clean-up checkbox) and waits
  up to 10 s for the window (`stub.nsh:964` to `1031`) [F2].

### What a fork must change

Beyond eng 2.6 (`CertNameDownload` and the `download.mozilla.org` URLs in `branding.nsi`):

| Item | Where | Why |
| --- | --- | --- |
| Download URLs x3 | `branding.nsi` `URLStubDownloadX86/AMD64/AArch64` [F4] | Point at the fork's full installers per arch and language |
| Manual download page, system requirements | `URLManualDownload`, `URLSystemRequirements` (`official/branding.nsi:25` to `26`) [F4]; `URLWinPre10NeedsEsr115` (`defines.nsi.in:158`) [F6] | Mozilla pages |
| Signer name and issuer | `CertNameDownload`, `CertIssuerDownload` (`branding.nsi:29` to `31`) [F4] | The stub refuses anything not signed by them |
| Latest-version lookup | `product-details.mozilla.org` and the channel keys (`stub.nsh:1214`, `1238` to `1249`) [F2] | Mozilla service |
| Install ping | `TELEMETRY_BASE_URL` (`defines.nsi.in:150`), `SendPing` (`stub.nsh:741`) [F6] [F2] | Mozilla telemetry |
| Hard-coded Mozilla paths | mutex `Mozilla${BrandFullNameInternal}StubInstallerMutex` (`stub.nsi:167`); `$LOCALAPPDATA\Mozilla\Firefox` (`stub.nsh:484`); `$APPDATA\Mozilla\Firefox\profiles.ini` (`stub.nsh:1094` to `1108`); `HKCR\FirefoxURL*` (`stub.nsh:1139`); `Software\Mozilla\${BrandFullNameInternal}` (`stub.nsh:1159` to `1162`, `1422` to `1434`); `Software\Mozilla\${AppName}\TaskBarIDs` (`stub.nsh:1562`) [F1] [F2] | Would read Firefox's profile and install |
| Machine-wide default and UAC | `DefaultInstDir64bit "$PROGRAMFILES64\..."` (`stub.nsh:224`), `${ElevateUAC}` (`stub.nsh:1416`) [F2] | Sadim installs per user only (AGENTS.md section 4) |
| SFX title | `stub.tag:2` `Title="Mozilla Firefox"` [F12] | Name |
| Strings and art | `STUB_*` in `browser/locales/en-US/installer/nsisstrings.properties` (lines 21 to 46) [F16], compiled to `nsisstrings.nlf` by `preprocess-locale.py --preprocess-single-file` (`Makefile.in:79` to `82`) [F7]; `stubinstaller/` images and CSS in the branding folder | "Blocks trackers automatically" and other Firefox claims |
| Configure gate | `browser/moz.configure:29` to `52` [F11] | No stub for 64-bit or for unlisted channels such as `release` named otherwise; a fork needs a 32-bit build or a patch |

Sadim cannot use the stub as it stands: the check in `OnCertCheck` needs a trusted Authenticode signature
(`stub.nsh:659` to `675`), and Sadim's installers are unsigned until M9 (eng 7.2). Removing the check would make the
stub run an unverified download.

## Firefox: the page after an update

### Where the decision is made

`BrowserContentHandler.getFirstWindowArgs()` (`browser/components/BrowserContentHandler.sys.mjs:794` to `1112`)
computes the first window's pages [F21].

1. It reads the profile's `browser.startup.homepage_override.mstone` into `old_mstone` (default `"unknown"`) and
   `...buildID` into `old_buildId` **before** updating them (`BrowserContentHandler.sys.mjs:809` to `821`) [F21].
2. `needHomepageOverride()` (`:157` to `212`) returns `OVERRIDE_NONE` if the saved mstone is `"ignore"` (`:163` to
   `165`); `OVERRIDE_NEW_MSTONE` when `Services.appinfo.platformVersion` differs from the saved mstone and one was
   saved (`:176` to `198`); `OVERRIDE_NEW_PROFILE` when none was saved; `OVERRIDE_NEW_BUILD_ID` when only the build
   ID differs (`:201` to `209`). It **writes the new mstone and build ID at once** (`:188` to `196`, `:202` to
   `207`), so a page is considered once per profile per version change [F21].
3. Only `OVERRIDE_NEW_MSTONE` can show a post-update page (`:844` to `1004`). `OVERRIDE_NEW_BUILD_ID` (same version,
   new build) sends the update ping and enables LaterRun but sets no page (`:1005` to `1028`) [F21].
4. In the mstone branch: `overridePage = formatURLPref("startup.homepage_override_url")` (`:853` to `855`); `update =
   UpdateManager.lastUpdateInstalled()` (`:866`, via `spinForLastUpdateInstalled`, `:434` to `436`). The update is
   dropped and the page set to null when `update.platformVersion <= old_mstone` or `update.appVersion` is newer than
   the running version (`:870` to `880`). Then, when `update.appVersion > old_mstone` (`:946` to `949`),
   `overridePage = getPostUpdateOverridePage(update, overridePage, nimbusWNP, disableWNP)` (`:950` to `955`) [F21].
5. `getPostUpdateOverridePage` (`:228` to `263`): returns `""` if `disableWnp` (`:234` to `236`); returns the default
   (the pref value) if the update has **no `actions`** (`:239` to `244`); returns `""` if `actions` contains `silent`
   or does not contain `showURL` (`:248` to `250`); returns the default if the policy feature `postUpdateCustomPage`
   is disallowed (`:254` to `256`); returns the Nimbus page if any (`:258` to `260`); else returns
   **`update.getProperty("openURL") || defaultOverridePage`** (`:262`) [F21].
6. `overridePage = overridePage.replace("%OLD_VERSION%", old_mstone)` (`:1002`) [F21].
7. The page is returned even when the session will be restored: only the start page is dropped in that case
   (`:1105` to `1111`) [F21]. That SessionStore then keeps the page next to the restored tabs is UNVERIFIED (not
   run).

### How `actions` and `openURL` reach that code

- `Update` keeps a fixed list of attribute names (`_attrNames`, `toolkit/mozapps/update/UpdateService.sys.mjs:2305`
  to `2324`). Any other `<update>` attribute, such as `actions` and `openURL`, is stored with
  `this.setProperty(attr.name, attr.value)` (`UpdateService.sys.mjs:2424` to `2428`) and read back with
  `getProperty` (`:2652` to `2663`) [F22].
- `serialize()` writes every present property back as an attribute (`UpdateService.sys.mjs:2567` to `2571`), so
  `actions` and `openURL` survive in `active-update.xml` and `updates.xml` across the restart [F22].
- `lastUpdateInstalled()` returns the update installed at this startup, else the newest history entry in state
  `succeeded` (`UpdateService.sys.mjs:4902` to `4908`) [F22]. When an update has just succeeded, its
  `platformVersion` is set to `Services.appinfo.platformVersion` (`UpdateService.sys.mjs:4714` to `4722`, bug
  1889785), so update.xml does not need a `platformVersion` attribute for step 4 [F22].
- No other file in `toolkit/mozapps/update/` reads `actions` or `openURL` (grep of `UpdateService.sys.mjs` on
  2026-12-11 found none) [F22].

### `%OLD_VERSION%` and other substitutions

- Firefox fills `%OLD_VERSION%` itself, with `old_mstone`, the profile's previous `platformVersion`
  (`BrowserContentHandler.sys.mjs:814` to `817`, `:1002`) [F21]. It applies to whatever page was chosen, including an
  `openURL` from update.xml. It is `String.replace` with a string, so **only the first occurrence** is replaced.
- `openURL` is not passed through the URL formatter, so `%LOCALE%`, `%VERSION%` and others stay literal in it
  (`:262` returns the property unchanged). The pref `startup.homepage_override_url` is formatted
  (`formatURLPref`, `:853` to `855`), and the formatter leaves unknown keys such as `%OLD_VERSION%` in place for step 6
  ("Couldn't find value for key", `return aMatch`, `toolkit/components/urlformatter/URLFormatter.sys.mjs:139` to `149`)
  [F21] [F23].
- Mozilla uses this today. Balrog's live answer on 2026-12-11 to Firefox 161.0 (build 20261118180411, win64, en-US,
  release, `force=1`): `<update actions="showURL" appVersion="162.0" ...
  openURL="https://www.firefox.com/en-US/whatsnew/162/?oldversion=%OLD_VERSION%&amp;utm_medium=firefox-desktop&amp;utm_source=update&amp;utm_campaign=162">`
  [F29]. The locale is written into the URL by the server, not by the client.
- For Sadim the two versions are the same string: `platformVersion` comes from `config/milestone.txt` (`153.9.0`) and
  `appinfo.version` from `browser/config/version.txt` (`153.9.0`); the display version is `153.9.0esr`
  (`version_display.txt`) [F28].

### What turns it off

| Condition | Effect | Source |
| --- | --- | --- |
| `browser.startup.homepage_override.mstone` = `ignore` | No override at all | `BrowserContentHandler.sys.mjs:163` to `165` [F21]; Sadim's Tor window profile sets it (`components/tor/profile/tor-window-prefs.js:83`) |
| `startup.homepage_override_nimbus_disable_wnp` true | No post-update page | `BrowserContentHandler.sys.mjs:909` to `912`, `:234` to `236` [F21]; default false (`browser/app/profile/firefox.js:3542`) [F25] |
| update.xml has no `actions` | The pref `startup.homepage_override_url` is shown; it is `""` in official and unofficial branding (`firefox-branding.js:7` in both) and in Sadim (`settings/prefs.js:20`), so nothing | `:239` to `244` [F21] [F26] |
| `actions` contains `silent`, or lacks `showURL` | Nothing | `:248` to `250` [F21] |
| Policy `OverridePostUpdatePage` | Sets and locks `startup.homepage_override_url` and disallows `postUpdateCustomPage`, so `openURL` is ignored and the policy URL (or nothing) is shown | `browser/components/enterprisepolicies/Policies.sys.mjs:2392` to `2401` [F24]; `:254` to `256` [F21] |
| No `succeeded` update record (for example the user ran a full installer over the old version) | The pref only (`""` for Sadim), nothing | `:866`, `:946` to `949` [F21]; `UpdateService.sys.mjs:4902` to `4908` [F22] |
| Same version, new build ID (a Sadim respin or rollback build) | `OVERRIDE_NEW_BUILD_ID`, no page | `:201` to `209`, `:1005` to `1028` [F21] |
| `update.appVersion` not above `old_mstone`, or above the running version | Nothing | `:870` to `880`, `:946` to `949` [F21] |
| Nimbus URL | Replaces `openURL` only for `https` on `www.mozilla.org`, `www.mozilla.com`, `www.firefox.com` (`:923` to `944`); default `""` (`firefox.js:3537`) and Sadim locks studies off | [F21] [F25] |

There is no pref named `app.update.disableWNP` or `browser.startup.homepage_override.enabled` in these files (grep of
`firefox.js` and `BrowserContentHandler.sys.mjs` for `homepage_override` and `wnp` on 2026-12-11) [F21] [F25].

### Answer for Sadim's Worker

If Sadim's Worker answers 153.9.0 with
`<update appVersion="153.10.0" ... actions="showURL" openURL="https://sadimbrowser.sqr.workers.dev/update-log/?to=153.10.0">`,
then after the update is applied and the browser restarts, each profile opens that URL once on its first start of
153.10.0, provided all of these hold:

1. The update was installed by the updater, so a `succeeded` record exists (`UpdateService.sys.mjs:4714` to `4722`,
   `4902` to `4908`).
2. The profile's saved mstone (153.9.0) differs from the new `platformVersion` (153.10.0) and is not `ignore`
   (`BrowserContentHandler.sys.mjs:163` to `198`).
3. `153.10.0 > old_mstone` and `153.10.0 <= Services.appinfo.version` (`:870` to `880`, `:946` to `949`).
4. `startup.homepage_override_nimbus_disable_wnp` is false (default) and no `OverridePostUpdatePage` policy is active
   (`:234` to `236`, `:254` to `256`).
5. `actions` contains `showURL` and not `silent` (`:248` to `250`).

It shows only once per profile because the mstone pref is written on that start (`:188` to `196`). Firefox does not
restrict the `openURL` host (no check on that path, `:262`); Sadim's update host and website share
`sadimbrowser.sqr.workers.dev` (owner, 2026-12-11), so the question does not arise.

**Can the URL carry the old version?** Yes, without Worker changes: write the literal `%OLD_VERSION%` into the
attribute, for example
`openURL="https://sadimbrowser.sqr.workers.dev/update-log/?from=%OLD_VERSION%&amp;to=153.10.0"`. Firefox replaces the
first `%OLD_VERSION%` with the profile's previous version, `153.9.0` (`:1002`), as Mozilla does with
`?oldversion=%OLD_VERSION%` [F29]. Put it once only.

**The Worker alternative is also sound, with one difference.** The request path carries `%VERSION%`, which is
`Services.appinfo.version` of the build that makes the check (`toolkit/modules/UpdateUtils.sys.mjs:83` to `84`) [F27],
and Sadim's Worker already parses it (`updates/worker/src/update.js:125`, validated at `:129`). The build that fetches
update.xml is the build being replaced, and the `openURL` it receives is stored unchanged with the update
(`UpdateService.sys.mjs:2424` to `2428`, `2567` to `2571`), so `?from=<request version>` is the installed version
before the update. The difference: `%OLD_VERSION%` is per profile (a second profile last used on 153.7.0 gets
`from=153.7.0`), while the Worker's value is per install (that profile would get `from=153.9.0`). For an update log
that lists every change since the reader last used Sadim, `%OLD_VERSION%` is the better value; the Worker value can be
added as a second parameter if wanted. Today the Worker writes neither `actions` nor `openURL` (`update.js:63` to `69`),
and `scripts/make-update-xml.py` must stay byte for byte the same (`update.js:58` to `59`).

## Firefox: maintenance service and partial updates (additions)

Additions to eng 4.7 and 4.5 only.

- **When the service is used**: `shouldUseService()` needs all of: built with `MOZ_MAINTENANCE_SERVICE`, the registry
  value `HKLM\SOFTWARE\Mozilla\MaintenanceService\Installed` = 1, and `app.update.service.enabled` not false
  (`UpdateService.sys.mjs:1228` to `1245`, `1252` to `1274`) [F22]. The key path is Mozilla's and shared with
  Firefox; a fork built with the service would see Firefox's service as installed. Sadim builds without it
  (`mozconfigs/windows-x86_64`, AGENTS.md), so `AppConstants.MOZ_MAINTENANCE_SERVICE` is false and the check stops at
  the first condition.
- **No elevation decision in JavaScript on Windows**: `getElevationRequired()` returns false on every platform except
  macOS (`UpdateService.sys.mjs:599` to `602`), and `getCanApplyUpdates()` returns true on Windows without a write
  test (`:719` to `725`) [F22]. For a non-writable install the UAC prompt comes from the updater at restart
  (eng 4.7, Concepts.html).
- **Staging needs the install folder and its parent writable** (`:757` to `784`) [F22]. A per-user install in
  `%LOCALAPPDATA%\Programs\Sadim` meets both, so staging works without the service.
- **The update work folder is named for Mozilla even in a fork**: `C:\ProgramData\Mozilla-1de4eec8-1241-4177-a864-e594e8d1fb38\updates\<install path hash>`
  (`toolkit/mozapps/update/common/commonupdatedir.cpp:33` to `49`) [F30]. It is keyed by the install path hash, so
  Sadim and Firefox do not collide. Whether Sadim's uninstaller removes its own hash folder there: UNVERIFIED.
- **The stub offers the service only to administrators** (`stub.nsh:1462` to `1473`) [F2].
- **Partial MARs, how the script works**: `tools/update-packaging/make_incremental_update.sh ARCHIVE FROMDIR TODIR
  APPNAME` (`:15` to `25`; `APPNAME` is required, `:107` to `111`) takes two unpacked installs, and for each changed
  file runs `mbsdiff`, xz-compresses both the patch and the whole file and keeps the smaller (`:194` to `242`). It
  stamps `-V MOZ_PRODUCT_VERSION -H MAR_CHANNEL_ID` like the complete MAR (`:99`). The loop is serial, one file at a
  time (`:168` to `250`) [F31]. Tools: `mar`, `mbsdiff`, `xz` (`common.sh:16` to `30`) [F31]. Mozilla publishes Linux
  `mar` and `mbsdiff` per release (`.../153.9.0esr-candidates/build1/mar-tools/linux64/`) [F32]. ESR still uses these
  legacy partials (eng 4.5).
- **Measured cost (2026-12-11, this sandbox: 8 vCPU, 30 GB RAM)**: Mozilla's `mar` and `mbsdiff` from the
  153.9.0esr candidates, the win64 en-US complete MARs of 153.8.0esr (97,974,008 bytes) and 153.9.0esr (97,775,940
  bytes) unpacked (73 files, 341 MB, `xul.dll` 176 MB), then `make_incremental_update.sh -q partial.mar 153.8.0esr
  153.9.0esr firefox`: **205.9 s** wall time, output **14,529,754 bytes** (14.9% of the complete MAR) [F31] [F32].
  Mozilla's signed partial is 14,530,274 bytes (eng 4.5), 520 bytes more, which matches one RSA-4096 signature
  (512 bytes) plus its header (inference). Peak memory was not measured.
- **For Sadim**: one partial per release (from the previous release only, as Waterfox does, below) would add about
  4 minutes of a Linux job per target and need the previous release's complete MAR as input; the Worker would also
  have to offer the partial only to clients on that previous build ID. eng 7.3's "complete only" stays reasonable
  until download volume costs money.

## Forks on Firefox's updater

| Fork | update.xml host | MAR host | MAR signing key | Partials | Installer | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Zen | `updates.zen-browser.app` (`surfer.json:56`), served by GitHub Pages (`server: GitHub.com`) from `zen-browser/updates-server`, path `updates/browser/<BUILD_TARGET>/<channel>/update.xml` | GitHub Releases of `zen-browser/desktop` (`.../releases/download/1.26b/windows.mar`) | Own key: `signmar` with `ZEN_SIGNING_*` secrets in environment `Deploy-Release` or `Deploy-Twilight` (`build.yml:651` to `697`) | Complete only (live update.xml has one `complete` patch, 131,268,788 bytes) | **Full** NSIS installer: `zen.installer.exe` is 121,201,008 bytes in 1.26b, though the mozconfig exports `MOZ_STUB_INSTALLER=1` (`configs/windows/mozconfig:12`). This corrects forks.md's summary ("Firefox's stub installer") | [F34] [F35] [F36] [F37] [F38] [F39] |
| Floorp | `updates.floorp.app/browser/stable/<OS>/<arch>/update.xml`, written into `UpdateUtils.sys.mjs` by `sed` (`package.yml:1029` to `1041`); served through Cloudflare (`server: cloudflare`); files kept in `Floorp-Projects/Floorp-Updates` | GitHub Releases (`.../v12.21.5/floorp-windows-x86_64-full.mar`) | None found: MARs made with `make_full_update.sh` and the host `mar` (`package.yml:2315`, `2320`), no `signmar` in `package.yml`. `package.yml:975` deletes `--enable-unverified-updates` from the artifact build's mozconfig, but the runtime's Windows mozconfig still has it (`Floorp-Runtime` `nora-0.2.0`, `windows-x86_64.mozconfig:35`), and an artifact build takes compiled binaries from the runtime, so whether the shipped updater checks signatures is UNVERIFIED | Complete only (live update.xml) | Tauri stub `floorp-stub.installer.exe` (4,414,288 bytes) that reads `api.github.com/repos/Floorp-Projects/Floorp/releases/latest` (`main.rs:394` to `418`), checks the Authenticode signature with `WinVerifyTrust` and signer names "SignPath Foundation" or "Open Source Developer, Ryosuke Asano" (`main.rs:41` to `44`, `455` to `488`), then runs the full installer with `/S` and `/INI=` (`main.rs:630` to `672`); full `floorp-windows-x86_64.installer.exe` 121,146,760 bytes | [F40] [F41] [F42] [F43] [F44] |
| LibreWolf | Windows: none; LibreWolf WinUpdater (AutoHotkey) polls `codeberg.org/api/v1/repos/librewolf/bsys6/releases/latest` (`LibreWolf-WinUpdater.ahk:25` to `27`). macOS: `update.librewolf.net` (`updater.patch:23`), live | Windows: the full `setup.exe`, run with `/S` (`.ahk:663`). macOS: `update.librewolf.net/<target>/release/librewolf-...-update.mar` (live), uploaded to an S3 update bucket (`release.sh:273` to `283`) | macOS MARs: own key `marsigner-2026`, `signmar -n marsigner-2026 -s` then `-v` (`generate_mar.sh:39` to `42`). Windows: WinUpdater checks the setup's sha256 from `sha256sums.txt` and its Authenticode signature through PowerShell (`.ahk:541` to `567`; README "Signature verification") | Complete only (`release.sh:245`, template `assets/update.xml`) | Own NSIS `setup.exe` (forks, LibreWolf); WinUpdater is an optional install, copies itself to `%AppData%\LibreWolf\WinUpdater`, scheduled task at login and every 4 hours (README lines 13 to 21) | [F45] [F46] [F47] [F48] |
| Waterfox | `aus.waterfox.com` (`build/moz.build:95`), own AUS with an admin API; URL path `/update/%PRODUCT%/%DISPLAY_VERSION%/%OS%_%ARCH%/%CHANNEL%/...` (`build/application.ini.in:58`) | `cdn.waterfox.com/waterfox/releases/<version>/update/<target>/` (live answer; `make-partial.sh:32`), Cloudflare R2 through rclone (`production.yml`) | Own RSA-4096 key in Azure Key Vault (`sign-mar.py:9`, `:46` to `47`; `sign.yml:306`) | **Yes**, one partial from the previous release on the channel, made with `make_incremental_update.sh` and `mbsdiff` (`make-partial.sh:2` to `3`, `55` to `70`, `124` to `129`; `sign.yml:332`). Live answer to 6.7.9: partial 16,326,954 bytes and complete 113,029,029 bytes | Full NSIS installer via `./mach repackage installer` (`sign.yml:277`); no stub. Rollout: published at 0% (`production.yml:104`), raised to 100 after an `Approval` environment (`production.yml:135`, `155`) | [F49] [F50] [F51] [F52] |

Notes:

- Channels: Zen `release` and `twilight` (`build.yml:652`, updates-server tree) [F34] [F35]; Floorp `stable` (and the
  GitHub `beta` release, forks, Floorp) [F40]; LibreWolf macOS `release` (live path) [F48]; Waterfox `release` and
  `beta` (`waterfox/build/mozconfig.common:155`, `159`) [F51].
- None of the four sends `actions` or `openURL`: the live update.xml of Zen, Floorp, LibreWolf (macOS) and Waterfox
  on 2026-12-11 carried only `detailsURL` or nothing [F35] [F41] [F48] [F52]. Waterfox's answer also has no
  `hashFunction` or `hashValue` [F52], which the 153 client does not read anyway (eng 4.2).
- Waterfox is on ESR 153.9.0 (`appVersion="153.9.0"`, `displayVersion="6.7.10"`) [F52], and so uses the same
  `platformVersion` logic as Sadim. Zen and Floorp put the Firefox version in `platformVersion` and their own version
  in `appVersion` or a custom attribute (`appVersion="1.26b" platformVersion="162.0"`; Floorp `appVersion2="12.21.5"`)
  [F35] [F41].
- MARs from GitHub Releases: GitHub answers a release asset with HTTP 302 to `release-assets.githubusercontent.com`
  (checked for Zen's `windows.mar`) [F35], and Zen and Floorp ship updates that way, so the MAR download half of
  eng 7.3 option B works in production for them. The update.xml itself is not served from a release redirect by
  either (GitHub Pages and Cloudflare); that part stays UNVERIFIED as in eng.

## Firefox: ESR point-release cadence (addition to eng 5)

- Eng 5 says ESR minor releases ship with each Firefox release. The cadence in the current period is **two weeks,
  not four**: from `whattrainisitnow.com/api/esr/releases/`, 153.1.0 2026-08-18, then 153.2.0 to 153.5.0 every 14
  days (09-01, 09-15, 09-29, 10-13), 153.5.1 on 10-20, 153.6.0 10-27, 153.7.0 11-10, 153.8.0 11-24, 153.9.0 12-08
  [F33]. Each matches a Firefox major the same day (158.0 2026-10-13 to 162.0 2026-12-08, `.../api/firefox/releases/`)
  [F33].
- Firefox 163.0 is scheduled for 2027-01-12 (eng 5, from the 163 schedule) [F33], five weeks after 162.0 because of
  the holidays. That 153.10.0 ships that day is an inference from the pattern above: UNVERIFIED (the ESR API lists
  only shipped versions).
- Firefox dot releases do not always bring an ESR dot release: 158.0.1 (10-20) came with 153.5.1, but 159.0.1,
  160.0.1 and 161.0.1 had none [F33].

## What Sadim takes

- **Post-update page: use it, once per version, with `%OLD_VERSION%`.** Add `actions="showURL"` and
  `openURL=".../update-log/?from=%OLD_VERSION%&amp;to=<version>"` to the Worker and `scripts/make-update-xml.py`
  together (they must match byte for byte, `update.js:58` to `59`). Write the language into the URL on the server,
  as Balrog does with `/en-US/`, since `openURL` is not formatted. Respins (same version, new build ID) will not show
  it, which suits rollbacks. Users who update with the full installer will not see it.
- **Leave `startup.homepage_override_url` empty** (`settings/prefs.js:20`), so a release without `actions` shows
  nothing; a release that should stay quiet sends no `actions` or `actions="silent"`.
- **Do not build a stub installer now.** Mozilla builds none for ESR, it needs a 32-bit build or a configure patch,
  it trusts only an Authenticode signer Sadim does not have yet, it installs machine-wide with UAC by default, and it
  calls three Mozilla services. Reconsider after Windows signing (M9); if so, copy Floorp's model (a signer check
  against Sadim's certificate, then the full installer with `/INI=`) or Mozilla's stub with the table above changed.
- **No maintenance service** (already Sadim's choice): the per-user folder and its parent are writable, so staging
  and silent updates work without it. Keep in mind that the update work folder is under
  `C:\ProgramData\Mozilla-1de4eec8-...`.
- **Partials later, one step back only**: about 3.5 minutes per target on 8 vCPU and an 85% smaller download for users
  one release behind, at the cost of keeping the previous complete MAR and teaching the Worker which build ID gets
  the partial. Waterfox's `make-partial.sh` is a working pattern.
- **Hosting**: Zen (GitHub Pages plus Releases) and Floorp (Cloudflare plus Releases) confirm that a static update.xml
  and GitHub-hosted MARs work; Sadim's Worker keeps the staged rollout that neither has. Waterfox's 0% then 100% after
  an approval is close to Sadim's `channels.json` rollout and the `release` environment.
- **Plan for two-week ESR releases**, not four (cadence above).

## UNVERIFIED

- That SessionStore keeps the post-update page next to restored tabs (only `getFirstWindowArgs` was read).
- Whether Floorp's shipped updater verifies MAR signatures.
- Whether Zen also builds a stub installer it does not publish.
- That ESR 153.10.0 ships on 2027-01-12.
- Whether Sadim's uninstaller removes its folder under `C:\ProgramData\Mozilla-1de4eec8-...\updates\`.
- Peak memory of `make_incremental_update.sh` on Sadim's MARs; time on Blacksmith runners (measured only in this
  sandbox).
- That the 520-byte difference between the measured and Mozilla's partial is exactly the signature block
  (inference).

## Sources

All opened on 2026-12-11. `FF/` stands for
`https://raw.githubusercontent.com/mozilla-firefox/firefox/FIREFOX_153_9_0esr_RELEASE/`.

Firefox source

- F1. FF/browser/installer/windows/nsis/stub.nsi
- F2. FF/browser/installer/windows/nsis/stub.nsh
- F3. FF/browser/installer/windows/nsis/stub_helpers.nsh , FF/browser/installer/windows/nsis/stub_shared_defs.nsh
- F4. FF/browser/branding/official/branding.nsi
- F5. FF/browser/branding/unofficial/branding.nsi
- F6. FF/browser/installer/windows/nsis/defines.nsi.in
- F7. FF/browser/installer/windows/Makefile.in
- F8. FF/toolkit/mozapps/installer/windows/nsis/makensis.mk
- F9. FF/python/mozbuild/mozbuild/repackaging/installer.py
- F10. FF/python/mozbuild/mozbuild/mach_commands.py
- F11. FF/browser/moz.configure
- F12. FF/browser/installer/windows/stub.tag
- F13. FF/toolkit/mozapps/installer/package-name.mk
- F14. FF/taskcluster/gecko_taskgraph/transforms/repackage.py
- F15. FF/browser/installer/windows/nsis/content/installing.html , FF/browser/installer/windows/nsis/content/installing.js
- F16. FF/browser/locales/en-US/installer/nsisstrings.properties
- F17. FF/browser/installer/windows/nsis/telemetry.nsh
- F18. FF/toolkit/mozapps/installer/windows/nsis/common.nsh
- F19. FF/browser/installer/windows/nsis/installer.nsi
- F20. Live: https://download.mozilla.org/?product=firefox-stub&os=win&lang=en-US ,
  https://download.mozilla.org/?product=firefox-latest&os=win64&lang=en-US ,
  https://download.mozilla.org/?product=firefox-esr-stub&os=win&lang=en-US ,
  https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/win32/en-US/ ,
  https://archive.mozilla.org/pub/firefox/releases/162.0/win32/en-US/ and HEAD of `Firefox%20Installer.exe` there
  and in `.../162.0/win32/ar/`
- F21. FF/browser/components/BrowserContentHandler.sys.mjs
- F21b. FF/toolkit/mozapps/installer/packager.mk
- F22. FF/toolkit/mozapps/update/UpdateService.sys.mjs
- F23. FF/toolkit/components/urlformatter/URLFormatter.sys.mjs
- F24. FF/browser/components/enterprisepolicies/Policies.sys.mjs
- F25. FF/browser/app/profile/firefox.js
- F26. FF/browser/branding/official/pref/firefox-branding.js , FF/browser/branding/unofficial/pref/firefox-branding.js
- F27. FF/toolkit/modules/UpdateUtils.sys.mjs
- F28. FF/config/milestone.txt , FF/browser/config/version.txt , FF/browser/config/version_display.txt
- F29. Live Balrog: https://archive.mozilla.org/pub/firefox/candidates/161.0-candidates/build1/win64/en-US/firefox-161.0.json
  (build ID), then
  https://aus5.mozilla.org/update/6/Firefox/161.0/20261118180411/WINNT_x86_64-msvc-x64/en-US/release/Windows_NT%2010.0.0.0.19045.0%20(x64)/ISET:SSE4_2,MEM:16000/default/default/update.xml?force=1
- F30. FF/toolkit/mozapps/update/common/commonupdatedir.cpp
- F31. FF/tools/update-packaging/make_incremental_update.sh , FF/tools/update-packaging/common.sh
- F32. https://archive.mozilla.org/pub/firefox/candidates/153.9.0esr-candidates/build1/mar-tools/linux64/ (`mar`,
  `mbsdiff`), https://archive.mozilla.org/pub/firefox/releases/153.8.0esr/update/win64/en-US/firefox-153.8.0esr.complete.mar ,
  https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/update/win64/en-US/firefox-153.9.0esr.complete.mar
- F33. https://whattrainisitnow.com/api/esr/releases/ , https://whattrainisitnow.com/api/firefox/releases/ ,
  https://whattrainisitnow.com/api/release/schedule/?version=163

Zen Browser

- F34. https://raw.githubusercontent.com/zen-browser/desktop/dev/.github/workflows/build.yml
- F35. https://api.github.com/repos/zen-browser/updates-server ,
  https://api.github.com/repos/zen-browser/updates-server/git/trees/main?recursive=1 ,
  https://raw.githubusercontent.com/zen-browser/updates-server/main/updates/browser/WINNT_x86_64-msvc-x64/release/update.xml ,
  https://updates.zen-browser.app/updates/browser/WINNT_x86_64-msvc-x64/release/update.xml (body and headers),
  https://github.com/zen-browser/desktop/releases/download/1.26b/windows.mar (HEAD, 302)
- F36. https://api.github.com/repos/zen-browser/desktop/releases/tags/1.26b
- F37. https://raw.githubusercontent.com/zen-browser/desktop/dev/scripts/mar_sign.sh
- F38. https://raw.githubusercontent.com/zen-browser/desktop/dev/configs/windows/mozconfig ,
  https://raw.githubusercontent.com/zen-browser/desktop/dev/.github/workflows/windows-release-build.yml
- F39. https://raw.githubusercontent.com/zen-browser/desktop/dev/surfer.json

Floorp

- F40. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/.github/workflows/package.yml
- F41. https://api.github.com/repos/Floorp-Projects/Floorp-Updates ,
  https://api.github.com/repos/Floorp-Projects/Floorp-Updates/git/trees/main?recursive=1 ,
  https://updates.floorp.app/browser/stable/WINNT/x86_64/update.xml (body and headers)
- F42. https://api.github.com/repos/Floorp-Projects/Floorp/releases/tags/v12.21.5
- F43. https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/.github/workflows/build_installers.yml ,
  https://raw.githubusercontent.com/Floorp-Projects/Floorp/main/static/installers/stub-win64-installer/src-tauri/src/main.rs ,
  `.../src-tauri/src/lib.rs`, `.../src/App.tsx`, https://api.github.com/repos/Floorp-Projects/Floorp/git/trees/main?recursive=1
- F44. https://raw.githubusercontent.com/Floorp-Projects/Floorp-Runtime/nora-0.2.0/.github/workflows/mozconfigs/windows-x86_64.mozconfig ,
  https://api.github.com/repos/Floorp-Projects/Floorp-Runtime

LibreWolf

- F45. https://codeberg.org/librewolf/bsys6/raw/branch/master/src/winupdater.sh ,
  https://codeberg.org/librewolf/bsys6/raw/branch/master/src/utils/download_dl.sh ,
  https://codeberg.org/api/v1/repos/librewolf/bsys6/git/trees/master?recursive=true
- F46. https://codeberg.org/api/v1/repos/librewolf/winupdater ,
  https://codeberg.org/librewolf/winupdater/raw/branch/main/README.md ,
  https://codeberg.org/librewolf/winupdater/raw/branch/main/LibreWolf-WinUpdater.ahk ,
  https://codeberg.org/api/v1/repos/librewolf/winupdater/git/trees/main?recursive=true
- F47. https://codeberg.org/librewolf/bsys6/raw/branch/master/assets/update.xml ,
  https://codeberg.org/librewolf/bsys6/raw/branch/master/src/release.sh ,
  https://codeberg.org/librewolf/bsys6/raw/branch/master/src/utils/generate_mar.sh
- F48. https://codeberg.org/librewolf/source/raw/branch/main/patches/updater.patch ,
  https://update.librewolf.net/Darwin_aarch64-gcc3/release/update.xml (body and headers)

Waterfox

- F49. https://raw.githubusercontent.com/BrowserWorks/waterfox/current/.github/workflows/sign.yml , `publish.yml`,
  `production.yml`, `stage.yml`, `pipeline.yml`, `build.yml` in the same folder
- F50. https://raw.githubusercontent.com/BrowserWorks/waterfox/current/scripts/ci/make-partial.sh ,
  https://raw.githubusercontent.com/BrowserWorks/waterfox/current/scripts/ci/sign-mar.py
- F51. https://raw.githubusercontent.com/BrowserWorks/waterfox/current/build/moz.build ,
  https://raw.githubusercontent.com/BrowserWorks/waterfox/current/build/application.ini.in ,
  https://raw.githubusercontent.com/BrowserWorks/waterfox/current/waterfox/build/mozconfig.common
- F52. Live: https://aus.waterfox.com/update/Waterfox/6.7.9/WINNT_x86_64/release/Windows_NT%2010.0.0.0.19045.0%20(x64)/ISET:SSE4_2,MEM:16000/default/default/update.xml?force=1

Sadim files read (local, `SaqrCorp/SadimBrowser`): `docs/research/firefox-engineering.md` sections 2 to 5 and 7,
`docs/research/firefox-forks.md`, `updates/worker/src/update.js`, `settings/prefs.js`,
`components/tor/profile/tor-window-prefs.js`, `patches/0030*.patch`, `scripts/make-installers.sh`, `AGENTS.md`.
