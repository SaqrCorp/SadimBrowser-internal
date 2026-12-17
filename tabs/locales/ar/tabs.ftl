# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

## قائمة التبويب

sadim-tabs-context-vertical-on =
    .label = شغّل التبويبات العمودية
    .accesskey = ع
sadim-tabs-context-vertical-off =
    .label = أوقف التبويبات العمودية
    .accesskey = ع

## الإعدادات، تحت «تخطيط المتصفح»

sadim-focus-setting =
    .label = وضع التركيز
    .description = تأخذ الصفحة النافذة كلها: تختفي التبويبات ويصير شريط الأدوات سطرًا واحدًا يبقى فيه العنوان. يشغّله Ctrl+Shift+F ويوقفه.
sadim-focus-setting-reveal-line =
    .label = أظهِر تبويباتك وأدواتك حين يستقر المؤشر على السطر
# مع التبويبات العمودية فقط.
sadim-focus-setting-reveal-edge =
    .label = أظهِر الشريط الجانبي حين يستقر المؤشر على حافة النافذة
# مع التبويبات العمودية فقط.
sadim-tabs-setting-spaces =
    .label = المساحات
    .description = مجموعات منفصلة من التبويبات، لكل منها اسم ولون وأيقونة، أسفل الشريط الجانبي.

## وضع التركيز: سطر القراءة وقوائمه وتلميح الاستعمال الأول

# $count (Number) - عدد التبويبات في هذه النافذة.
# $label (String) - العدد نفسه كما يظهر على الزر.
sadim-focus-tabs =
    .label = { $label }
    .tooltiptext =
        { $count ->
            [zero] لا تبويبات
            [one] تبويب واحد: اعرضه
            [two] تبويبان: اعرضهما
            [few] { $count } تبويبات: اعرضها
            [many] { $count } تبويبًا: اعرضها
           *[other] { $count } تبويب: اعرضها
        }
    .aria-label =
        { $count ->
            [zero] لا تبويبات
            [one] تبويب واحد: اعرضه
            [two] تبويبان: اعرضهما
            [few] { $count } تبويبات: اعرضها
            [many] { $count } تبويبًا: اعرضها
           *[other] { $count } تبويب: اعرضها
        }
# $shortcut (String) - المفتاح الذي يشغّل وضع التركيز ويوقفه، كما تكتبه القوائم.
sadim-focus-leave =
    .label = الخروج من وضع التركيز
    .tooltiptext = الخروج من وضع التركيز ({ $shortcut })
sadim-focus-menu =
    .label = وضع التركيز
    .accesskey = ك
# $shortcut (String) - المفتاح الذي يشغّل وضع التركيز ويوقفه، كما تكتبه القوائم.
sadim-focus-hint = وضع التركيز مُفعَّل. يبقى العنوان هنا. أشِر إلى هذا السطر لترى تبويباتك وأدواتك، أو اضغط { $shortcut } للخروج.
sadim-focus-hint-leave =
    .label = الخروج من وضع التركيز
sadim-focus-hint-close =
    .label = إغلاق
# اسم الموقع على سطر التركيز؛ النقر عليه يُظهر العنوان كاملًا محدّدًا لتحريره.
sadim-focus-host =
    .title = تحرير العنوان

## مبدّل المساحات أسفل الشريط الجانبي

sadim-spaces-toolbar =
    .aria-label = المساحات
sadim-space-main =
    .title = الرئيسية
    .aria-label = الرئيسية
sadim-space-button =
    .title = { $name }
    .aria-label = { $name }
sadim-spaces-add =
    .title = مساحة جديدة
    .aria-label = مساحة جديدة
sadim-space-new-name = مساحة { $number }
sadim-space-menu-edit =
    .label = عدّل المساحة
    .accesskey = ع
sadim-space-menu-remove =
    .label = أزِل المساحة
    .accesskey = ز
