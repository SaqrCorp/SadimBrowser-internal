---
name: new-tab-hero
description: The new tab is a photo hero with the clock and Nour's weather, and no default tiles (owner, 2026-12-11).
---

# The new tab is a photo hero with the clock and the weather

**Rule.** By default the new tab shows the picture of the day under one dark overlay, the plain one-colour Sadim mark
with the wordmark (white on the picture and on dark, black on light; no tile, gradient or background), a greeting,
one search box, and the clock and the weather as two cards under it. There are no default or pinned tiles:
`browser.newtabpage.activity-stream.default.sites` is empty and `browser.newtabpage.pinned` is unset. Shortcuts and
News are off and switch on from two text switches under the search box.

The weather is one request to Nour's `GET /api/v1/here` (`sadim.home.here.endpoint`). Nour reads the city from
Cloudflare's `request.cf` and returns `{city, country, timezone, lat, lon, weather}`. Sadim asks no one else: no
MET Norway, no third-party IP lookup, no geolocation prompt. A city picked in the customise panel wins, and a "Change"
link stays on the widget. The request goes out only while a new tab is visible; the answer is cached 30 minutes in
the profile, and the widget is hidden on a failure or a null reading. The Weather switch («الطقس») is on by default
and stays even when Nour is not the search engine. A private or Tor window gets the clock only and sends nothing.

**Why.** The owner (2026-12-11) replaced the plain page and its four default tiles. A photo with the time and weather
is what Edge's and Opera's start pages lead with. The weather comes from Saqr Tech's own server, so no third party
learns where the user is.

**How to apply.** Tests guard this: `tests/defaults/test_defaults.py` (`test_no_default_or_pinned_tiles`,
`test_new_tab_hero`) and `homepage/tests/` (one weather service, a visible-only request, private windows). Adding a
default tile, a second weather service or a location prompt needs the owner. The privacy text in both languages
says that the new tab asks Nour for the weather, that Nour sees the connection's address as any site does, and that it
keeps nothing. Keep that text true.
