# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# Sadim overlay for browser/browser/preferences/preferences.ftl, after the en-US overlay. [CONFIRM] native review.

data-collection =
    .label = جمع البيانات في { -brand-short-name }
    .description = لا يرسل { -brand-short-name } أي بيانات تقنية أو بيانات تفاعل، ولا إشارات استخدام أو دراسات. ولا يرسل ملخّص انهيار إلا إذا سمحت بذلك.
    .searchkeywords = قياس عن بعد

data-collection-backlogged-crash-reports =
    .label = أرسل ملخّصات الانهيار دون أن تسألني
    .description = يضم الملخّص الإصدار والنظام والموضع الذي انهار فيه { -brand-short-name } من شيفرته، ولا يضم عناوين الصفحات ولا شيئًا من الذاكرة.
    .accesskey = س

collection-backlogged-crash-reports2 =
    .label = أرسل ملخّصات الانهيار دون أن تسألني
    .accesskey = س
collection-backlogged-crash-reports-description = يضم الملخّص الإصدار والنظام والموضع الذي انهار فيه { -brand-short-name } من شيفرته، ولا يضم عناوين الصفحات ولا شيئًا من الذاكرة.

account-sync-section =
    .heading = عام

pane-account-sync-title2 = عام
    .title = عام

is-default-browser-2 =
    .message = { -brand-short-name } هو متصفحك المبدئي.

is-not-default-browser-2 =
    .message = { -brand-short-name } ليس متصفحك المبدئي.

# Mozilla's Arabic has no translation of this message yet, so Firefox showed it in English; added here.
security-privacy-status-trackers-label = { $trackerCount ->
        [zero] لم يُحجب أي متعقّب خلال الشهر الماضي
        [one] حُجب متعقّب واحد خلال الشهر الماضي
        [two] حُجب متعقّبان خلال الشهر الماضي
        [few] حُجبت { $trackerCount } متعقّبات خلال الشهر الماضي
        [many] حُجب { $trackerCount } متعقّبًا خلال الشهر الماضي
       *[other] حُجب { $trackerCount } متعقّب خلال الشهر الماضي
    }

# The section names without the space Mozilla's Arabic leaves after «و», which Arabic writes joined to the next word.

pane-privacy-title3 = الخصوصية والأمان
    .title = الخصوصية والأمان

pane-privacy-section =
    .heading = الخصوصية والأمان

# Settings, Search: the page heading is the section's name, «البحث», as in the list of sections, not the verb «ابحث».

search-section =
    .heading = البحث

# The privacy card's update line: the About window's words, without Mozilla's «أكثر أمانًا».

security-privacy-status-up-to-date-label = { -brand-short-name } مُحدَّث

# The protections dashboard row in plain words, with this file's word for trackers.

preferences-etp-status-protections-dashboard-link =
    .label = اعرض لوحة الحماية
    .description = اطّلع على المتعقّبات التي حظرها { -brand-short-name }: متعقّبات وسائل التواصل الاجتماعي وأدوات البصمة الرقمية وبرمجيات تعدين العملات الرقمية.

# Settings, Search: the address bar group, in DESIGN.md's word «شريط العنوان».

addressbar-header-1 =
    .label = شريط العنوان
    .description = اختر الاقتراحات التي تظهر في شريط العنوان.

# DNS over HTTPS: Sadim turns off Mozilla's rollout by region, so «المبدئي» uses the system's DNS until the user
# chooses «مخصّص». Mozilla's Arabic also gave «مخصّص» the description of «المبدئي»; it gets its own here.

preferences-doh-overview-default =
    .label = المبدئي
    .description = استخدم نظام أسماء النطاقات (DNS) في جهازك. لا يستخدم { -brand-short-name } DNS الآمن إلا إذا اخترت «مخصّص».

preferences-doh-radio-default =
    .label = المبدئي
    .description = استخدم نظام أسماء النطاقات (DNS) في جهازك. لا يستخدم { -brand-short-name } DNS الآمن إلا إذا اخترت «مخصّص»

preferences-doh-radio-custom =
    .label = مخصّص
    .description = استخدم دائمًا DNS آمنًا مع التحكم في مزوّد الخدمة وسلوك التراجع
