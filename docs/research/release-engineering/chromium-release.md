# Chromium browsers: install, update, sign, release

Date: 2026-12-11. Research only; nothing here is a decision.

This section adds to two files and does not repeat them:

- `docs/research/chromium-browsers.md` sections 1.1, 2.1, 3.1, 4.1 and 5.1 already cover Chromium Updater's install
  scopes, its three-part online installer (tag, metainstaller, updater), its 4.5 hour check period, Chrome's
  Relaunch button and "Not now", Edge Update's policies, Brave Update running as an elevated Omaha 3 service, Opera's
  `opera_autoupdate` and apt source, Vivaldi's download-then-install-on-restart behaviour and the Linux cron scripts.
  Those are cited here as [CB 1.1] and so on.
- `docs/research/firefox-engineering.md` covers Firefox's four installer types (2.1), Authenticode and MAR signing
  (3.1, 3.2), update.xml, complete and partial MARs, Balrog and its `backgroundRate` (4.2 to 4.6), and the release
  trains (5). Cited as [FE 4.6] and so on.

How this was done:

- Every source was opened on 2026-12-11 and is listed under Sources as [C1] to [C77].
- [M] marks a measurement made on 2026-12-11 in a Linux sandbox: the Windows installers named below were downloaded
  from the vendor URL given in the source, their sizes read from the HTTP response, their Authenticode certificate
  tables parsed with `openssl pkcs7`, and their embedded installer tags read from the PE certificate table. No
  installer was run, so no installer screen was seen on Windows.
- UNVERIFIED marks anything not confirmed on an opened page or by a measurement.

## Google Chrome

**Installer.**

- Chromium Updater's metainstaller (`UpdaterSetup`) is "a small executable that contains a compressed copy of the
  updater as a resource"; it installs the updater, and the updater then fetches the app installer from the update
  server [C3]. The tag is "a piece of unsigned data" from which the metainstaller reads the app ID, brand code,
  usage-stats opt-in and other parameters; on Windows it sits in one of the certificates of the signed PE [C3].
  Format: the UTF-8 string `Gact2.0Omaha`, a big-endian 16-bit length, then the tag bytes [C3].
