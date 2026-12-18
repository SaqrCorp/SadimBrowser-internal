# Sadim for every language, with regional features as options

What this repository does for languages and regions, and why, measured on Firefox 153.9.0esr and the Sadim build
from the `iiGreenFOXYT/maintenance` draft release on 2026-12-11. **UNVERIFIED** marks what was not run or read.

The rule (owner, 2026-12-11): Sadim's defaults are the same for everyone, MENA users included. The interface language
follows the system, which is localisation, not a regional feature, and the search region follows the locale. Every
regional feature is a switch in Settings, Languages, Regional («إقليمي»), off by default for every user and every
interface language. Nothing turns on because of where a user is.

Since 2026-12-18 (owner; `.agents/memory/regional-by-os-region.md`) regional features show and turn on only in MENA,
by the country the system's regional format names or the one picked in a new Region group in Settings, Languages;
never the IP address or the interface language. SaqrCorp/SadimBrowser #133 builds it (section 9); this repository's
code is not ported yet.

## 1. What changed

| Area | Before | After | Where |
| --- | --- | --- | --- |
| Languages beyond English and Arabic | None (`intl.multilingual.downloadEnabled` false); a French system started in English | Mozilla's 103 signed language packs: a bar on the first window offers the system's language, and Settings, Languages offers all | `settings/prefs.js`, `patches/0138`, `international/.../LanguageOffer.sys.mjs` |
| Names in a language pack | Firefox and Mozilla ("À propos de Firefox", "Firefox Labs") | Sadim ("À propos de Sadim", "Sadim Labs") | `patches/0130-sadim-langpack-branding.patch` |
| Search region | A request to `location.services.mozilla.com` at first start (seen twice); no region, so Google | The system locale's region (fr_FR gives FR, ar_EG gives EG), no request | `patches/0131`, `settings/prefs.js` |
| Digits in an Arabic interface | Arabic-Indic in dates and numbers on an ar-EG or ar-SA system, Western in Fluent strings | Western everywhere; Arabic-Indic is a switch | `patches/0132`, `international/.../regional.mjs` |
| Arabic spell check | Only with the Arabic interface's language pack, which the built-in Arabic does not package | Mozilla's Arabic dictionary in every build | `patches/0135`, `scripts/apply.sh` |
| Arabic web text | The system's Arabic font; on Linux DejaVu Sans Mono in text boxes, which leaves letters unjoined | IBM Plex Sans Arabic, bundled | `patches/0136`, `settings/prefs.js` |
| Franco-Arabic in the address bar | None | A switch, off | `international/browser/components/urlbar/sadim/` |
| Regional switches | None | Settings, Languages, Regional | `patches/0134`, `international/browser/components/preferences/sadim/` |

## 2. Language packs

