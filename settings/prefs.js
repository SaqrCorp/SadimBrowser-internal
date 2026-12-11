/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Sadim's default preferences. scripts/apply.sh writes this file as
// browser/branding/sadim/pref/firefox-branding.js. Firefox loads that file
// after browser/app/profile/firefox.js, so a value set here wins over
// Firefox's default. These are defaults, not locks: a user can still change
// them in about:config. Every name here exists in the pinned ESR source.

// Language: follow the system's (English on an English system, Arabic on an
// Arabic one). An empty value means the system's locales
// (intl/locale/LocaleService.cpp). Both are built in; Settings switches.
pref("intl.locale.requested", "");

// Start pages: no Mozilla "what's new" pages. The first start opens Sadim's
// own first-run screens (language, tab position, default browser), which
// scripts/apply.sh adds from settings/firstrun.json as
// browser.aboutwelcome.screens; none of Mozilla's onboarding screens show.
pref("startup.homepage_override_url", "");
pref("startup.homepage_welcome_url", "about:welcome");
pref("startup.homepage_welcome_url.additional", "");
pref("browser.aboutwelcome.enabled", true);
// No motion on the first run: with this on, about:welcome brings each screen
// in with a staggered 0.6 s fade, scale and slide (aboutwelcome.css, the
// transition-in rules) and takes it out the same way. Nothing there shows
// where something came from or went, so screens change at once
// (AboutWelcomeDefaults.sys.mjs reads this pref).
pref("browser.aboutwelcome.transitions", false);
// No first-run dialog asking to accept Mozilla's terms of use. Sadim's own
// builds already skip it (it shows only in Mozilla's official builds); the
// value is set here so it never depends on that.
pref("termsofuse.bypassNotification", true);
pref("browser.preonboarding.enabled", false);

// Tabs (docs/RESEARCH.md section 9, the feature matrix). The sidebar that
// holds vertical tabs is on; which layout a new profile starts in is set in
// "Tab layouts" at the end of this file.
// Tab groups and split view are on in Firefox already and stay on. Smart tab
// groups are off: their model downloads from Mozilla's model hub.
pref("sidebar.revamp", true);
pref("sidebar.verticalTabs", true);
pref("sidebar.main.tools", "aichat,history,bookmarks");
// No Mozilla card with its fox mascot over the pinned tabs.
pref("sidebar.verticalTabs.dragToPinPromo.dismissed", true);
pref("browser.tabs.groups.enabled", true);
pref("browser.tabs.groups.smart.userEnabled", false);
pref("browser.ai.control.smartTabGroups", "blocked");
pref("browser.tabs.splitView.enabled", true);
// Unload unused tabs when memory runs low on every platform (Firefox does it
// on Windows and macOS only).
pref("browser.tabs.unloadOnLowMemory", true);

// Wasl in the sidebar (docs/ARCHITECTURE.md section 5). Firefox's chatbot
// sidebar shows the Wasl web app, the one assistant: patches/0003 adds Wasl to
// Firefox's provider list and only Wasl is listed. The shortcuts that send
// selected text or the page are off, so Wasl sees only what the user types or
// attaches in Wasl itself.
pref("browser.ml.chat.enabled", true);
pref("browser.ml.chat.provider", "https://wasl.sqr.workers.dev/");
pref("browser.ml.chat.providers", "wasl");
pref("browser.ml.chat.hideLocalhost", true);
pref("browser.ml.chat.shortcuts", false);
pref("browser.ml.chat.page", false);
pref("browser.ml.chat.menu", false);
// Firefox's other AI features call Mozilla's servers or download Mozilla's
// models: off.
pref("browser.smartwindow.enabled", false);
pref("browser.ai.control.smartWindow", "blocked");
pref("browser.ai.control.linkPreviewKeyPoints", "blocked");

