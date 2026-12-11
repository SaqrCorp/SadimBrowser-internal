# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# الدرع، حاجب المحتوى في سديم. scripts/apply.sh installs this file as
# browser/sadim/shield.ftl in the Arabic l10n checkout. Written in Arabic, not
# translated; [CONFIRM] native review. One word for tracking: «التتبع».

## Site panel

sadim-shield-header = الدرع

sadim-shield-site-on =
    .label = الدرع في هذا الموقع
    .description = يحظر الإعلانات وأدوات التتبع والمواقع الضارة.
sadim-shield-site-on-strict =
    .label = الدرع في هذا الموقع
    .description = صارم: يخفي أيضًا إشعارات ملفات تعريف الارتباط والنوافذ المنبثقة. قد تتعطل بعض المواقع.
sadim-shield-site-off =
    .label = الدرع في هذا الموقع
    .description = متوقف. تُحمَّل إعلانات هذا الموقع وأدوات التتبع فيه.

# Variables:
#   $time (number) - When Shield turns back on, as a time of day
sadim-shield-paused-until = متوقف حتى { DATETIME($time, hour: "numeric", minute: "numeric") }.
sadim-shield-off-here = متوقف في هذا الموقع حتى تعيد تشغيله.
sadim-shield-off-everywhere = الدرع متوقف من الإعدادات.
sadim-shield-no-lists = لا قوائم لدى الدرع بعد. سيُنزّلها بعد قليل من تشغيل { -brand-short-name }.
sadim-shield-nothing = لم يُحجب شيء في هذه الصفحة.
sadim-shield-save-error = تعذّر الحفظ. حاول مرة أخرى.

sadim-shield-category-ads = الإعلانات
sadim-shield-category-trackers = أدوات التتبع
sadim-shield-category-harmful = المواقع الضارة
sadim-shield-category-annoyances = المزعجات
sadim-shield-category-fixes = إصلاحات المواقع

# Variables:
#   $count (number) - How many requests Shield stopped in one category
sadim-shield-count = { $count }

sadim-shield-hosts =
    .aria-label = المواقع المحجوبة في هذه الصفحة

sadim-shield-keep-off =
    .label = أبقِ الدرع متوقفًا في هذا الموقع
sadim-shield-settings =
    .label = إعدادات الدرع

## The bar after Shield is turned off on a site

sadim-shield-working = هل يعمل الموقع الآن؟
sadim-shield-working-yes =
    .label = نعم
    .accesskey = ن
sadim-shield-working-no =
    .label = لا، أعد تشغيل الدرع
    .accesskey = ل

## Settings, Privacy and Security

sadim-shield-group =
    .label = الدرع
    .description = يحظر الإعلانات وأدوات التتبع والمواقع الضارة قبل تحميلها. تتحدّث قوائمه وحدها دون إعادة التشغيل.

sadim-shield-enabled =
    .label = احظر الإعلانات وأدوات التتبع والمواقع الضارة

sadim-shield-level =
    .label = المستوى
sadim-shield-level-standard =
    .label = قياسي
    .description = موصى به. يحظر الإعلانات وأدوات التتبع والمواقع الضارة.
sadim-shield-level-strict =
    .label = صارم
    .description = يخفي أيضًا إشعارات ملفات تعريف الارتباط والنوافذ المنبثقة وغيرها من المزعجات. قد تتعطل بعض المواقع.

# Variables:
#   $date (number) - When the lists in use were published
#   $lists (number) - How many lists are in use
sadim-shield-status-current =
    .label = قوائم بتاريخ { DATETIME($date, dateStyle: "medium") }
    .description =
        { $lists ->
            [zero] لا قوائم مستخدمة
            [one] قائمة واحدة مستخدمة
            [two] قائمتان مستخدمتان
            [few] { $lists } قوائم مستخدمة
            [many] { $lists } قائمة مستخدمة
           *[other] { $lists } قائمة مستخدمة
        }
sadim-shield-status-stale =
    .label = قوائم بتاريخ { DATETIME($date, dateStyle: "medium") }
    .description = فشل آخر تحقق. يواصل الدرع العمل بهذه القوائم.
sadim-shield-status-expired =
    .label = قوائم بتاريخ { DATETIME($date, dateStyle: "medium") }
    .description = هذه القوائم قديمة. يواصل الدرع العمل بها حتى تصل قوائم جديدة.
sadim-shield-status-none =
    .label = لا قوائم بعد
    .description = سيُنزّلها الدرع بعد قليل من تشغيل { -brand-short-name }.
sadim-shield-status-failed =
    .label = لا قوائم بعد
    .description = تعذّر التنزيل. سيحاول الدرع مرة أخرى.
sadim-shield-status-off =
    .label = الدرع متوقف
sadim-shield-status-checking =
    .label = جارٍ البحث عن قوائم جديدة

sadim-shield-check-now =
    .label = تحقّق الآن

# Variables:
#   $count (number) - How many sites are on the list
sadim-shield-exceptions =
    .label = المواقع التي أوقفت فيها الدرع
    .description =
        { $count ->
            [0] لا مواقع بعد
            [one] موقع واحد
            [two] موقعان
            [few] { $count } مواقع
            [many] { $count } موقعًا
           *[other] { $count } موقع
        }

sadim-shield-exceptions-window =
    .title = المواقع التي أوقفت فيها الدرع
sadim-shield-exceptions-desc = لا يحظر الدرع شيئًا في هذه المواقع. تبقى المواقع التي أوقفته فيها لساعة في القائمة حتى تنتهي الساعة.
