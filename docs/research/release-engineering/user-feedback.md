# User feedback: installers, updates, "What's new" pages and download pages

Research for Sadim (Firefox ESR fork, Windows x64 and Linux x64), collected 2026-12-11.
Scope: what real users say about stub and full installers, auto updates, post-update pages and
browser download pages in Chrome, Edge, Brave, Firefox, Vivaldi, Opera, Zen, LibreWolf, Floorp and
Waterfox. No repository was edited.

Legend for the last field of each line:

- **opened**: the page itself was fetched and the quoted claim was read on it.
- **opened (A)**: reddit.com, connect.mozilla.org and support.mozilla.org block this sandbox (HTTP 403
  or a JavaScript challenge), so the post was read from an archive: the PullPush Reddit archive API
  (post text, creation date, top comments) or the Wayback Machine copy of the same URL.
- **snippet only**: only the search engine's title and snippet were seen; the claim is not verified on
  the page.

Dates are the post or article date shown on the page. Bugzilla shows relative ages ("13 years ago");
those are converted to an approximate year.

## 1. Stub and online installers

- [1.1] Firefox's stub ignored the system proxy (IE settings and WinHTTP both set) and "stays with
  indeterminate progress on Downloading forever" behind a McAfee Web Gateway and a Squid PAC proxy with
  Kerberos; a commenter asked Mozilla to detect this and offer the full installer, or fall back to
  HTTPS. https://bugzilla.mozilla.org/show_bug.cgi?id=839061 , filed about 2013. opened
- [1.2] Stub "does not detect proxy" on Windows 7 with an authenticating proxy; the same user's Firefox,
  installed from the full package fetched another way, detected the proxy fine.
  https://bugzilla.mozilla.org/show_bug.cgi?id=799861 , about 2012 to 2013. opened
- [1.3] After an InetBgDL.dll update the Firefox stub "just sits with the progress bar at 0%"; the new
  DLL depended on vcruntime140.dll, which the stub did not ship.
  https://bugzilla.mozilla.org/show_bug.cgi?id=1896868 , about 2024. opened
- [1.4] Brave's stub on Windows 7 showed nothing at all unless run as administrator, then "Egads..." and
  "The download failed"; the reporter: "NOT USE FRIENDLY".
  https://github.com/brave/brave-browser/issues/6141 , 2019-09-24. opened
- [1.5] Brave stub keeps failing with "The download failed"; the maintainer explains the installer "simply
  hits our update servers to download the actual browser" and asks about hosts file, firewall and router.
  https://github.com/brave/brave-browser/issues/18300 , 2021-09-22. opened
- [1.6] A user in China needed an offline Chrome .exe for a friend's PC with no internet; "everything
  links back to Google's online installer". Replies point to the enterprise MSI, which "installs in the
  programs folder instead of the user profile".
  https://www.reddit.com/r/chrome/comments/2ndoqx/ , 2014-11-25. opened (A)
- [1.7] Google's "alternate (offline) installer" page vanished; the user relied on it to install for all
  profiles at once. A reply: Google "tuck[ed] that part of the page under the drop down arrow".
  https://www.reddit.com/r/chrome/comments/6hhy6y/ , 2017-06-15. opened (A)
- [1.8] Sysadmin needing Chrome 109 (last for Server 2012 R2): Google keeps links only for the latest
  version, and the offline file they found installs to AppData, "not the system based offline version".
  https://www.reddit.com/r/sysadmin/comments/11ga1c2/ , 2023-03-02. opened (A)
- [1.9] Chrome's enterprise MSI reports version 70.199.49212 in its MSI table instead of the real Chrome
  version, which broke an Intune package. https://www.reddit.com/r/sysadmin/comments/1in0o3z/ ,
  2025-02-11. opened (A)
- [1.10] Users without admin rights pressed "No" on the UAC prompt and Firefox installed into their user
  profile instead, which failed a Cyber Essentials audit.
  https://www.reddit.com/r/sysadmin/comments/1qurzip/ , 2026-02-03. opened (A)