// Updates: Firefox's updater from Sadim's server with Sadim's keys
// (docs/RELEASING-UPDATES.md). This file replaces Mozilla's branding prefs,
// so the update timings Firefox keeps there are set here, with the values of
// Mozilla's release branding: check every 6 hours, ask after 8 days, badge
// the menu 4 days after an update is ready. The manual download page is the
// Releases page [CONFIRM] until Sadim has a site.
pref("app.update.url.manual", "https://github.com/SaqrCorp/SadimBrowser/releases");
pref("app.update.url.details", "https://github.com/SaqrCorp/SadimBrowser/releases");
pref("app.update.interval", 21600);
pref("app.update.promptWaitTime", 691200);
pref("app.update.checkInstallTime.days", 63);
pref("app.update.badgeWaitTime", 345600);
// Windows installs are per user with no maintenance service, so background
// updates need this (firefox.js:197; firefox-engineering.md section 4.7).
pref("app.update.background.allowUpdatesForUnelevatedInstallations", true);
// System add-ons update from Mozilla's server and need Mozilla's signature;
// Sadim's built-in add-ons ship inside the browser and update with it.
pref("extensions.systemAddon.update.enabled", false);
pref("extensions.systemAddon.update.url", "");

// Telemetry and data reporting. Upload is also compiled out: the build sets
// neither MOZILLA_OFFICIAL nor MOZ_TELEMETRY_REPORTING.
pref("datareporting.policy.dataSubmissionEnabled", false);
pref("datareporting.healthreport.uploadEnabled", false);
pref("datareporting.usage.uploadEnabled", false);
pref("toolkit.telemetry.unified", false);
pref("toolkit.telemetry.archive.enabled", false);
pref("toolkit.telemetry.newProfilePing.enabled", false);
pref("toolkit.telemetry.shutdownPingSender.enabled", false);
pref("toolkit.telemetry.firstShutdownPing.enabled", false);
pref("toolkit.telemetry.updatePing.enabled", false);
pref("toolkit.telemetry.bhrPing.enabled", false);
pref("toolkit.coverage.opt-out", true);

// Studies, experiments and recommendations.
pref("app.shield.optoutstudies.enabled", false);
pref("app.normandy.enabled", false);
pref("app.normandy.api_url", "");
pref("nimbus.rollouts.enabled", false);
pref("browser.discovery.enabled", false);

// Crash reports. The crash reporter is not built (mozconfigs/common).
pref("browser.crashReports.unsubmittedCheck.autoSubmit2", false);

// New tab: none of Mozilla's sponsored tiles, sponsored stories or Pocket
// stories. Sadim's own sponsored shortcut is set at the end of this file.
pref("browser.newtabpage.activity-stream.showSponsored", false);
pref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false);
pref("browser.newtabpage.activity-stream.system.showSponsored", false);
pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
pref("browser.newtabpage.activity-stream.telemetry", false);
pref("browser.topsites.contile.enabled", false);
// No weather card (it calls Mozilla's Merino service): showWeather for the
// classic new tab, widgets.weather.enabled for Nova, which ignores showWeather.
// No search shortcut tiles ("@google"): the address bar is where search goes.
// The default shortcuts are Sadim's, not Mozilla's list from Remote Settings.
pref("browser.newtabpage.activity-stream.showWeather", false);
pref("browser.newtabpage.activity-stream.widgets.weather.enabled", false);
pref("browser.newtabpage.activity-stream.improvesearch.topSiteSearchShortcuts", false);
pref("browser.topsites.useRemoteSetting", false);
// The new tab's default shortcuts (docs/research/content-and-ranking.md
// section 3.3): Wikipedia, YouTube and one news site [CONFIRM] which, plus
// Wasl pinned third. History fills the other slots from frecency, as in
// Firefox; "Add Shortcut" stays visible. Every tile has a bundled icon
// (newtab/tippytop/), so Firefox never loads a default site in a hidden tab to
// take a screenshot of it. Each default shortcut is named in the interface
// language (sadim.newtab.siteLabels, read by patches/0047), never by its host.
pref("browser.newtabpage.activity-stream.default.sites", "https://www.wikipedia.org/,https://www.youtube.com/,https://www.aljazeera.net/");
pref("browser.newtabpage.pinned", "[null,null,{\"url\":\"https://wasl.sqr.workers.dev/\"}]");
pref("sadim.newtab.siteLabels", "{\"https://www.wikipedia.org/\":{\"en\":\"Wikipedia\",\"ar\":\"ويكيبيديا\"},\"https://www.youtube.com/\":{\"en\":\"YouTube\",\"ar\":\"يوتيوب\"},\"https://wasl.sqr.workers.dev/\":{\"en\":\"Wasl\",\"ar\":\"وصل\"},\"https://www.aljazeera.net/\":{\"en\":\"Al Jazeera\",\"ar\":\"الجزيرة\"}}");
// No wallpapers: the new tab is the theme's quiet palette surface, and its
// customize button is hidden (content.css), so no setting lives on the page.
pref("browser.newtabpage.activity-stream.newtabWallpapers.enabled", false);