- The tag in the `ChromeSetup.exe` served from Google's tagged download URL [C29] reads [M]:
  `appguid={8A69D345-D564-463C-AFF1-A69D9E530F96}&iid={00000000-0000-0000-0000-000000000000}&lang=en&browser=4&usagestats=0&appname=Google%20Chrome&needsadmin=prefers&ap=x64-statsdef_1&installdataindex=empty`.
  So the stub learns the app from `appguid` (Chrome Beta has its own app ID,
  `{8237E44A-0054-442C-B6B6-EA0509993955}`, in the spec's examples [C3]), the language from `lang`, the install scope
  from `needsadmin`, and architecture and stats default from `ap`. The Omaha v3 spec says the `tag` field of the update
  request is how Google Update tells the server whether Chrome is on stable, beta or dev [C1]. The tag sits inside a
  certificate whose subject is "Dummy certificate", next to the real Google LLC signature [M].
- Sizes [M]: tagged `ChromeSetup.exe` 13,036,976 bytes; `ChromeStandaloneSetup64.exe` (offline) 175,186,864 bytes,
  which carries an empty tag. Both are signed by Google LLC through DigiCert's G4 code signing CA with an RSA4096
  timestamp. No Google page opened states the stub's size: a vendor-stated size is UNVERIFIED. For comparison,
  Firefox 162's stub is 508,168 bytes [M] [C74], while Mozilla's docs still say "200-300 KB" [C75].
- Offline: Google's help page offers an "alternate link to download Chrome on a different computer" for Windows
  [C20]. Chromium builds an offline metainstaller by embedding `OfflineManifest.gup` and the app installer in the
  metainstaller's `updater.7z` [C3]. The standalone `.exe` and the enterprise `.msi` are built by tooling that is not
  in the Chromium repository [C10].
- The installer's screen, per the spec: a splash screen while files unpack, then one window that shows download and
  install progress; its title is the `bundlename` or `appname` from the tag plus "Installer" (for example "Sample App
  Installer"); closing it cancels the install; on success without a launch command it shows "Thank you for
  installing", and with a launch command it runs the app and exits; on failure it shows the error with a Help button
  that opens a web page with `?product={AppId}&error={ErrorCode}` [C3]. The UI is localized in Chromium's languages
  [C3]. How Google's branded build looks on Windows was not seen: UNVERIFIED.

**Updater.**

- The updater runs periodic tasks every hour through the Windows Task Scheduler; the wake task first runs 5 minutes
  after creation and at logon (delayed 1 minute), and per-user installs also add an `HKCU` Run entry [C3]. Once
  committed to a check it waits a random delay of up to one minute [C3]. The base period and jitter are in [CB 1.1].
- If the server sends `X-Retry-After`, the updater waits that long (at most 24 hours) before the next background
  check; it does not retry a check that reached the server, even if the answer was unparsable [C3].
- Payloads are CRX3 files "signed with a publisher key" whose public key is compiled into the updater; Google's
  builds pin an extra key through `crx_pkhash` [C3].
- Differential updates. The 2009 Courgette design gave, for one dev-channel update, 10,385,920 bytes full, 704,512
  with bsdiff and 78,848 with Courgette [C7]. In Chromium `main` on 2026-12-11 the `courgette/` folder returned HTTP 404
  and `chrome/installer/setup/` has no Courgette, bsdiff or Zucchini code [C10] [M]. Zucchini, its successor, is
  described as taking "~15-20 min for Chrome, using 1 GB of RAM" to generate a patch on the server [C8]; Puffin
  (`puffdiff`, `puffpatch`) makes deflate-compressed payloads diffable [C9]. Protocol 3.1 accepts `puff` payloads [C4],
  and the protocol 4 draft defines `zucc` and `puff` operations in pipelines with a full download as fallback [C5].
  The updater's own spec still says "TODO: Implement and document differential update support" [C3]. Whether Google
  serves Chrome browser updates as Zucchini or Puffin diffs today: UNVERIFIED.
- Telling the user. Without policy, Chrome "indicates to the user that a relaunch is needed via subtle changes to its
  menu"; with the `RelaunchNotification` policy set to Recommended it shows a recurring warning the user can dismiss,
  and with Required it forces a relaunch after the period, "seven days for Google Chrome" by default; the session is
  restored after the relaunch [C22]. The help page's Relaunch and "Not now" are in [CB 1.1] [C21].

**Signing.** The update check is protected by CUP, "even in the presence of compromised TLS" [C5]. CUP gives integrity
of the request body, integrity and freshness of the response body, and nothing for headers or confidentiality [C6].
The client sends `cup2key=<key_id>:<nonce>` (nonce at least 256 bits) and a SHA-256 of the request; the server signs
`SHA-256(request_hash | SHA-256(response_body) | cup2key)` and returns it in `X-Cup-Server-Proof` or `ETag` [C6].
Chromium clients verify ML-DSA-44; older clients verify ECDSA P-256; Chromium rotates CUP keys yearly and the server
keeps every old key [C6]. Installers carry Authenticode from Google LLC [M].

**Release.**

- Channels: Canary "released twice daily with only automated testing"; Dev "updated once or twice weekly"; Beta, where
  features "spend about a month"; Stable "updated every week for minor releases, and every four weeks for major
  releases" [C12]. Four-week milestones started with Chrome 94, with Extended Stable on an 8-week milestone cycle and
  security updates every two weeks for "enterprise administrators and Chromium embedders" [C11].
- Staged rollout, in Google's words: Chrome 159 "will roll out over the coming days/weeks" (2026-12-08) [C15]; the
  same words appear for 158.0.8127.88 and Extended Stable 156.0.8078.114 on 2026-11-23 [C18]. Since Chrome 110 an
  "early stable" build goes "to a small percentage of users" one week before the stable date, "with the majority of
  people getting the release a week later", which is also when the download page switches [C13]. The latest example:
  160.0.8195.19/.20 to "a small percentage of users" on 2026-12-09 [C16]. No Google page opened gives the percentages:
  UNVERIFIED.
- Chromium Dash for 159: branch 2026-11-09, early stable 2026-11-18, stable cut 2026-12-01, stable 2026-12-08, first
  refresh 2026-12-15; for 160: early stable 2026-12-09, stable 2027-01-05, refreshes weekly to 2027-01-26 [C14].
- Bug details stay restricted "until a majority of users are updated with a fix" [C15].

## Microsoft Edge

**Installer.** `MicrosoftEdgeSetup.exe` from Microsoft's download link [C30] is 1,994,464 bytes and signed by Microsoft
Corporation through "Microsoft Code Signing PCA 2024" [M]. It is an Omaha-family stub: it contains the strings
`Gact2.0Omaha`, `MicrosoftEdgeUpdate.exe`, `MicrosoftEdgeUpdateSetup.exe` and `SOFTWARE\Microsoft\EdgeUpdate`, and a
UTF-16 tag `MSEDGE_appguid={56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}&appname=Microsoft%20Edge&needsadmin=prefers&lang=en`
followed by an end marker [M]. Unlike Chrome and Brave, the tag is not in the certificate table [M]; where Microsoft
writes per-download tags is UNVERIFIED. The offline package is the MSI listed by Microsoft's products API: Stable
159.0.4402.55 for Windows x64, 295,919,616 bytes, published 2026-12-10 [C31]. The stub's screen: UNVERIFIED.

**Updater.** Microsoft Edge Update and its policies are in [CB 2.1]. `AutoUpdateCheckPeriodMinutes` is the "minimum
number of minutes between automatic update checks", from 0 (no periodic traffic at all) to 43200 [C32]; the default
period is not stated there: UNVERIFIED. By default "Microsoft Edge automatically updates when you restart your
browser"; on a metered connection the user is asked to download; when the update is ready About shows "To finish
updating, restart Microsoft Edge" and a Restart button [C37]. "Restart to update on idle" is an opt-in setting that
relaunches Edge while the user is away, shows a countdown notification first, restores tabs, and does not work in
InPrivate (called "Instant update" before Edge 156) [C38]. Differential updates for Edge: UNVERIFIED (no Microsoft page
found).

**Signing.** Installers are Authenticode-signed by Microsoft Corporation [M]. Whether Edge Update uses CUP or another
signed-response scheme: UNVERIFIED.

**Release.**

- Channels: Canary daily, Dev weekly, Beta about two weeks, Stable about two weeks, Extended Stable about eight weeks
  (features every fourth Stable release, security fixes as needed) [C34]. Edge moved to a two-week major cycle from
  Stable 152 [C35], so Edge now ships majors twice as often as Chrome's four weeks [C12]. Planned: Edge 163 Stable week
  of 2027-02-18, 164 week of 2027-03-04 [C35].
- Progressive rollout since Edge 83: "Each installation of Microsoft Edge is assigned as an upgrade value", and the
  update applies when that value falls in the range being rolled out, over "a few days"; "Browser updates with
  critical security fixes have a faster rollout cadence"; WSUS and Configuration Manager installs are not throttled
  [C33]. macOS joined this on 2025-01-17 (132.0.2957.115) [C33]. Percentages: UNVERIFIED.

## Brave

**Installer.** `BraveBrowserSetup.exe` [C43] is 1,278,304 bytes, signed by "Brave Software, Inc." through DigiCert [M].
Its tag, in the certificate table next to a "Dummy certificate" exactly as in Chrome's stub [M]:
`appguid={AFE6A462-C574-4B8A-AF43-4CC60DF4563B}&appname=Brave-Release&needsadmin=prefers&ap=release&installdataindex=default`.
Brave's wiki explains the same mechanism: Omaha's `ApplyTag` "adds tag byte to the Certificates Directory" of a signed
metainstaller [C46]. The 1.101.63 release lists `BraveBrowserSetup.exe` (1,278,304 bytes) and offline
`BraveBrowserStandaloneSetup.exe` (175,659,872 bytes), plus silent, 32-bit and Arm64 variants, each with a `.sha256`
and a `.sha256.asc` [C44]. The release note: "`Brave*Setup.exe` will fetch and install the latest available version
for your CPU architecture from our update servers" [C44]. The stub's screen: UNVERIFIED.

**Updater.** The task `BraveSoftwareUpdateTaskMachineUA{UUID}` "runs once per hour. But it actually only checks for
updates every 5 hours", tracked in the `LastChecked` registry value; on-demand checks come from
`brave://settings/help` over COM [C46]. Builds go to "Sparkle (macOS), Omaha (Windows) servers and our Linux
repositories" [C47]. Desktop release steps upload to Omaha test channels (`86-r-test`, `64-r-test`, `test` for mac)
before production channels (`x86-rel`, `x64-rel`, `stable`) [C50]. Differential updates for Brave: UNVERIFIED. How the
user is told: Brave's help center was not reachable on 2026-12-10 [CB intro]; the Chromium relaunch flow is assumed:
UNVERIFIED.

**Signing.** Authenticode "Brave Software, Inc." [M]; Brave's wiki gives the steps to put a CUP ECDSA public key into
its Omaha client build (`cup_ecdsa_pubkey.{KEYID}.h`, `kCupProductionPublicKey`) [C46]; that production Brave Update
checks CUP is UNVERIFIED. Linux builds are signed before upload to S3 repositories [C50].

**Release.**

- Channels: Nightly ("approximately daily"), Dev, Beta and Release [C49]; the GitHub release list on 2026-12-11 shows
  only Nightly, Beta and Release builds [C45], so whether Dev still ships is UNVERIFIED. Major releases about every two
  weeks; "Minor Chromium/Security releases: ~once a week on all channels. Within ~24hrs on the release channel after a
  new Chromium has been released" [C47]. The minor-update page says "When Chromium updates are released we're going to
  commit to getting a new Brave release out within 24 hours", with only the Chromium update in it [C48].
- Staged rollout: documented for Android (1% on day 1 morning to 100% on day 3 evening, with crash checks between
  stages) and iOS (1% to 100% over 7 days) [C47]. For desktop: UNVERIFIED.

## Vivaldi

**Installer.** Vivaldi ships a full installer only; no stub was found. `Vivaldi.8.3.4191.57.x64.exe` is 160,093,096
bytes, signed by Vivaldi Technologies AS through GlobalSign's EV code signing CA [M] [C54]. The installer has an
Advanced button for UI language and install type (all users, per user, or standalone), a destination folder and
"Disable automatic updates"; the user reads the EULA and clicks "Accept and install"; the browser then opens on its
welcome flow [C58].

**Updater.** Vivaldi's Windows updater reads a Sparkle-format RSS appcast (namespace
`http://www.andymatuschak.org/xml-namespaces/sparkle`) [C52]. On 2026-12-11 the x64 stable feed listed 8.3.4191.57 with
a full `.exe` enclosure, `sparkle:deltas` from 8.3.4191.52 and 8.3.4191.55, a `releaseNotesLink` and
`sparkle:minimumSystemVersion` 6.4 [C52]. A second path, `/update/1.0/win/appcast.x64.xml`, served a Snapshot build
(8.4.4254.33) [C53]; which installs read which feed is UNVERIFIED. Delta sizes [M] [C54]: 64,463 bytes from .55 to
.57 and 7,556,308 bytes from .52 to .57, against 160,093,096 bytes for the full installer. Check interval: UNVERIFIED.
Telling the user: a "Restart Required" message on the right of the address bar after a background download; an
all-users install instead shows a Windows notification and a UAC prompt [C57]; a manual check opens a dialog with the
changelog and an "Install Update" button [C57]. Vivaldi discourages downgrading because it can corrupt the profile
[C57]. macOS uses the same "download, install on restart" flow [C57]; whether it uses Sparkle itself: UNVERIFIED.

**Signing.** The Windows appcast items carry no `sparkle:edSignature` or `sparkle:dsaSignature` attribute [C52] [M].
Both the full installer and the delta `.cab` carry Authenticode signatures from Vivaldi Technologies AS [M]. Whether
the updater checks that signature before applying: UNVERIFIED. Vivaldi documents checking installers by hand
(Windows "Digital Signatures", macOS `codesign` with Team ID 4XF3XNRN6Y) and self-signed Linux packages with a GPG key
ending `C27AA466` [C59].

**Release.**

- Channels: Snapshot ("usually one Snapshot per week") and Stable ("aim ... every six weeks"), from a 2017 post [C60];
  the current cadence is UNVERIFIED.
- Vivaldi 8.3 runs on Chromium's Extended Stable with backported fixes: 8.3.4191.55 says "[Chromium] Update to
  156.0.8078.151 ESR includes security fixes from 159.0.8154.58/59" and sets the Chrome version in its user agent to
  159.0.8154.59 [C55]. The minor-updates blog repeats this pattern for every 8.3 update since 2026-11-10 [C56].
- Staged rollout: UNVERIFIED.

## Opera

**Installer.** `OperaSetup.exe` from Opera's download link [C63] is 3,562,256 bytes, signed by Opera Norway AS through
DigiCert [M]. It has no Omaha tag; its strings show a 7-Zip self-extractor that runs `installer.exe`, and the switches
`--server-tracking-blob=` and `--customization-package=` [M]. The download page offers "Download offline package: 64
bit / 32 bit" [C65]. Opera's archive holds, per version, `Opera_<v>_Setup_x64.exe` (147,472,512 bytes for 142.0.6098.32,
signed by Opera Norway AS [M]), `Opera_<v>_Autoupdate_x64.exe` (147,354,232 bytes) and a `.sha256sum` for each [C64].
The stub's screen: UNVERIFIED.

