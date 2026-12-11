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
pref("browser.newtabpage.activity-stream.default.sites", "https://www.wikipedia.org/,https://www.youtube.com/,https://wasl.sqr.workers.dev/");

// Address bar: no Firefox Suggest results.
pref("browser.urlbar.quicksuggest.enabled", false);
pref("browser.urlbar.suggest.quicksuggest.sponsored", false);
pref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);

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
