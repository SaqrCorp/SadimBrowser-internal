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