- [1.11] Zen's unsigned Windows installer: a corporate security team phoned the user and called it
  "harmful"; the user: "it's corporate policies I need to adhere to", so reading the source does not help.
  https://www.reddit.com/r/zen_browser/comments/1hl8ifn/ , 2024-12-24. opened (A)
- [1.12] Defender SmartScreen stopped Zen's installer and flagged it unsafe; users could not get a clear
  answer whether it was safe. https://www.reddit.com/r/browsers/comments/1fh6d2e/ , 2024-09-15, and
  https://www.reddit.com/r/zen_browser/comments/1f7p5h4/ , 2024-09-03. opened (A)
- [1.13] LibreWolf installers trip SmartScreen, Comodo ("unsigned program") and VirusTotal engines; the
  maintainer: the warning appears because the installer and librewolf.exe "aren't signed with a Microsoft
  issued certificate (which costs money)". https://codeberg.org/librewolf/issues/issues/1123 ,
  2023-06-11, and https://gitlab.com/librewolf-community/browser/source/-/issues/129 (undated). opened
- [1.14] LibreWolf user asks why Windows says "publisher unknown"; one reply: "While installation of
  Firefox, this doesn't happen." https://www.reddit.com/r/LibreWolf/comments/1goje2x/ , 2024-11-11.
  opened (A)
- [1.15] Microsoft now states "EV certificates no longer bypass SmartScreen"; reputation builds over time
  for a signing identity. https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation ,
  page dated 2026-05-06. opened (vendor documentation, context for 1.11 to 1.14)
- [1.16] Bundling: Adobe's Flash and Reader download pages had an opt-out, pre-ticked box that also
  installed Chrome; OSnews called it "spyware-like behaviour" and said bundles are fine "only if it's
  opt-in". https://www.osnews.com/story/25184/adobe-tricks-users-into-downloading-installing-google-chrome/ ,
  2011-09-23. opened
- [1.17] Opera keeps coming back after uninstall; Opera's forum helper: antivirus apps and "game mod pack
  installers have been known to include Opera GX". https://forums.opera.com/topic/84560/why-can-t-i-remove-opera
  (undated). opened. Related: a user downloading Cheat Engine "got opera browser and avast anti virus",
  https://www.reddit.com/r/cheatengine/comments/1ds0wrq/ , 2024-06-30. opened (A, title only)
- [1.18] Each Firefox installer from mozilla.org carries a unique download token (dltoken) sent on install
  and first run; 601 points and 457 comments on HN. A commenter: the ID goes out during installation, so
  turning settings off afterwards "it's already too late".
  https://news.ycombinator.com/item?id=30715163 and
  https://www.ghacks.net/2022/03/17/each-firefox-download-has-a-unique-identifier/ , 2022-03-17. opened
- [1.19] Firefox's MSI runs with "Execution Context: Per-User"; Mozilla tracked making it dual mode.
  https://bugzilla.mozilla.org/show_bug.cgi?id=1656556 . snippet only

## 2. Auto updates

Restart nags and forced restarts

- [2.1] Chrome's "Relaunch to update" indicator: "can we figure out a less invasive or even less frequent
  ... way to update?"; a reply: "no matter how many times you are relaunching, it keeps asking".
  https://www.reddit.com/r/chrome/comments/18m3k4k/ , 2023-12-19. opened (A)
- [2.2] "Relaunch to update" every few days; a reply: "beyond annoying ... Most people keep their browsers
  open and it severely disrupts workflow." https://www.reddit.com/r/chrome/comments/1bydmo3/ ,
  2024-04-07. opened (A)
- [2.3] Firefox replaced page loads with "please restart Firefox" mid-session, including in private
  windows, whose tabs a restart cannot restore. https://www.reddit.com/r/firefox/comments/16ug51m/ ,
  2023-09-28. opened (A)
- [2.4] "Sick of getting Restart Required ... knock it off or I'm switching browsers."
  https://www.reddit.com/r/firefox/comments/9s78fh/ , 2018-10-28. opened (A)
