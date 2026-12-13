# Wasl looks up live data itself; unreadable PDF pages go as pictures

- **Prefetch** (`packages/core/src/router/prefetch.ts`, wired in `run.ts` `prefetched`): rates, weather and
  recent earthquakes are fetched by Wasl before any model when the words are unambiguous. Owner's case: "Check
  latest news of the Egyptian currency" on Qwen3.8 27B searched and wrote prose, no card. Now USD to EGP is fetched
  (time zone `Africa/Cairo` gives the local currency), the card shows, and the model reads the result.
  - Held events are released with the model's first non-quiet event (`shownWithFirstWord`), so busy/away models can
    still hand over to a backup. Failed lookups are dropped silently.
  - Follow-ups combine with the previous message only when `wantsVisual` is true; otherwise "thanks" after a
    currency question would fetch the card again.
  - Arabic place: first word after في (or بـال), plus next words starting with ال unless they are times
    (`NOT_PLACE_AR`). English place: capitalised words after in/at/for, skipping days and months.
- **VISUAL_NOTE** (`prompts.ts`): "show it in embeds / cards / بشكل مرئي" means Wasl ```card / ```chart / tables,
  never Discord embed JSON. Not triggered by "show me how", "flashcards" or "dashboard".
- **PDF** (`apps/web/src/features/composer/{pdf,pdfBidi}.ts`):
  - `backwardsScore` + `visualToLogical` fix lines stored whole in drawing order.
  - `withMarks`: a shadda drawn as its own item joins its letter; zero-width spacers (width < 0.5) are dropped.
    Chromium PDFs had "وسّج لت" for "وسجّلت".
  - `readPage` returns `garbled` share; above `UNREADABLE_SHARE` (2%) or empty, the page is drawn as a JPEG
    (`pdfPages`, up to `MAX_PAGE_PICTURES` = 4) and attached as an image tray item ("name p3.jpg").
- **Preview** (`apps/web/src/features/files/{FilePreview,PdfPages}.tsx`, `previewSections.ts`): headed sections per
  page/slide/sheet; a composer PDF opens on its drawn pages (first 30). The overflow on phones was the dialog grid's
  auto column taking the nowrap title's width: `grid-template-columns: minmax(0, 1fr)`.
- A sent message keeps only the PDF's text, so the Pages view exists only in the composer.