**Updater.** "Your Opera browser will automatically update" [CB 4.1]. Opera's archive keeps patches from earlier
versions in `win/patch/`: from 141.0.6089.67 to 142.0.6098.32 is 52,692,528 bytes and from 140.0.6074.36 is 73,211,968
bytes, against the 147 MB setup [C64]. A forum answer (not Opera staff) says the scheduled task "only runs 5 minutes
after Windows startup and at a specific time each day", and that Opera shows a red dot on the menu when an update is
waiting [C71]: UNVERIFIED by Opera. Opera's own posts say "Update through opera://about" [C67].

**Signing.** Authenticode Opera Norway AS on the stub and the offline installer [M]; `.sha256sum` files next to every
package [C64]. How the autoupdate client verifies what it downloads: UNVERIFIED.

**Release.**

- Streams: Opera developer ("approximately once or twice per week"), Opera beta ("Release updates happens every
  week") and Opera ("A major release happens approximately every six weeks"); all three install side by side [C66].
  In practice Opera 140 stable came on 2026-11-10, 141 on 2026-11-27 and 142 on 2026-12-07 [C69] [C70] [C68], so the
  six-week figure is out of date.
- Opera majors trail Chromium: 141 was "built on Chromium 158.0.8127.3" [C70], 142 shipped with 159.0.8154.34 [C68]
  and moved to 159.0.8154.59 on 2026-12-10 [C67]. Opera 142 also offers opt-in "Early Bird" features [C68].
- Staged rollout: "Opera 141 is rolling out to everyone" [C70]; the mechanism and percentages are UNVERIFIED.

## How a Chromium security fix reaches downstream browsers

Two recent cases, from each vendor's own notes:

| Event | Chrome | Edge | Brave (Release) | Vivaldi | Opera |
| --- | --- | --- | --- | --- | --- |
| CVE-2026-125350, "exploit ... exists in the wild" | 157.0.8103.50, 2026-11-09 [C17] | Stable 157.0.4341.46, 2026-11-09; Extended Stable 2026-11-10 [C36] | 1.99.56 (Chromium 157.0.8103.50), 2026-11-10 03:53 UTC [C45] | 8.3 minor update (2), 2026-11-10, names the CVE [C56] | Opera 140 stable, 2026-11-10, "Fixed a security vulnerability (CVE-2026-125350)" on Chromium 157.0.8103.39 [C69] |
| Chrome 159, 273 security fixes | Blog post 2026-12-08 20:08 UTC [C19] [C15] | 159.0.4402.55, 2026-12-10 [C36] | 1.101.63 (Chromium 159.0.8154.59), 2026-12-08 04:54 UTC [C44] | 8.3.4191.55, 2026-12-09, fixes backported to 156 ESR [C55] [C56] | 142.0.6098.32 on 159.0.8154.59, 2026-12-10 [C67] |

Brave's 1.101.63 release is timestamped about 15 hours before Google's blog post [C44] [C19]; Brave had built Release
1.101.62 on Chromium 159.0.8154.59 as a pre-release on 2026-12-03 [C45]. For the in-the-wild bug every downstream
browser shipped within about one day. Edge shipped Chrome 159's fixes two days later, Opera two days later and Vivaldi
one day later. Brave's stated policy is 24 hours [C47] [C48]; Vivaldi's is to follow Chromium Extended Stable and
backport [C55]. Microsoft states that critical security fixes roll out faster than other updates [C33]. Edge, Vivaldi
and Opera publish no written time target on the pages opened: UNVERIFIED.

## Protocol: Omaha v3 and v4, and how they differ from Balrog

- Omaha v3: the client POSTs an XML `<request protocol="3.0">` with `<hw>`, `<os>` and one `<app>` per product
  (`appid`, `version`, `lang`, `brand`, `ap`-style `tag`, `cohort`, `cohorthint`, `cohortname`, `release_channel`), each
  holding either an `<updatecheck>` or `<event>` elements, never both [C1]. `<updatecheck>` can carry
  `targetversionprefix`, `updatedisabled` and `sameversionupdate` [C1]. The response `<app>` holds `<updatecheck
  status="ok|noupdate|error-...">` with `<urls>` (`codebase`, `codebasediff`) and a `<manifest>` of `<packages>`
  (`hash_sha256`, `hashdiff_sha256`, `size`, `sizediff`) and `<actions>` (`run`, `arguments`, `successurl`) [C1].
  Counting uses day numbers the server hands out (`<daystart elapsed_days>`), echoed back as `ad` and `rd`, with no
  user ID unless the user opts in [C1]. Headers: `X-Goog-Update-Interactivity` (`fg` or `bg`) and the server's
  `X-Retry-After` [C1]. The `google/omaha` repository was archived on 2025-08-04 [C1].
- Chromium's updater docs folder holds `protocol_3_1.md`, `protocol_4.md` and `cup.md` beside the specs [C2].
  Protocol 3.1 (what Chromium Updater speaks [C3]) moves the same model to JSON [C4]. The protocol 4 draft adds
  `pipelines` of `operations` (`download`, `xz`, `zucc`, `puff`, `crx3`, `run`), tried in order with fallback,
  `rollback_allowed` next to `targetversionprefix`, an `updaterchannel` value `extended`, the `)]}'` safe-JSON prefix
  and the rule that a client must not retry after any CUP-valid response [C5]. It recommends a check period coprime
  with 24 hours and a 20% chance of delaying a check by up to 20% of the period [C5].
- Where the rollout decision lives. Balrog decides per request: `backgroundRate` percent of background requests get
  the new release, `force=1` skips the dice, and there is no per-user memory [FE 4.6]; Sadim's Worker copies this
  (`updates/worker/src/update.js`, `chooseRelease`). Omaha servers instead keep state on the client: the server sets
  `cohort`, `cohortname` and `cohorthint`, the client stores them from every response, even `noupdate`, and sends them
  back [C3] [C5], so a server can hold a machine in a rollout group across checks. Edge describes a per-installation
  "upgrade value" compared against a moving range [C33]; Chrome adds an early-stable cohort a week ahead [C13]. How
  Google or Microsoft assign cohorts on the server: UNVERIFIED (server code is not public).
- What the client can ask for. Omaha lets the client or an administrator pin a version prefix and allow a downgrade
  (`targetversionprefix`, `rollback_allowed`) [C5]. Firefox's client refuses any downgrade [FE 4.3]; Balrog pins through
  the `pin=` parameter and the `AppUpdatePin` policy [FE 4.1].
- Response integrity. Omaha signs the response with CUP and binds it to a fresh nonce [C6]. Firefox's update.xml is
  unsigned; integrity rests on TLS, the exact size and the MAR signature [FE 4.2]. A MAR signature stops a forged
  payload but not a replayed old update.xml that holds a client back; CUP's freshness covers that case [C6].

## What's new after an update

- **Chrome.** After a restart into a new milestone, Chrome fetches `https://www.google.com/chrome/whats-new/?version=<major>`
  with the first browser language in `Accept-Language`, and only if the answer is 200 to 302 opens
  `chrome://whats-new?auto=true` as the first tab and activates it [C24] [C23]. It shows once per milestone
  (`kLastWhatsNewVersion`), only in Google Chrome-branded builds, not on ChromeOS, not with `--no-first-run`, and not when
  the `PromotionalTabsEnabled` policy is off [C23] [C24]. The WebUI page frames the google.com page (its CSP allows
  `frame-src https://www.google.com/`) [C26] and passes `enabled=`, `rolled=` and `customization=` lists of the user's
  features [C24]. Content is one page built from modules, one per feature, registered in the browser by milestone (for
  example M147 `VerticalTabsLaunch`, M159 `GlicWhatsNewQuizzes`, M160 `ChroMenuSearch`); an "edition" replaces the
  whole page for one feature [C25] [C27]. Modules can trigger browser commands such as opening split view or turning on
  vertical tabs [C25]. The page exists: `?version=159` answered 200 with the title "What's new - Google Chrome" [C28].
- **Edge.** From Edge 145, "users with Microsoft Entra ID profiles will see an informational page about new Edge for
  Business features after major browser updates"; the `WhatsNewPageForEntraProfilesEnabled` policy turns it off and does
  not apply to Microsoft account profiles [C39]. A third-party post says it opens once per major update in its own tab,
  links to `www.microsoft.com/en-us/edge/update/145` and walks through five steps [C41] (secondary source). That URL
  redirects to `explore.microsoft.com/en-us/edge/update/145`, "What's new in Microsoft Edge" [C40]. The 158 page is a
  sequence: "Update complete", then "Next" through Remix, sign-in, Copilot, tab management and shopping cards [C40]; on
  2026-12-11 `/update/159` redirected to a general features page [C40]. A Microsoft Q&A thread describes the tab as
  "update completed, what's new in Microsoft Edge" with six steps, and an answer calls it "by design after an Edge
  update" [C42]. That consumer (non-Entra) profiles get the same page: UNVERIFIED.
- **Brave.** Brave opens `https://brave.com/whats-new/` as the first foreground tab [C51] when all of these hold: the
  profile was created on an earlier major; the default language is one of en, zh, fr, de, ja, ko, pt, es (Arabic is
  not one); a field trial `WhatsNewStudy` names this major for this channel; and it was not shown before for that major
  [C51]. So it is server-gated per release and country ("false if whatsnew is not supported in this country") [C51].
- **Vivaldi.** A Vivaldi team member: "We only show the "What's New" page after major releases", once in each profile,
  and closing it is enough [C61]. `https://vivaldi.com/new/` is a page titled "What's New in Vivaldi" that says "Your
  browser has been updated" and lists the 8.3 features [C62]; that this is the exact URL the browser opens is
  UNVERIFIED. Minor updates show no tab; a manual check shows the changelog in a dialog [C57], and each appcast item
  links to a changelog page such as `update.vivaldi.com/update/1.0/relnotes/8.3.4191.57.html` [C52] [C55].
- **Opera.** Users report a page reading "Update completed" and "What's new in Opera" after an update [C72].
  `https://www.opera.com/client/upgraded` answers with the title "Update complete", the heading "Update complete!",
  then "What's new in Opera" cards (wallpapers, connecting ChatGPT or Claude to tabs) and a phone download QR code
  [C73]; that the browser opens this exact URL is UNVERIFIED. Each stable post also has a "What's new" section [C67].
- **Firefox, for reference.** update.xml can carry `actions="showURL"` and an `openURL` to a What's New page [FE 4.2].
  Sadim sets `startup.homepage_override_url` to empty, so no Mozilla page opens (`settings/prefs.js` lines 16 to 20).

## Comparison

| Browser | Stub installer | Full installer | Updater | Check interval | Differential | Update signing | Channels | Staged rollout | What's new page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chrome | `ChromeSetup.exe`, 13,036,976 bytes, Omaha tag in a dummy certificate [M] | `ChromeStandaloneSetup64.exe`, 175,186,864 bytes [M]; MSI for enterprise [C10] | Chromium Updater, hourly scheduled task, per user or system [C3] | 4.5 h base, 10% at 120% [CB 1.1] [C3] | Protocol has `puff` and `zucc` [C4] [C5]; current use UNVERIFIED | CUP (ML-DSA-44, older ECDSA) on checks, CRX3 publisher key, Authenticode Google LLC [C6] [C3] [M] | Canary, Dev, Beta, Stable (4 weeks), Extended Stable (8 weeks) [C11] [C12] | Early stable to "a small percentage" one week early; "roll out over the coming days/weeks" [C13] [C15] | `chrome://whats-new` framing google.com, modules per feature, once per milestone [C23] to [C27] |
| Edge | `MicrosoftEdgeSetup.exe`, 1,994,464 bytes, Omaha-style tag string [M] | MSI, 295,919,616 bytes for 159.0.4402.55 x64 [C31] | Microsoft Edge Update [CB 2.1] | Policy 0 to 43200 min; default UNVERIFIED [C32] | UNVERIFIED | Authenticode Microsoft Corporation [M]; response signing UNVERIFIED | Canary daily, Dev weekly, Beta and Stable about 2 weeks, Extended Stable about 8 weeks [C34] | Per-install "upgrade value", a few days, security faster [C33] | `microsoft.com/edge/update/<major>` step sequence; Entra policy [C39] [C40] |
| Brave | `BraveBrowserSetup.exe`, 1,278,304 bytes, Omaha 3 tag [M] [C44] | `BraveBrowserStandaloneSetup.exe`, 175,659,872 bytes [C44] | Brave Update (Omaha 3), hourly task [C46] | 5 h [C46] | UNVERIFIED | Authenticode Brave Software, Inc. [M]; CUP key steps in wiki, production use UNVERIFIED [C46] | Nightly, Beta, Release (Dev described) [C49] [C45] | Desktop UNVERIFIED; Android 1% to 100% in 3 days [C47] | `brave.com/whats-new/`, 8 languages, field-trial gated [C51] |
| Vivaldi | None found | `Vivaldi.<v>.x64.exe`, 160,093,096 bytes [M] | Own updater reading a Sparkle-format appcast [C52] | UNVERIFIED | Yes: `.delta.7z.cab` per earlier build, 64 KB to 7.6 MB [C52] [M] | Appcast unsigned; installer and delta Authenticode Vivaldi Technologies AS [C52] [M] | Snapshot, Stable [C60] | UNVERIFIED | Major releases only, once per profile [C61]; `vivaldi.com/new/` exists [C62] |
| Opera | `OperaSetup.exe`, 3,562,256 bytes, 7-Zip SFX [M] | `Opera_<v>_Setup_x64.exe`, 147,472,512 bytes [C64] | Opera autoupdate, scheduled task (forum) [C71] | Daily per a forum answer, UNVERIFIED [C71] | Yes: patch per earlier version, 52.7 to 73.2 MB [C64] | Authenticode Opera Norway AS, `.sha256sum` files [M] [C64]; client checks UNVERIFIED | developer, beta, stable [C66] | "rolling out to everyone"; mechanism UNVERIFIED [C70] | "Update complete" page; `opera.com/client/upgraded` exists [C72] [C73] |

## What Sadim takes

For a Firefox ESR fork with its own Cloudflare Worker update server and a stub installer built on Firefox's
`stub.nsi` (this reverses "leave out the stub" in [FE 7.1]; `stub.nsi` downloads the full installer and runs it
silently, and the channel and locale are baked in and sent to Bouncer [C76]):

- **Stub: small, two languages, no identifier in the tag.** Build the stub from `stub.nsi`, pointed at the Worker
  instead of Bouncer, with channel and locale baked in as Mozilla does [C76]. Firefox's stub is 508 KB [M] against
  Chrome's 13 MB [M], so a Sadim stub can stay near Firefox's size. If Sadim ever writes per-download data into the
  stub, use the unsigned certificate-table slot that Mozilla's attribution [C77] and Omaha's tag [C3] use, and put only
  channel and language there: no install ID such as Omaha's `iid` [C3] and no campaign code. That data is unsigned
  [C3], so the stub must not trust it for anything but those two choices.
- **Stub checks what it downloads.** The full installer the stub fetches should be checked against a sha256 that the
  Worker returns and against Sadim's Authenticode signer before it runs, as Opera publishes a `.sha256sum` for each
  package [C64]. Until Sadim has a code signing certificate (`docs/RESEARCH.md` section 4), the sha256 check is the only
  protection beyond TLS.
- **Keep the Worker's per-check dice, add an early step, speed up security releases.** Sadim's Worker already copies
  Balrog's per-request `backgroundRate` [FE 4.6] (`updates/worker/src/update.js`). Do not add Edge's per-install
  "upgrade value" [C33] or Omaha cohorts [C5]: both need a stored value the server can recognise, which Firefox's update
  URL does not carry and Sadim should not add. Do copy the shape: a small first step for a day like Chrome's early stable
  [C13], then 100%; and, as Edge states [C33], put releases that carry Mozilla security fixes straight to 100%.
- **Measure the patch gap against downstream Chromium browsers.** For an in-the-wild bug, Edge, Brave, Vivaldi and Opera
  all shipped within about a day of Chrome [C17] [C36] [C45] [C56] [C69], and Brave writes down 24 hours [C47].
  Sadim's rule is "within two days of Mozilla" (`docs/RELEASING.md`). Keep that as the ceiling and record the actual
  hours per release next to Mozilla's advisory time.
- **Reconsider partial updates once there are users.** Vivaldi's delta was 64 KB against a 160 MB installer and Opera's
  patch about a third of its full package [M] [C64]. [FE 7.3] leaves partial MARs out; at Workers and R2 scale that is
  still right for now, but the numbers above are the case for adding ESR partials when bandwidth costs appear.
- **What's new: once per ESR major, bundled, in Arabic and English.** Show a page only after a major ESR move (once a
  year, [FE 5]), never after point releases, once per profile, as Vivaldi does [C61], and only if the user has not turned
  it off. Bundle it in the build rather than loading a remote page as Chrome, Edge and Brave do [C24] [C40] [C51], so it
  sends nothing and works offline. Brave skips Arabic users entirely [C51]; Sadim's page exists in both languages from
  the first release. Leave `startup.homepage_override_url` empty for point releases as today (`settings/prefs.js`).