- [2.5] Linux Mint updates Firefox under the running browser: "Restart to keep using Firefox ... worse than
  the often laughed about M$-windows update nagging". https://www.reddit.com/r/linuxmint/comments/1lvd5y1/ ,
  2025-07-09. Same cause (apt unattended upgrades) explained in
  https://www.reddit.com/r/firefox/comments/175rx0p/ , 2023-10-11. opened (A)
- [2.6] "Firefox silently updated in the background. Now I can't open even new tabs or windows without
  restarting." https://www.reddit.com/r/firefox/comments/1qiemyb/ , 2026-01-20. opened (A)
- [2.7] Firefox's forced updates "have been a pain ... Running multiple profiles at the same time ... and
  then an update happens, everything suddenly is all over the place and data loss"; the user disables
  updates through a policies.json. https://www.reddit.com/r/firefox/comments/1r7lxqm/ , 2026-02-17.
  opened (A)
- [2.8] Mozilla Connect idea "Get rid of the Restart Required in Firefox", and a user "considering Edge"
  over "constant surprise updates forcing restarts at random".
  https://connect.mozilla.org/t5/ideas/get-rid-of-the-quot-restart-required-quot-in-firefox/idi-p/775 and
  https://connect.mozilla.org/t5/discussions/forced-restart/m-p/49400 . snippet only
- [2.9] Edge's RelaunchNotification policy: "Required" restarts the browser after a period (default seven
  days); a newer "Smart" value restarts while the user is idle.
  https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/relaunchnotification , page dated
  2026-12-02. opened (vendor documentation)

Profiles, extensions and broken releases

- [2.10] "You've launched an older version of Firefox" every day and every Monday, forcing a new profile;
  in another case after "what I guess was a failed update"; in another when switching channels.
  https://www.reddit.com/r/firefox/comments/ldcnf9/ (2021-02-05),
  https://www.reddit.com/r/firefox/comments/x0x2w0/ (2022-08-29),
  https://www.reddit.com/r/firefox/comments/1mj6pgz/ (2025-08-06),
  https://www.reddit.com/r/firefox/comments/1mxs47q/ (2025-08-23). opened (A)
- [2.11] Chrome 137 "broke all my extensions"; the user asks how to go back to the old version and back up
  extensions. https://www.reddit.com/r/chrome/comments/1kt6ya8/ , 2025-05-23. opened (A)
- [2.12] Armagadd-on: an expired intermediate add-on signing certificate disabled every Firefox add-on
  (1318 points on HN). Users lost data in add-ons ("I lost work"); Mozilla's first fix went out through
  the Studies (Normandy) system, which did not reach everyone, then 66.0.4 and ESR 60.6.2.
  https://news.ycombinator.com/item?id=19823701 (2019-05-04),
  https://www.theregister.com/2019/05/06/mozilla_firefox_add_on_expiry/ (2019-05-06). opened
- [2.13] On the same incident a user wrote they "had no idea that it was even possible to remotely disable
  my addons" and objected that the fix required turning on studies.
  https://news.ycombinator.com/item?id=19826827 , 2019-05-04. opened
- [2.14] Chrome 79 for Android lost WebView app data ("a catastrophe"); released 10 December, first report
  Thursday, rollout halted Saturday after reaching about 50% of devices.
  https://www.zdnet.com/article/google-halts-chrome-79-rollout-on-android-after-bug-deletes-user-data/
  (2019-12-15), https://www.theregister.com/2019/12/16/chrome_79_update_a_catastrophe_for_android_users_with_webview_apps/
  (2019-12-16). opened
- [2.15] Firefox hung worldwide on 2022-01-13 when a cloud load balancer serving Firefox's own services
  (updates, telemetry and others) switched to HTTP/3 and hit a networking bug.
  https://hacks.mozilla.org/2022/02/retrospective-and-technical-details-on-the-recent-firefox-outage/ ,
  2022-02-02. opened
