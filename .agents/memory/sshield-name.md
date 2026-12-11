---
name: sshield-name
description: The protection feature and its page are named exactly "SShield", in English and Arabic alike; the Arabic form is the same Latin name, isolated, untranslated.
---

# The feature is called SShield

**Rule.** The protection feature and its page are named exactly "SShield" (owner, 2026-12-11). The owner first wrote
"SShild", then "Exactly SShield". The name is the same in English and Arabic: on Arabic pages and in Arabic strings it
is the Latin "SShield" inside an isolate (`<bdi>` in HTML, U+2066 and U+2069 in a string), never translated. The
address stays `/{lang}/shield/`.

**Applies to.** The website's navigation, titles, headings and metadata (`site/lib/copy.mjs`), the browser's strings
and preference labels, docs and tests. "Sadim Shield", "Sadim Protection", "Protection" and «الحماية» are not the
feature's name. Mozilla's own names stay as Mozilla wrote them: "Enhanced Tracking Protection", "strict tracking
protection" and «الحماية الصارمة من التتبع» describe Firefox's setting, not the feature.

**Open.** `[CONFIRM]` the Arabic form: the Latin name in an isolate is the default until the owner decides otherwise.

**Enforced by.** `site/tests/build.test.mjs` ("the feature is called SShield").
