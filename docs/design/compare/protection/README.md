# Sadim Protection: mockups and the products they answer

For `docs/design/protection.md` and `docs/RESEARCH.md` section 15. Made and captured on 2026-12-11.

**Mockups** are HTML built from Sadim's `tokens.css`, Firefox's panel spacing and Saqr Icons (commit
`c51c2452f5b4608e3c944fbc9781f37bc9731cf0`), rendered with Playwright 1.61.1 at 1440 by 900. They are pictures of
the design, not of a build. The numbers in them are examples. Arabic copy is Sadim's own wording, `[CONFIRM]` native
review. File names: `sadim-protection-<view>-<en or ar>-<light or dark>-2026-12-11.png`.

| View | English, light | English, dark | Arabic, light | Arabic, dark |
| --- | --- | --- | --- | --- |
| Shield panel, protection on | [sadim-protection-panel-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-panel-en-light-2026-12-11.png`) | [sadim-protection-panel-en-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-panel-en-dark-2026-12-11.png`) | [sadim-protection-panel-ar-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-panel-ar-light-2026-12-11.png`) | [sadim-protection-panel-ar-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-panel-ar-dark-2026-12-11.png`) |
| Shield panel, protection off | [sadim-protection-off-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-off-en-light-2026-12-11.png`) | [sadim-protection-off-en-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-off-en-dark-2026-12-11.png`) | [sadim-protection-off-ar-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-off-ar-light-2026-12-11.png`) | [sadim-protection-off-ar-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-off-ar-dark-2026-12-11.png`) |
| Privacy report | [sadim-protection-privacy-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-privacy-en-light-2026-12-11.png`) | [sadim-protection-privacy-en-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-privacy-en-dark-2026-12-11.png`) | [sadim-protection-privacy-ar-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-privacy-ar-light-2026-12-11.png`) | [sadim-protection-privacy-ar-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-privacy-ar-dark-2026-12-11.png`) |
| New tab, weekly line | [sadim-protection-newtab-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-newtab-en-light-2026-12-11.png`) | [sadim-protection-newtab-en-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-newtab-en-dark-2026-12-11.png`) | [sadim-protection-newtab-ar-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-newtab-ar-light-2026-12-11.png`) | [sadim-protection-newtab-ar-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-newtab-ar-dark-2026-12-11.png`) |
| Share dialog | [sadim-protection-share-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-share-en-light-2026-12-11.png`) | [sadim-protection-share-en-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-share-en-dark-2026-12-11.png`) | [sadim-protection-share-ar-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-share-ar-light-2026-12-11.png`) | [sadim-protection-share-ar-dark-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/sadim-protection-share-ar-dark-2026-12-11.png`) |

**Captures** of the products, Linux, fresh profiles, 1440 by 900, English, light, from a US data-centre address:

| Product | Capture | What it shows |
| --- | --- | --- |
| Brave 1.101.63 | [brave-shields-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/brave-shields-en-light-2026-12-11.png`) | Shields on bbc.com: "12 trackers, ads, and more blocked", a red count on the icon |
| Brave 1.101.63 | [brave-newtab-stats-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/brave-newtab-stats-en-light-2026-12-11.png`) | New tab counters (37 trackers, 262 KB, 2 seconds) and the Rewards card, shown by default. Before its lists arrived, Brave showed an ad on BBC |
| Firefox ESR 153.9.0 | [firefox-protections-panel-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/firefox-protections-panel-en-light-2026-12-11.png`) | The protections panel: the fox, "Firefox is on guard", 9 trackers |
| Firefox ESR 153.9.0 | [firefox-about-protections-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/firefox-about-protections-en-light-2026-12-11.png`) | about:protections: trackers this week by type, no data or time figure |
| uBlock Origin 1.77.4 in Firefox ESR | [ublock-origin-popup-en-light-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/ublock-origin-popup-en-light-2026-12-11.png`) | The popup on bbc.com: 62 blocked (40%), 14 of 25 domains connected |

**Results:** `privacytests-results-2026-12-11.png` is the PrivacyTests.org table from `docs/RESEARCH.md` section 15.7.
`protection-bench-chart-2026-12-11.png` is the 50-site benchmark over three rounds (`docs/research/protection-benchmark.md` section 4).

[protection-bench-chart-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/protection/protection-bench-chart-2026-12-11.png`)
