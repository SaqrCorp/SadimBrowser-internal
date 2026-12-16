---
name: new-tab-hero
description: The new tab is Sadim's own (owner, 2026-12-16): the picture of the day, the plain mark, and one glass panel shaped like a small Sadim window with the greeting, the date, Nour's weather and the time on its head and the search box set into it; no default tiles.
---

# The new tab: picture, mark, and one panel in Sadim's shape

**Rule.** By default the new tab shows the picture of the day, the plain Sadim mark and its wordmark, and under them
one panel shaped like a small Sadim window (owner, 2026-12-16). The panel's head is the window's toolbar: the
greeting by the hour and the date at the inline start, the weather ("17°C Partly cloudy, Cairo") and the time at the
inline end, Ramadan's times on a line of their own when that switch is on. Its body is the page: Firefox's search box,
set in by the frame's 6 px inset. Radius 8 outside, Firefox's 6 px on the box, no pill, no shadow, a soft line round
the panel; the box is a soft fill with no line at rest, the steel focus line only while typing (owner, 2026-12-16);
on the picture the panel is glass (the dark card tint over the blurred picture, a thin light line, white text) and
the box inside it a faint white fill (`homepage/lib/home.css`, `docs/design/SYSTEM.md` section 1.4).
Arabic mirrors it. The page's one control on first sight is the customise button at the top inline end; the
picture's credit sits behind an info button at the bottom inline end, in both languages, and Sadim's own picture has
a credit too. The shortcuts and the news are off, each one switch in the customise panel. There are no default or
pinned tiles: `browser.newtabpage.activity-stream.default.sites` is empty and `browser.newtabpage.pinned` is unset.

The weather is one request to Nour's `GET /api/v1/here` (`sadim.home.here.endpoint`). Nour reads the city from
Cloudflare's `request.cf` and returns `{city, country, timezone, lat, lon, weather}`. Sadim asks no one else: no
MET Norway, no third-party IP lookup, no geolocation prompt. A city picked in the customise panel wins; the head has
no link of its own. The request goes out only while a new tab is visible; the answer is cached 30 minutes in the
profile, and the weather leaves the head on a failure or a null reading. The Weather switch («الطقس») is on by
default and stays even when Nour is not the search engine. A private or Tor window gets the clock only, no greeting,
and sends nothing.

**Why.** The owner (2026-12-11) replaced the plain page and its four default tiles with a photo, the time and the
weather. On 2026-12-16 the owner first asked for a focused, glassy new tab like Brave's and Zen's, then rejected the
result as "an absolute copy": Sadim takes ideas, never copies, and improves them. The panel keeps Sadim's own look
(the mark, the greeting, steel and violet, Sora and IBM Plex Sans Arabic, Firefox's radii) and makes one surface of
what other browsers draw as a box and two cards, echoing the inset page in Sadim's frame. The weather comes from Saqr
Tech's own server, so no third party learns where the user is.

**How to apply.** Tests guard this: `tests/defaults/test_defaults.py` (`test_no_default_or_pinned_tiles`,
`test_new_tab_hero`) and `homepage/tests/` (the head, one panel, glass, the box's contrast, one weather service, a
visible-only request, private windows). A screen that could pass for another browser with the name swapped is redone.
Adding a default tile or block, a second weather service or a location prompt needs the owner. The privacy text in
both languages says that the new tab asks Nour for the weather, that Nour sees the connection's address as any site
does, and that it keeps nothing. Keep that text true.