// Address bar: no Firefox Suggest results. Firefox sets these on the default
// branch at run time for English in the US, the UK and more, over this file;
// patches/0049 stops that, so these values hold.
pref("browser.urlbar.quicksuggest.enabled", false);
pref("browser.urlbar.suggest.quicksuggest.sponsored", false);
pref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);
// No trending searches when the address bar is empty: they are chosen by a
// server, not by the user (docs/research/content-and-ranking.md section 2.3).
// Top sites and the user's recent searches stay. Search suggestions while
// typing stay on and come from Nour, the default engine (patches/0043).
pref("browser.urlbar.suggest.trending", false);
pref("browser.urlbar.trending.featureGate", false);

// No Mozilla product promotions. The private window's card ("Download Firefox
// Focus", Mozilla VPN, pin the private window) is chosen by
// ASRouter.sendPBNewTabMessage from these switches (firefox.js at ESR 153.9.0:
// pref("browser.promo.focus.enabled", true); pref("browser.vpn_promo.enabled",
// true); pref("browser.promo.pin.enabled", true)).
pref("browser.preferences.moreFromMozilla", false);
pref("browser.promo.focus.enabled", false);
pref("browser.vpn_promo.enabled", false);
pref("browser.promo.pin.enabled", false);
pref("browser.promo.cookiebanners.enabled", false);
pref("browser.contentblocking.report.hide_vpn_banner", true);

// Passwords stay on the device. Relay masks need a Mozilla account.
pref("signon.firefoxRelay.feature", "disabled");

// Add-ons come from addons.mozilla.org and must carry Mozilla's signature.
pref("xpinstall.signatures.required", true);
pref("extensions.getAddons.showPane", false);
pref("extensions.htmlaboutaddons.recommendations.enabled", false);

// Mozilla accounts and Sync: off (docs/ARCHITECTURE.md section 3).
pref("identity.fxaccounts.enabled", false);

// Safe Browsing: off until the owner decides. It needs Sadim's own Google key,
// and this build has none (docs/ARCHITECTURE.md section 3). Mozilla's own
// blocked-URI list stays on.
pref("browser.safebrowsing.malware.enabled", false);
pref("browser.safebrowsing.phishing.enabled", false);
pref("browser.safebrowsing.downloads.enabled", false);
pref("browser.safebrowsing.downloads.remote.enabled", false);

// Product UI (docs/DESIGN.md). Settings opens without Firefox's "Same
// settings, new look" card: Sadim has no old settings to compare with. The
// data collection section links to no Mozilla privacy notice; it says Sadim
// sends nothing (patches/0042, l10n/*/browser/browser/preferences/).
pref("browser.settings-redesign.promo.dismissed", true);
pref("toolkit.datacollection.infoURL", "");

// Start where the user left off (docs/research/behaviour.md section 10)
// [CONFIRM]. With this setting the last session always comes back, after a
// crash too: Firefox reports a resumed session before it checks for repeated
// crashes, so its "restore previous session" page does not appear
// (SessionStartup.sys.mjs; docs/research/usable-browser-checklist.md row 54).
pref("browser.startup.page", 3);

// Settings: no Firefox Labs section (its features come from Mozilla's
// experiment server, which is off). Firefox's Labs page rewrites
// browser.preferences.experimental.hidden itself, so the switch that holds is
// sadim.labs.enabled (patches/0046), which also keeps Nimbus from fetching
// Labs experiments. The account section is Settings' General section in Sadim
// (patches/0045).
pref("browser.preferences.experimental.hidden", true);
pref("sadim.labs.enabled", false);

