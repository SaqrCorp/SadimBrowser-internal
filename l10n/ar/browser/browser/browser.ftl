# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# Sadim overlay for browser/browser/browser.ftl: the site panel (trust panel)
# speaks plainly about what it does, with no mascot voice («على الحراسة»،
# «خارج الخدمة»), and in the masculine for Sadim. docs/research/privacy-security.md,
# "The site panel". [CONFIRM] native review.

trustpanel-header-enabled = { -brand-product-name } يحميك
trustpanel-etp-description-disabled = شغّل الحماية لحظر المتعقّبات في هذا الموقع.
trustpanel-description-disabled = الحماية متوقفة في هذا الموقع. أعد تشغيلها لحظر المتعقّبات فيه.

# The address bar's search-mode hint names the key, as Chrome's Arabic does
# («مفتاح Tab»), where Mozilla's Arabic writes a bare Latin "tab" (IDENTITY.md
# row I19). [CONFIRM] native review.
press-tab-label = اضغط على مفتاح Tab لتحديد:

# The address bar says what the new tab's search box says (the newtab/newtab.ftl
# overlay, owner 2026-12-11): «ابحث في نور أو أدخل عنوانًا», with «في» for the
# engine where Mozilla writes «بـ», and «عنوانًا» with its tanween (owner's
# review on #74, 2026-12-17). [CONFIRM] native review.
urlbar-placeholder =
    .placeholder = ابحث أو أدخل عنوانًا
urlbar-placeholder-with-name =
    .placeholder = ابحث في { $name } أو أدخل عنوانًا