- [2.16] Edge 135 with "Hide First-Run Experience" on showed ERR_INVALID_URL on the welcome page; users
  "cannot close this error page and are stuck"; Microsoft listed it as a known issue.
  https://answers.microsoft.com/en-us/microsoftedge/forum/all/edge-version-135-hide-first-run-experience-causes/8c934b9a-7011-4134-af31-465a44c6b98a
  (2025-04-08), https://www.windowslatest.com/2025/04/10/microsoft-edge-135-breaks-with-err_invalid_url-on-first-run-experience-on-windows/
  (2025-04-10). opened
- [2.17] Edge 123.0.2420.53 opened and closed at once on RDS servers; admins rolled back.
  https://www.reddit.com/r/sysadmin/comments/1bmdx0c/ , 2024-03-24. opened (A)

UAC, silent failures, Linux tarballs

- [2.18] Windows asks for UAC on each Firefox update; the Mozilla Maintenance Service logs error 7023, and
  "Firefox stops attempting to use the service if it fails consistently".
  https://bugzilla.mozilla.org/show_bug.cgi?id=1570396 , about 2019. opened. Same on managed PCs:
  https://support.mozilla.org/en-US/questions/1258565 , 2019-05-28. opened (A)
- [2.19] Zen: "Update available" keeps showing after a manual update
  (https://github.com/zen-browser/desktop/issues/8970 , 2025-06-11); About says "up to date" while a newer
  release exists (https://github.com/zen-browser/desktop/issues/17136 , 2026-12-09); "Restart to update"
  does nothing, updater log shows access denied on zen.exe
  (https://github.com/zen-browser/desktop/issues/13247 , 2026-04-14); the update button opens a download
  page that fails to load (https://github.com/zen-browser/desktop/issues/9484 , 2025-07-15). opened
- [2.20] Floorp: auto-update never offered the new version, then "Failed to check for updates"
  (https://github.com/Floorp-Projects/Floorp/issues/900 , 2024-02-18); update keeps failing and the
  fallback website link offers 11.15, older than the installed 11.16
  (https://github.com/Floorp-Projects/Floorp/issues/1324 , 2024-08-16). opened
- [2.21] Firefox "keeps saying it failed to download a update" and sends the user to the installer page,
  which does not help. https://www.reddit.com/r/firefox/comments/1c2jolq/ , 2024-04-12. opened (A)
- [2.22] Manually installed Linux Firefox: "firefox-updater just doesn't work" (root-owned /opt), the user
  reinstalls by script. https://www.reddit.com/r/firefox/comments/r08luj/ , 2021-11-23. A tip post says the
  tarball in /opt self-updates once the folder is owned by the user:
  https://www.reddit.com/r/firefox/comments/12iyych/ , 2023-04-11. opened (A)
- [2.23] Google's updater ignores Windows' metered setting; one user reported 1 to 1.5 GB in an hour, and a
  24 GB day points to a stuck update loop.
  https://itechify.com/2026/11/08/updater-exe-high-data-usage-google-metered-connection/ , 2026-11-08.
  opened

Rollouts and forks lagging on security

- [2.24] Chrome 153 zero-day fix: "If the line still shows a 152 build ... the staged rollout has not
  reached the machine yet. Trying again later in the day is the only option."
  https://www.notebookcheck.net/Google-Chrome-153-patches-a-zero-day-under-active-attack-restart-required.1395717.0.html ,
  2026-09-10. opened
- [2.25] Firefox from the Microsoft Store got critical updates (97.0.1, 97.0.2) two days late.
  https://www.reddit.com/r/firefox/comments/t9rm0u/ and https://www.reddit.com/r/firefox/comments/sook1x/ ,
  2022. snippet only
- [2.26] Two actively exploited Firefox zero-days in June 2019: Tor Browser shipped in 31 and 10 hours,
  Waterfox in 29 hours and left the second unpatched, Cliqz took 72 and 200 hours.
  https://www.ctrl.blog/entry/downstream-firefox-security-updates/ , 2019-07-01. opened
- [2.27] LibreWolf's average delay over its last twenty security releases: 1.7 days
  (https://discuss.privacyguides.net/t/librewolf-firefox-based-browser/148?page=10 , posts dated
  2024-11 to 2025-11, opened); maintainer: "usually released in under three days after a Firefox
  release" (https://codeberg.org/librewolf/issues/issues/1646 , 2023-11-03, opened); a user saw Firefox at
  129.0.2 while LibreWolf was still on 128.0.3 (https://www.reddit.com/r/LibreWolf/comments/1ez5ohj/ ,
  2024-08-23, opened (A)).
- [2.28] Floorp issue asking for the CVE-2024-9680 (actively exploited) fix; closed the next day, with
  the note that the Firefox fix "was released at the time they were sleeping in Japan time".
  https://github.com/Floorp-Projects/Floorp/issues/1468 , 2024-10-09 to 2024-10-10. opened. Users worried
  the same week: https://www.reddit.com/r/Floorp/comments/1g3w1o5/ , 2024-10-15. opened (A)
- [2.29] Zen's main developer answered security worries by promising release-candidate builds "so we can
  ship new firefox versions on the same day Mozilla releases them".
  https://www.reddit.com/r/zen_browser/comments/1i0mii0/ , 2025-01-13. opened (A)
- [2.30] Press: Waterfox "lags behind Mozilla in implementing security patches ... days or even weeks".
  https://www.androidpolice.com/waterfox-features-privacy-less-ai-firefox-android-browser/ , 2026-11-22.
  opened

## 3. "What's new" and post-update pages

Complaints

- [3.1] "Probably the single most annoying thing about Firefox ... a 'What's new with Firefox' tab I didn't
  ask for and don't even slightly care about." https://www.reddit.com/r/firefox/comments/jyb46o/ ,
  2020-11-21. opened (A)
- [3.2] Mozilla Connect: the What's New tab is appended after hundreds of tabs, and closing it does not
  return focus to the tab the user was on; it "should be optional right from the updates page in
  settings". https://connect.mozilla.org/t5/ideas/option-to-disable-what-s-new-tab-after-every-update/idi-p/62399 ,
  2024-07-15. opened (A). The focus bug is also Bugzilla 1420567:
  https://bugzilla.mozilla.org/show_bug.cgi?id=1420567 . opened
- [3.3] Firefox 132: the What's New page appeared on every launch: "I do not want TWO tabs to open, I only
  want one. MINE!" https://connect.mozilla.org/t5/discussions/firefox-132-0/td-p/75800 , 2024-10-29.
  opened (A)
- [3.4] Firefox 99's What's New page "is an ad" instead of a list of what is new.
  https://news.ycombinator.com/item?id=30954232 , 2022-04-08. opened
- [3.5] On the "Your Firefox has been updated" tab: "they prefer shoving ads instead of showing what's new";
  the top reply notes the release notes link is further down the page.
  https://www.reddit.com/r/firefox/comments/1h3y62q/ , 2024-12-01. opened (A)
- [3.6] A user set the documented pref to false and still got the page with the next update.
  https://www.reddit.com/r/firefox/comments/1cc9let/ , 2024-04-24. opened (A)
- [3.7] "CONSTANTLY spamming me with pop-ups about its new features. It's already told me about these new
  features several times." https://www.reddit.com/r/firefox/comments/1kz3x4e/ , 2025-05-30. opened (A)
- [3.8] An onboarding screen reappears at many starts and leaves the toolbar rearranged.
  https://www.reddit.com/r/firefox/comments/1kpj9lr/ , 2025-05-18. opened (A)
- [3.9] Edge: the "What's New in Edge" tab opens on every launch even after clicking through all six steps;
  the forum advisor replies it is "by design after an Edge update".
  https://learn.microsoft.com/en-us/answers/questions/5777794/whats-new-in-edge-tab-starts-up-every-time-i-launc ,
  2026-02-16. opened
- [3.10] Edge's "Your browser has been updated" page lands in history and syncs to other devices; the user
  does not mind the update itself. A reply: without a changelog "you would complain about it".
  https://www.reddit.com/r/MicrosoftEdge/comments/170puy9/ , 2023-10-05. opened (A)
- [3.11] Edge 91 showed a "Microsoft recommends" pop-up for Bing after the update
  (https://www.windowslatest.com/2021/05/30/microsoft-edge-nagging-users-with-recommended-browser-settings-alert/ ,
  2021-05-30, opened); Edge keeps adding default-browser nag banners
  (https://www.windowslatest.com/2024/12/21/microsoft-edge-wont-stop-nagging-users-to-set-itself-as-default-on-windows-11/ ,
  2024-12-21, opened); Edge's news feed "turn[s] itself back on after every update"
  (https://www.reddit.com/r/edge/comments/10qh0y4/ , 2023-02-01, opened (A)).
- [3.12] Admins publish guides to suppress Edge's first-use experience on every PC.
  https://www.reddit.com/r/Intune/comments/1nh6v52/ , 2025-09-14. opened (A)
- [3.13] Opera GX opens opera.com/client/upgraded-gx after "almost every other time I launch the browser";
  told it cannot be turned off: "I will not take not possible for an answer".
  https://www.reddit.com/r/OperaGX/comments/1d3f5qq/ , 2024-05-29. opened (A). Opera forum thread
  "Opera opens tab about update every startup": https://forums.opera.com/topic/56915/opera-opens-tab-about-update-every-startup .
  snippet only
- [3.14] Chrome users report the What's New page opening on every start.
  https://support.google.com/chrome/thread/366579172/every-time-i-open-chrome-it-opens-what-s-new-page?hl=en .
  snippet only
- [3.15] Zen's new onboarding page (240 votes) drew comments about flashing and needing to double-click
  options. https://www.reddit.com/r/browsers/comments/1ha355i/ and
  https://www.reddit.com/r/zen_browser/comments/1ha34l7/ , 2024-12-09. snippet only (post has no text)

What users ask for, and praise

- [3.16] Firefox's update prompt "persistently announced many many times" has no link to the changelog of
  the version about to be installed; users ask for one.
  https://connect.mozilla.org/t5/ideas/firefox-update-prompt-with-link-to-release-notes/idc-p/84225 ,
  2025-01-22. opened (A). Related idea "Make what's new available before update, allow opt-out":
  https://connect.mozilla.org/t5/ideas/make-quot-what-s-new-quot-available-before-update-allow-opt-out/idi-p/143479 .
  snippet only
- [3.17] Brave on macOS: the update dialog shows only a link to a GitHub changelog, so "users have to
  leave the dialog, open GitHub, and find their version"; the request is to show the changelog in the
  dialog. https://github.com/brave/brave-browser/issues/59730 , 2026-10-06. opened
- [3.18] Vivaldi user asked for the changelog "in a new tab or in a popup ... with an opt-out tickbox";
  Vivaldi's team replied that since 3.8 a tab with release highlights opens after an update.
  https://forum.vivaldi.net/topic/41726/show-changelog-when-opening-app-after-an-update (undated). opened
- [3.19] Vivaldi users asked for a link to the stable changelog on the download page and "a direct link to
  the very release-notes" per build. https://forum.vivaldi.net/topic/23569/changelog-or-release-notes-anyone
  (undated). opened
- [3.20] Praise for a feature tour done in place: "The new Firefox View tab with the new on boarding
  experience is amazing". https://www.reddit.com/r/firefox/comments/xjw2tv/ , 2022-09-21. opened (A,
  title only)

## 4. Browser download and landing pages

- [4.1] "Why is it so hard to find an offline installer?" for Firefox.
  https://support.mozilla.org/en-US/questions/1192674 , 2017-12-28. opened (A, title and date). The full
  installer sits on Mozilla's "all downloads" page, separate from the main button:
  https://www.ghacks.net/2018/05/11/how-to-download-firefox-offline-installers/ , updated 2026-11-29. opened
- [4.2] Chrome's offline installer is behind a dropdown or "Other platforms" (see 1.6, 1.7, 1.8); a 2023
  Chrome Help thread says it is "no longer possible to download an offline/alternate installer".
  https://support.google.com/chrome/thread/274784773/no-longer-possible-to-download-an-offline-alternate-installer-for-chrome-windows-11-10-64-bit?hl=en .
  snippet only
- [4.3] Chrome's download page carried a "Help make Google Chrome better by automatically sending usage
  statistics" checkbox. https://www.reddit.com/r/chrome/comments/7kjyja/ . snippet only
- [4.4] Edge showed prompts when users searched for or downloaded Chrome, such as "That browser is so
  2008!". https://www.theverge.com/2021/12/2/22813733/microsoft-windows-edge-download-chrome-prompts and
  https://arstechnica.com/gadgets/2021/12/microsoft-edge-will-now-warn-users-about-the-dangers-of-downloading-google-chrome/ ,
  2021-12-02. opened
- [4.5] Firefox's per-download unique token (see 1.18) was read as tracking from the download page
  onwards. https://news.ycombinator.com/item?id=30715163 , 2022-03-17. opened
- [4.6] Brave community request: "Placing a SHA256 hash verification on the download page".
  https://community.brave.app/t/placing-a-sha256-hash-verification-on-the-download-page/603274 ,
  2025-03-08. opened (title and date; body did not render)
- [4.7] Brave's .deb checksum file was signed with a key not in Brave's published checksum keys, so a user
  could not verify it. https://github.com/brave/brave-browser/issues/50819 , 2025-11-13. opened
- [4.8] Zen through Homebrew failed with a SHA-256 mismatch. https://github.com/zen-browser/desktop/issues/11162 ,
  2025-11-05. opened
- [4.9] LibreWolf RPM signature warning: "key is revoked" until users re-imported the public key with new
  subkeys. https://codeberg.org/librewolf/issues/issues/3026 , 2026-05-08. opened
- [4.10] "For whatever reason Brave's website breaks the commands down into 5 separate commands when it
  could just as easily be 1." https://www.reddit.com/r/brave_browser/comments/1dxepek/ , 2024-07-07.
  opened (A)
- [4.11] Firefox for Linux: "The .tar.gz option is not the simplest for installing (need to dl, deplace,
  create a .desktop file...)" and Flatpak or the distro had an older version.
  https://www.reddit.com/r/firefox/comments/nqpva9/ , 2021-06-02. opened (A)
- [4.12] A .deb Firefox was silently replaced with the Snap on Ubuntu 25.10.
  https://www.reddit.com/r/linuxquestions/comments/1sa6y01/ , 2026-04-02. opened (A). Zen users ask why
  there is no .deb and which of Flatpak, AppImage or tarball to pick:
  https://www.reddit.com/r/zen_browser/comments/1hvwina/ and https://www.reddit.com/r/zen_browser/comments/1hvoc1i/ .
  snippet only

## Rules for Sadim

Each rule cites the findings it rests on. Some already match Sadim's plan (`docs/RELEASING.md`,
`docs/RELEASING-UPDATES.md`, `mozconfigs/windows-x86_64`); they are listed so they stay.

1. **The full offline installer is a first-class download.** The download page shows the online stub and
   the full English and Arabic installers side by side, never behind a dropdown, plus a per-machine MSI
   for administrators. Every version stays downloadable from an archive. (1.6, 1.7, 1.8, 4.1, 4.2)
2. **The stub uses the system proxy and fails loudly.** WinINet or WinHTTP with PAC, NTLM and Kerberos;
   HTTPS only; a determinate progress bar; a timeout instead of a hang at 0%; on any failure a screen with
   the reason and a direct link to the full installer for the same language. Ship every DLL the stub
   needs (no vcruntime surprise). Test it in CI behind an authenticating proxy. (1.1, 1.2, 1.3, 1.4, 1.5)
3. **Sign everything from the first public build, with one identity.** Stub, full installer, MSI,
   uninstaller, updater and sadim.exe, through SignPath. Expect SmartScreen to warn while reputation
   builds, so keep the same certificate subject across releases, and say on the download page what the
   warning means and what publisher name to expect. (1.11, 1.12, 1.13, 1.14, 1.15)
4. **No bundles and no pre-ticked boxes.** Installers install Sadim only; no partner offers; Sadim is
   never distributed inside another product's installer. (1.16, 1.17, 4.3)
5. **No identifier in the installer.** No per-download token, no install ping; the stub contacts only the
   download host, and `docs/NETWORK.md` lists it. (1.18, 4.5)
6. **Per-user and per-machine are explicit choices.** Keep the per-user default (no UAC, no maintenance
   service), offer per-machine through the MSI, state on the download page which one each file does, and
   keep the MSI's version fields equal to the real version. (1.9, 1.10, 1.19, 2.18)
7. **Never interrupt a session to update.** Download in the background, apply at the next start the user
   chooses, show one quiet menu indicator, and never replace page loads with a restart screen. Before an
   update restart, warn when private or Tor windows would be lost. On Linux, do not let a package
   replacement break the running browser. (2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.8)
8. **Users and admins control updates, security stays on by default.** Settings: install automatically,
   or download and ask. Policies: disable, delay by N days, pin a version, set a restart deadline (as
   RelaunchNotification does). (2.7, 2.9)
9. **Protect the profile across versions.** Back up the profile before each major ESR step; a rollback is
   always a newer build ID, so users never meet "older version" lockouts; when a profile is newer, explain
   it in plain words in both languages. (2.10, 2.11)
10. **Staged rollout with a halt that works in minutes.** Start feature releases at a small share, widen
    only after the update server sees follow-up checks reporting the new build without a spike of
    reinstalls, and keep a kill switch in `channels.json` that stops offering a build at once. Security
    releases go to 100% after a short canary, and "Check for updates" in About bypasses the throttle.
    (2.14, 2.15, 2.16, 2.17, 2.24, 2.25)
11. **Track every expiry date.** MAR certificates, the sponsored list key and the certificates inherited
    from Mozilla, each with an alarm 90 days ahead. Studies are locked off in Sadim, so the updater is the
    only repair channel; it must keep working on its own. (2.12, 2.13, 2.15)
12. **Ship Mozilla's security fixes within two days, around the clock.** Name a backup person in another
    time zone, publish each release's delay against Mozilla on the website, and list the fixed CVEs.
    (2.26, 2.27, 2.28, 2.29, 2.30)
13. **The updater reports its own health.** About shows the last successful check and the error in plain
    words; after an update the version is verified; every fallback link points to the current version and
    is checked by CI. (2.18, 2.19, 2.20, 2.21)
14. **Respect bandwidth.** Partial MARs, background downloads with backoff, no retry loops, and a pause on
    metered connections unless the release is a security fix. (2.23)
15. **"What's new" appears once, after feature releases only, and never steals focus.** Not for security
    point releases, never on every launch, never in private or Tor windows, never in synced history; it
    opens as a background tab or a small panel, returns focus to the user's tab, and has an off switch in
    Settings, Updates, plus a policy. (3.1, 3.2, 3.3, 3.6, 3.9, 3.10, 3.13, 3.14)
16. **The page is a changelog, not marketing.** Version number, a few lines of changes, the security
    fixes with CVE links, and a link to the full notes; no ads, upsells or "recommended settings". The
    same text is shown in the update prompt before installing. (3.4, 3.5, 3.11, 3.16, 3.17, 3.18, 3.19)
17. **Any guided walkthrough is short and optional.** At most three steps, skippable with one click or
    Esc, shown once per feature, never repeated, and it never moves toolbar items. (3.7, 3.8, 3.12, 3.15,
    3.20)
18. **An update never changes a user's choices.** Default browser, search engine, new tab content and
    toolbar stay as the user left them; no default-browser nags after an update. (3.8, 3.11)
19. **The download page is honest and complete.** Detect the OS but show every choice with version, size,
    date, SHA-256 and a signature; a one-command Linux install; a link to the release notes; no pop-ups,
    no checkboxes. Publish signing keys and announce key rotation before it happens, and verify the
    published checksums in CI. (4.4, 4.6, 4.7, 4.8, 4.9, 4.10)
20. **Linux packaging is clear and stable.** The tar.xz includes the desktop entry and icons and
    self-updates when extracted to a folder the user owns, which the download page says; Sadim never
    switches a user's packaging format silently. (2.22, 4.11, 4.12)