Mozilla publishes 103 language packs for 153.9.0esr
(https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/linux-x86_64/xpi/): 50,080,388 bytes together, 486 KB
on average, from 353,717 bytes (`af`) to 663,144 bytes. Extracted they are 150.8 MB; one tar.xz of all of them is
about 16.7 MB. addons.mozilla.org's language tools API for application version 153.9.0
(https://addons.mozilla.org/api/v5/addons/language-tools/?app=firefox&type=language&appversion=153.9.0) lists the
same 103, built from 153.0 (`153.0.20260810.162159`), which Settings, Languages offers.

Decision: on demand. Building all 103 in would add about 16.7 MB to every download, and the budget is 10% over
Mozilla's own package (section 6). English and Arabic stay built in.

Tested in the Sadim build with this change on 2026-12-11, on a fr_FR system: Settings, Languages listed the 103
languages; choosing Français installed `langpack-fr@firefox.mozilla.org` 153.0.20260810.162159 with `signedState` 2
(Mozilla's signature; `xpinstall.signatures.required` stays true) and the next start was in French.

The packs carry Mozilla's branding: `brand.ftl` ("Firefox"), `brand.properties` and `toolkit/branding/brandings.ftl`
("Firefox Labs"). `patches/0130-sadim-langpack-branding.patch` changes `Langpack.startup()` in
`toolkit/components/extensions/Extension.sys.mjs`: the pack's `branding` chrome package points at Sadim's English
branding, and two more `L10nFileSource`s serve Sadim's `brand.ftl` and `brandings.ftl` for the pack's languages,
registered last because a metasource tries its newest source first. Brand names stay in English, as Mozilla's packs
already leave them. After it, French Settings shows "À propos de Sadim", "Assistance de Sadim" and "Sadim Labs".

Firefox offers the system's language on about:welcome, which Sadim turns off (`browser.aboutwelcome.enabled` false),
so a French system started in English with nothing to say why (#13's gallery, 2026-12-11).
`patches/0138-sadim-language-offer.patch` runs `LanguageOffer.sys.mjs` once the first window is idle. When the
system's language is not built in, Mozilla publishes a pack for it (the 153.9.0esr `browser/locales/all-locales` list,
checked on the device), `intl.locale.requested` is empty and the user has not said "Not now" for that language, a bar
says "Sadim can show its menus and settings in Français" with "Use Français" and "Not now". Nothing is requested until
the button: then `LangPackMatcher` asks addons.mozilla.org for the pack and installs it, signed by Mozilla. Because
`intl.locale.requested` stays empty, the interface follows the system and switches at once; seen on 2026-12-11 on a
fr_FR system, from English to `fr` with no restart. Between a left-to-right and a right-to-left language
(`intl.multilingual.liveReloadBidirectional` is false) the bar then asks for a restart. "Not now" is kept in
`sadim.intl.languageOffer.declined` for that system locale; a different system language is offered again.

A pack has no Sadim strings. Fluent drops every message of a document for a locale when one of its required files is
missing, so a Sadim file added the usual way (`insertFTLIfNeeded`, `<link rel="localization">`) puts the whole page in
English for a pack user; seen in French Settings on 2026-12-11. Sadim's own strings load as optional resources
(`{ path, optional: true }`), so only those messages fall back to English. Any later Sadim `.ftl` needs the same.

## 3. Search region

`browser.region.network.url` (`modules/libpref/init/all.js:3094`) asks Mozilla's location service for the country; a
fresh Sadim start was seen requesting `location.services.mozilla.com/v1/country` twice. `Region.home` was null, so the
search configuration fell back to its default (Google).

`patches/0131-sadim-region-from-locale.patch`: when `browser.search.region` has no value, `Region.init()` takes the
region of the system's first regional settings locale, else its first language, else the app locale, using the
likely region when a tag has none ("ar" gives EG). It is written to the default branch, so it follows the system at
every start until the user picks a region. `browser.region.network.url` is empty and `browser.region.update.enabled`
false, so no lookup runs. Measured: en_US gives US, fr_FR gives FR, ar_EG gives EG; an `nsHttp` log of a full English
session had no request to `location.services.mozilla.com`.

## 4. Digits

CLDR 48: `ar` uses Western digits (`latn`); ar-EG, ar-SA, ar-IQ, ar-SY, ar-JO, ar-LB and others use Arabic-Indic
(`arab`); ar-AE, ar-MA, ar-DZ, ar-TN and ar-LY use Western. Firefox's JS default locale is the first regional
preferences locale (`js/xpconnect/src/XPCLocale.cpp`, `xpc_LocalizeRuntime`), and
`LocaleService::GetRegionalPrefsLocales` returns the OS locale when its language matches the app's. So an Arabic
interface on an ar-EG system formats dates with Arabic-Indic digits ("١١ ديسمبر ٢٠٢٦ في ٢:٠٥ م", seen) while Fluent
strings, which use the app locale `ar`, show Western ones. Unicode `-u-nu-` extensions are stripped on the way, so a
numbering system cannot be forced through the locale.

Design:

- `patches/0132-sadim-arabic-digits.patch`: with an Arabic app locale and `sadim.regional.arabicIndicDigits` false,
  `GetRegionalPrefsLocales` returns the app locales, so dates and numbers use Western digits. Takes effect at the next
  start. Untested until the CI build (C++).
- The switch also sets `bidi.numeral`: 2 when on (digits after Arabic letters show as Arabic-Indic, others as written),
  0 when off. Seen on an Arabic page: «عدد الزوار ١٢٣٤ في عام ٢٠٢٦» with 2, «1234 … 2026» with 0, and the English
  line unchanged in both.
- Chrome's Arabic interface uses Western digits by default **UNVERIFIED**.

## 5. Arabic text

Spell check: Mozilla ships Ayaspell 3.7 (`ar.aff` 86,950 bytes, `ar.dic` 7,216,911 bytes; GPL, LGPL or MPL) in
firefox-l10n `ar/extensions/spellcheck/hunspell/` (Bug 1967733, commit `f1f3ba5ec4`, 2025-05-27). The current
multi-locale build does not package it: only `dictionaries/en-US` is in `omni.ja`, because the locale chrome step
skips `LOCALIZED_FILES`. `patches/0135` adds it as `FINAL_TARGET_FILES.dictionaries`, which also lists it in
`built_in_addons.json`. Compressed: about 1.0 MB as xz, 1.5 MB as zip. Seen: with the English interface, a `lang="ar"`
text box underlines المدرسه and اليها, and the dictionary list is `en-US, ar`.

Fonts: IBM Plex Sans Arabic Regular and Bold (236,708 and 247,896 bytes; about 160 KB as xz) go to `<app>/fonts`
(`patches/0136`), which Firefox loads as bundled fonts on Windows and Linux. `font.name-list.sans-serif.ar` puts it
first; `font.name-list.monospace.ar` puts it after Windows' Courier New, because Linux's usual DejaVu Sans Mono shows
Arabic letters unjoined in text boxes (seen in this sandbox and in the PDF printed from it). Only the font files go in
`fonts/`, because Windows reads every file there as a font; the OFL ships beside the theme's copy in `omni.ja`.

## 6. Size

Mozilla's 153.9.0esr en-US packages (https://archive.mozilla.org/pub/firefox/releases/153.9.0esr/SHA256SUMS and the
files' sizes):

| Package | Mozilla | Budget (+10%) | Sadim before this change | Sadim with this change (CI, 94d126b) |
| --- | --- | --- | --- | --- |
| Linux tar.xz | 85,495,448 | 94.0 MB | 83,344,368 (English and Arabic) | 84,509,280 (+1,164,912) |
| Windows installer | 90,174,512 | 99.2 MB | 85.6 MB (installer PR) | about 86.8 MB, estimated |

The Windows build is a zip (131,307,571 bytes), not an installer. The estimate recompresses its files with the 7z
settings of Mozilla's installer: Mozilla's own files give 89,813,734 bytes that way, Sadim's 86,464,016, plus the
360,778 bytes Mozilla's installer adds around them. The files this change adds (two fonts, the Arabic dictionary,
modules and strings) are 7,796,806 bytes, 1,174,171 as 7z. Language packs on demand add nothing to the download.

## 7. Franco-Arabic (Arabizi)

When the switch is on and the typed text reads as Arabizi, the address bar adds one row, "Search in Arabic:
«converted text»", with the default engine. Conversion is on the device: a 412-word table, then letter rules (3 ع,
7 ح, 5 خ, 2 ء, sh ش, and so on) and the prefixes el, wel, fel, bel. Picking the row searches the Arabic text; seen:
"3arabi" searched Google for عربي.