// The toolbar on a fresh profile: sidebar, back, forward, reload, the address
// bar between Firefox's two springs, downloads (shown once there is one) and
// extensions; the main menu is beside them. The springs keep the address bar
// and its list over the page, clear of the tab column (checklist row 70). With vertical tabs on from the first start, Firefox ESR 153
// builds its own toolbar wrongly: start 1 saves the address bar, then forward
// and back after it, with no reload button, and start 2 adds the sidebar button
// at the end (seen on stock ESR 153.9.0, 2026-12-10 and 2026-12-11). The
// layout is given here so CustomizableUI never builds that one; a user's own
// layout replaces it (docs/research/usable-browser-checklist.md row 68).
// The proton version stops an old migration from removing the sidebar button.
pref("browser.proton.toolbar.version", 3);
pref("browser.uiCustomization.state", "{\"placements\":{\"widget-overflow-fixed-list\":[],\"unified-extensions-area\":[],\"nav-bar\":[\"sidebar-button\",\"back-button\",\"forward-button\",\"stop-reload-button\",\"customizableui-special-spring1\",\"vertical-spacer\",\"urlbar-container\",\"customizableui-special-spring2\",\"downloads-button\",\"unified-extensions-button\"],\"toolbar-menubar\":[\"menubar-items\"],\"TabsToolbar\":[],\"vertical-tabs\":[\"tabbrowser-tabs\"],\"PersonalToolbar\":[\"personal-bookmarks\"]},\"seen\":[\"reset-pbm-toolbar-button\",\"developer-button\",\"screenshot-button\"],\"dirtyAreaCache\":[\"nav-bar\",\"TabsToolbar\",\"vertical-tabs\"],\"currentVersion\":24,\"newElementCount\":0}");

// No requests to Mozilla at start that Sadim does not need: the region lookup
// (location.services.mozilla.com; the search configuration and the new tab
// fall back to the system locale's region) and system add-on updates
// (aus5.mozilla.org, archive.mozilla.org). Widevine and OpenH264 updates stay
// on: video and calls need them (docs/research/usable-browser-checklist.md
// row 59).
pref("browser.region.network.url", "");
pref("browser.region.update.enabled", false);
pref("extensions.systemAddon.update.enabled", false);
pref("extensions.systemAddon.update.url", "");

// ---- Private window with Tor (components/tor/, docs/research/tor-window.md) ----
// The Tor window runs as its own Sadim process on its own profile; its
// preferences are components/tor/profile/tor-window-prefs.js, written to that
// profile's user.js at every launch, so nothing here changes how it connects.
// Show a ".onion available" button in the address bar when an HTTPS site sends
// an Onion-Location header. Nothing opens until the user presses it.
pref("sadim.tor.onionLocation.enabled", true);
// ---- end of Private window with Tor ----

// VPN handler (vpn/, docs/research/vpn-handler.md).
// Read the exit's country through a new connection; off shows no country.
pref("sadim.vpn.exitCheck", true);
pref("sadim.vpn.exitCheck.url", "https://www.cloudflare.com/cdn-cgi/trace");
// Kill switch: no request in a VPN scope may go direct. With this false the
// proxy service drops a failed proxy and connects directly
// (nsProtocolProxyService::PruneProxyInfo).
pref("network.proxy.retry_failed_proxies", true, locked);
// Stock builds compile direct failover in (MOZ_PROXY_DIRECT_FAILOVER is on
// unless --disable-proxy-direct-failover): when a proxy fails, Firefox's own
// requests ("be conservative", such as updates and Remote Settings) retry
// direct while this is true (nsHttpChannel::ProxyFailover).
pref("network.proxy.failover_direct", false, locked);
// Firefox code may ask for a request to skip the proxy (Remote Settings retries
// a failed download that way). Locked off, so nothing leaves a VPN scope.
pref("network.proxy.allow_bypass", false, locked);
// WebRTC in a page loaded through a VPN uses only the proxy, never a direct UDP
// path that would show the real address.
pref("media.peerconnection.ice.proxy_only_if_behind_proxy", true);

