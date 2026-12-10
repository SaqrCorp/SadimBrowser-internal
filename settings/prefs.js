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
// No weather card (it calls Mozilla's Merino service). The default shortcuts
// are Sadim's, not Mozilla's list from Remote Settings.
pref("browser.newtabpage.activity-stream.showWeather", false);
pref("browser.topsites.useRemoteSetting", false);
// The new tab's default shortcuts (docs/research/content-and-ranking.md
// section 3.3): Wikipedia, YouTube and one news site [CONFIRM] which, plus
// Wasl pinned third with its name, so its tile never shows the host "wasl.sqr".
// History fills the other slots from frecency, as in Firefox; "Add Shortcut"
// stays visible. Every tile has a bundled icon (newtab/tippytop/), so Firefox
// never loads a default site in a hidden tab to take a screenshot of it.
pref("browser.newtabpage.activity-stream.default.sites", "https://www.wikipedia.org/,https://www.youtube.com/,https://www.aljazeera.net/");
pref("browser.newtabpage.pinned", "[null,null,{\"url\":\"https://wasl.sqr.workers.dev/\",\"label\":\"Wasl\"}]");
// No wallpapers: the new tab is the theme's quiet palette surface, and its
// customize button is hidden (content.css), so no setting lives on the page.
pref("browser.newtabpage.activity-stream.newtabWallpapers.enabled", false);

// Address bar: no Firefox Suggest results.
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
// [CONFIRM]. Crash recovery stays Firefox's: tabs return silently after one
// crash, and the restore page lists them after a second.
pref("browser.startup.page", 3);

// Settings: no Firefox Labs section (its features come from Mozilla's
// experiment server, which is off). The account section is Settings' General
// section in Sadim (patches/0045).
pref("browser.preferences.experimental.hidden", true);

// The toolbar on a fresh profile: sidebar, back, forward, reload, the address
// bar, downloads (shown once there is one) and extensions; the main menu is
// beside them. Firefox ESR 153 loses the reload and sidebar buttons when
// vertical tabs are on from the first start (seen on stock ESR 153.9.0,
// 2026-12-10), so the layout is given here. A user's own layout replaces it.
// The proton version stops an old migration from removing the sidebar button.
pref("browser.proton.toolbar.version", 3);
pref("browser.uiCustomization.state", "{\"placements\":{\"widget-overflow-fixed-list\":[],\"unified-extensions-area\":[],\"nav-bar\":[\"sidebar-button\",\"back-button\",\"forward-button\",\"stop-reload-button\",\"vertical-spacer\",\"urlbar-container\",\"downloads-button\",\"unified-extensions-button\"],\"toolbar-menubar\":[\"menubar-items\"],\"TabsToolbar\":[],\"vertical-tabs\":[\"tabbrowser-tabs\"],\"PersonalToolbar\":[\"personal-bookmarks\"]},\"seen\":[\"reset-pbm-toolbar-button\",\"developer-button\",\"screenshot-button\"],\"dirtyAreaCache\":[\"nav-bar\",\"TabsToolbar\",\"vertical-tabs\"],\"currentVersion\":24,\"newElementCount\":0}");
