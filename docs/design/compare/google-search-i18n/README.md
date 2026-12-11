# Google Search in four locales

Captured on 2026-12-11 for `docs/RESEARCH.md` section 10, in Google Chrome 159.0.8154.58 for Linux driven over the
DevTools protocol, 1280 by 800, light theme. Each column set the interface language with `hl` and the results region
with `gl` (`hl=en&gl=us`, `hl=ar&gl=eg`, `hl=ar&gl=sa`, `hl=fr&gl=fr`) and a matching `Accept-Language`. Every capture
came from a US IP (Arizona), so Google's location from the IP was the US in all of them; no consent page appeared,
and the EU consent page is UNVERIFIED. Playwright's own Chromium was sent to Google's "unusual traffic" page
(`/sorry`); the real Chrome was not.

google.com.eg, google.com.sa and google.fr each answered with a 301 to google.com, as Google announced on 2025-04-15
(https://blog.google/products-and-platforms/products/search/country-code-top-level-domains/ ). From the US IP that
is the English google.com (`google-home-com-eg`); google.com.sa gave the same page, so it has no capture of its own.

| Screen | en-US | ar-EG | ar-SA | fr-FR |
| --- | --- | --- | --- | --- |
| Home | [google-home-en-us-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-home-en-us-2026-12-11.png`) | [google-home-ar-eg-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-home-ar-eg-2026-12-11.png`) | [google-home-ar-sa-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-home-ar-sa-2026-12-11.png`) | [google-home-fr-fr-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-home-fr-fr-2026-12-11.png`) |
| google.com.eg typed with no parameters | not shown | [google-home-com-eg-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-home-com-eg-2026-12-11.png`) | same as ar-EG | not shown |
| Weather (weather, طقس, météo) | [google-weather-en-us-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-weather-en-us-2026-12-11.png`) | [google-weather-ar-eg-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-weather-ar-eg-2026-12-11.png`) | [google-weather-ar-sa-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-weather-ar-sa-2026-12-11.png`) | [google-weather-fr-fr-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-weather-fr-fr-2026-12-11.png`) |
| Football club (LA Galaxy, الأهلي, الهلال, PSG) | [google-club-en-us-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-club-en-us-2026-12-11.png`) | [google-club-ar-eg-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-club-ar-eg-2026-12-11.png`) | [google-club-ar-sa-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-club-ar-sa-2026-12-11.png`) | [google-club-fr-fr-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-club-fr-fr-2026-12-11.png`) |
| Arabic query (كشري) in the English interface | [google-arquery-en-us-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-arquery-en-us-2026-12-11.png`) | not shown | not shown | not shown |
| Recipe (طريقة عمل الكشري) | not shown | [google-recipe-ar-eg-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-recipe-ar-eg-2026-12-11.png`) | not shown | not shown |
| Settings, Language and region | [google-langregion-en-us-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-langregion-en-us-2026-12-11.png`) | [google-langregion-ar-eg-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-langregion-ar-eg-2026-12-11.png`) | not shown | not shown |
| Settings, Results region list | [google-region-en-us-2026-12-11.png](../../../GALLERY.md) (`docs/design/compare/google-search-i18n/google-region-en-us-2026-12-11.png`) | not shown | not shown | not shown |

What each row shows:

- **Home**: Arabic is right to left with «محرّك بحث Google متوفّر باللغة: English» under the box and the country in
  the footer («مصر», «المملكة العربية السعودية»); the page's `lang` is `ar` for Egypt and `ar-SA` for Saudi Arabia.
  French has no "offered in" line and "France" in the footer. The en-US and fr-FR pages showed a doodle; neither
  Arabic page did. Who gets a doodle is UNVERIFIED.
- **google.com.eg**: with no `hl` or `gl`, the redirect lands on the English google.com, because the language and
  region come from the IP and the browser, not from the domain.
- **Weather**: Egypt gets an AI overview headed «الطقس في مصر اليوم الجمعة 11 ديسمبر 2026», a note that the location
  could not be found («يتعذّر تحديد الموقع الجغرافي») and a chip to use the precise location. Saudi Arabia gets Taif
  and Mecca forecasts; France gets a France overview.
- **Football club**: Al Ahly's panel shows the Egyptian league «حسب توقيت مصر» (Egypt time); Al Hilal's shows the
  Saudi league with «جميع الأوقات حسب التوقيت العربي» (Arabia time). PSG and LA Galaxy get the same panel in their
  language.
- **Arabic query in English**: كشري with `hl=en&gl=us` shows an English "Koshary(كشري)" panel: the interface language
  wins over the query's language for the panel.
- **Recipe**: video results in Arabic.
- **Digits**: scores, widgets and dates use Western digits, while relative times and some labels use Arabic-Indic
  ones («قبل ٣ ساعات», «رقم ١», «٢٠٢٦/١٢/١٠»), sometimes on the same page. Every date is Gregorian.
- **Language and region**: google.com/preferences, "Other settings", has Display language, a Results language
  filter and Results region (default "Current region", then a list of countries). "Search customization" is on by
  default and "Autocomplete with trending searches" is a setting of its own.
