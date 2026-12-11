# Crash reports for Sadim: Firefox's machinery, consent, a free Cloudflare collector and a public summary

Date: 2026-12-11. Research for Sadim (Firefox ESR 153.9.0 fork). Research only; no build, pref or patch change.

The question: Sadim's mozconfig has `ac_add_options --disable-crashreporter` (`mozconfigs/common`). The owner wants
crash dumps kept on the user's device; crash reports sent only after the user agrees (off until then, remembered),
anonymously, to Sadim's own Cloudflare Worker on the Workers Free plan; and only a stripped, aggregated record
(stack signature, Sadim version, channel, OS, count) published in this public repository. Raw minidumps never reach
GitHub.

Sources. Firefox paths and line numbers are from `/tmp/codesmith/ff-src`, the 153.9.0esr source
(`sourcestamp.txt`: `20261202012535`, `mozilla-esr153/rev/f358a201fbf6`). That tree already has Sadim's overlay
applied (it contains `browser/branding/sadim/`, Sadim's `mozconfig` and patched `build/moz.build` and
`permissions-data.mjs`), so a cited line in a file Sadim patches may differ from Mozilla's by a few lines. No Sadim
patch touches `toolkit/crashreporter/`, `browser/modules/ContentCrashHandlers.sys.mjs` or `browser/app/profile/firefox.js`
(checked with grep over `patches/`). Every web page listed under "URLs opened" was fetched on 2026-12-11. A claim
not confirmed in source or in an opened page is marked UNVERIFIED.

## Summary

- `--enable-crashreporter` is on by default for Windows and Linux x86/x86_64 (`toolkit/moz.configure:3463` to
  `3477`); Sadim turns it off. It builds Breakpad or the Rust minidump writer into libxul, the `crashhelper`
  process, and one Rust program, `crashreporter`, that is both the crash dialog (Win32 GDI on Windows, GTK on Linux)
  and the minidump analyzer (`crashreporter --analyze`).
- The server address is a configure option: `--with-crashreporter-url` (env `MOZ_CRASHREPORTER_URL`, default
  `https://crash-reports.mozilla.com/`, `toolkit/moz.configure:3393` to `3404`). A mozconfig line sets it; no patch
  is needed. It becomes `ServerURL=<url>/submit?id=<app id>&version=<version>&buildid=<build id>` in
  `application.ini` (`build/application.ini.in:47` to `51`).
- A report is a multipart POST with `extra` (JSON annotations), `upload_file_minidump` and optionally
  `memory_report` (`client/app/src/net/report.rs:26` to `88`). The minidump holds stack and register memory.
  Annotations that can carry a URL, page or user text, IDs or timestamps include `URL`, `Comments`, `Add-ons`,
  `TelemetryEnvironment`, `Breadcrumbs`, `InstallTime`, `StartupTime`, `CrashTime`, `CrashEventID`,
  `MinidumpSha256Hash` and `ModuleSignatureInfo` (section A.4).
- The client runs the minidump analyzer on the device and writes a `StackTraces` annotation: every module used by a
  stack (file name, debug file, debug ID, base address) and, per thread, frames as instruction pointer plus module
  index. It does not symbolicate (no symbol files on the device). `StackTraces` is in the set the client sends.
- Firefox's consent defaults are "send": the crash dialog's "Tell ... about this crash" and "Include the address of
  the page I was on" both default to checked (`client/app/src/settings.rs:9` to `27`), and the tab crash page's
  "send" box defaults to checked (`browser.tabs.crashReporting.sendReport` true, `firefox.js:2692`). The dialog
  remembers the user's choice in `<Crash Reports>/crashreporter_settings.json`; the tab page remembers it in prefs.
- The crash reporter client also sends a Glean crash ping to `https://incoming.telemetry.mozilla.org`
  (`crashping/src/lib.rs:22`, `64`) before showing any dialog, unless it reads
  `datareporting.healthreport.uploadEnabled` false from the profile's `prefs.js`/`user.js` or an on-disk defaults
  folder. Sadim's locked value lives in the omni jar, which the client does not read. A fork must patch this out.
- Workers Free: 10 ms CPU per request, 128 MB memory, 100,000 requests a day, request body up to 100 MB on a Free
  zone. KV Free allows 1,000 writes a day; D1 Free 100,000 rows written and 5 million rows read a day; SQLite
  Durable Objects Free 100,000 requests and 100,000 rows written a day. Symbolication on the Worker is not
  feasible; a daily GitHub Actions job can do it.
- GitHub: no more than 80 content-generating requests a minute and 500 an hour; `GITHUB_TOKEN` 1,000 requests an
  hour per repository; files over 100 MiB are blocked. Standard GitHub-hosted runners are free in public
  repositories (this repository is public: `gh repo view` reports `"visibility":"PUBLIC"` on 2026-12-11).

## A. Firefox ESR 153 crash reporting, from the source

### A.1 Configure option and what it builds

| What | Where |
| --- | --- |
| `--enable-crashreporter`, default `crashreporter_default`: true for `WINNT` and `OSX`, and for Linux on x86, x86_64, arm, aarch64 (Android developer builds excepted) | `toolkit/moz.configure:3463` to `3477` |
| Sets `MOZ_CRASHREPORTER` (config and define) | `toolkit/moz.configure:3481` to `3482` |
| Turning it on also sets `MOZ_DATA_REPORTING`, as telemetry, health report or Normandy would | `toolkit/moz.configure:3496` to `3508` |
| Linux x86/x86_64/arm/aarch64 use the Rust minidump writer (`MOZ_OXIDIZED_BREAKPAD`) | `toolkit/moz.configure:3409` to `3417`; `toolkit/crashreporter/moz.build:69` to `70` |
| Windows builds `breakpad-windows-libxul`, Breakpad common and processor, `mozwer`, `mozwer-rust` (Windows Error Reporting module) | `toolkit/crashreporter/moz.build:37` to `44` |
| Linux builds `breakpad-client` and Breakpad's Linux common and processor | `toolkit/crashreporter/moz.build:56` to `63` |
| Desktop builds `client/app` (the client) and `networking`; every platform builds `crash_helper*`, `crashping`, `breakpad_wrapper`, `mozannotation_client` | `toolkit/crashreporter/moz.build:72` to `87` |
| `CrashReports.sys.mjs` and `CrashSubmit.sys.mjs` ship only with the reporter | `toolkit/crashreporter/moz.build:100` to `103` |
| Without the option, `nsDummyExceptionHandler.cpp` replaces the handler | `toolkit/crashreporter/moz.build:138` to `141` |
| The package gains `crashreporter` and `crashhelper` binaries | `browser/installer/package-manifest.in:404` to `418` |