## Sources

All opened on 2026-12-11. [M] measurements used the download URLs in C29, C30, C43, C54, C63, C64 and C74.
Cross-references: [CB x.y] is `docs/research/chromium-browsers.md` section x.y; [FE x.y] is
`docs/research/firefox-engineering.md` section x.y.

1. [C1] https://github.com/google/omaha/blob/main/doc/ServerProtocolV3.md (2026-12-11)
2. [C2] https://chromium.googlesource.com/chromium/src/+/main/docs/updater/ (directory listing) (2026-12-11)
3. [C3] https://chromium.googlesource.com/chromium/src/+/main/docs/updater/functional_spec.md (2026-12-11)
4. [C4] https://chromium.googlesource.com/chromium/src/+/main/docs/updater/protocol_3_1.md (2026-12-11)
5. [C5] https://chromium.googlesource.com/chromium/src/+/main/docs/updater/protocol_4.md (2026-12-11)
6. [C6] https://chromium.googlesource.com/chromium/src/+/main/docs/updater/cup.md (2026-12-11)
7. [C7] https://www.chromium.org/developers/design-documents/software-updates-courgette/ (2026-12-11)
8. [C8] https://chromium.googlesource.com/chromium/src/+/main/components/zucchini/README.md (2026-12-11)
9. [C9] https://chromium.googlesource.com/chromium/src/+/main/third_party/puffin/README.md (2026-12-11)
10. [C10] https://chromium.googlesource.com/chromium/src/+/main/chrome/installer/setup/README.md , the folder listing
    https://chromium.googlesource.com/chromium/src/+/main/chrome/installer/setup/ with `unpack_archive.cc`,
    `setup_util.cc`, `setup_main.cc`, and https://chromium.googlesource.com/chromium/src/+/main/courgette/ (HTTP 404)
    (2026-12-11)