// --- Privacy (docs/research/privacy-security.md) -----------------------------
// Tracking protection is Strict: privacy/chrome/SadimPrivacy.sys.mjs sets it
// once per profile, because Firefox resets a category that is only a default
// back to "standard" (ContentBlockingPrefs.matchCBCategory). Strict brings
// Total Cookie Protection, query parameter stripping, fingerprinting
// protection and bounce tracking protection; Sadim sets none of them here.
// HTTPS-Only: every page over HTTPS. A site without HTTPS shows a warning page
// first, with a button to continue; the site panel turns it off per site.
pref("dom.security.https_only_mode", true);
// Cookie banners: reject them where Firefox has a rule for the site (mode 1
// only rejects; a banner it cannot reject stays). Mozilla took the switch out
// of Firefox's settings, but ESR 153 still ships the code and 558 rules
// (services/settings/dumps/main/cookie-banner-rules-list.json), updated from
// Remote Settings.
pref("cookiebanners.service.mode", 1);
pref("cookiebanners.service.mode.privateBrowsing", 1);
// Ask sites not to sell or share the user's data (Global Privacy Control).
pref("privacy.globalprivacycontrol.enabled", true);
// DNS over HTTPS, with the system's resolver as the fallback (mode 2), so
// captive portals and company networks keep working. [CONFIRM] The resolver:
// Quad9 keeps no IP addresses and blocks known malware domains, which partly
// covers Safe Browsing being off. Settings lists these three to choose from;
// Cloudflare and NextDNS are in Mozilla's resolver program, Quad9 is not.
pref("network.trr.mode", 2);
pref("network.trr.uri", "https://dns.quad9.net/dns-query");
pref("network.trr.default_provider_uri", "https://dns.quad9.net/dns-query");
pref("doh-rollout.provider-list", "[{\"uri\":\"https://dns.quad9.net/dns-query\",\"UIName\":\"Quad9\"},{\"uri\":\"https://mozilla.cloudflare-dns.com/dns-query\",\"UIName\":\"Cloudflare\"},{\"uri\":\"https://dns.nextdns.io/dns-query\",\"UIName\":\"NextDNS\"}]");
// --- end of privacy ------------------------------------------------------------

// Sadim's features (features/, docs/research/unique-features.md).
// Address bar actions: on, as in Firefox; ">" or F2 lists them. Translate this
// page and Firefox's about:translations action stay available.
pref("browser.urlbar.suggest.quickactions", true);
pref("browser.urlbar.shortcuts.actions", true);
pref("browser.translations.quickAction.enabled", true);
// Hijri dates (Umm al-Qura) in history, downloads, page details and the reader
// view: a regional feature, off for every user and every interface language,
// Arabic included, until the user turns it on in Settings, Regional (owner,
// 2026-12-11, .agents/memory/international-defaults.md on #13). Sadim's own
// preference, read by patches/0092 and features/SadimDates.sys.mjs.
pref("sadim.regional.hijri.enabled", false);

// Performance (components/sadimperformance, docs/research/performance.md).
// Memory saver: unload a tab not selected for this many minutes; Settings,
// Performance offers 15, 30, 60, 120, 240, 360 and 720. Pinned tabs, tabs
// playing sound, using the camera, microphone or screen sharing, in picture in
// picture, in a private window, from a site allowed to notify or on the
// "Sites that stay active" list are never unloaded by time. [CONFIRM] on by
// default, after 2 hours (Edge's default; Chrome's shortest mode).
pref("sadim.memorysaver.enabled", true);
pref("sadim.memorysaver.timeoutMinutes", 120);
// Energy saver: on battery, 30 frames a second, background timers throttled
// sooner and harder, no window animations. "lowbattery" starts at the
// percentage below (Chrome's and Edge's 20%); "unplugged" whenever the
// computer runs on battery.
pref("sadim.energysaver.enabled", true);
pref("sadim.energysaver.mode", "lowbattery");
pref("sadim.energysaver.lowBatteryPercent", 20);
// Preloading that tells a server about a page the user has not chosen: no
// connection to the address bar's autofill guess while typing, and no DNS
// lookup of every link's host on an http page. Firefox's preloading a click
// or a page asks for (mousedown preconnect, rel=prefetch, early hints) stays.
pref("browser.urlbar.speculativeConnect.enabled", false);
pref("dom.prefetch_dns_for_anchor_http_document", false);

