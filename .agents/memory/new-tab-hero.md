---
name: new-tab-hero
description: The new tab is Sadim's own. Since 2026-12-17 (owner) the middle holds only the plain mark and the search box, and everything else is a row of quiet glass cards at the bottom (Today, SShield, Where you left off, Headlines from Nour off), each one switch in Customise; no sponsored card, no upsell, no default tiles. homepage/ ships the cards since 2026-12-17; the 2026-12-16 panel below is history. Rooms (Karim, 2026-12-19; public SaqrCorp/SadimBrowser #137) makes it a card in the room with one opaque sheet and no search box or mark in the middle.
---

# The new tab: picture, mark, and one panel in Sadim's shape

**Update, Karim 2026-12-19 (Rooms, `rooms-redesign.md`).** The new tab is a card in the room, cleanly apart from the
frame and the panels. The picture of the day fills the page card, and one opaque sheet at its bottom holds the page:
white in light and `#222328` in dark. Its first line is the Sadim mark and name, the picture's credit and
"Customize new tab"; then Today, Where you left off, SShield, prayer times in MENA once on, and Headlines, with no
icons on their headings. No search box and no mark in the middle: the address field, focused on a new tab, is the
search. Built in public SaqrCorp/SadimBrowser #137; this repository's `homepage/` keeps the middle and the cards below
until it is ported.

**Update, owner 2026-12-17.** The owner found the middle panel messy and asked for it to be reorganised. The middle
now holds only the plain mark with its wordmark and the search box. Everything else moves to one row of quiet cards at
the bottom of the page, on the same glass (`docs/design/mockups/everywhere.html?screen=newtab`):

- **Today**: the time, the date and Nour's weather (the same one request below); with Regional on, the next prayer
  time and the Hijri date join it (`sadim.regional.*`, off by default). Since 2026-12-18 (owner,
  `regional-by-os-region.md`) the regional rows show only in MENA, where the Hijri date starts on.
- **SShield**: what SShield blocked this week on this device, or in total (Count: This week or All time; owner,
  2026-12-17), by category, with "How we count"; clearing history clears it unless the user unticks its box. Measured counts only:
  no time saved (UNVERIFIED in `docs/research/protection-benchmark.md`, none in `docs/SHIELD.md` section 1) and no
  data saved figure. The card shows once SShield has blocked something; the key is pinned and the lists are live.
- **Where you left off**: Read later items and recently closed tabs; never in a private or Tor window.
- **Headlines from Nour**: off; the card offers one inline switch and says "Today's news in your language." («أخبار اليوم بلغتك.»).

Each card is one switch in the customise panel, which also says "No sponsored cards". No upsell, no sponsored card, no
nag modal, no card that fades in on load (`docs/design/SYSTEM.md` section 5.3). The customise button stays at the top
inline end and the picture's credit at the bottom inline end.

**Shipped, 2026-12-17.** `homepage/` now draws the middle and the cards: Today, SShield, Where you left
off and Headlines from Nour, every card as high as the tallest one's content, one top edge and one bottom edge
(review of 8826661). Headlines off: its heading, one line and its switch on the card's bottom edge, with
a button that hides the card (`sadim.home.news.offer`, false in the Tor window); on, it shows two stories. Where you
left off (`sadim.home.resume`, on) lists the newest three of the Read later pages and the tabs closed in normal
windows, then fills its three lines with the week's visited pages no tab has open (owner's review, 2026-12-17), read
on the device; with nothing to list (a fresh profile) it does not show, and never in a private or Tor
window. The SShield card (`sadim.home.shield`, on; owner, 2026-12-17) replaces the privacy card, which showed
Firefox's own tracker count: SShield's weekly count kept on the device (`docs/SHIELD.md` section 7.1), ads and trackers
in one number and dangerous pages on their own line, a link to SShield's settings; no upsell, no comparison, and no
zero (nothing blocked, no card); never in a private or Tor window. Where you left off has no row in
Settings, Home yet (`patches/0122`), only its switch in the customise panel. The greeting is gone. The panel described
under Rule below is how the page looked from 2026-12-16 to 2026-12-17.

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
