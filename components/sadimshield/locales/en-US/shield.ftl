# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# Sadim Shield, the content blocker: its section of the site panel
# (content/panel.js), the bar that asks whether a site works after Shield is
# turned off on it, and Settings, Privacy and Security (content/settings.mjs).
# Arabic: ../ar/shield.ftl.

## Site panel

sadim-shield-header = Shield

sadim-shield-site-on =
    .label = Shield on this site
    .description = Blocks ads, trackers and harmful sites.
sadim-shield-site-on-strict =
    .label = Shield on this site
    .description = Strict: also hides cookie notices and pop-ups. Some sites may break.
sadim-shield-site-off =
    .label = Shield on this site
    .description = Off. Ads and trackers on this site load.

# Variables:
#   $time (number) - When Shield turns back on, as a time of day
sadim-shield-paused-until = Off until { DATETIME($time, hour: "numeric", minute: "numeric") }.
sadim-shield-off-here = Off on this site until you turn it back on.
sadim-shield-off-everywhere = Shield is off in Settings.
sadim-shield-no-lists = Shield has no lists yet. It downloads them shortly after { -brand-short-name } starts.
sadim-shield-nothing = Nothing blocked on this page.
sadim-shield-save-error = Could not save. Try again.

sadim-shield-category-ads = Ads
sadim-shield-category-trackers = Trackers
sadim-shield-category-harmful = Harmful sites
sadim-shield-category-annoyances = Annoyances
sadim-shield-category-fixes = Site fixes

# Variables:
#   $count (number) - How many requests Shield stopped in one category
sadim-shield-count = { $count }

sadim-shield-hosts =
    .aria-label = Sites blocked on this page

sadim-shield-keep-off =
    .label = Keep Shield off on this site
sadim-shield-settings =
    .label = Shield settings

## The bar after Shield is turned off on a site

sadim-shield-working = Is the site working now?
sadim-shield-working-yes =
    .label = Yes
    .accesskey = Y
sadim-shield-working-no =
    .label = No, turn Shield back on
    .accesskey = N

## Settings, Privacy and Security

sadim-shield-group =
    .label = Shield
    .description = Blocks ads, trackers and harmful sites before they load. Its lists update on their own, without a restart.

sadim-shield-enabled =
    .label = Block ads, trackers and harmful sites

sadim-shield-level =
    .label = Level
sadim-shield-level-standard =
    .label = Standard
    .description = Recommended. Blocks ads, trackers and harmful sites.
sadim-shield-level-strict =
    .label = Strict
    .description = Also hides cookie notices, pop-ups and other annoyances. Some sites may break.

# Variables:
#   $date (number) - When the lists in use were published
#   $lists (number) - How many lists are in use
sadim-shield-status-current =
    .label = Lists from { DATETIME($date, dateStyle: "medium") }
    .description =
        { $lists ->
            [one] { $lists } list in use
           *[other] { $lists } lists in use
        }
sadim-shield-status-stale =
    .label = Lists from { DATETIME($date, dateStyle: "medium") }
    .description = The last check failed. Shield keeps using these lists.
sadim-shield-status-expired =
    .label = Lists from { DATETIME($date, dateStyle: "medium") }
    .description = These lists are old. Shield keeps using them until new ones arrive.
sadim-shield-status-none =
    .label = No lists yet
    .description = Shield downloads them shortly after { -brand-short-name } starts.
sadim-shield-status-failed =
    .label = No lists yet
    .description = The download failed. Shield tries again.
sadim-shield-status-off =
    .label = Shield is off
sadim-shield-status-checking =
    .label = Checking for new lists

sadim-shield-check-now =
    .label = Check now

# Variables:
#   $count (number) - How many sites are on the list
sadim-shield-exceptions =
    .label = Sites where Shield is off
    .description =
        { $count ->
            [0] No sites yet
            [one] { $count } site
           *[other] { $count } sites
        }

sadim-shield-exceptions-window =
    .title = Sites where Shield is off
sadim-shield-exceptions-desc = Shield blocks nothing on these sites. Sites you paused for an hour are on the list until the hour ends.
