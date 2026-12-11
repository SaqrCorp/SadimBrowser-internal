# Chrome in four locales

Captured on 2026-12-11 for `docs/RESEARCH.md` section 10. Google Chrome 159.0.8154.58 (Official Build) for Linux,
a fresh profile per column, 1280 by 800, light theme. Each column set the interface language with `--lang` and the
system locale with `LANG`; the country came from `--search-engine-choice-country` (EG, SA, FR, US). Every capture was
taken from a US IP (Arizona), so anything Chrome decides from the server's view of the country (Local State
`variations_country` was `us` in all four profiles) is the US answer. Real Egyptian, Saudi and French IPs are
UNVERIFIED.

Column names: en-US is English, United States; ar-EG is Arabic, Egypt; ar-SA is Arabic, Saudi Arabia; fr-FR is
French, France. File names follow `chrome-<view>-<locale>-2026-12-11.png`.

| Screen | en-US | ar-EG | ar-SA | fr-FR |
| --- | --- | --- | --- | --- |
| Terms of service | <img src="chrome-terms-en-us-2026-12-11.png" width="220"> | <img src="chrome-terms-ar-eg-2026-12-11.png" width="220"> | same as ar-EG | <img src="chrome-terms-fr-fr-2026-12-11.png" width="220"> |
| Default browser and usage statistics | <img src="chrome-welcome-en-us-2026-12-11.png" width="220"> | <img src="chrome-welcome-ar-eg-2026-12-11.png" width="220"> | same as ar-EG | <img src="chrome-welcome-fr-fr-2026-12-11.png" width="220"> |
| Sign in (chrome://intro) | <img src="chrome-intro-en-us-2026-12-11.png" width="220"> | <img src="chrome-intro-ar-eg-2026-12-11.png" width="220"> | same as ar-EG | <img src="chrome-intro-fr-fr-2026-12-11.png" width="220"> |
| Search engine choice screen | not shown | not shown | not shown | <img src="chrome-choice-fr-fr-2026-12-11.png" width="220"> |
| New tab | <img src="chrome-newtab-en-us-2026-12-11.png" width="220"> | <img src="chrome-newtab-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-newtab-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-newtab-fr-fr-2026-12-11.png" width="220"> |
| Settings, Languages | <img src="chrome-languages-en-us-2026-12-11.png" width="220"> | <img src="chrome-languages-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-languages-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-languages-fr-fr-2026-12-11.png" width="220"> |
| Settings, Languages, spell check and Translate | <img src="chrome-languages2-en-us-2026-12-11.png" width="220"> | <img src="chrome-languages2-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-languages2-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-languages2-fr-fr-2026-12-11.png" width="220"> |
| Settings, Search engine, Change | <img src="chrome-search-en-us-2026-12-11.png" width="220"> | <img src="chrome-search-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-search-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-search-fr-fr-2026-12-11.png" width="220"> |
| Manage search engines | <img src="chrome-searchengines-en-us-2026-12-11.png" width="220"> | <img src="chrome-searchengines-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-searchengines-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-searchengines-fr-fr-2026-12-11.png" width="220"> |
| Translate offer | <img src="chrome-translate-en-us-2026-12-11.png" width="220"> | <img src="chrome-translate-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-translate-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-translate-fr-fr-2026-12-11.png" width="220"> |
| Translate menu | <img src="chrome-translatemenu-en-us-2026-12-11.png" width="220"> | not shown | <img src="chrome-translatemenu-ar-sa-2026-12-11.png" width="220"> | not shown |
| Translated page | <img src="chrome-translated-en-us-2026-12-11.png" width="220"> | not shown | <img src="chrome-translated-ar-sa-2026-12-11.png" width="220"> | not shown |
| History | <img src="chrome-history-en-us-2026-12-11.png" width="220"> | <img src="chrome-history-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-history-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-history-fr-fr-2026-12-11.png" width="220"> |
| Downloads | <img src="chrome-downloads-en-us-2026-12-11.png" width="220"> | <img src="chrome-downloads-ar-eg-2026-12-11.png" width="220"> | <img src="chrome-downloads-ar-sa-2026-12-11.png" width="220"> | <img src="chrome-downloads-fr-fr-2026-12-11.png" width="220"> |
| Context menu | <img src="chrome-contextmenu-en-us-2026-12-11.png" width="220"> | <img src="chrome-contextmenu-ar-eg-2026-12-11.png" width="220"> | not shown | not shown |
| App menu | <img src="chrome-appmenu-en-us-2026-12-11.png" width="220"> | <img src="chrome-appmenu-ar-eg-2026-12-11.png" width="220"> | not shown | not shown |
| Clear browsing data dialog | not shown | <img src="chrome-dialog-ar-eg-2026-12-11.png" width="220"> | not shown | not shown |
| Arabic page in the Arabic interface | not shown | <img src="chrome-arpage-ar-eg-2026-12-11.png" width="220"> | not shown | not shown |

What each row shows:

- **Terms of service**: the first window in every locale. The Arabic one is mirrored and dates the terms
  "30 أيلول (سبتمبر) 2025", Gregorian with Western digits.
- **Default browser and usage statistics**: "Make Google Chrome the default browser" and "Automatically send usage
  statistics and crash reports to Google" are both ticked before the user touches them, in France too.
- **Sign in**: chrome://intro asks for a Google sign-in, with "Stay signed out" as the second button.
- **Search engine choice screen**: only France (an EEA country) gets it: eight engines in a random order, none
  selected, and "Définir par défaut" stays disabled until one is picked. The US, Egypt and Saudi Arabia go straight
  to the new tab with Google as the engine.
- **New tab**: the same page in every locale apart from language and mirroring; no regional widget. The ar-SA
  capture shows a Google doodle and the ar-EG one does not. The ar-SA capture also shows three shortcut tiles from
  visits made before it (clearing them failed).
- **Settings, Languages**: preferred languages are "English (United States), English" in en-US, "العربية, English
  (US), English" in Arabic (`intl.selected_languages` `ar,en-US,en`) and `fr-FR,fr,en-US,en` in French. English is
  always added after the interface language.
- **Spell check and Translate**: French downloaded a French dictionary (`fr-FR-3-1.bdic`) on its own; both Arabic
  profiles got only the English one, and Arabic is not in the list. "Never offer to translate" starts with the
  interface language. The en-US and ar-EG captures show the whole section; the ar-SA and fr-FR scrolls are partial.
- **Search engine, Change**: the dialog says "These search engines are popular in your region" (Arabic: «محركات
  البحث هذه رائجة في منطقتك»). US: Google, DuckDuckGo, Brave, Microsoft Bing, Ecosia. Egypt: Google, Brave, Microsoft
  Bing, DuckDuckGo, Yandex. Saudi Arabia: Google, Brave, Microsoft Bing, DuckDuckGo, Ecosia. France: the eight from
  the choice screen, shuffled.
- **Manage search engines**: the same list with keywords, in each language.
- **Translate offer**: on an Arabic page (bbc.com/arabic) with an English or French interface, the bubble offers
  Arabic to the interface language. With an Arabic interface on an English page (bbc.com/news) it offers English to
  Arabic, mirrored.
- **Translate menu**: Choose another language, Always translate Arabic, Never translate Arabic, Never translate this
  site, Page not in Arabic, Open language settings; the Arabic menu has the same items.
- **Translated page**: Arabic to English keeps the right-to-left layout and reads «شاهد» (the "Watch" tab) as "a
  witness". English to Arabic gives literal labels ("Home" as «بيت», "Travel" as «يسافر», "Live" as «يعيش», "Earth" as
  «أرض») and stays left to right (the page gets a `translated-rtl` class).
- **History**: Gregorian dates and Western digits in every locale: "Today - Friday, December 11, 2026" and "1:04 AM";
  «اليوم - الجمعة، 11 ديسمبر 2026» and «1:05 ص»; "Aujourd'hui - vendredi 11 décembre 2026" and "01:10". The Arabic
  captures also show the download bubble.
- **Downloads**: grouped under "Today" or «اليوم» only.
- **Context menu, app menu, dialog**: all mirror in Arabic; shortcuts such as Ctrl+Shift+N stay left to right. The
  dialog's sizes and times use Western digits («5.3 ميغابايت», «آخر 15 دقيقة»).
- **Arabic page in the Arabic interface**: no Translate offer.
