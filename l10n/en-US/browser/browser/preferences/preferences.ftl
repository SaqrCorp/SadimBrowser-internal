# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# Settings, Privacy and Security: the data collection section says what Sadim sends, which is nothing.
# patches/0042-data-collection-section.patch hides the switches for reporting this build does not have.

data-collection =
    .label = { -brand-short-name } data collection
    .description = { -brand-short-name } sends no technical or interaction data, usage pings, studies or crash reports. This version is built without them.
    .searchkeywords = telemetry