11. [C11] https://blog.chromium.org/2021/03/speeding-up-release-cycle.html (2026-12-11)
12. [C12] https://www.chromium.org/getting-involved/chrome-release-channels/ (reached from
    https://www.chromium.org/getting-involved/dev-channel/) (2026-12-11)
13. [C13] https://developer.chrome.com/blog/early-stable/ (2026-12-11)
14. [C14] https://chromiumdash.appspot.com/fetch_milestone_schedule?mstone=159 and `?mstone=160` (2026-12-11)
15. [C15] https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html (2026-12-11)
16. [C16] https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop_01645175185.html (2026-12-11)
17. [C17] https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html (2026-12-11)
18. [C18] https://chromereleases.googleblog.com/2026/11/extended-stable-update-for-desktop_01590513949.html and
    https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01734282054.html (2026-12-11)
19. [C19] https://chromereleases.googleblog.com/feeds/posts/default/-/Desktop%20Update?alt=json&max-results=8 (2026-12-11)
20. [C20] https://support.google.com/chrome/answer/95346 (2026-12-11)
21. [C21] https://support.google.com/chrome/answer/95414 (2026-12-11)
22. [C22] https://chromeenterprise.google/policies/relaunch-notification/ (2026-12-11)
23. [C23] https://chromium.googlesource.com/chromium/src/+/main/chrome/browser/ui/webui/whats_new/whats_new_util.cc (2026-12-11)
24. [C24] https://chromium.googlesource.com/chromium/src/+/main/chrome/browser/ui/webui/whats_new/whats_new_fetcher.cc (2026-12-11)
25. [C25] https://chromium.googlesource.com/chromium/src/+/main/chrome/browser/ui/webui/whats_new/whats_new_registrar.cc (2026-12-11)
26. [C26] https://chromium.googlesource.com/chromium/src/+/main/chrome/browser/ui/webui/whats_new/whats_new_ui.cc (2026-12-11)
27. [C27] https://chromium.googlesource.com/chromium/src/+/main/components/user_education/webui/whats_new_registry.h (2026-12-11)
28. [C28] https://www.google.com/chrome/whats-new/?version=159 (2026-12-11)
29. [C29] https://dl.google.com/tag/s/appguid%3D%7B8A69D345-D564-463C-AFF1-A69D9E530F96%7D%26iid%3D%7B00000000-0000-0000-0000-000000000000%7D%26lang%3Den%26browser%3D4%26usagestats%3D0%26appname%3DGoogle%2520Chrome%26needsadmin%3Dprefers%26ap%3Dx64-statsdef_1%26installdataindex%3Dempty/update2/installers/ChromeSetup.exe
    and https://dl.google.com/chrome/install/ChromeStandaloneSetup64.exe (2026-12-11)
