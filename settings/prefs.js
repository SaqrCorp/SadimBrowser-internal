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

// Start pages: no Mozilla welcome or "what's new" pages.
pref("startup.homepage_override_url", "");
pref("startup.homepage_welcome_url", "");
pref("startup.homepage_welcome_url.additional", "");
pref("browser.aboutwelcome.enabled", false);
// No first-run dialog asking to accept Mozilla's terms of use. Sadim's own
// builds already skip it (it shows only in Mozilla's official builds); the
// value is set here so it never depends on that.
pref("termsofuse.bypassNotification", true);
pref("browser.preonboarding.enabled", false);

// Tabs (docs/RESEARCH.md section 9, the feature matrix). Tabs in a sidebar at
// the inline start, as in the owner's concept (docs/design/home-en.svg); a
// user can move them back above the address bar in the sidebar's settings.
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

// Updates: Sadim's own updater arrives in M2 and the updater is not built
// (mozconfigs/common). Nothing points at Mozilla's update pages.
pref("app.update.url.manual", "");
pref("app.update.url.details", "");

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

// New tab: no sponsored tiles, sponsored stories or Pocket stories.
pref("browser.newtabpage.activity-stream.showSponsored", false);
pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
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

// No Mozilla product promotions.
pref("browser.preferences.moreFromMozilla", false);

// Passwords stay on the device. Relay masks need a Mozilla account.
pref("signon.firefoxRelay.feature", "disabled");

// English and Arabic are built in; no language packs from Mozilla's add-ons site.
pref("intl.multilingual.downloadEnabled", false);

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
// bar, downloads (shown once there is one) and extensions; the main menu is
// beside them. With vertical tabs on from the first start, Firefox ESR 153
// builds its own toolbar wrongly: start 1 saves the address bar, then forward
// and back after it, with no reload button, and start 2 adds the sidebar button
// at the end (seen on stock ESR 153.9.0, 2026-12-10 and 2026-12-11). The
// layout is given here so CustomizableUI never builds that one; a user's own
// layout replaces it (docs/research/usable-browser-checklist.md row 68).
// The proton version stops an old migration from removing the sidebar button.
pref("browser.proton.toolbar.version", 3);
pref("browser.uiCustomization.state", "{\"placements\":{\"widget-overflow-fixed-list\":[],\"unified-extensions-area\":[],\"nav-bar\":[\"sidebar-button\",\"back-button\",\"forward-button\",\"stop-reload-button\",\"vertical-spacer\",\"urlbar-container\",\"downloads-button\",\"unified-extensions-button\"],\"toolbar-menubar\":[\"menubar-items\"],\"TabsToolbar\":[],\"vertical-tabs\":[\"tabbrowser-tabs\"],\"PersonalToolbar\":[\"personal-bookmarks\"]},\"seen\":[\"reset-pbm-toolbar-button\",\"developer-button\",\"screenshot-button\"],\"dirtyAreaCache\":[\"nav-bar\",\"TabsToolbar\",\"vertical-tabs\"],\"currentVersion\":24,\"newElementCount\":0}");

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
// (iiGreenFOXYT/international): off for everyone. Digits are Western unless
// the user picks Arabic-Indic, whatever the interface language.
pref("sadim.regional.prayer.enabled", false);
pref("sadim.regional.prayer.method", "auto");
pref("sadim.regional.prayer.madhab", "shafi");
pref("sadim.regional.ramadan.enabled", false);
pref("sadim.regional.digits", "latn");
// The Hijri date is the same pref pull request 19 uses for history and
// downloads; one switch turns it on everywhere.
pref("sadim.regional.hijri.enabled", false);
// Where the blocks that are on fetch from (docs/research/home-page.md,
// section 7): Nour's search API for news, until Nour has a news address
// [CONFIRM]. The contact goes in the User-Agent Wikimedia and MET Norway ask
// for [CONFIRM] a public address of Saqr Tech's.
pref("sadim.home.news.endpoint", "https://search.nourengine.workers.dev/api/v1/search");
pref("sadim.home.contact", "https://github.com/SaqrCorp/SadimBrowser");
