# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

## Address bar actions (SadimQuickActions.sys.mjs). Type ">" or press F2 to
## list them all. Each label is a button in the address bar's list. Each -cmd-
## message is a comma separated list of words and phrases that find the
## action; a word matches as the user types it, from its first letters.

sadim-quickactions-privacy = Open privacy settings
sadim-quickactions-cmd-privacy = privacy, privacy settings, tracking, cookies, permissions, security
sadim-quickactions-search-settings = Open search settings
sadim-quickactions-cmd-search-settings = search settings, search engine, default search
sadim-quickactions-languages = Open language settings
sadim-quickactions-cmd-languages = languages, language settings, arabic, english
sadim-quickactions-home = Open home and new tab settings
sadim-quickactions-cmd-home = home, homepage, new tab settings, start page
sadim-quickactions-dates = Open Hijri date settings
sadim-quickactions-cmd-dates = hijri, hijri dates, calendar, dates, umm al-qura
sadim-quickactions-tabs = Search open tabs
sadim-quickactions-cmd-tabs = tabs, search tabs, find tab, open tabs, switch tab
sadim-quickactions-duplicates = Close duplicate tabs
sadim-quickactions-cmd-duplicates = duplicates, duplicate tabs, close duplicates
sadim-quickactions-sidebar-tabs = Move tabs to the sidebar
sadim-quickactions-cmd-sidebar-tabs = vertical tabs, sidebar tabs, side tabs
sadim-quickactions-top-tabs = Move tabs above the address bar
sadim-quickactions-cmd-top-tabs = horizontal tabs, top tabs, vertical tabs
sadim-quickactions-focus-on = Turn on focus mode
sadim-quickactions-cmd-focus-on = focus, focus mode, hide tabs, hide toolbar, full page
sadim-quickactions-focus-off = Leave focus mode
sadim-quickactions-cmd-focus-off = focus, focus mode, show tabs, show toolbar, leave focus
sadim-quickactions-split = Open split view
sadim-quickactions-cmd-split = split, split view, side by side
sadim-quickactions-unsplit = End split view
sadim-quickactions-cmd-unsplit = unsplit, end split view, split view
sadim-quickactions-reader = Open or close reader view
sadim-quickactions-cmd-reader = reader, reader view, reading
# Read later (SadimReadLater.sys.mjs): the page's article, kept on this device
# and listed in the "Read later" folder of the Bookmarks menu.
sadim-quickactions-read-later = Save this page to read later
sadim-quickactions-cmd-read-later = read later, save for later, reading list, save page, offline, later
sadim-quickactions-read-later-remove = Remove this page from Read later
sadim-quickactions-cmd-read-later-remove = remove, read later, reading list, remove from reading list
sadim-quickactions-read-later-list = Open the Read later list
sadim-quickactions-cmd-read-later-list = read later, reading list, saved pages, offline pages, later
sadim-quickactions-translate-page = Translate this page
sadim-quickactions-cmd-translate-page = translate, translate page, translation
sadim-quickactions-tor = Open a new Tor window
sadim-quickactions-cmd-tor = tor, tor window, onion
sadim-quickactions-wasl-summarise = Summarise this page with Wasl
sadim-quickactions-cmd-wasl-summarise = summarise, summarize, summary, wasl
sadim-quickactions-wasl-translate-selection = Translate the selection with Wasl
sadim-quickactions-cmd-wasl-translate-selection = translate, translate selection, wasl
sadim-quickactions-wasl-explain = Explain the selection with Wasl
sadim-quickactions-cmd-wasl-explain = explain, explain selection, wasl
sadim-quickactions-wasl-ask = Ask Wasl about this page
sadim-quickactions-cmd-wasl-ask = ask, ask wasl, wasl

## What an action did, shown for a few seconds under the address bar
## (SadimQuickActions.sys.mjs, Firefox's confirmation hint).

# After "Save this page to read later".
sadim-confirmation-hint-read-later-saved = Saved to Read later
# Under the line above.
sadim-confirmation-hint-read-later-saved-where = Find it in the Bookmarks menu. The text opens offline too.
sadim-confirmation-hint-read-later-removed = Removed from Read later
sadim-confirmation-hint-read-later-private = Pages are not saved from a private window
# Reader view finds no article on the page (a home page, a search, an app).
sadim-confirmation-hint-read-later-none = This page has no article to save
sadim-confirmation-hint-read-later-too-long = This page is too long to save

## Headings over the groups in the address bar's list of actions
## (SadimActionsList.sys.mjs). Shown as the label of a group's first row.

sadim-actions-group-tabs =
    .label = Tabs
sadim-actions-group-page =
    .label = Page
sadim-actions-group-sadim =
    .label = Sadim
sadim-actions-group-settings =
    .label = Settings

## Settings, Languages: the Regional group (sadim-regional.mjs). Every
## regional feature in it is off by default.

sadim-regional-header =
    .label = Regional
# Variables:
#   $today (String): today's date in the Hijri calendar, for example "Rajab 1, 1448 AH".
sadim-regional-hijri =
    .label = Show dates in the Hijri calendar (Umm al-Qura)
    .description = Today is { $today }. History, downloads and page details use it; the reader view shows both calendars.

## Read later (SadimReadLater.sys.mjs): the item after "Save page as" in the
## page's context menu, and the name of the folder in the Bookmarks menu that
## lists the saved pages. The folder keeps the name it was made with.

sadim-read-later-context =
    .label = Save page to read later
    .accesskey = L
sadim-read-later-folder = Read later

## Reader view: the article's publication date (SadimDates.sys.mjs)

# Variables:
#   $date (String): the date in the Gregorian calendar, for example "December 10, 2026".
sadim-reader-published = Published { $date }
# Variables:
#   $date (String): the date in the Gregorian calendar, for example "December 10, 2026".
#   $hijri (String): the same date in the Hijri calendar, for example "Rajab 1, 1448 AH".
sadim-reader-published-hijri = Published { $date }, { $hijri }