30. [C30] https://go.microsoft.com/fwlink/?linkid=2108834&Channel=Stable&language=en (redirects to
    c2rsetup.officeapps.live.com) (2026-12-11)
31. [C31] https://edgeupdates.microsoft.com/api/products (2026-12-11)
32. [C32] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-update-policies (2026-12-11)
33. [C33] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-update-progressive-rollout (2026-12-11)
34. [C34] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-channels (2026-12-11)
35. [C35] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-release-schedule (2026-12-11)
36. [C36] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnotes-security (2026-12-11)
37. [C37] https://support.microsoft.com/en-us/edge/microsoft-edge-update-settings (2026-12-11)
38. [C38] https://support.microsoft.com/en-us/edge/automatically-update-microsoft-edge-when-your-device-is-idle (2026-12-11)
39. [C39] https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/whatsnewpageforentraprofilesenabled (2026-12-11)
40. [C40] https://www.microsoft.com/en-us/edge/update/158 , `/145` and `/159` (redirects to explore.microsoft.com) (2026-12-11)
41. [C41] https://blog.topedia.com/posts/whats-new-page-in-edge-for-business (secondary source) (2026-12-11)
42. [C42] https://learn.microsoft.com/en-us/answers/questions/5777794/whats-new-in-edge-tab-starts-up-every-time-i-launc (2026-12-11)
43. [C43] https://laptop-updates.brave.com/latest/winx64 (redirects to referrals.brave.com/latest/BraveBrowserSetup.exe) (2026-12-11)
44. [C44] https://github.com/brave/brave-browser/releases/tag/v1.101.63 (read through
    https://api.github.com/repos/brave/brave-browser/releases/latest) (2026-12-11)