The client. `toolkit/crashreporter/client/app/moz.build:5` declares `RustProgram("crashreporter")`; it is Rust in
153, not the old C++ client. Its UI is chosen at compile time: GTK on Linux (`src/ui/gtk.rs`), the Win32 API on
Windows (`src/ui/windows/mod.rs`, "A UI using the windows API", line 5), Cocoa on macOS
(`client/app/src/ui/mod.rs:40` to `52`). Its strings are Fluent, `toolkit/locales/en-US/crashreporter/crashreporter.ftl`
(the checkbox labels are lines 27, 29 and 31).

The minidump analyzer. In 153 it is a Rust library, `toolkit/crashreporter/minidump-analyzer`, linked into the
client (`client/app/Cargo.toml`, `minidump-analyzer = { path = "../../minidump-analyzer" }`). The same binary runs
it two ways: `crashreporter --analyze <dump>` (`client/app/src/main.rs:88`, `src/analyze.rs:9` to `37`), which
the browser's `CrashService.sys.mjs` uses for child process crashes (`toolkit/components/crashes/CrashService.sys.mjs:39`,
`63`), and in process before the dialog for a main process crash (`client/app/src/main.rs:240` to `251`).

Symbols for the server side. `./mach buildsymbols` runs make's `buildsymbols` target
(`python/mozbuild/mozbuild/mach_commands.py:2700` to `2709`), which builds `symbolsarchive` only when
`MOZ_CRASHREPORTER` is set and otherwise prints "Skipping symbols generation because MOZ_CRASHREPORTER is not set"
(`Makefile.in:137` to `145`). The archive is `$(SYMBOL_ARCHIVE_BASENAME).zip` made from `dist/crashreporter-symbols`
(`Makefile.in:129` to `133`), named `<package>.crashreporter-symbols.zip`
(`toolkit/mozapps/installer/package-name.mk:41`). The per-file symbol dump runs only under `MOZ_CRASHREPORTER`
(`config/rules.mk:653` to `654`); configure finds or bootstraps `dump_syms` (`toolkit/moz.configure:3062` to `3068`);
`toolkit/crashreporter/tools/symbolstore.py:6` to `12` describes running `dump_syms` on each debug file into a
Breakpad symbol store. Sadim's mozconfig also has `--disable-debug-symbols`, which sets no `MOZ_DEBUG_SYMBOLS`
(`build/moz.configure/toolchain.configure:2099` to `2107`); without debug info `dump_syms` has little to read, so a
Sadim build that wants useful symbols must stop disabling debug symbols. UNVERIFIED: how much this adds to build
time and to the sccache size, and whether the cross-compiled Windows build's PDBs are dumped correctly on Linux.

### A.2 The server URL

- `option("--with-crashreporter-url", env="MOZ_CRASHREPORTER_URL", default="https://crash-reports.mozilla.com/")`,
  trailing slash stripped into `MOZ_CRASHREPORTER_URL` (`toolkit/moz.configure:3392` to `3404`).
- `build/moz.build:78` passes `MOZ_CRASHREPORTER_URL` into `application.ini`, and `build/application.ini.in:47` to
  `51` writes `[Crash Reporter] Enabled=1` and
  `ServerURL=@MOZ_CRASHREPORTER_URL@/submit?id=@MOZ_APP_ID@&version=@MOZ_APP_VERSION@&buildid=@MOZ_BUILDID@`.
- At start, `nsAppRunner.cpp:4543` to `4547` stores that URL as the `ServerURL` annotation, and
  `nsExceptionHandler.cpp:2756` notes that the client reads it from there. The client takes `MOZ_CRASHREPORTER_URL`
  from the environment first (`client/app/src/config.rs:212`), else the `ServerURL` annotation (`config.rs:268` to
  `271`). The in-browser submitter does the same: `ServerURL` from the extra file, overridden by the environment
  variable (`CrashSubmit.sys.mjs:130` to `140`).
- `branding/sadim/configure.sh` (and Mozilla's `official` and `unofficial` ones) do not set it. A mozconfig line,
  `ac_add_options --with-crashreporter-url=https://<sadim crash host>`, is enough; no patch. `ServerURL` is a
  client-scope annotation, never sent (`CrashAnnotations.yaml:1234`).

### A.3 What the client submits

Rust client (main process crashes), `client/app/src/net/report.rs:22` to `90`: multipart form with

| Part | Filename | Content | MIME |
| --- | --- | --- | --- |
| `extra` | `extra.json` | the annotations as one JSON object | `application/json` |
| `upload_file_minidump` | dump file name | the minidump | derived |
| `memory_report` (if present) | memory file | gzipped memory report | derived |

It removes `ProcessType` when it is `main` (`report.rs:56` to `64`). Before sending, `modify_extra_for_report` keeps
only annotations in `ALL_REPORT_ANNOTATIONS` and adds `SubmittedFrom=Client` and `Throttleable=1`
(`client/app/src/logic.rs:40` to `47`). `ALL_REPORT_ANNOTATIONS` is every annotation whose scope is `ping` or
`report` (`client/app/build.rs:65` to `79`). The user's comment goes in `Comments`; `URL` is removed when "include
the address" is unchecked (`logic.rs:687` to `705`). With the memory test on, its output goes in `MemtestOutput`
(`logic.rs:590` to `599`).

In-browser submitter (child process crashes, about:crashes, the pending reports bar), `CrashSubmit.sys.mjs`: posts
`extra` as a JSON Blob (line 162), `upload_file_minidump` (169), `memory_report` (178), and
`upload_file_minidump_<name>` for additional dumps (191). It keeps annotations that are valid and
`isAnnotationAllowedForReport` (151 to 157), which is the ping list plus the report list
(`annotations/CrashAnnotations.cpp:44` to `47`). It sets `Throttleable` (148) and `SubmittedFrom` (442).

Server response. The client reads `CrashID=`, `ViewURL=`, `Discarded=` and `StopSendingReportsFor=` lines
(`report.rs:109` to `131`). `StopSendingReportsFor=<version>` makes it write an end-of-life marker
(`logic.rs:311` to `317`), after which it deletes that version's crash files without asking (`logic.rs:278` to
`285`). The in-browser submitter accepts a `CrashID` only in the form `bp-<uuid>` (`CrashSubmit.sys.mjs:11` to
`12`, `117` to `126`). Mozilla's collector specification says the same: HTTP 200 with `CrashID=bp-...` or
`Discarded=<rule>`, HTTP 413 for a body that is too large [S5].

### A.4 The annotation list

The definitions file is `toolkit/crashreporter/CrashAnnotations.yaml` (192 entries). Its header defines scopes:
`client` (never sent, the default), `report` (sent in reports), `ping` (sent in pings and reports) and `ping-only`
(lines 15 to 21). 120 entries are `report`, 66 are `ping` (counted with a script on 2026-12-11), so 186 can leave
the device in a report. Those that can carry a page address, page or user content, an identifier, an install or
usage time, or a fingerprintable detail:

