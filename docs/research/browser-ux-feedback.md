# What users say about browser chrome, and what Sadim follows

Date read: 2026-12-11. Research only: nothing here is shipped code. It re-finds, with working links, the evidence behind
a list of patterns to avoid that an earlier pass reached but whose links were lost. Each pattern has a short summary,
quotes from users or guideline pages, and the rule Sadim follows. The last two sections map every row of
`docs/design/IDENTITY.md` (I1 to I26) to this feedback and list the changes it implies.

Internal research names other products; public copy and Sadim's interface never do (`SAQR_AGENT_INSTRUCTIONS.md`
section 1.5). A quote is a user's words, typos kept, cut to under 30 words. A quote does not prove a pattern is common;
two to four independent voices per pattern is the bar used here.

## Method

About 54 network reads on 2026-12-11, each kept as raw JSON or HTML in the sandbox and searched offline.

| Kind of source | How it was read | Link given in this document |
| --- | --- | --- |
| Reddit comments | The pullpush.io archive API (reddit.com is blocked from the sandbox): `https://api.pullpush.io/reddit/search/comment/?q=<words>&subreddit=<sub>&size=40`, full comment text | The comment's reddit.com permalink from the archive record (not opened: blocked) |
| GitHub issues and comments | GitHub's GraphQL API (issue body and first six comments) and its search API | The issue or comment page on github.com |
| Bugzilla | Bugzilla REST: `/rest/bug?id=...`, `/rest/bug?short_desc=...` and `/rest/bug/<id>/comment` | `show_bug.cgi?id=<id>#c<n>` |
| Hacker News | The Algolia API, `https://hn.algolia.com/api/v1/search?query=...&tags=comment` | The item page on news.ycombinator.com |
| Vivaldi forum | Its NodeBB search API, `https://forum.vivaldi.net/api/search?term=...&in=posts` | The post page |
| Mozilla Connect | Its RSS feed of ideas, `https://connect.mozilla.org/rss/board?board.id=ideas` (the `/mozilla/rss/` path answered "Page not found") | The idea page |
| Guidelines | Fetched directly: Firefox's RTL guidelines, W3C's qa-html-dir, UBA basics and alreq; Apple's HIG "Right to left" through its JSON data file (`developer.apple.com/tutorials/data/design/human-interface-guidelines/right-to-left.json`) | The guideline page |

The Reddit archive queries run, all against `api.pullpush.io/reddit/search/comment/`: "reset after update",
"compact mode accidentally", "wasted space", "active tab hard to see", "laggy", "sidebar opens when", "pinned tabs",
"url bar too narrow" (no results), "unloaded tabs look" (r/zen_browser); "lost all my tabs", "learning curve", "see
the full url" (r/ArcBrowser); "resistFingerprinting dark mode" (r/LibreWolf); "settings page" (r/floorp); "sponsored
shortcuts", "weather wrong location", "wallpaper text hard to read" (no results), "weather widget", "new settings page
clicks" (r/firefox).

Not read, and not cited for any claim:

- Material Design's bidirectionality page (`m2.material.io/design/usability/bidirectionality.html`): the page draws
  its text with script, and both a plain fetch and the fetch tool returned only "Material Design". Firefox's RTL
  guidelines credit it as their source, so its rules reach this document through them.
- reddit.com, support.mozilla.org and issues.chromium.org: blocked from the sandbox.
- AMO ratings: not needed for these patterns.

**Search result only.** These were seen only as a title in an API search result list, not opened. They are marked
"(search result only)" where used: Zen #17012; Bugzilla 559956, 1883058, 1893053 and 2008235.

Eight Bugzilla searches with long word lists (`quicksearch`) returned nothing useful and were replaced by searches on
one summary word with a filter; they are counted in the 54 reads.

## A. Alternative browsers (Zen, Arc, Brave, Vivaldi, Floorp, LibreWolf)

### A1. Layouts and settings reset on update

An update puts back what the user had turned off or changed, often with no note. It recurs in Zen, Floorp and Vivaldi.

