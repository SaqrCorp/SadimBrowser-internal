---
name: Documents are read on the device
description: How PDF, Office and long-paste attachments work, and what must not change.
---
Rule: a PDF, `.docx`, `.xlsx` or `.pptx` is turned into text in the browser and sent as an ordinary text file
(`{ name, text }`) under its own name; the gateway, the stored chat and the models never see the file. pdf.js
(`pdfjs-dist`, legacy build) and the Office reader (`office.ts`, `zip.ts`) load only when such a file is attached.
The pdf.js worker is our own hashed copy from `/assets` (`?url` import), allowed by `script-src 'self'`: never a
CDN, a `blob:` worker or a CSP change for it, and never anything that renders (font faces need inline styles).
Extracted text obeys the text-file limits in `CHAT_LIMITS`; a PDF with no text layer is refused with a message,
never attached empty. Plain text pasted over `PASTE_ATTACH_CHARS` (4,000) becomes a "Pasted text" attachment, and
every text attachment chip opens its text read-only.

Why (2026-12-05): the owner asked for the PDF, Word and long-paste handling of ChatGPT, Claude and Gemini under
the strict CSP, with first load kept small. The modern pdf.js build calls `Map.prototype.getOrInsertComputed` and
`Math.sumPrecise` unchecked, which older Safari and the desktop's WebKitGTK lack.

How to apply: new document types go in `kindOf` (`attachments.ts`) with a lazy reader beside `pdf.ts`; keep the
page, sheet and slide marker lines; add every refusal message to both catalogues.