| Annotation | Scope, line | What it holds | Concern |
| --- | --- | --- | --- |
| `URL` | report, 1531 | "URL being loaded" | page address; set by content processes (`dom/ipc/BrowserChild.cpp:869`, `ContentChild.cpp:4364`) |
| `URLSegments` | report, 1537 | offsets of URL segments failing a check | derived from a URL |
| `Comments` | report, 441 | the user's comment | free text |
| `Add-ons` (`Addons`) | report, 127 to 132 | list of enabled add-ons | fingerprint |
| `TelemetryEnvironment` | report, 1401 | the telemetry environment JSON | profile, settings, add-ons, hardware (UNVERIFIED which fields Sadim's build fills) |
| `Breadcrumbs` | report, 354 | trail of events with timestamps and data | free data |
| `Notes`, `AbortMessage`, `MozCrashReason` | report 1048, report 63, ping 1030 | free text from code | may embed runtime strings (UNVERIFIED) |
| `JSActorMessage`, `JSActorName`, `IPCMessageName` | report 850, 857, 719 | message names | code names, low risk |
| `InstallTime` | ping, 661 | install time, seconds since epoch | identifier-like with other fields |
| `StartupTime`, `CrashTime`, `UptimeTS`, `SecondsSinceLastCrash`, `LastInteractionDuration` | ping 1347, 447, 1520, 1223, 893 | times | usage pattern |
| `CrashEventID` | ping, 369 | UUID of the crash event | identifier |
| `MinidumpSha256Hash` | ping, 1016 | hash of the dump | links the report to the dump |
| `ProductID` | ping, 1111 | application UUID | same for every install; not personal |
| `DistributionID` | report, 475 | distribution ID | same for every install |
| `ModuleSignatureInfo` | report, 1022 | signers and names of modules loaded | installed third-party software |
| `AppInitDLLs`, `BlockedDllList` | report 225, ping 335 | DLL lists | installed software |
| `GMPLibraryPath`, `PluginFilename`, `GraphicsFontFile` | report 534, 1078, 582 | file paths | may contain a user name in a path (the font path has the profile directory removed, 582) |
| `StackTraces` | ping, 1262 | modules and frames (A.5) | module names reveal injected software; no page data |
| `MemtestOutput` | report, 963 | memory test results | hardware detail |
| `TotalPhysicalMemory`, `Available*`, `CPUInfo`, `CPUMicrocodeVersion`, `Adapter*` | ping/report, 1485, 264 to 309, 428, 435, 88 to 112 | hardware | fingerprint |
| `useragent_locale`, `DesktopEnvironment`, `LinuxLSBDescription`, `WindowsPackageFamilyName`, `OSVersion` | ping/report, 1552, 463, 992, 1620, 1073 | locale and OS detail | fingerprint |
| `NimbusEnrollments` | ping, 1037 | experiments and branches | none in Sadim (studies locked off) |

Client-scope (never sent): `TelemetryClientId` (1391), `TelemetryProfileGroupId` (1396), `TelemetryServerURL`
(1407), `ServerURL` (1234), `ProfileDirectory` (1117).

Fields Sadim needs: `Version` (ping, 1588), `BuildID` (ping, 361), `ReleaseChannel` (ping, 1191), `ProductName`
(ping, 1105), `Vendor` (report, 1582), `OS` (ping, 1065), `CPUArchitecture` (ping, 420), `ProcessType` (ping, 1098)
and `StackTraces`.

### A.5 Minidump analyzer and `StackTraces`

- Yes, it runs on the client. For a main process crash the client calls `MinidumpAnalyzer::new(dump).analyze()`
  before anything else ("Use minidump-analyzer to gather stack traces", `client/app/src/main.rs:240` to `251`);
  failure is only a warning. For child crashes the browser runs `crashreporter --analyze`
  (`CrashService.sys.mjs:48` to `63`).
- `analyze_json` (`minidump-analyzer/src/lib.rs:84` to `137`) writes `StackTraces` as a JSON string with
  `crash_type`, `crash_address`, `crash_thread`, `main_module`, `modules` (each `base_address`, `end_address`,
  `filename`, `code_id`, `debug_file` (file name only), `debug_id`, `version`), `unloaded_modules`, and `threads`
  whose frames are `{ip, module_index, trust}` (`lib.rs:525` to `535`). Module plus offset is `ip` minus that
  module's `base_address`. By default only the crashing thread is walked; `MOZ_CRASHREPORTER_DUMP_ALL_THREADS`
  walks all (`client/app/src/config.rs:185`, `toolkit/crashreporter/docs/index.rst:245` to `247`).
- It does not symbolicate. On x86_64 and arm64 it uses `DebugInfoSymbolProvider` for unwinding; otherwise a Breakpad
  symbolizer with an empty symbol path (`lib.rs:265` to `275`), and "we don't care about symbols at all here"
  (`lib.rs:480` to `486`).
- Is `StackTraces` sent in the report? The analyzer's comment says it "isn't actually sent (it's just read and
  removed by the crash reporter client)" (`lib.rs:139` to `143`). The code says otherwise: its scope is `ping`
  (`CrashAnnotations.yaml:1267`), and both the Rust client (`build.rs:65`) and `IsAnnotationAllowedForReport`
  (`CrashAnnotations.cpp:44` to `47`) include `ping` annotations in reports. The code wins; a test on a built
  Sadim should confirm it (UNVERIFIED in a running build).

### A.6 Consent UI, defaults and where choices are kept

Main process crash dialog (Rust client, `client/app/src/ui/mod.rs`):

| Control | Default | Source |
| --- | --- | --- |
| "Tell { -vendor-short-name } about this crash so they can fix it." | checked | `settings.rs:9` to `11`, `22` to `23`; `ui/mod.rs:158`, `266` |
| "Include the address of the page I was on." | checked | `settings.rs:12` to `14`, `24`; `ui/mod.rs:159`, `287` to `288` |
| "Check for hardware and configuration problems on my device." | checked, shown when the memory test is on | `settings.rs:15` to `17`, `25`; `ui/mod.rs:263` to `265` |
| Comment box | empty | `ui/mod.rs:280` to `286` |

- The choices are saved to `crashreporter_settings.json` in the client's data directory (`logic.rs:69`), written
  after the dialog closes (`logic.rs:290` to `299`, `470` to `471`). A missing or unreadable file means the defaults
  above (`logic.rs:70` to `90`). So the client remembers the user's answer, but its first answer is "send".
- With `MOZ_CRASHREPORTER_AUTO_SUBMIT` set the client sends without a dialog (`config.rs:184`;
  `docs/index.rst:239` to `240`). Nothing in `browser/` or `toolkit/` outside tests sets it (grep, 2026-12-11).
- If the user unchecks "send", `try_send` still marks an attempt (`logic.rs:567` to `579`), so the files stay in
  `pending` for about:crashes; only an exit without any attempt deletes them (`main.rs:115` to `121`). Mozilla's
  doc says the opposite ("the dump files are deleted", `docs/index.rst:125` to `126`); the code is newer.
- Before the dialog, `run` sends the Glean crash ping (`logic.rs:113` to `119`), to
  `https://incoming.telemetry.mozilla.org` (`crashping/src/lib.rs:22`, `61` to `66`). Upload is on unless the
  client reads `datareporting.healthreport.uploadEnabled` false (`client/app/src/glean.rs:22` to `55`,
  `prefs/mod.rs:19`). It reads prefs from `<install>/defaults/pref`, `defaults/preferences`, on Linux
  `defaults/syspref` and `/etc/<app>/defaults/pref` (`prefs/mod.rs:37` to `58`), then the profile's `prefs.js` and
  `user.js` (`prefs/mod.rs:78` to `82`). Sadim's `settings/locked-prefs.js:48` value is compiled into
  `firefox-branding.js` in the omni jar, which is not in that list, and a default or locked value is not written to
  `prefs.js`. So a stock 153 client in Sadim would send the crash ping to Mozilla. UNVERIFIED on a built Sadim.

Content (tab) crash page, `about:tabcrashed`:

| Pref | Firefox default | Source | Meaning |
| --- | --- | --- | --- |
| `browser.tabs.crashReporting.sendReport` | true | `browser/app/profile/firefox.js:2692` | the "send" box starts checked |
| `browser.tabs.crashReporting.includeURL` | false | `firefox.js:2693` | the address box starts unchecked |

The page reads both (`ContentCrashHandlers.sys.mjs:695` to `702`, `aboutTabCrashed.js:155` to `158`) and stores the
user's last choice back (`ContentCrashHandlers.sys.mjs:600` to `603`, `634` to `636`). With the address box off,
`URL` is overwritten with an empty string (`ContentCrashHandlers.sys.mjs:623` to `628`).

Pending reports and auto-submit:

| Pref | Firefox default | Source | Meaning |
| --- | --- | --- | --- |
| `browser.crashReports.unsubmittedCheck.enabled` | true on Nightly, false otherwise | `firefox.js:2810` to `2819` | scan `pending` 10 minutes after start and show a bar (`ContentCrashHandlers.sys.mjs:33`, `896` to `920`) |
| `browser.crashReports.unsubmittedCheck.autoSubmit2` | false | `firefox.js:2826` | send pending and tab crash reports without asking (`ContentCrashHandlers.sys.mjs:496` to `505`, `915` to `917`, getter and setter `1236` to `1246`); the bar's "Always send" sets it (`1159` to `1163`); Settings shows it as `automaticallySubmitCrashesBox` when `MOZ_DATA_REPORTING` and `MOZ_CRASHREPORTER` (`permissions-data.mjs:438` to `443`) |
| `browser.crashReports.unsubmittedCheck.chancesUntilSuppress` | 4 | `firefox.js:2825` | bar shown on 4 days, then hidden 30 days (`ContentCrashHandlers.sys.mjs:25`, `962` to `973`) |
| `browser.crashReports.cleanupCheck.enabled` | true | `firefox.js:2831` | weekly pruning: reports older than 180 days and pending beyond 30 are deleted (`ContentCrashHandlers.sys.mjs:37` to `40`, `1350` to `1373`) |
| `browser.crashReports.onDemand` | true | `modules/libpref/init/StaticPrefList.yaml:1504` to `1508` | Mozilla can ask for specific pending reports through the Remote Settings collection `crash-reports-ondemand` (`toolkit/components/crashes/RemoteSettingsCrashPull.sys.mjs:15`, `31`) |
| `browser.crashReports.requestedNeverShowAgain`, `browser.crashReports.dontShowBefore` | false, 0 | `StaticPrefList.yaml:1510` to `1520` | suppress those requests |
| `browser.crashReporter.memtest` | true | `StaticPrefList.yaml:1492` to `1496` | memory test after a crash |
| `toolkit.crashreporter.include_context_heap` | false on release and beta, true otherwise | `modules/libpref/init/all.js:3709` to `3715` | heap around the crash context in the minidump |
| `services.sync.prefs.sync.browser.crashReports.unsubmittedCheck.autoSubmit2` | true | `firefox.js:1689` | the auto-submit choice syncs between devices (Sync is off in Sadim) |

Pending reports older than 28 days are not offered (`ContentCrashHandlers.sys.mjs:21` to `23`).

about:crashes is `toolkit/crashreporter/content/crashes.html` (`toolkit/crashreporter/jar.mn:7`), listing
`pending` and `submitted` (`CrashReports.sys.mjs:9` to `55`) with "submit" and "clear" buttons
(`content/crashes.js:18` to `25`, `104`).

On disk. Both submitters use `<UAppData>/Crash Reports/` with `pending/` (`<id>.dmp`, `<id>.extra`,
`<id>.memory.json.gz`) and `submitted/` (`<crash id>.txt`) (`CrashSubmit.sys.mjs:14` to `32`, `48`;
`client/app/src/config.rs:371` to `381`, `425`). The client's directory is `%APPDATA%\<Vendor>\<Product>\Crash Reports`
on Windows (`config.rs:562` to `588`) and `~/.<vendor>/<product>/Crash Reports`, or
`$XDG_CONFIG_HOME/<vendor>/<product>/Crash Reports` when the legacy folder does not exist, on Linux (`config.rs:474`
to `511`). For Sadim (`MOZ_APP_VENDOR` `SaqrTech`, AGENTS.md section 7) that is
`%APPDATA%\SaqrTech\Sadim\Crash Reports` (UNVERIFIED on a build). The client also writes `submit.log` there
(`config.rs:466` to `470`) and a Glean store in `glean/` (`glean.rs:71` to `78`). After a successful send, both
submitters delete the dump and extra file (`logic.rs:658` to `662`, `config.rs:429` to `440`;
`CrashSubmit.sys.mjs:66` to `90`).

## B. What Sadim needs: default "do not send", remember the answer, nothing to Mozilla

### B.1 Build

1. `mozconfigs/common`: replace `--disable-crashreporter` with `--enable-crashreporter` and add
   `ac_add_options --with-crashreporter-url=https://<sadim crash Worker>` (A.2). Keep `MOZILLA_OFFICIAL` unset so
   `MOZ_TELEMETRY_REPORTING` stays off.
2. For symbols: stop passing `--disable-debug-symbols`, run `./mach buildsymbols` in `build-windows.yml`,
   `build-linux.yml` and `release.yml`, and attach `<package>.crashreporter-symbols.zip` to each release (section E).
   Symbols are not secrets; they hold function names and line tables of open source code.
3. `MOZ_DATA_REPORTING` turns on with the reporter (A.1). Its effects in this tree: the data submission bar is
   loaded (`browser-main.js:11` to `13`, `browser-init.js:630` to `632`) but shows nothing while
   `datareporting.policy.dataSubmissionEnabled` is false (`TelemetryReportingPolicy.sys.mjs:852` to `856`), which
   Sadim locks (`settings/locked-prefs.js:47`); `app.shield.optoutstudies.enabled` defaults true
   (`firefox.js:2878` to `2882`), which Sadim locks false; the `datareporting.policy.*` defaults appear
   (`all.js:3723` to `3732`); Settings' crash checkbox appears (`permissions-data.mjs:438` to `443`).
   `patches/0042` already keys the other data collection rows on `MOZ_TELEMETRY_REPORTING`.
4. Check the installer budget: the package gains `crashreporter` and `crashhelper` (A.1). UNVERIFIED size.

### B.2 Prefs (`settings/prefs.js` unless marked locked)

| Pref | Value | Why |
| --- | --- | --- |
| `browser.crashReports.unsubmittedCheck.autoSubmit2` | false, **not locked** | the remembered "always send" answer; today it is locked false (`settings/locked-prefs.js:55`), which would make the bar's "Always send" and the Settings checkbox do nothing. Remove the lock |
| `browser.tabs.crashReporting.sendReport` | false | tab crash page starts unchecked; the page then remembers the user's last choice |
| `browser.tabs.crashReporting.includeURL` | false, locked | Sadim never sends the address; also hide the box (B.3) |
| `browser.crashReports.unsubmittedCheck.enabled` | true | the only prompt for main process crashes after a restart; or false and rely on about:crashes `[CONFIRM]` |
| `browser.crashReports.onDemand` | false, locked | no report requests from Mozilla's Remote Settings |
| `browser.crashReporter.memtest` | false | no memory test, no `MemtestOutput` |
| `toolkit.crashreporter.include_context_heap` | false, locked | no heap in dumps |
| `datareporting.healthreport.uploadEnabled` | false (already locked) | the browser's Glean; not enough for the client (B.3 item 2) |

### B.3 Patch points

1. Client defaults: `toolkit/crashreporter/client/app/src/settings.rs:9` to `27`, set `submit_report`, `include_url`
   and `test_hardware` defaults to false (both the `serde(default)` functions and `impl Default`). The file
   `crashreporter_settings.json` then remembers whatever the user picks (`logic.rs:69`, `290` to `299`). One small
   patch.
2. No crash ping to Mozilla: remove `self.send_crash_ping()` from `logic.rs:118`, or make
   `crashping/src/lib.rs:22` empty and set `upload_enabled` false in `glean.rs:97`. A file with
   `pref("datareporting.healthreport.uploadEnabled", false);` in `<install>/defaults/pref/` might also work, since
   the client reads that folder (`prefs/mod.rs:37` to `40`); UNVERIFIED whether its parser accepts that form, so
   patch the code.
3. Keep dumps on the device: send only `extra`. In `net/report.rs:67` to `88` drop the `upload_file_minidump` and
   `memory_report` parts; in `CrashSubmit.sys.mjs:164` to `193` drop the dump, memory and additional dump parts. In
   `logic.rs:658` to `662` and `CrashSubmit.sys.mjs:66` to `90` keep the files after success (move them to a `sent/`
   folder or leave them in `pending/` marked sent), and let the 180-day and 30-report pruning (A.6) bound disk use.
4. Strip on the device as well as on the server: replace `annotations::send_in_report` in `logic.rs:40` to `47`
   and the filter in `CrashSubmit.sys.mjs:151` to `157` with a Sadim allowlist: `ProductName`, `Vendor`, `Version`,
   `BuildID`, `ReleaseChannel`, `OS`, `CPUArchitecture`, `ProcessType`, `StackTraces` (crashing thread only, the
   default), `SubmittedFrom`, `Throttleable`. Everything else stays in the local `.extra` file.
5. Hide the address and comment controls: in `client/app/src/ui/mod.rs:278` to `288` and in
   `aboutTabCrashed.xhtml`, since nothing is sent from them.
6. Strings in English and Arabic: the send label uses `-vendor-short-name` (`crashreporter.ftl:29`), which is
   "Saqr Tech" in Sadim. Sadim's own text should say what is sent ("Send a crash summary to Sadim: where in Sadim's
   code it crashed, the version and the system. No page addresses, no memory."), through `l10n/en-US/` and `l10n/ar/`
   overlays.

The patches total a few dozen lines in files Sadim does not yet touch; each needs a row in `patches/README.md`.

## C. How others do it

### C.1 Mozilla Socorro

- Pipeline: the collector (Antenna) takes the multipart POST, assigns a crash id, stores the raw crash and minidumps
  in AWS S3 and queues the id; the processor runs a stackwalker, symbolicates, generates a signature "from the stack
  of the crashing thread", and saves the processed crash to S3 and Elasticsearch; the Crash Stats web app searches
  it; a subset with no protected data goes to Telemetry [S1]. Antenna is Python, MPL-2.0 [S2].
- Symbolication: the stackwalker downloads Breakpad SYM files from the Mozilla Symbols Server [S4].
- Signature: walk the crashing thread; skip to a "signature sentinel"; skip "irrelevant" frames; accumulate "prefix"
  frames; join with `|`; then rules prepend or append `OOM | <size>`, abort messages, `shutdownhang`, IPC names,
  `stackoverflow` and others, and truncate [S3]. The code is also published as the `siggen` library [S3].
- Protected data: "By default, all data in the raw and processed crash is considered protected"; a field becomes
  public only after a data review [S6]. Crash Stats says memory dumps "may contain sensitive information such as
  visited urls, credentials", and annotations "may contain private user data such as user comments and visited
  urls"; access needs a granted account; holders agree to keep data on Mozilla hardware, delete a dump within 30
  days of use, share only stack traces and analysis; access ends with employment or after a year of inactivity [S7].
  Without access, "you can't see data in crash reports like the URL the user was visiting" [S1].
- Retention: UNVERIFIED. Search snippets (pages not opened) quote Crash Stats as "We only retain crash reports for 6
  months" and a 2018 Mozilla statement as "up to one year".
- Socorro notes that sending crash reports automatically "is off by default" [S1].

### C.2 Chromium Crashpad and Chrome

- Crashpad's design says "It's critical to safeguard the user's privacy by ensuring that no crash report is ever
  uploaded without user consent"; the database holds a client ID and an "upload-enabled bit", and "the client
  application will manage the user's upload consent, and inform Crashpad of changes in consent" [S8];
  `Settings::GetUploadsEnabled` and `SetUploadsEnabled` [S11]; the upload thread skips uploads when the bit is off
  [S10, lines 198 to 200].
- Rate limit: one upload attempt per hour (`kUploadAttemptIntervalSeconds = 60 * 60`), unless the user asked for that
  upload or rate limiting is off [S10, lines 382 to 393; S9, lines 195 to 208]. The design notes that crashes close
  together on one client nearly always share a cause, so little is lost [S8].
- Chrome: one setting, "Help improve Chrome's features and performance" (You and Google, Google services), covers
  crash reports; reports may include "Memory related to the crash, which may include page contents, payment
  information, and passwords", settings, extensions, "The web page you were visiting", device details and country
  [S12]. Whether it is on by default at install: UNVERIFIED.

### C.3 Brave

- Brave's privacy notice: when Brave crashes or freezes it creates a report; "We use a service called Backtrace.io
  to store the reports. You can choose whether to send us these reports"; Nightly, Dev and Beta "may automatically
  send crash reports" [S13].
- The first-run page offers "Send diagnostic reports if you experience a crash or freeze", and Settings, Privacy has
  "Automatically send diagnostic reports" (issue #27493, closed 2022-12-21, a report sent with the setting off) [S14].
  Whether the first-run option starts checked: UNVERIFIED (Brave's help article returned HTTP 403).
- Sentry or Brave's own collector for desktop crashes: UNVERIFIED; the notice names only Backtrace.io.

### C.4 What Sadim takes from them

Ask before sending, remember the answer (Crashpad's consent bit, Firefox's settings file). Throttle on the client
(Crashpad, one an hour). Treat dumps and URLs as protected (Socorro). Group by a signature built from the crashing
thread with sentinel, irrelevant and prefix lists (Socorro). Sadim differs in that it never uploads the dump at all.

## D. Cloudflare Workers Free

| Limit | Free | Source |
| --- | --- | --- |
| Requests | 100,000 a day, reset at midnight UTC; over it, error 1027 (fail open or closed per route) | [C1] |
| CPU time per HTTP request | 10 ms (Paid: up to 5 min) | [C1] |
| Memory per isolate | 128 MB | [C1] |
| Request body | set by the zone's plan: 100 MB on Free | [C1] |
| Subrequests | 50 per request | [C1] |
| Worker size | 64 MiB | [C1] |
| Cron Triggers | 5 per account, 10 ms CPU each | [C1] |
| `waitUntil` | up to 30 s after the response | [C1] |
| KV | 100,000 reads and 1,000 writes to different keys a day; 1 write a second to one key; 1 GB | [C2] |
| D1 | 10 databases, 500 MB each, 5 GB total; 5 million rows read and 100,000 rows written a day; 50 queries per invocation; reset 00:00 UTC; over the limit queries fail | [C3] [C4] |
| Durable Objects | SQLite backend only; 100,000 requests and 13,000 GB-s a day; 5 million rows read, 100,000 rows written a day; 5 GB | [C5] |

Sadim's Worker (`worker/`, the website and this intake) is on the same account, and the request limit is per
account [C1].

Parsing. `Request.formData()` returns the body as `FormData` [C6], so a Worker can parse a multipart upload and drop
a part. Parsing counts toward CPU. Both Firefox submitters put `extra` first (`report.rs:67` to `80`,
`CrashSubmit.sys.mjs:162` before `169`), so a Worker can instead read `request.body` as a stream, take the first
part, and cancel the rest without parsing the dump. With patch B.3 item 3 there is no dump to drop: the body is
the JSON alone. How many milliseconds `JSON.parse` of a 10 to 200 KB `extra` takes on Workers: UNVERIFIED; measure.

Why not symbolicate on the Worker. Symbolication needs the Breakpad `.sym` files for every module version Sadim
ships. Those come in a `crashreporter-symbols.zip` per build and platform; for libxul alone the text is tens to
hundreds of megabytes (UNVERIFIED for Sadim's builds). A Free Worker has 10 ms CPU per request, 128 MB of memory, a
64 MiB bundle, 50 subrequests and KV values of 25 MiB at most [C1] [C2]. Downloading, unzipping and searching that
data per crash does not fit. The client already turns the dump into module plus offset frames (A.5), so the Worker
only has to count them; names can be added later, once a day, where symbols are.

Storage choice. KV's 1,000 writes a day and one write a second per key rule out KV counters [C2]. D1 fits: one
`INSERT ... ON CONFLICT DO UPDATE SET count = count + 1` per report on a table keyed by day, frame hash, version,
channel and OS, plus `INSERT OR IGNORE` of the frame list once per new frame hash. That is about 2 to 4 rows written
per report (an index adds a row, [C4]), so roughly 25,000 to 50,000 reports a day before the 100,000-row limit, and
the Worker's 100,000 requests a day are shared with updates. A SQLite Durable Object has the same row limits [C5]
and adds a request per report; D1 is simpler.

Privacy on the Worker. The Worker never reads `CF-Connecting-IP` or other headers beyond `Content-Type` and
`Content-Length`, stores no request metadata, and has Workers Logs and Logpush off. Cloudflare still sees the
connection's address in transit; what Cloudflare itself keeps is outside this design (UNVERIFIED).

## E. GitHub side

| Limit | Value | Source |
| --- | --- | --- |
| Content-generating requests | "no more than 80 ... per minute and no more than 500 ... per hour"; includes web UI, REST and GraphQL; some endpoints lower | [G1] |
| Concurrent requests | 100 | [G1] |
| Points per minute per endpoint | 900 (REST) | [G1] |
| `GITHUB_TOKEN` primary limit | 1,000 requests an hour per repository | [G1] |
| On a secondary limit | 403 or 429; honour `retry-after`, else wait at least a minute | [G1] |
| Create an issue | "Creating content too quickly using this endpoint may result in secondary rate limiting" | [G3] |
| Contents API | `PUT /repos/{owner}/{repo}/contents/{path}` creates or replaces one file per call; do not run it in parallel with delete; reading supports full features up to 1 MB, raw up to 100 MB; no size limit stated for `PUT` on the page | [G2] |
| Repository files | warning over 50 MiB, blocked over 100 MiB, 25 MiB from the browser | [G5] |
| Release assets | up to 1,000 per release, each under 2 GiB | [G6] |
| Actions | standard GitHub-hosted runners in public repositories are free; larger runners are billed | [G4] |
| Job time | 6 hours on GitHub-hosted runners | [G7] |

Recommendation. The Worker aggregates in D1. A daily workflow, `crash-summary.yml`:

1. Runs once a day after 00:00 UTC on a schedule, `permissions: contents: write` (and `issues: write` only if issues
   are used). On `ubuntu-latest` it costs nothing because the repository is public [G4]; AGENTS.md asks new
   workflows to use Blacksmith runners, which are billed `[CONFIRM]` which one.
2. Fetches yesterday's rows from the Worker (`GET /aggregate?day=YYYY-MM-DD` with a bearer secret held as a Worker
   secret and an Actions secret). No raw report exists to fetch.
3. For each Sadim version seen, downloads that release's `crashreporter-symbols.zip` assets (produced by
   `./mach buildsymbols`, A.1) and caches them by version.
4. Symbolicates each frame: find `<debug_file>/<debug_id>/<name>.sym`, binary search the `FUNC` and `PUBLIC`
   records for the offset. Python standard library is enough; rust-minidump's tools or Socorro's `siggen` [S3] are
   options (licences UNVERIFIED; `docs/DEPENDENCIES.md` row needed).
5. Builds a signature from the crashing thread with Socorro's method (sentinel, irrelevant, prefix lists), merges
   rows with the same signature, and writes `crashes/YYYY-MM-DD.json`.
6. Commits that one file with `git push` using `GITHUB_TOKEN`: one content-creating action a day, far under 80 a
   minute and 500 an hour [G1]. Files stay in kilobytes, far under 50 MiB [G5].
7. Optional: opens or updates an issue for a signature that is new or over a threshold, at most 10 a run, one at a
   time.
8. Tells the Worker to delete rows older than 30 days (D1 storage stays small).

## Design for Sadim

### Flow

1. A crash happens. Firefox writes `<id>.dmp` and `<id>.extra` under `Crash Reports/pending`. The analyzer adds
   `StackTraces` on the device (A.5). Nothing leaves the device yet.
2. Consent. The crash dialog (main process) and the tab crash page show Sadim's text with "Send a crash summary to
   Sadim" **unchecked** the first time. The dialog stores the answer in `crashreporter_settings.json`; the tab page in
   `browser.tabs.crashReporting.sendReport`. The pending bar's "Always send" sets
   `browser.crashReports.unsubmittedCheck.autoSubmit2` true; Settings shows the same box and lets the user turn it
   off. No address box, no comment box. No Glean crash ping (B.3 item 2).
3. When the user agrees, the client posts only `extra`, reduced to the allowlist in B.3 item 4, to
   `https://<crash host>/submit?id=...&version=...&buildid=...`. The minidump and the full `.extra` stay in
   `pending/` (or `sent/`) until Firefox's pruning removes them (180 days, 30 pending). The user can open
   about:crashes and attach a dump to a bug by hand if they choose.
4. Client throttle: at most one report an hour per client, as Crashpad does [S8] (a small patch next to B.3 item 1;
   `[CONFIRM]`).
5. The Worker (`POST /submit`): rejects bodies over 256 KB with 413; reads `extra`; requires `ProductName` "Sadim",
   a known `BuildID`, a channel in `dev`, `beta`, `release`; keeps the crashing thread's first 40 frames as
   `(module debug_file, debug_id, offset)` with `offset = ip - base_address`; drops everything else (table below);
   hashes the frames into `frames_key`; writes the D1 rows; answers `CrashID=bp-<random uuid>` so the browser records
   the send (the id is not stored server side). `StopSendingReportsFor=<version>` can retire old builds (A.3).
6. The daily workflow (section E) symbolicates, signs, merges and commits `crashes/YYYY-MM-DD.json`.

### Public record (`crashes/YYYY-MM-DD.json`)

```json
{
  "date": "2026-12-11",
  "schema": 1,
  "rows": [
    {
      "signature": "mozilla::dom::Example::Method | sadim::tabs::Something",
      "version": "153.9.0-sadim.1",
      "channel": "release",
      "os": "Windows NT",
      "count": 3
    }
  ]
}
```

Rows with a module name that is neither Sadim's (in its symbols) nor a system library show that frame as
`<third-party module>` unless at least 5 reports share it, because injected DLL names describe what else the user
has installed. `[CONFIRM]` the threshold, and whether CPU architecture and process type (main, content, GPU) may be
added as columns.

### Fields kept and dropped

| Field | On the device (`.extra`) | Sent to the Worker | Stored in D1 | Published |
| --- | --- | --- | --- | --- |
| Minidump (`.dmp`), memory report | kept | no | no | no |
| `StackTraces`: crashing thread frames as module, debug ID, offset | kept | yes | yes, as frame list and hash | no (only the signature) |
| `StackTraces`: base addresses, `crash_address`, other threads, `unloaded_modules`, `code_id` | kept | no | no | no |
| `crash_type` (for example an access violation) | kept | yes (inside `StackTraces`) | yes | `[CONFIRM]` |
| `Version` | kept | yes | yes | yes, as Sadim's version |
| `BuildID` | kept | yes | yes (maps to version and symbols) | no |
| `ReleaseChannel` | kept | yes | yes | yes |
| `OS` | kept | yes | yes | yes |
| `CPUArchitecture`, `ProcessType` | kept | yes | yes | `[CONFIRM]` |
| `ProductName`, `Vendor`, `SubmittedFrom`, `Throttleable` | kept | yes | no (checked, then dropped) | no |
| Day received | n/a | n/a | yes (UTC day, from the Worker's clock) | yes (file name) |
| Count | n/a | n/a | yes | yes |
| `URL`, `URLSegments`, `Comments`, `Breadcrumbs`, `Notes`, `AbortMessage`, `MozCrashReason` | kept | no | no | no |
| `Add-ons`, `TelemetryEnvironment`, `ModuleSignatureInfo`, `AppInitDLLs`, `BlockedDllList`, `NimbusEnrollments` | kept | no | no | no |
| `InstallTime`, `StartupTime`, `CrashTime`, `UptimeTS`, `SecondsSinceLastCrash`, `LastInteractionDuration` | kept | no | no | no |
| `CrashEventID`, `MinidumpSha256Hash`, `ProductID`, `DistributionID` | kept | no | no | no |
| Memory, CPU, GPU and OS detail (`TotalPhysicalMemory`, `Available*`, `CPUInfo`, `Adapter*`, `OSVersion`, `useragent_locale`, `DesktopEnvironment`, `LinuxLSBDescription`, `MemtestOutput`) | kept | no | no | no |
| File paths (`GMPLibraryPath`, `PluginFilename`, `GraphicsFontFile`) | kept | no | no | no |
| IP address, request headers, TLS details | n/a | seen by Cloudflare in transit | no | no |
| `id`, `version`, `buildid` in the URL query | n/a | yes | no (only `buildid` is checked against `BuildID`) | no |

### Open items

- `[CONFIRM]` with the owner: the consent text in English and Arabic; whether the pending-reports bar is on;
  whether the dialog may offer "always send"; the publication threshold; the runner for the daily job; the crash
  host name (a route on the existing update Worker or a second Worker on the same account).
- To verify on a built Sadim: that `StackTraces` reaches the server (A.5); that no request goes to
  `incoming.telemetry.mozilla.org` after a forced crash (`about:crashparent`, `about:crashcontent`); the profile and
  Crash Reports paths; the client's CPU time on the Worker; the size of the symbols zip; the installer size change.
- Anyone can POST to the Worker, so published counts are "reports received", not verified crashes. The Worker can
  reject unknown build IDs and cap each `frames_key` per day; per-client limits would need an identifier, which the
  design avoids.
- `docs/NETWORK.md` needs a row for the crash host when this ships, and `docs/SECURITY.md` a trust boundary for the
  Worker.

## Firefox source references

All under `/tmp/codesmith/ff-src` (153.9.0esr with Sadim's overlay, see the opening note):

- `toolkit/moz.configure:3392` to `3404` (URL option), `3409` to `3421` (oxidized Breakpad, mock), `3463` to
  `3482` (reporter option), `3496` to `3508` (data reporting), `3062` to `3068` (`dump_syms`)
- `build/application.ini.in:47` to `51`; `build/moz.build:78`, `91` to `93`
- `toolkit/xre/nsAppRunner.cpp:4543` to `4547`; `toolkit/crashreporter/nsExceptionHandler.cpp:1930` to `1945`, `2033`
  to `2045`, `2756`
- `toolkit/crashreporter/moz.build:31` to `141`; `toolkit/crashreporter/jar.mn:7`
- `toolkit/crashreporter/CrashAnnotations.yaml` (header 1 to 60; entries as cited in A.4)
- `toolkit/crashreporter/annotations/CrashAnnotations.cpp:44` to `47`; `annotations/generate.py:34` to `40`
- `toolkit/crashreporter/CrashSubmit.sys.mjs:11` to `32`, `48`, `66` to `90`, `117` to `193`, `424` to `442`
- `toolkit/crashreporter/CrashReports.sys.mjs:9` to `55`; `toolkit/crashreporter/content/crashes.js:18` to `25`
- `toolkit/crashreporter/client/app/moz.build:5`; `Cargo.toml`; `build.rs:65` to `79`
- `toolkit/crashreporter/client/app/src/main.rs:88`, `115` to `121`, `225` to `275`
- `toolkit/crashreporter/client/app/src/logic.rs:40` to `47`, `69` to `98`, `113` to `123`, `278` to `299`,
  `307` to `327`, `567` to `705`; `logic/annotations.rs:13` to `15`
- `toolkit/crashreporter/client/app/src/settings.rs:7` to `49`
- `toolkit/crashreporter/client/app/src/config.rs:123` to `212`, `268` to `281`, `371` to `440`, `466` to `588`
- `toolkit/crashreporter/client/app/src/net/report.rs:22` to `131`; `net/ping.rs:9` to `31`
- `toolkit/crashreporter/client/app/src/glean.rs:14` to `105`; `prefs/mod.rs:18` to `82`
- `toolkit/crashreporter/client/app/src/ui/mod.rs:20` to `60`, `152` to `165`, `255` to `295`; `ui/gtk.rs`;
  `ui/windows/mod.rs:5`
- `toolkit/crashreporter/client/app/src/analyze.rs:9` to `37`
- `toolkit/crashreporter/minidump-analyzer/src/lib.rs:66` to `147`, `265` to `275`, `480` to `486`, `525` to `535`
- `toolkit/crashreporter/crashping/src/lib.rs:22`, `61` to `112`
- `toolkit/crashreporter/docs/index.rst:100` to `126`, `228` to `250`
- `toolkit/crashreporter/tools/symbolstore.py:6` to `19`
- `toolkit/components/crashes/CrashService.sys.mjs:16` to `63`;
  `toolkit/components/crashes/RemoteSettingsCrashPull.sys.mjs:15`, `31`
- `toolkit/locales/en-US/crashreporter/crashreporter.ftl:27` to `31`
- `browser/app/profile/firefox.js:1689`, `2692` to `2693`, `2810` to `2831`, `2878` to `2882`
- `browser/modules/ContentCrashHandlers.sys.mjs:21` to `40`, `480` to `505`, `580` to `640`, `695` to `702`,
  `755` to `973`, `1120` to `1170`, `1236` to `1251`, `1295` to `1373`
- `browser/base/content/aboutTabCrashed.js:117` to `158`; `browser/base/content/browser-main.js:11` to `13`;
  `browser/base/content/browser-init.js:630` to `632`
- `browser/components/preferences/config/permissions-data.mjs:438` to `443`
- `toolkit/components/telemetry/app/TelemetryReportingPolicy.sys.mjs:852` to `856`
- `modules/libpref/init/StaticPrefList.yaml:1492` to `1520`; `modules/libpref/init/all.js:3709` to `3732`
- `browser/installer/package-manifest.in:404` to `418`
- `Makefile.in:107` to `145`; `config/rules.mk:629` to `655`; `toolkit/mozapps/installer/package-name.mk:40` to `41`;
  `python/mozbuild/mozbuild/mach_commands.py:2700` to `2709`; `build/moz.configure/toolchain.configure:2099` to `2107`

Sadim files: `mozconfigs/common`, `settings/prefs.js:117` to `118`, `settings/locked-prefs.js:47` to `55`,
`patches/0042-data-collection-section.patch`, `branding/sadim/configure.sh`.

## URLs opened (2026-12-11)

Cloudflare:

- [C1] https://developers.cloudflare.com/workers/platform/limits/
- [C2] https://developers.cloudflare.com/kv/platform/limits/
- [C3] https://developers.cloudflare.com/d1/platform/limits/
- [C4] https://developers.cloudflare.com/d1/platform/pricing/
- [C5] https://developers.cloudflare.com/durable-objects/platform/pricing/
- [C6] https://developers.cloudflare.com/workers/runtime-apis/request/ (read as `index.md`; `formData()` lines 366
  to 367)

Mozilla:

- [S1] https://socorro.readthedocs.io/en/latest/overview.html
- [S2] https://antenna.readthedocs.io/en/latest/
- [S3] https://socorro.readthedocs.io/en/latest/signaturegeneration.html
- [S4] https://socorro.readthedocs.io/en/latest/service/processor.html (source text, lines 20 to 34)
- [S5] https://socorro.readthedocs.io/en/latest/spec_crashreport.html (source text, lines 225 to 345)
- [S6] https://socorro.readthedocs.io/en/latest/glossary.html (source text, lines 236 to 250)
- [S7] https://crash-stats.mozilla.org/documentation/protected_data_access/

Chromium, Google, Brave:

- [S8] https://chromium.googlesource.com/crashpad/crashpad/+/HEAD/doc/overview_design.md
- [S9] https://chromium.googlesource.com/crashpad/crashpad/+/HEAD/handler/crash_report_upload_thread.h
- [S10] https://chromium.googlesource.com/crashpad/crashpad/+/HEAD/handler/crash_report_upload_thread.cc
- [S11] https://chromium.googlesource.com/crashpad/crashpad/+/HEAD/client/settings.h
- [S12] https://support.google.com/chrome/answer/96817?hl=en&co=GENIE.Platform%3DDesktop
- [S13] https://brave.com/privacy/browser/
- [S14] https://github.com/brave/brave-browser/issues/27493 (read through api.github.com)
- Not readable: https://support.brave.app/hc/en-us/articles/360017905872-How-do-I-enable-or-disable-automatic-crash-reporting
  (HTTP 403)

GitHub:

- [G1] https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- [G2] https://docs.github.com/en/rest/repos/contents
- [G3] https://docs.github.com/en/rest/issues/issues
- [G4] https://docs.github.com/en/billing/concepts/product-billing/github-actions
- [G5] https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github
- [G6] https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases
- [G7] https://docs.github.com/en/actions/reference/limits

Search results seen but not opened (used only for UNVERIFIED notes): `archive.is/2RtD2` (Crash Stats, "6 months"),
`silicon.co.uk` article on a 2018 Mozilla crash data issue ("up to one year").
