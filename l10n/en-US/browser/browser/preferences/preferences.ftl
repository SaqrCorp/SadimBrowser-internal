# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# Settings, Privacy and Security: the data collection section says what Sadim sends, which is nothing.
# patches/0042-data-collection-section.patch hides the switches for reporting this build does not have.

data-collection =
    .label = { -brand-short-name } data collection
    .description = { -brand-short-name } sends no technical or interaction data, usage pings, studies or crash reports. This version is built without them.
    .searchkeywords = telemetry

# Settings' first section holds the default browser, import, backup and profiles. Sadim has no accounts, so it is
# General, not "Account and sync" (patches/0045-settings-general.patch).

account-sync-section =
    .heading = General

pane-account-sync-title2 = General
    .title = General

# Settings, General: the default browser row says it plainly.

is-default-browser-2 =
    .message = { -brand-short-name } is your default browser.

is-not-default-browser-2 =
    .message = { -brand-short-name } is not your default browser.