Accuracy (`node tests/arabizi/run.mjs`; a phrase counts when every word matches with alef hamza forms read as ا):

| Set | With the word table | Rules only (`--rules`) |
| --- | --- | --- |
| `dev.tsv`, 30 phrases | 30/30 (29 strict), 50/50 words, row offered for 27 | 8/30 |
| `heldout.tsv`, 30 phrases | 6/30 (5 strict), 37/75 words, row offered for 17 | 1/30, 20/75 words |
| 20 English and product queries | row offered for 0 | 0 |

The development set overlaps the table by design. The held-out set was written separately and has not had a native
review; it is the honest number, and it is low: Gulf and Maghrebi spellings, long vowels and ق/ء for "2" miss. The
switch is off by default and the row never replaces the user's own search.

## 8. Right to left

Checked in the Arabic interface on 2026-12-11: find in page (mirrored bar, «نتيجة 1 من 2», the diacritics option),
an address with an Arabic query (`?q=سديم` stays in order), the PDF viewer with an Arabic PDF (mirrored toolbar,
joined text), Settings and the address bar rows. Found and fixed here: unjoined Arabic in Linux text boxes (section 5).
Found and not fixed (Firefox or other pull requests):

- After the first restart, the toolbar saves the back, forward and sidebar buttons after the address bar in reverse
  order, in every language (stock Sadim profiles too).