45. [C45] https://api.github.com/repos/brave/brave-browser/releases?per_page=40 (pages 1 to 5) (2026-12-11)
46. [C46] https://github.com/brave/brave-browser/wiki/Brave-omaha (2026-12-11)
47. [C47] https://github.com/brave/brave-browser/wiki/Brave-Release-Schedule (2026-12-11)
48. [C48] https://github.com/brave/brave-browser/wiki/Brave-Release-Minor-Updates (2026-12-11)
49. [C49] https://github.com/brave/brave-browser/wiki/Release-Channel-Descriptions (2026-12-11)
50. [C50] https://github.com/brave/brave-browser/wiki/Desktop-Release-Checklist (2026-12-11)
51. [C51] https://github.com/brave/brave-core/blob/master/browser/ui/whats_new/whats_new_util.cc (2026-12-11)
52. [C52] https://update.vivaldi.com/update/1.0/public/appcast.x64.xml (2026-12-11)
53. [C53] https://update.vivaldi.com/update/1.0/win/appcast.x64.xml (2026-12-11)
54. [C54] https://downloads.vivaldi.com/stable-auto/Vivaldi.8.3.4191.57.x64.exe ,
    https://downloads.vivaldi.com/stable-auto/Vivaldi.8.3.4191.55-8.3.4191.57.x64.delta.7z.cab ,
    https://downloads.vivaldi.com/stable-auto/Vivaldi.8.3.4191.52-8.3.4191.57.x64.delta.7z.cab (2026-12-11)