- "The weird thing was everything was reset after the update, which is usually never the case."
  ([u/ConflictTemporary759, Zen, 2024-12-10](https://www.reddit.com/r/zen_browser/comments/1hb6uxt/turn_off_floating_url_bar/m1ffjei/))
- "However after each update it's reset, I loose them all and have to restore..."
  ([u/todorosomotoh, Zen, 2025-02-09](https://www.reddit.com/r/zen_browser/comments/1il09jc/is_this_too_much_zen_3/mbt4xgb/))
- "my theme setting Editor > Colors > Coloring Mode > Unified got lost and was reset to Accent Color on Tab Bar."
  ([jpansy, Vivaldi forum, 2026-11-03](https://forum.vivaldi.net/post/928267))
- "Usually people are touchy about their settings and look of browser"
  ([u/Mediocre_Push7169, Floorp, 2025-10-26](https://www.reddit.com/r/Floorp/comments/1ogek5r/floorp_123x_is_here/nlgeoav/))

**Rule.** An update never changes a value the user set. A new default reaches new profiles; for an existing profile it
is offered once, in words, or not at all. `settings/prefs.js` holds defaults, which Firefox lets a user's own value
override, and Sadim keeps it that way.

### A2. A sidebar that opens or sticks when not asked

The words "stealing clicks" were not re-found. What was found is an auto-hide sidebar that opens by accident, sticks
open, or opens on an unrelated action, and users asking for a delay before hover opens it.

- "If you try to take a screenshot with Ctrl + Shift + S when compact mode is enabled, the sidebar will be accidentally
  expanded." ([Zen #917, 2024-08-26](https://github.com/zen-browser/desktop/issues/917))
- "the hover feature itself is super laggy or gets stuck every single time I use it."
  ([Brave #44847, comment, 2026-02-02](https://github.com/brave/brave-browser/issues/44847#issuecomment-3834912022))
- "the left panel opens up when exiting full screen mode."
  ([mrose13, Vivaldi forum, 2026-11-27](https://forum.vivaldi.net/post/931863))
- A user asks for "setting a duration for how long the hover has to be to also open the sidebar"
  ([u/Dramatic_College_273, Zen, 2026-08-07](https://www.reddit.com/r/zen_browser/comments/1vhdlrg/looking_for_feedback_for_the_latest_release/p2d2qe0/))

**Rule.** The sidebar stays where the user put it. Expand on hover is off by default; where offered, it waits before
opening and never covers the page's own controls while the pointer only passes by.

### A3. Low-contrast, greyer tabs

Tab text and the selected tab fade into the frame, and a release can lower contrast without saying so.

- "It makes the window appear to be inactive, and is difficult to see."
  ([Zen #13084, 2026-04-04](https://github.com/zen-browser/desktop/issues/13084))
- "After updating to 1.18 the tabs have noticeable less contrast when they're not active."
  ([Zen #12095, 2026-01-27](https://github.com/zen-browser/desktop/issues/12095))
- "The contrast between font color and background color on the tab bar is too low and make it too difficult to read."
  ([Zen #8187, 2025-05-09](https://github.com/zen-browser/desktop/issues/8187))

**Rule.** Tab titles at 4.5:1 or more on the frame; the selected tab's edge at 3:1 or more (rows I3, I24). A release
that changes a contrast says so in its notes.

### A4. Pinned or unloaded tabs that look like open ones

In Zen, a tab that is not loaded looks like one that is, and closing a pinned tab only resets it.

- "Loaded and Unloaded tabs look the same unless you have the Ghost Tabs mod."
  ([u/lordruzki3084, Zen, 2026-02-08](https://www.reddit.com/r/zen_browser/comments/1qzmpxu/any_way_to_use_folders_without_sites_in_them/o4c6qtg/))
- "After the update pinned tabs do not go to their original URLs anymore."
  ([u/FBI_psyop, Zen, 2026-01-28](https://www.reddit.com/r/zen_browser/comments/1qoprco/after_the_new_update_when_i_have_a_tab_open_lets/o27cy8l/))
- "I realized that Zen doesn't close the tabs."
  ([u/Fascinating_Destiny, Zen, 2025-04-16](https://www.reddit.com/r/zen_browser/comments/1jzem5k/is_there_any_way_to_switch_only_between_open_tabs/mneob0w/))

**Rule.** A tab that is not loaded looks different from a loaded one, and its title still reads at 4.5:1. Close means
close.

### A5. Space-wasting rounded chrome

Margins, borders and rounded corners around the page cost width and tabs, and users ask to trim them.

- "the one on Zen looks like so much wasted space (I know it's minimal) on an already purely aesthetic feature
  (rounded corners)."
  ([u/turkingforGPU, Zen, 2024-08-04](https://www.reddit.com/r/zen_browser/comments/1e5f8gf/please_please_do_tell_me_features_youd_want/lger7ed/))
- "It would be a nice feature to trim borders except for the left as everything else is unused wasted space."
  ([u/denniot, Zen, 2025-05-05](https://www.reddit.com/r/zen_browser/comments/1kf4wbw/how_do_i_remove_the_top_border/mqo96e4/))
- "With all that wasted space, you can barely have more tabs in a vertical tab bar than you could in a horizontal
  one." ([u/klu9, Zen, 2025-01-12](https://www.reddit.com/r/zen_browser/comments/1hyo2tq/is_there_a_way_to_reduce_the_vertical_spacing/m6qqd38/))
- Not everyone agrees: "it gives the illusion that there's less wasted space."
  ([u/Hatsunatsu, Zen, 2024-11-15](https://www.reddit.com/r/zen_browser/comments/1grddsu/question_about_this_design/lx8v424/))

**Rule.** Each pixel of frame has a job. Radii stay small (I4); any margin around the page is small and can be turned
off.

### A6. A short address field that shows only the host

No comment using the word "narrow" was re-found (the archive query "url bar too narrow" returned nothing). What was
found is the effect: a short field that shows the host and hides the rest, which users call a safety problem.

- "They decided that the aesthetics of having a smaller url displayed was more important than the safety of being able
  to see the full url at a glance."
  ([u/Kimantha_Allerdings, Arc, 2025-02-10](https://www.reddit.com/r/ArcBrowser/comments/1ilqnc7/how_to_show_full_site_url_in_the_address_bar_in/mbzl9q5/))
- "Not being able to see the full URL is also a huge problem for me"
  ([u/Code_Steal, Arc, 2024-12-04](https://www.reddit.com/r/ArcBrowser/comments/1flf4ob/show_full_url_on_windows/m0cxkkj/))
- "Is it possible to display full url in the url bar, instead of just the site?"
  ([u/maxcross2500, Zen, 2025-02-25](https://www.reddit.com/r/zen_browser/comments/1iwv70n/weekly_release_of_new_update_v18b_discussion/meo0v2c/))
- The other view: "Some like me don’t need a long address bar"
  ([u/ex_marxistJW, Zen, 2026-09-19](https://www.reddit.com/r/zen_browser/comments/1wjx8ph/zia_dia_inspired_theme_for_zen_alpha_release/par701n/))

**Rule.** The address field keeps Firefox's width between the two springs and shows the host and the path, the full
address on focus (`docs/DESIGN.md`, Address bar).

### A7. Settings buried, or split over two pages

Floorp moved its own options to "Floorp Hub", apart from Firefox's settings; users cannot find them and the team
apologised. Zen keeps some behaviour in `about:config` only.

- "It's in "Floorp Hub" and not the normal settings page."
  ([u/Magnus_Vesper, Floorp, 2026-09-29](https://www.reddit.com/r/Floorp/comments/1wsulbu/what_mouse_gesture_settings_match_vivaldi/pcovf8b/))
- "It's really buried in the settings. One small short line blending in with the rest"
  ([u/Bare-Minimum-0001, Floorp, 2026-06-04](https://www.reddit.com/r/Floorp/comments/1twjolt/what_happened_to_floorp_its_a_mess_right_now/opt1v9f/))
- "I tried searching "sidebar" in the settings, and it didn't show up."
  ([u/Mediocre_Push7169, Floorp, 2025-10-26](https://www.reddit.com/r/Floorp/comments/1ogek5r/floorp_123x_is_here/nlgeoav/))
- The Floorp team: "The idea behind Floorp Hub was to clearly separate Firefox's built-in settings from
  Floorp-specific ones."
  ([u/CutterKnife_, Floorp, 2025-11-03](https://www.reddit.com/r/Floorp/comments/1om9js8/is_the_floorp_hub_concept_still_too_confusing_and/nmulps5/))
- "Strange that it's not documented or not exposed as a setting."
  ([u/todorosomotoh, Zen, 2025-01-19](https://www.reddit.com/r/zen_browser/comments/1i4d4ba/having_issues_with_websites_being_transparent/m7yq4d3/))

**Rule.** One Settings page. Sadim's sections sit inside Firefox's Settings, and every Sadim switch is found by its
search box (`docs/DESIGN.md`, Settings).

### A8. Features removed without warning

A feature people chose the browser for goes away in an update, or a look changes with nothing in the notes.

- ""Expand on hover" for the vertical tabs, it used to be a native feature, got removed because "too hard to
  maintain" apparently."
  ([u/V0LDY, Zen, 2025-11-05](https://www.reddit.com/r/zen_browser/comments/1onnysd/every_update/nnaecb7/))
- The Floorp team: "vertical tabs were recently implemented by Firefox itself, so Floorp's own version was removed."
  ([u/CutterKnife_, Floorp, 2025-11-03](https://www.reddit.com/r/Floorp/comments/1om9js8/is_the_floorp_hub_concept_still_too_confusing_and/nmulps5/))
- "I didn't see it being mentioned in the release notes and it is very noticeable to me."
  ([Zen #12095, 2026-01-27](https://github.com/zen-browser/desktop/issues/12095))

**Rule.** A removal is named in the release notes, with what replaces it. When Sadim drops its own version of
something Firefox now has, a user's setting carries over to Firefox's.

### A9. Frame lag

Users feel input delay and choppy scrolling in a restyled Gecko browser, and some tie it to transparency effects.

- "it still has a noticeable input delay. FF is much smoother."
  ([u/technobrendo, Zen, 2026-04-22](https://www.reddit.com/r/zen_browser/comments/1oz357p/im_a_new_user_why_is_this_browser_so_slow_i_know/ohpckq8/))
- "You can see here how it's laggy on a basic HTML page. With the GPU spiking up."
  ([u/elfennani, Zen, 2026-09-14](https://www.reddit.com/r/zen_browser/comments/1wg6yoi/mac1221b_is_zen_browser_supposed_to_be_this_slow/p9rz2m2/))
- "isn’t mica super laggy?"
  ([u/Such-Knowledge3668, Zen, 2026-02-23](https://www.reddit.com/r/zen_browser/comments/1rbxx2x/how_do_i_make_my_zen_more_transparent_and_how_do/o6vxqvy/))
- "Not just mouse clicks, page loads is slower too."
  ([u/coderontheroad, Arc, 2024-07-09](https://www.reddit.com/r/ArcBrowser/comments/1dysnbz/latest_arc_macos_is_slow_to_respond/lcbi33u/))

**Rule.** No chrome effect may cost frames against stock ESR on the same machine (`tests/bench/`, 5% budget). Blur and
transparency are measured before they ship.

### A10. Overriding dark mode

LibreWolf's fingerprinting protection makes every page see a light scheme, and users who want dark pages must turn
the protection off. Zen's transparency setting showed through pages and came back after updates.

- "I do not care about the privacy so much to forego dark mode."
  ([u/ZubZubZubZub, LibreWolf, 2025-12-28](https://www.reddit.com/r/LibreWolf/comments/1pxo31o/preferscolorscheme_not_working_even_with/nwexohy/))
- "I would love if you could set `layout.css.prefers-color-scheme.content-override` without turning off
  resistFingerPrinting."
  ([u/paroxsitic, LibreWolf, 2024-03-25](https://www.reddit.com/r/LibreWolf/comments/1auxilr/librewolf_maintainersdevs_tell_me_how_to_manage/kwi5ofl/))
- "not even giving the option for less strict protections to be obnoxious"
  ([u/Temporal_P, LibreWolf, 2025-03-01](https://www.reddit.com/r/LibreWolf/comments/1j11u3d/question_regarding_dark_mode_and_rfp/mfi8ypv/))
- On the about:config fix for Zen's transparent pages: "It will reset after each update though."
  ([u/todorosomotoh, Zen, 2025-01-19](https://www.reddit.com/r/zen_browser/comments/1i4d4ba/having_issues_with_websites_being_transparent/m7yq4d3/))

**Rule.** Sadim follows the system's light or dark and passes it to pages. It never repaints a page's own colours. A
protection that changes what pages see says so beside its switch.

### A11. Tabs lost without a word

Arc closed tabs by a default the user did not know about, and updates and sync wiped tabs.

- "The update cleared all my non-pinned tabs" and "there is no way for me to restore them"
  ([u/defmc, Arc, 2023-06-01](https://www.reddit.com/r/ArcBrowser/comments/13xrdcp/arc_update_01061_39259/jmjpt7u/))
- "the default settings closed a lot of tabs on a few spaces I had already created"
  ([u/MajorAd4596, Arc, 2024-05-06](https://www.reddit.com/r/ArcBrowser/comments/1cliqj3/auto_archive_should_have_a_never_option/l2tvxmh/))
- On Zen: "last few updates made browser unusable for a while and also I lost all my tabs"
  ([u/Skolodac, 2025-03-04](https://www.reddit.com/r/ArcBrowser/comments/1j3itgg/is_starting_to_use_arc_silly_now/mg0wqlm/))
- "I lost all my tabs two times so I decided to disable sync feature"
  ([u/Cautious_Trash9655, Arc, 2025-11-28](https://www.reddit.com/r/ArcBrowser/comments/1p90jjn/incredibly_frustrated_with_arc_sync/nr9l5v8/))

**Rule.** Sadim never closes a tab the user did not close. Firefox's session restore stays as it is; unloading a tab
is not closing it.

### A12. A learning curve before the payoff

Arc's own users say its new ideas were the reason most people left.

- "It’s because the product had a big learning curve, and because most people didn’t use all of its features."
  ([u/PanagiotouAndrew, Arc, 2025-07-02](https://www.reddit.com/r/ArcBrowser/comments/1lpybhf/arc_had_millions_of_users_why_they_left_it_behind/n0yjrmd/))
- "I am close to booting Arc due to the extreme learning curve"
  ([u/IrishBlarney23, Arc, 2024-10-16](https://www.reddit.com/r/ArcBrowser/comments/1cozm3g/is_there_a_way_to_get_the_top_bar_tabs_in_arc/lsa12rc/))
- "the lack of traditional bookmarks is the biggest learning curve for any new user."
  ([u/OMG_NoReally, Arc, 2024-10-12](https://www.reddit.com/r/ArcBrowser/comments/1g1iy17/favorites_must_be_too_mainstream_for_arc/lriy99v/))
- "I tried sharing arc with friends and family and it was too hard for them"
  ([u/007knight, Arc, 2024-10-28](https://www.reddit.com/r/ArcBrowser/comments/1gds5fs/josh_on_arc_20_and_abandoning_arc_browser/lu4jsd5/))

**Rule.** The default works like the browser the user left: tabs above the address bar, bookmarks, one Settings.
Each new idea is one switch away (`docs/DESIGN.md`, Frame).

## B. Firefox redesigns (Proton, new tab, address bar, Settings)

### B1. Cutting density

Proton made the frame taller and hid compact density; the complaint came back in 2026 for menus.

- "the "normal" design of the Proton UI is significantly less compact than pre-Proton"
  ([Bugzilla 1698171, comment 0, 2021-03-12](https://bugzilla.mozilla.org/show_bug.cgi?id=1698171#c0))
- "the Proton tabs look even taller than the current Normal size."
  ([wlesieutre, Hacker News, 2021-03-15](https://news.ycombinator.com/item?id=26469131))
- "the increase of padding simply made the experiences of people using displays with "less than optimal" resolutions
  worse." ([ahtaarra, Hacker News, 2021-07-31](https://news.ycombinator.com/item?id=28020648))
- "All other menu popups have also become larger which is not what users might expect by using the compact mode"
  ([Bugzilla 2070345, comment 0, 2026-09-08](https://bugzilla.mozilla.org/show_bug.cgi?id=2070345#c0))

**Rule.** Sadim does not grow the frame. Tabs are 32 px at normal density (I5), and compact density stays one click
away in Customize.

### B2. A forced redesign with no way back

Some users stopped updating or changed browser after Proton; Zen users ask to roll back a look.

- "the recent UI updates in v89 is the first instance of me refusing to update Firefox."
  ([chiefofgxbxl, Hacker News, 2021-07-31](https://news.ycombinator.com/item?id=28018670))
- "I switched to Waterfox a few months ago after infamous Proton redesign."
  ([Croftengea, Hacker News, 2022-01-11](https://news.ycombinator.com/item?id=29892133))
- "I think what bothers me most is the "forced in" strategy, rather than opt-in."
  ([u/ameraden, r/firefox, 2026-10-06](https://www.reddit.com/r/firefox/comments/1wz7tjo/constructive_feedback_just_allow_people_to/pebdejt/))
- "If only there was a way to revert this."
  ([u/_Streak_, Zen, 2025-06-14](https://www.reddit.com/r/zen_browser/comments/1lb4jnb/how_thicc_do_you_want_the_compact_vertical_tabs/mxpt57k/))

**Rule.** After the first release, a visible change to the chrome ships with a way back for at least one release, and
the notes say where it is. Security updates never wait on a look.

### B3. Removing menu icons as scan cues

Proton took the icons out of the main menu. Users split: some lost their scan cues, others liked the text-only menu.

- "Removing icons in the main menu was celebrated as "de-cluttering", when in reality icons improve ease of use."
  ([chiefofgxbxl, Hacker News, 2021-07-31](https://news.ycombinator.com/item?id=28018670))
- "Why would the main menu be bigger despite having fewer items? And where are the icons?"
  ([ahtaarra, Hacker News, 2021-07-31](https://news.ycombinator.com/item?id=28020648))
- The other view: "THe menus are easy to scan. I don't have to learn a bunch of icon-function associations"
  ([SubiculumCode, Hacker News, 2022-01-11](https://news.ycombinator.com/item?id=29892863))

**Rule.** The main menu keeps a Saqr Icons icon beside each item and the words stay the label (I7). An icon is a scan
cue, never the label alone.

### B4. Ads and history mixed into the user's shortcut slots

Users find sponsored tiles and recent sites among the shortcuts they chose.

- "For the longest time there were three, at the beginning of the list of shortcuts on the new tab page."
  ([u/irrelevantusername24, r/firefox, 2026-03-23](https://www.reddit.com/r/firefox/comments/1s134s3/rant_sponsored_links_are_too_obtrusive/obxzry8/))
- "I don't want to see what I searched in shortcuts"
  ([u/Super_Occasion3178, r/firefox, 2026-02-02](https://www.reddit.com/r/firefox/comments/1qttl61/is_there_a_way_to_prevent_this_from_happening/o35b0ih/))
- On Android: the homepage "automatically populates the "Shortcuts" section with websites from browsing history even
  when the "Recently visited" toggle is turned off"
  ([Mozilla Connect idea 149747, 2026-11-29](https://connect.mozilla.org/t5/ideas/allow-users-to-show-only-pinned-shortcuts-on-the-firefox-for/idi-p/149747))

**Rule.** The user's own shortcuts come first. At most one sponsored shortcut, after them, labelled "Sponsored" /
«إعلان» on its own line (`docs/DESIGN.md`, New tab).

### B5. Off switches that do not stay off

A switch turned off comes back, or a new widget arrives on and needs its own off switch. One claim of a silent
re-enable was disputed in the same thread; both are quoted.

- "The Amazon shortcut will appear again."
  ([Bugzilla 1837877, comment 0, 2023-06-11](https://bugzilla.mozilla.org/show_bug.cgi?id=1837877#c0))
- "they silently enabled 'sponsored shortcuts'"
  ([u/dattattor, r/firefox, 2026-07-06](https://www.reddit.com/r/firefox/comments/1uol7ql/firefox_now_autosuggesting_crypto_scams_never/ovucngt/));
  answered the same day: "they didn't silently enable it, either you did or you never turned it off in the past
  decade." ([u/Carighan](https://www.reddit.com/r/firefox/comments/1uol7ql/firefox_now_autosuggesting_crypto_scams_never/ow2aq9r/))
- "Could you mention where to turn it off forever for any widget you come up with?"
  ([u/Thomas_Schmall, r/firefox, 2026-07-28](https://www.reddit.com/r/firefox/comments/1u0c5cj/new_widgets_on_the_firefox_homepagenew_tab/p09sfck/))
- On Floorp: "I had to manually remove it again; it reappeared already"
  ([u/AntiArchonSniper, 2025-10-26](https://www.reddit.com/r/Floorp/comments/1ogek5r/floorp_123x_is_here/nlg4jvu/))

**Rule.** A switch the user turned off stays off across updates. A block added by an update arrives off.

### B6. Text on photos without a scrim

Firefox's new tab wallpapers, the picture of the day among them, leave text unreadable on light or dark pictures.

- "making the contrast terrible and the text unreadable."
  ([Bugzilla 1950121, comment 0, 2025-02-24](https://bugzilla.mozilla.org/show_bug.cgi?id=1950121#c0))
- "all text strings on the New Tab page become unreadable."
  ([Bugzilla 1973846, comment 0, 2025-06-24](https://bugzilla.mozilla.org/show_bug.cgi?id=1973846#c0))
- "HNT elements are barely visible with the picture of the day set as wallpaper", and the reply: "this doesn't need to
  be a must-fix for release."
  ([Bugzilla 2054890, comments 0 and 1, 2026-07-14](https://bugzilla.mozilla.org/show_bug.cgi?id=2054890#c0))

**Rule.** No text on a picture without its own surface: the shade behind the mark and greeting, the card tint behind
everything else, contrast measured on a white picture and on the day's photo (I22, I26).

### B7. Weather placed by IP

The weather card guesses the place from the connection, and users see the wrong town or country.

- "the remote weather service is likely using a GeoIP database and guessing your location based on your public IP
  address."
  ([u/sweharris, r/firefox, 2026-05-20](https://www.reddit.com/r/firefox/comments/1ti5kn7/firefox_just_added_a_sponsored_weather_app_to_my/oms3gh2/))
- Same comment: ""mylocation.org" still shows the wrong town if I'm on mobile data"
- "my weather widget they added still shows the wrong country."
  ([u/Halsien, r/firefox, 2026-06-27](https://www.reddit.com/r/firefox/comments/1ugwgza/the_fifa_widget_is_still_missing_did_all_the/ou44bt8/))
- "No I don't want to use your weather app."
  ([u/Potential-Animal9319, r/firefox, 2026-06-19](https://www.reddit.com/r/firefox/comments/1u8ul9e/firefox_has_an_ambitious_new_roadmap_the_browser/osjjofp/))

**Rule.** Sadim's weather card is on by default and its place comes from the connection through Nour's
`/api/v1/here` (`docs/DESIGN.md`, Home page blocks). The card names the place and offers "Change"; a picked city
wins. The feedback says to also say where the place came from (Changes implied).

### B8. The address bar overriding typing

One direct report was re-found: the address bar moved the caret while the user typed. The earlier pass's autofill
complaints were not re-found.

- "The browser moved the cursor during typing to the end of the url bar"
  ([Bugzilla 2044596, comment 0, 2026-06-03](https://bugzilla.mozilla.org/show_bug.cgi?id=2044596#c0))
- A related idea about pages: "when a page shifts position ... just before I click, the click lands on something
  other than what I intended."
  ([Mozilla Connect idea 149685, 2026-11-29](https://connect.mozilla.org/t5/ideas/short-click-block-period-for-links-after-page-layout-changes-or/idi-p/149685))

**Rule.** While the user types, nothing changes the address field's text or caret. Typing wins over any page load.

### B9. Extra keyboard stops

On Firefox's new tab, focus stops on a dialog's container, controls are reached out of visual order, and menu
buttons hide until hovered. These are bug summaries, written by the reporters.

- "Personalize new tab dialog container is included in the keyboard focus order"
  ([Bugzilla 1922668, 2024-10-03](https://bugzilla.mozilla.org/show_bug.cgi?id=1922668#c0))
- "Settings button is the first in the focus order when it is visually placed after the Weather widget"
  ([Bugzilla 1922398, 2024-10-02](https://bugzilla.mozilla.org/show_bug.cgi?id=1922398#c0))
- "Open menu buttons on the about:newtab are not visible and only appear on hover or focus"
  ([Bugzilla 1893509, 2024-04-25](https://bugzilla.mozilla.org/show_bug.cgi?id=1893509#c0))

**Rule.** One stop per control, in reading order, right to left in Arabic. No container takes focus.

### B10. Hiding parts of the address

Users treat a cut address as a safety issue. No Firefox complaint about trimmed addresses was re-found in this pass;
the voices are Arc users and a Brave security engineer.

- "you shouldn't be on a webpage without seeing the full url, and Arc follows the modern trend of truncating the url"
  ([u/Kimantha_Allerdings, Arc, 2024-03-10](https://www.reddit.com/r/ArcBrowser/comments/1bb5gnp/fr_disable_status_bar_overlay_status_bar_pill/ku7745d/))
- "domain displays that are truncated from the left in LTR languages need to be truncated from the right in RTL
  languages."
  ([Brave #43415, comment, 2025-01-27](https://github.com/brave/brave-browser/issues/43415#issuecomment-2616139145))

**Rule.** The host is in full ink and never cut. The rest of the address is muted but readable. Today Firefox dims the
path to 3.41:1 in light (IDENTITY section 9), under 4.5:1 (Changes implied).

### B11. Settings that take more clicks

A redesign moves a frequent choice behind a page or a list.

- "Trying to get details about a TLS certificate, something only power users do and even then is done very rarely, is
  now a full page ordeal" ([jeroenhd, Hacker News, 2022-03-27](https://news.ycombinator.com/item?id=30821739))
- "A permanent grid of all icons (as before) is much more efficient to pick the one you want, instead of having to
  click to open the list first."
  ([u/Wronschien, r/firefox, 2026-04-28](https://www.reddit.com/r/firefox/comments/1sxf40q/why_did_they_change_the_search_bar_it_was_perfect/oitq0pb/))
- "Why do i have to go in the settings every time to set if i want it enabled/disabled on some websites?"
  ([Mozilla Connect idea 149725, 2026-11-29](https://connect.mozilla.org/t5/ideas/vpn-auto-connection-and-restore-what-you-removed/idi-p/149725))

**Rule.** A choice made often sits one click from where it is used. Settings holds the rest.

### B12. States shown by colour alone

Firefox's own toggles and new tab links were filed as telling states apart by colour.

- "[a11y] moz-toggle states have low non-text contrast" (bug summary), with "a grey (#8F8F9D) element" on "a
  background that is light grey (#EDEDED)"
  ([Bugzilla 2031429, comment 0, 2026-04-13](https://bugzilla.mozilla.org/show_bug.cgi?id=2031429#c0))
- "The color tokens for non-pressed toggle switches need to be changed."
  ([Bugzilla 2009086, comment 0, 2026-01-08](https://bugzilla.mozilla.org/show_bug.cgi?id=2009086#c0))
- "Links on new tab page rely on use of color only" (bug summary;
  [Bugzilla 1828433, 2023-04-17](https://bugzilla.mozilla.org/show_bug.cgi?id=1828433#c0))
- Also filed: "moz-toggle should only show active state on hover" (Bugzilla 1883058, search result only).

**Rule.** A state shows by shape, position or a line as well as colour, and each mark is 3:1 against what is beside
it (I21; Firefox's `moz-toggle` moves its knob).

## C. Arabic and right to left

### C1. Mirroring reload, clocks or media controls

Guidelines agree that controls for media and things that work the same everywhere do not mirror. Firefox's own CSS
still mirrors reload (IDENTITY section 2).

- Firefox, "What NOT to mirror": "Icons/animations that are direction neutral" and "Video/audio player controls"
  ([Firefox RTL Guidelines](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html))
- "clocks work the same everywhere, so a traditional clock interface icon needs to look the same regardless of
  language direction."
  ([Apple HIG, Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left))
- On the Go arrow beside reload: "I lean towards following the precedent of video/audio playback controls and leaving
  it unflipped." ([Bugzilla 610682, comment 15, 2010-12-18](https://bugzilla.mozilla.org/show_bug.cgi?id=610682#c15))
  The bug itself is about where reload sits in the address bar, and was fixed.

**Rule.** Reload, the menu button, clocks and media controls are not mirrored; back, forward and other icons that
point are (I8; `.agents/memory/saqr-icons.md`).

### C2. Addresses not shown left to right

- Among what "should be displayed like they would be in LTR locales": "Full URLs"
  ([Firefox RTL Guidelines](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html))
- "The location bar itself is not reversed in RTL builds, because URLs are always left-to-right (even with IDN)."
  ([Bugzilla 610682, comment 0, 2010-11-09](https://bugzilla.mozilla.org/show_bug.cgi?id=610682#c0))
- The truncation side changes with the UI direction
  ([Brave #43415, comment, 2025-01-27](https://github.com/brave/brave-browser/issues/43415#issuecomment-2616139145)),
  quoted in B10.

**Rule.** The address is always left to right and isolated, aligned with the interface; whatever is cut, the host
stays (`docs/DESIGN.md`, Address bar).

### C3. A tab title's direction taken from the interface

No user complaint was re-found in this pass; the guidance is clear.

- "Set the dir attribute to auto on forms and inserted text in order to automatically detect the direction of content
  supplied at run-time." ([W3C, Structural markup and right-to-left text in HTML](https://www.w3.org/International/questions/qa-html-dir))
- "Test them with text in the opposite direction to the UI as well"
  ([Firefox RTL Guidelines](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html))
- "Numbers following RTL text in a LTR context need to be isolated"
  ([W3C, Unicode Bidirectional Algorithm basics](https://www.w3.org/International/articles/inline-bidi-markup/uba-basics))

**Rule.** Tab titles, history, bookmarks and the address list take their direction from their own text. Every
screen is checked with English titles in the Arabic interface and Arabic titles in the English one.

### C4. Forcing one digit system or calendar

Arabic speakers use both digit systems by region, and some prefer Western digits for legibility. Mozilla's own RTL
guideline says the opposite of Sadim's default, which is worth knowing.

- "Hindi Numerals tend to look smaller and clumsier than Arabic Numerals in some fonts."
  ([Bugzilla 181711, comment 4, 2002-11-26](https://bugzilla.mozilla.org/show_bug.cgi?id=181711#c4); the bug asked for
  "A pref to not convert Arabic Numerals to Hindi" and was fixed)
- W3C alreq lists European digits for "Western Arabic-speaking countries; e.g. Algeria or Morocco" and Arabic-Indic
  digits for "Eastern Arabic-speaking countries; e.g. Egypt, Saudi Arabia, Iraq"
  ([W3C, Arabic and Persian Layout Requirements](https://www.w3.org/TR/alreq/))
- Mozilla: "all the other RTL locales we support should use ١ ٢ ٣ as digits. So if you see 1 2 3 on any such locale,
  that likely indicates a bug." ([Firefox RTL Guidelines](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html))
- With a Persian locale, numbers formatted as "NaN"; a later comment: "users about to download an addon or other file
  can't tell the file size."
  ([Bugzilla 1201232, comments 0 and 4, 2015](https://bugzilla.mozilla.org/show_bug.cgi?id=1201232#c4))
- Calendar: "Dates should follow system settings and show Gregorian by default, with an option to switch to Hijri if
  desired." ([NVDA #19681, 2026-02-24](https://github.com/nvaccess/nvda/issues/19681))
- Apple: "never flip the numerals themselves."
  ([Apple HIG, Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left))

**Rule.** Western digits and the Gregorian calendar by default in both languages; Arabic-Indic digits and the Hijri
date are switches, off by default in every region (`docs/DESIGN.md`, Home page blocks). Mozilla's guideline is noted,
not followed.

### C5. Shortcuts matched by character

With an Arabic keyboard layout, a shortcut can miss or hit the wrong command.

- "Shortcut keys do not work without modifiers if non-Latain keyboard layout is active" (bug summary), and "Hebrew and
  Arabic keyboards have the same problem"
  ([Bugzilla 177508, comment 2, 2002-10-30](https://bugzilla.mozilla.org/show_bug.cgi?id=177508#c2))
- "set language to Arabic", "try to select the full text over web page using Ctrl+A", and "Firefox quit without
  notice" ([Bugzilla 1025847, comment 0, 2014-06-16](https://bugzilla.mozilla.org/show_bug.cgi?id=1025847#c0))

**Rule.** Every shortcut Sadim adds is tested with the Arabic layout active, and none can quit or close without the
key the user meant.

### C6. Assuming everyone wants full mirroring

Brave mirrored its vertical tabs and sidebar in RTL against the user's own choice of side, and other parts broke.

- "Vertical tab alignment should use user's preference in RTL mode."
  ([Brave #53099, 2026-02-24](https://github.com/brave/brave-browser/issues/53099); fixed and verified 2026-04-24)
- "Most notable is with vertical tabs, where when it’s collapsed, it opens to the right"
  ([Brave #43415, 2025-01-22](https://github.com/brave/brave-browser/issues/43415))
- "clicking on tabs can cause the tab to jump up from it's position in the tab strip to the top"
  ([Brave #46419, 2025-05-28](https://github.com/brave/brave-browser/issues/46419))
- "When dragging in split view, to adjust sizes, it is reversed"
  ([Brave #44847, comment, 2025-05-13](https://github.com/brave/brave-browser/issues/44847#issuecomment-2876310351))
- "the Brave team decided to nerf vertical tabs for RTL users"
  ([Brave #54413, 2026-04-11](https://github.com/brave/brave-browser/issues/54413))

**Rule.** Logical start and end are defaults, not orders. A side the user picks by name ("left", «يسار») is that
side in both languages. Drag and resize follow the pointer, not the reading direction.

### C7. Arabic set too small or in a poor face

- "the font is Dejavu sans, it is horrible in Arabic"
  ([Zen #8241, 2025-05-11](https://github.com/zen-browser/desktop/issues/8241)), and later: "every other browser I
  tried has better Arabic font than Zen"
  ([comment, 2026-04-23](https://github.com/zen-browser/desktop/issues/8241#issuecomment-4301859406))
- "It's a tiny font. It's not clear nor beautiful." (Segoe UI's Arabic)
  ([MicrosoftDocs/typography-issues #160, 2018-12-23](https://github.com/MicrosoftDocs/typography-issues/issues/160));
  Microsoft replied "Arabic in Segoe UI is designed for UI purposes."
  ([comment, 2019-05-30](https://github.com/MicrosoftDocs/typography-issues/issues/160#issuecomment-497173615))

**Rule.** Sadim bundles IBM Plex Sans Arabic and sets it so its letter body matches Sora's x-height (I9).

### C8. Inconsistent Arabic terms

The complaints re-found are about how Mozilla writes "Firefox" in Arabic. No complaint about «لسان» (tab) was found:
a Bugzilla summary search for «لسان» in every product returned no bug, and the 193 bugs of "Mozilla Localizations:
ar / Arabic" contain none. Sadim's change to «تبويب» rests on its own word rule, not on user complaints.

- "I suggest that the name must be simple unified and changed completely to فايرفوكس."
  ([Bugzilla 1684357, comment 3, 2020-12-28](https://bugzilla.mozilla.org/show_bug.cgi?id=1684357#c3))
- The same request in 2010: "should use the long vowel (فايرفوكس)" (Bugzilla 559956, search result only)

**Rule.** One Arabic word per concept, from `docs/DESIGN.md`, Words; brand names written one way.

## What users praise

- Arc's small windows for outside links: random links "don't clutter my tabs"
  ([u/Maysign, 2024-10-05](https://www.reddit.com/r/ArcBrowser/comments/1fwtsyj/ive_been_using_arc_browser_for_about_a_year_but_i/lqhp4ov/)).
- "The best part of arc for me is the sidebar with the command palette."
  ([u/calamarijones, 2025-09-06](https://www.reddit.com/r/ArcBrowser/comments/1n85wtr/the_best_thing_about_arc_is_tabs_on_the_sidebar/ncqm9bi/))
- "I now cant use another browser that doesnt have a decent Auto Picture in Picture feature and tabs on the left."
  ([u/Danmancity, 2024-12-12](https://www.reddit.com/r/ArcBrowser/comments/1hcxeft/just_downloaded_arcwhat_do_i_do_with_it/m1roz1z/))
- Zen: "Workspace and side panel is brilliant but it's hella bloated."
  ([u/Lazy-Syllabub-4608, 2026-09-24](https://www.reddit.com/r/zen_browser/comments/1wn75gp/zen_anytime_make_memory_go_crazy/pbs1i8b/))
- Zen's frame that takes the site's colour: "I love how sleek it looks and the way it matches to the website"
  ([u/Hatsunatsu, 2024-11-15](https://www.reddit.com/r/zen_browser/comments/1grddsu/question_about_this_design/lx8v424/))
- Proton's text menus (B3): "THe menus are easy to scan."
  ([SubiculumCode, 2022-01-11](https://news.ycombinator.com/item?id=29892863))
- Firefox's ad switches: "One thing that just blew my mind was the option to opt out of sponsored stories and
  shortcuts." ([u/LOACHES_ARE_METAL, 2026-03-14](https://www.reddit.com/r/firefox/comments/1rhonmb/the_best_browser/oacyehw/))

What the praise has in common: fewer open tabs to manage, vertical tabs as a choice, one place to type, and controls
the user can turn off.

## IDENTITY rows against this feedback

I26 is the row being added beside this document: the new tab search box's unfocused edge,
`light-dark(#7d848e, #747986)`, 3.77:1 on white and 4.04:1 on `#18191c` (was about 1.24:1).

| Row | What it does | Feedback that supports or warns | Change implied |
| --- | --- | --- | --- |
| I1 | Toolbar takes the frame tone | Supports: tone tells chrome from page (A3). Warns: a new look with no way back (B2) | After the first release, ship identity changes with a way back for one release (list item 1) |
| I2 | Page inset 6 px, radius 8, 1 px line | Warns: Zen users call margins and rounded corners wasted space (A5). At 1440 by 900 the inset costs 12 px of width (0.8%) and 6 px of height | Drop the inset in compact density and full screen (item 2) |
| I3 | Selected tab: raised fill and 1 px line | Supports: Zen's low-contrast tabs (A3). Warns: unloaded tabs that look loaded (A4) | Give unloaded tabs their own look at 4.5:1 text (item 3) |
| I4 | Radii 6 and 8 px | Supports: small radii answer A5 | None |
| I5 | Tabs 32 px at normal density | Supports: Proton density complaints (B1). Warns: compact density was hidden by Proton, and Sadim does not set `browser.compactmode.show` | Show compact density in Customize (item 4) |
| I6 | Address bar: 1 px line, 6 px radius | Supports: A3, B12 (an edge, not a fill) | None |
| I7 | Saqr Icons on every main menu item | Supports: B3 (icons as scan cues); one HN voice prefers text menus. Conflicts with `docs/DESIGN.md` "Not allowed", which bans "An icon on every line or every menu item" | Reconcile `docs/DESIGN.md` with I7 (item 5) |
| I8 | Reload and menu button not mirrored | Supports: C1 (Firefox's "direction neutral" and media rules, Apple's clocks, Bugzilla 610682) | None |
| I9 | Sora and IBM Plex Sans Arabic, Arabic at 130% | Supports: C7 (Zen #8241, Segoe UI Arabic "a tiny font") | None |
| I10 | Focus: a 1 px line | Warns: `docs/DESIGN.md` checklist item 2 asks "a visible 2 px focus ring"; Firefox filed new tab controls with "subtle focus indication" (Bugzilla 1893053, search result only) | Owner decides 1 px or 2 px for keyboard focus (item 6) |
| I11 | Sadim's menus, rows inset 4 px | Neutral. Warns that menus must not grow in compact density (Bugzilla 2070345, B1) | None |
| I12 | Extensions button only when needed | Neutral; a hidden control is close to A7 and A8, but the item stays in the main menu | None |
| I13 | Saqr Icons on every frame icon | Neutral; no feedback found | None |
| I14 | Plain one-colour mark on the new tab | Neutral; no feedback found | None |
| I15 | Settings take Sadim's tokens | Neutral; Sadim keeps one Settings page (A7) | None |
| I16 | Colours from Sadim's mark | Neutral; no feedback found | None |
| I17 | Distinct sidebar icons for the chatbot and the Wasl panel | Supports: Zen's muted and unmuted indicators "difficult to distinguish" in the sidebar (Zen #17012, search result only) | None |
| I18 | Address list rows inset 4 px | Neutral | None |
| I19 | Arabic "press Tab" hint | Supports: C8 (one way to write a term) | None |
| I20 | Plain mark inside the app | Neutral | None |
| I21 | Settings section: fill and 1 px line | Supports: B12 (a state not shown by colour alone) | None |
| I22 | Picture without veil; shade behind mark and greeting, tint behind the rest; blur on the two cards | Supports: B6 (Firefox wallpaper bugs 1950121, 1973846, 2054890). Warns: blur and transparency tied to lag (A9); weather placed by connection (B7) | Measure the blur's frame cost (item 7); say where the weather's place comes from (item 8) |
| I23 | No "AI controls" pane | Supports: "forced in" features (B2, u/ameraden); off switches stay off (B5) | None |
| I24 | Selected tab's line 3:1 or more | Supports: A3 | None |
| I25 | Address field line; placeholder at full opacity | Supports: A3, B12. Warns: the path is still dimmed by Firefox to 3.41:1 light (IDENTITY section 9), against B10 | Raise the path to 4.5:1 (item 9) |
| I26 | New tab search box edge 3.77:1 light, 4.04:1 dark | Supports: B6 and Firefox's wallpaper contrast bugs, among them "Insufficient contrast" with wallpapers (Bugzilla 2008235, search result only) | None |

## Changes implied

1. **I1 (all rows).** After the first release, a visible change to the chrome ships with its earlier look behind a
   pref for one release, named in the release notes (B2). Today a user theme or high contrast is the one way back.
2. **I2.** In compact density and in full screen, the page has no inset and no radius (A5). Normal density keeps
   6 px.
3. **I3.** Unloaded tabs get a look of their own that keeps the title at 4.5:1 (A4). Firefox's
   `browser.tabs.fadeOutUnloadedTabs` is the candidate; check it exists in ESR 153 before relying on it.
   Done: it exists (`firefox.js` 2704, off), fades the icon only, and Sadim turns it on (IDENTITY I27).
4. **I5.** Set `browser.compactmode.show` to true so compact density shows in Customize (B1). Check the pref exists
   in ESR 153.
   Done: it exists (`firefox.js` 262, false) and Sadim sets it true (IDENTITY I28).
5. **I7.** `docs/DESIGN.md` "Not allowed" bans an icon on every menu item, and I7 puts one on every main menu item.
   The Proton feedback supports I7 (B3). The owner picks one and the other document changes.
6. **I10.** `docs/DESIGN.md` checklist item 2 asks a 2 px focus ring; I10 draws 1 px. The owner decides whether
   keyboard focus (`:focus-visible`) gets 2 px while pointer focus keeps 1 px.
7. **I22.** Measure the new tab's frame time with and without the two cards' blur on a machine like the owner's
   (8 GB, no GPU) with `tests/bench/`. If the blur costs frames, use the tint alone (A9).
8. **I22 (section 5, weather card; no row yet).** The card says the place was estimated from the connection until
   the user picks a city, for example "Near Cairo, from your connection · Change" in both languages (B7).
9. **I25.** Raise the address bar's path from 3.41:1 to 4.5:1 or more in light and dark, so the muted part of the
   address stays readable (B10, IDENTITY section 9).
   Not done: Gecko draws the path at half the text's alpha in C++ (`nsTextPaintStyle::GetURLSecondaryColor`), so it
   needs a layout patch `[CONFIRM]`.