- Settings, Languages, Browser language uses Firefox's logo as its icon (`chrome://browser/skin/sidebar/firefox.svg`),
  and so does About Sadim in the Settings list.
- Translated pages: Firefox sets `dir` to the target language's direction
  (`toolkit/components/translations/content/translations-document.sys.mjs`, `#maybeUpdateScriptDirection`). Not run:
  translations are off in this build and their models download from Mozilla's Remote Settings.
- `browser.translations.neverTranslateLanguages` stays empty: Firefox never offers to translate a page that is
  already in the user's language (`TranslationsParent.sys.mjs`, `maybeOfferTranslations`).
- `intl.accept_languages` for Arabic is "ar, en-US, en" (seen); unchanged.

## 9. Regional switches

| Feature | Preference | Default from | In SaqrCorp/SadimBrowser #133 (owner, 2026-12-18) |
| --- | --- | --- | --- |
| Hijri dates | `sadim.regional.hijri.enabled` | #19 | In MENA only, on there by default, never written into the profile |
| Arabic-Indic digits | `sadim.regional.arabicIndicDigits` | this change | A choice, never set by the region; the switch moves to the Region group, shown in MENA and in an Arabic interface |
| Franco-Arabic help | `sadim.regional.francoArabic.enabled` | this change | In MENA only, on there by default, never written into the profile |
| Prayer times | `sadim.regional.prayer.enabled` | the home page (#27) | In MENA only, off |
| Ramadan mode | `sadim.regional.ramadan.enabled` | the home page work, `[CONFIRM]` | In MENA only, off |
| Arabic news on the new tab | `sadim.regional.news.enabled` | the home page work, `[CONFIRM]` | Removed with its strings: no feature stood behind it |
| Regional sponsored shortcuts | `sadim.regional.sponsored.enabled` | #24 | In MENA only, off |

In #133 the Regional group shows only while `sadim.region.mena` is true, and a Region group (`sadimRegion`, "Country
or region": Automatic, then every country, `sadim.region.choice`) comes before it for everyone; `patches/0093` lists
both ids. Not ported here yet.

A switch shows only when its preference has a default, so each appears with the build that ships its feature. When
any new tab preference exists, the group also links to the new tab. Each switch is a `moz-toggle`, one click.
There is one `sadimRegional` group in either merge order. When #19 is in the build, its `features/sadim-regional.mjs`
registers the group with the Hijri switch, and this change, imported after it, adds its switches to that group and
shows #19's switch as a `moz-toggle`. Without #19, this change registers the group itself. `patches/0093`
lists the group id in `preferences.js` once, because Firefox refuses a group id twice (the fallback patch that listed
it when 0093 was missing was removed on 2026-12-11, once both were in one build).
Checked on a local build both ways: one group, no error, and the Hijri switch writes `sadim.regional.hijri.enabled`.