55. [C55] https://update.vivaldi.com/update/1.0/relnotes/8.3.4191.57.html and `8.3.4191.55.html` (2026-12-11)
56. [C56] https://vivaldi.com/blog/desktop/updates/ (2026-12-11)
57. [C57] https://help.vivaldi.com/desktop/install-update/update-vivaldi/ (2026-12-11)
58. [C58] https://help.vivaldi.com/desktop/install-update/install-the-vivaldi-browser/ (2026-12-11)
59. [C59] https://help.vivaldi.com/desktop/install-update/obtaining-official-builds/ (2026-12-11)
60. [C60] https://vivaldi.com/blog/snapshot-vs-stable/ (posted 2017-11-28) (2026-12-11)
61. [C61] https://forum.vivaldi.net/topic/95544/how-to-disable-the-what-s-new-tab (2026-12-11)
62. [C62] https://vivaldi.com/new/ (2026-12-11)
63. [C63] https://net.geo.opera.com/opera/stable/windows (2026-12-11)
64. [C64] https://get.opera.com/pub/opera/desktop/142.0.6098.32/win/ and
    https://get.opera.com/pub/opera/desktop/142.0.6098.32/win/patch/ (2026-12-11)
65. [C65] https://www.opera.com/download (2026-12-11)
66. [C66] https://blogs.opera.com/desktop/streams/ (2026-12-11)
67. [C67] https://blogs.opera.com/desktop/2026/12/opera-142-0-6098-32-stable-update/ (2026-12-11)
68. [C68] https://blogs.opera.com/desktop/2026/12/opera-142-stable/ (2026-12-11)
69. [C69] https://blogs.opera.com/desktop/2026/11/opera-140-stable/ (2026-12-11)
70. [C70] https://blogs.opera.com/desktop/2026/11/opera-141-stable/ (2026-12-11)
71. [C71] https://forums.opera.com/topic/56794/solved-how-set-automatically-update (2026-12-11)
72. [C72] https://forums.opera.com/topic/89215/what-s-new-page-loads-everytime-opera-starts (2026-12-11)
73. [C73] https://www.opera.com/client/upgraded (2026-12-11)
74. [C74] https://download.mozilla.org/?product=firefox-stub&os=win&lang=en-US (redirects to Firefox 162.0
    "Firefox Installer.exe") (2026-12-11)
75. [C75] https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/StubInstaller.html (2026-12-11)
76. [C76] https://firefox-source-docs.mozilla.org/browser/installer/windows/installer/StubArch.html (2026-12-11)
77. [C77] https://firefox-source-docs.mozilla.org/browser/components/attribution/docs/index.html (2026-12-11)

## UNVERIFIED in this section

- Vendor-stated download size of any stub installer (sizes here are measured, not quoted).
- What any stub installer looks like on Windows (none was run); Chrome's screen is described from the spec only.
- Whether Google serves Chrome updates as Zucchini or Puffin diffs today.
- Google's early-stable and rollout percentages; how Google and Microsoft assign cohorts or upgrade values.
- Edge: default check period, differential updates, signed update responses, where per-download tags live, and
  whether consumer profiles get the What's New page.
- Brave: desktop staged rollout, differential updates, production CUP, the relaunch prompt, whether the Dev channel
  still ships.
- Vivaldi: check interval, staged rollout, whether the updater checks the Authenticode signature of what it applies,
  which installs read the `win/` feed, whether macOS uses Sparkle, the current Snapshot and Stable cadence, and that
  `vivaldi.com/new/` is the URL the browser opens.
- Opera: check interval (forum only), how the autoupdate client verifies downloads, rollout mechanism, and that
  `opera.com/client/upgraded` is the URL the browser opens.
- Written time targets for security releases at Edge, Vivaldi and Opera.
