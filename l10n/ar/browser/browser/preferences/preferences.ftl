# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

# Sadim overlay for browser/browser/preferences/preferences.ftl, after the en-US overlay. [CONFIRM] native review.

data-collection =
    .label = جمع البيانات في { -brand-short-name }
    .description = لا يرسل { -brand-short-name } أي بيانات تقنية أو بيانات تفاعل، ولا إشارات استخدام أو دراسات أو تقارير أعطال، فهذا الإصدار مبنيّ من دونها.
    .searchkeywords = قياس عن بعد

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
