# Arabic is right to left throughout; English is always left to right

- The owner, 2026-12-07 (PR comments with screenshots): Arabic was "not RTL properly" (Settings About rows laid out
  left to right) and "why did u flip the chat for English as well? Keep the English stay LTR". This replaced the
  2026-12-06 design (layout stays left to right unless "Mirror the layout" is on; an answer's rows take its words'
  direction), which is why older notes talk about a mirrored or unmirrored layout.
- Two attributes on `<html>` (`applyToDocument` in `apps/web/src/hooks/settingsStore.ts`, and `public/boot.js`):
  - `dir`: `layoutDir(settings)` = `LOCALE_INFO[settings.locale].dir`. No setting. `mirrorLayout` was removed from
    `Settings`, the General tab, i18n and `SyncedSettingsSchema` (old synced blobs still parse: zod strips it).
  - `data-script`: the same direction; `tokens.css` and `welcome.css` read it for Arabic sizes and leading.
- An answer: only its words take their own direction (`answerDir` on the `.markdown` root in `Markdown.tsx`). The
  `<article>`, its trail, step and live cards, sources, notices, Wasl and `.message__foot` carry no `dir`, so they
  follow the interface. An English interface stays left to right under an Arabic answer, and the reverse.
- `base.css`, Arabic interface only (`:where(:root[data-script="rtl"])`): the app's text elements (labels, headings,
  buttons, spans, menu items, roles) get `unicode-bidi: plaintext` plus `text-align: match-parent` and
  `-webkit-match-parent`, so an English label keeps its own order and still lines up with the page.
  - Chromium serialises standard `match-parent` as `start`, which plaintext then resolves by the text, so the
    `-webkit-` value must come second (biome-ignore for the duplicate property). Verified with Playwright.
  - Everything is inside `:where()`, including the `:root[...]` part, so component alignment wins.
  - Skipped: any element with a `dir` and everything under one (answers, messages, code) and `pre`/`code`.
  - Inputs and textareas without a `dir` get plaintext (Arabic only); `[dir=auto]:placeholder-shown` gets
    `direction: rtl`, since `dir=auto` with an empty value lays an Arabic placeholder out left to right.
  - The English interface gets none of these rules. `bidi.test.tsx` fails on a sheet that targets
    `data-script="rtl"][dir="ltr"]`, the old unmirrored combination.
- Layout-direction readers use `useLayoutDir()` (`hooks/useSettings.tsx`; `ltr` without a provider, so component
  tests need none). Swipe hooks, ToolsMenu, DayTabs and QuoteButton read the computed `direction`.
- Tables: a cell takes the table's direction and wraps its children in `<bdi>`.
- Live cards: values use Western digits in Arabic (`valueLocale(tag)` = `${tag}-u-nu-latn` in `cards/format.ts`,
  used by `CurrencyCard` and `StockCard`; `valueNumber(locale)` for `WeatherCard`, `MatchCard`'s scores and table,
  `AlertsCard` and `BudgetCard`), chosen to match the answer's "53.92"; Arabic-Indic "٥٬٣٩٢" beside it read like a
  different number. Since 2026-12-09 an Arabic answer itself is drawn in Arabic-Indic digits (answer-digits.md); the
  owner said to leave the cards as they are, so their values stay Western beside it. Dates and words keep the
  interface's digits, and so do a match's clock and event minutes and the ```chart card (`liveCards.test.tsx` and
  `chartRender.test.tsx` hold them). A budget's total follows its rows: interface digits when any row was written
  with Arabic-Indic digits, else Western. A ```card's date is isolated
  (FSI/LRI in `FactCard.tsx`) so "As of 7 Dec" never reorders in Arabic.
- Screenshots: `/tmp/codesmith/shots/cardshot.mjs <outdir> ar:ar,en:ar,...` (interface:answer, mocks a currency
  card, logs overflow) and `dirshots.mjs` (chat plus Settings About and General in both languages). The old
  `rtl.html`/`gallery.html` dev pages are untracked and set `documentElement.dir` themselves.