// Sadim's sponsored shortcut (docs/MONETIZATION.md, sponsored/). Built and
// off: with no list address nothing is downloaded and nothing shows, and
// Settings hides the switch. The owner turns it on by publishing a signed list
// and setting its address here, with its key in PINNED_KEYS
// (sponsored/SadimSponsoredRules.mjs). The switch is on by default [CONFIRM],
// so a reader sees ads once a list exists and can turn them off in Settings
// or from the ad's menu. Mozilla's sponsored shortcuts stay off: Contile and
// Remote Settings are off above, and patches/0110 replaces their tiles with
// Sadim's. Test profiles set browser.sadim.sponsored.testFile to a list
// signed with the public TEST key (sponsored/test/campaigns.json).
pref("browser.newtabpage.activity-stream.showSponsoredTopSites", true);
pref("browser.sadim.sponsored.listURL", "");
// Regional sponsored shortcuts (a campaign marked "regional" in the list, such
// as a Ramadan one): off for everyone, everywhere. Defaults are international;
// the switch is in Settings, Regional (iiGreenFOXYT/international).
pref("sadim.regional.sponsored.enabled", false);
// Reserved for a child's profile: no ads when true.
pref("browser.sadim.kids.enabled", false);

// Home page blocks (homepage/, docs/research/home-page.md, patches/0120 to
// 0122). International defaults for everyone, everywhere, Arabic included
// (owner, 2026-12-11): one search box and the shortcuts on a plain page
// (Saqr warm white, or ink in dark mode); the picture of the day, the Sadim
// mark and every other block are off until the user turns them on in the new
// tab's customise panel or Settings, Home. No block looks up the user's
// location: weather and prayer times use a city the user picks from a list
// kept in Sadim. Nothing on the page fetches until the user turns it on.
pref("sadim.home.background", "plain");
pref("browser.newtabpage.activity-stream.hideLogo", true);
pref("sadim.home.clock", false);
pref("sadim.home.stats", false);
pref("sadim.home.weather", false);
pref("sadim.home.weather.units", "c");
pref("sadim.home.news", false);
pref("sadim.home.city", "");
// Regional blocks, in the sadim.regional. branch that Settings, Regional uses
// (#25): off for everyone. Digits are Western unless the user picks
// Arabic-Indic, whatever the interface language: the home page reads
// sadim.regional.arabicIndicDigits, set in the international block below
// (decided when #25 and #27 were combined, 2026-12-11; #27's own
// sadim.regional.digits is gone, so one switch is one pref).
pref("sadim.regional.prayer.enabled", false);
pref("sadim.regional.prayer.method", "auto");
pref("sadim.regional.prayer.madhab", "shafi");
pref("sadim.regional.ramadan.enabled", false);
// The Hijri date block reads sadim.regional.hijri.enabled, set once above in
// the features block (#19), so one switch turns it on everywhere.
// Where the blocks that are on fetch from (docs/research/home-page.md,
// section 7): Nour's search API for news, until Nour has a news address
// [CONFIRM]. The contact goes in the User-Agent Wikimedia and MET Norway ask
// for [CONFIRM] a public address of Saqr Tech's.
pref("sadim.home.news.endpoint", "https://search.nourengine.workers.dev/api/v1/search");
pref("sadim.home.contact", "https://github.com/SaqrCorp/SadimBrowser");

// International (international/, docs/research/international.md). The same
// defaults for everyone; regional features are switches in Settings,
// Languages, Regional, off for every user and every interface language
// (owner, 2026-12-11).
//
// Languages beyond English and Arabic: Mozilla's signed language packs from
// addons.mozilla.org, offered in Settings, Languages. They install on
// demand because all 103 built in would add about 16.7 MB. Sadim's names
// replace Mozilla's in them (patches/0130-sadim-langpack-branding.patch).
pref("intl.multilingual.downloadEnabled", true);
// The search region follows the system's locale (patches/0131), with no
// request to Mozilla's location service.
pref("browser.region.network.url", "");
pref("browser.region.update.enabled", false);
// Arabic-Indic digits (١٢٣): off, so an Arabic interface shows Western digits
// in dates and numbers (patches/0132). The switch also sets
// bidi.numeral for digits in web pages.
pref("sadim.regional.arabicIndicDigits", false);
// Franco-Arabic help in the address bar ("3arabi" offers a search for
// «عربي»): off.
pref("sadim.regional.francoArabic.enabled", false);
// Arabic pages use the bundled IBM Plex Sans Arabic first (patches/0136). In
// text boxes (monospace), Linux's usual DejaVu Sans Mono leaves Arabic
// letters unjoined, so IBM Plex Sans Arabic follows Windows' Courier New.
pref("font.name-list.sans-serif.ar", "IBM Plex Sans Arabic, Segoe UI, Tahoma, Arial, Geeza Pro, sans-serif");
pref("font.name-list.monospace.ar", "Courier New, IBM Plex Sans Arabic, monospace");

