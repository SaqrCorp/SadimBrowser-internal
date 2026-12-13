# Memory index

Durable product and UX decisions that are easy to regress. One line each:
`- [Decision title](decision-file.md): one-line summary of the invariant to preserve.`
See SAQR_AGENT_INSTRUCTIONS.md §7.1 for the file format.

- [Fold parity with Wasl](fold-parity.md): `packages/text` folds with Wasl's `SEARCH_DROP` and `SEARCH_FOLD`; the parity test keeps them equal.
- [Nour's logo](nour-logo.md): only the black and white N mark of `docs/design/Branding.svg` row 3, exported to `brand/nour/`.
- [Own index now, Brave later](brave-later.md): no Brave or other paid search API in the search path before v0.6, and then only as a capped fallback.
- [Arabic web index from Common Crawl](common-crawl-index.md): select Arabic pages by host from the URL Index and fetch them by byte range in CI or Colab, never a whole crawl; store title, summary, link, language and crawl date in R2; read Common Crawl at most four requests at a time.
- [Sponsored results](sponsored-results.md): contextual, one a page, labelled, never on a sensitive topic, counted per campaign and day, off until a real campaign; no network, pixel or profile.
- [International by default, regional as switches](international-defaults.md): every default is international; Hijri dates, prayer times, regional trending, shortcuts, currencies, the Arabic caption and Arabic-Indic digits are off until turned on under Settings, Regional (`r:` in `nour_home`).
- [Related searches never claim what people search for](related-searches-honest.md): "Related searches" and "See also" come from the index and the page (`worker/src/related.ts`), never a query log; never the query again, a title on the page or a word `suggestable` refuses.
- [Arabic morphology on the query side](morphology-query-side.md): plurals, clitics and dialect words are lower-weight alternates of a query word; documents keep their light stems; no ranking by root.
- [No Saqr Tech colours in a product](product-colours.md): Nour is black and white as its mark; no Saqr gold, ink or slate, a neutral focus ring at 3:1 or more; Wasl is the exception.
- [Story cards and framed site icons](story-cards-and-site-icons.md): top stories are picture cards in a row with no box or control; site icons are 18 px in a 30 px round hairline frame, nothing for a site without one (the owner, 2026-12-11).
- [Results panel after the first result, phone cards and city cards](results-panel-and-cards.md): below 64rem the panel follows the first result, in the source as on screen, never moved with `order`; phone results are hairline cards and a city's cards stay in the panel, the only cards on the results page (the owner, 2026-12-11).
- [Nour deploys on its own Cloudflare account](cloudflare-account.md): workers.dev `nourengine`, the Worker `search`, apart from Wasl's kimo so Nour can never stop Wasl; one product per account; no account id in the repository (the owner, 2026-12-11).
- [Results in the other language keep the page's layout](mixed-language-results.md): the row follows the page; only the title and snippet carry `lang` and `dir`, at the page's edge; the page's language first, the other as one group after one quiet line (the owner, 2026-12-11).
- [Shortcut tiles under the hero, kept in the browser](shortcut-tiles.md): Most visited or My shortcuts as Chrome's new tab, both in `localStorage` only, the cookie holding only the mode (the owner, 2026-12-11).
