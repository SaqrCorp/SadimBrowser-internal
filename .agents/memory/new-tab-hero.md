---
name: new-tab-hero
description: The new tab is focused (owner, 2026-12-16): the picture of the day, one search box, the clock and Nour's weather, nothing else by default, every surface glass; no default tiles.
---

# The new tab is focused: picture, search, clock and weather

**Rule.** By default the new tab shows the picture of the day, one search box, and the clock and the weather as two
cards under it, nothing else (owner, 2026-12-16). Every surface on the picture is glass: the dark card tint over the
blurred picture, a thin light line, white text, no shadow (`homepage/lib/home.css`, `docs/design/SYSTEM.md` section
1.4). The page's one control on first sight is the customise button at the top inline end; the picture's credit sits
behind an info button at the bottom inline end. The Sadim mark (`browser.newtabpage.activity-stream.hideLogo` true),
the shortcuts and the news are off, each one switch in the customise panel. There is no greeting and no row of
switches under the search box. There are no default or pinned tiles: `browser.newtabpage.activity-stream.default.sites`
is empty and `browser.newtabpage.pinned` is unset.

The weather is one request to Nour's `GET /api/v1/here` (`sadim.home.here.endpoint`). Nour reads the city from
Cloudflare's `request.cf` and returns `{city, country, timezone, lat, lon, weather}`. Sadim asks no one else: no
MET Norway, no third-party IP lookup, no geolocation prompt. A city picked in the customise panel wins, and a "Change"
link stays on the widget. The request goes out only while a new tab is visible; the answer is cached 30 minutes in
the profile, and the widget is hidden on a failure or a null reading. The Weather switch («الطقس») is on by default
and stays even when Nour is not the search engine. A private or Tor window gets the clock only and sends nothing.

**Why.** The owner (2026-12-11) replaced the plain page and its four default tiles with a photo, the time and the
weather. On 2026-12-16 the owner asked for a focused, glassy new tab modelled on Brave's and Zen's: one picture, one
search box, the clock and the weather, nothing else by default. That removed the mark, the greeting and the two
switches of 2026-12-11. The weather comes from Saqr Tech's own server, so no third party learns where the user is.

**How to apply.** Tests guard this: `tests/defaults/test_defaults.py` (`test_no_default_or_pinned_tiles`,
`test_new_tab_hero`) and `homepage/tests/` (focused, glass, one weather service, a visible-only request, private
windows). Adding a default tile or block, a second weather service or a location prompt needs the owner. The privacy
text in both languages says that the new tab asks Nour for the weather, that Nour sees the connection's address as any
site does, and that it keeps nothing. Keep that text true.