// --- Arc import (arcimport/, docs/research/arc-import.md) -------------------
// List Arc in the import wizard when Arc's data is found (MigratorBase reads
// browser.migrate.<key>.enabled; Firefox ESR 153 has no Arc migrator, so the
// name is Sadim's).
pref("browser.migrate.arc.enabled", true);
// A folder that stands in for Arc's own (StorableSidebar.json and "User Data"),
// for tests and screenshots on Linux, where Arc does not exist. Empty: Arc's
// real folder on Windows and macOS.
pref("sadim.arcImport.dataDir", "");
// The most tabs one import opens as pinned tabs and tab groups; every pinned
// item is also a bookmark, so nothing is lost past it. [CONFIRM] the number.
pref("sadim.arcImport.maxTabs", 500);
// --- end of Arc import ------------------------------------------------------

// Tab layouts (tabs/, docs/research/tab-layouts.md). The owner's decision,
// 2026-12-11: "Make sure Sadim has both the normal tab placement and the
// vertical one like in that browser that will shut down (Arc)." Tabs start
// above the address bar; the Arc-style sidebar is one switch away (Settings,
// Tabs and browsing; the tab context menu; the toolbar context menu). This
// replaces the vertical default above, and the toolbar layout another branch
// gives with vertical tabs (iiGreenFOXYT/product-ui): with horizontal tabs that
// layout would start with the tab list in the empty sidebar.
pref("sidebar.verticalTabs", false);
// The toolbar on a fresh profile: the tab list, new tab and all tabs above;
// below them sidebar, back, forward, reload, the address bar between Firefox's
// two springs, downloads (shown once there is one) and extensions, the main
// menu beside them. The springs keep the address bar and its list over the
// page, clear of a tab column (#17's checklist row 70); in the Arc-style
// sidebar tabs/tabs.css hides them, since the address field has its own row. Firefox ESR 153
// builds a broken toolbar when it has none to start from (see the AGENTS.md
// note on toolbar order), so it is given here; a user's own layout replaces
// it. Turning on vertical tabs moves the tab list into the sidebar and the two
// buttons into the toolbar, and turning them off puts them back (Firefox's
// CustomizableUI does both).
pref("browser.uiCustomization.state", "{\"placements\":{\"widget-overflow-fixed-list\":[],\"unified-extensions-area\":[],\"nav-bar\":[\"sidebar-button\",\"back-button\",\"forward-button\",\"stop-reload-button\",\"customizableui-special-spring1\",\"vertical-spacer\",\"urlbar-container\",\"customizableui-special-spring2\",\"downloads-button\",\"unified-extensions-button\"],\"toolbar-menubar\":[\"menubar-items\"],\"TabsToolbar\":[\"tabbrowser-tabs\",\"new-tab-button\",\"alltabs-button\"],\"vertical-tabs\":[],\"PersonalToolbar\":[\"personal-bookmarks\"]},\"seen\":[\"reset-pbm-toolbar-button\",\"developer-button\",\"screenshot-button\"],\"dirtyAreaCache\":[\"nav-bar\",\"TabsToolbar\",\"vertical-tabs\"],\"currentVersion\":24,\"newElementCount\":0}");
// Stops an old toolbar migration from removing the sidebar button.
pref("browser.proton.toolbar.version", 3);
// The sidebar layout, Arc-style, when vertical tabs are on: the address bar at
// the top of the sidebar, spaces at the bottom, compact mode off.
pref("sadim.tabs.addressInSidebar", true);
pref("sadim.tabs.compact", false);
pref("sadim.spaces.enabled", true);
// Firefox's sidebar expands on hover over 400 ms (firefox.js:2206,
// browser-sidebar.js:1259-1263); docs/design/SYSTEM.md caps an opening at
// 250 ms and gives the sidebar 200, the same as its open and close
// (sidebar.animation.duration-ms). Reduced motion still skips it.
pref("sidebar.animation.expand-on-hover.duration-ms", 200);
// The containers that are spaces, in order (tabs/SadimSpaces.sys.mjs).
pref("sadim.spaces.ids", "");
