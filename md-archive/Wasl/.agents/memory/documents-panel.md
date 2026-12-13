---
name: Documents are written in a tag and exported by the app
description: How Wasl makes PDF and Word files without any server-side file generation.
---
Rule: a document is one `<document title="...">` block of Markdown in the answer. The model never makes a file;
the app turns the block into PDF (print dialog), .docx (built in the browser) or .md from the document panel.
Messages that ask for a document get `DOCUMENT_NOTE` appended (`wantsDocument`, English and Arabic), because Qwen
7B to 30B otherwise describe the file or write an outline. Every path that shows text to a person (copy, read
aloud, exports, shared pages) goes through `documentsToMarkdown`.

Why: the owner wants ChatGPT/Claude-style document writing with PDF and Word export on free infrastructure; the
Workers runtime cannot render PDFs cheaply, and the browser can.

How to apply: keep the tag format stable (stored chats rely on it), keep the nudge short and soft ("may want a
document"), and test new export formats against the parser in `parseDocuments.ts`.
