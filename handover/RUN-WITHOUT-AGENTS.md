# Running Saqr Tech without agents

English first, then Arabic (العربية أدناه). Written on 2026-12-15 from a live check of every product, the Cloudflare
dashboards of the kimo and SShield accounts, Blacksmith's usage for the 30 days to 2026-12-15 and every repository's
workflows. Figures marked "estimate" were not measured. Nour's own Cloudflare account was not readable for this check.

## 1. What keeps running with nobody at the keyboard

These run on Cloudflare's or GitHub's clocks. None needs a person or an agent.

| Product | What runs | When | Where |
| --- | --- | --- | --- |
| Wasl | Scheduled tasks the members set | Every minute | Cloudflare cron, Worker `wasl` (`server/wrangler.toml`) |
| Wasl | Status probe, then the waitlist mail (up to 25 emails a run, Gmail's 500 a day) | Every 5 minutes | Same Worker |
| Wasl | D1 backup | Mondays 01:40 UTC | GitHub Actions, `backup.yml` (fails today: token and key missing, OWNER-STEPS.md steps 1 and 2) |
| Nour | Feed and markets ingest | Every 15 minutes | Cloudflare cron, Worker `nour-ingest` |
| Nour | Search Worker's own clean-ups | Every 2 minutes from 00:00 to 03:59 UTC, and 04:17 | Cloudflare cron, search Worker |
| Nour | Usage watch | Daily 06:17 UTC | GitHub Actions, `usage.yml` |
| Nour | Web index build | Daily 05:23 UTC (weekly after NourSearch #171) | GitHub Actions, `web-build.yml` |
| Nour | Wikipedia, Wiktionary, links and Quran builds | The 10th (Quran the 1st) of each month | GitHub Actions |
| Community | Daily clean-up | 03:41 UTC | Cloudflare cron, backend Worker |
| SShield | Signed bundles published | 00:17, 06:17, 12:17, 18:17 UTC | GitHub Actions, `shield-publish.yml` (public repository) |
| SShield | Live check, crawler feed, site deploy, site audit | 4 times a day, every 3 hours, daily, daily | GitHub Actions (public repository) |
| SShield | Dangerous-site crawler; waitlist Worker | Every 2 hours; hourly | Cloudflare crons |
| Company site, Saqr Icons | Deploy on every push to `main` | On push | Cloudflare Workers Builds (no GitHub minutes) |
| Company site | Live check | Daily | GitHub Actions, `production.yml` |

The SShield bundles expire 30 days after they are signed (the one live on 2026-12-15 expires 2027-01-14). If
`shield-publish.yml` stops for a month, Sadim's blocker keeps its last lists but refuses expired ones. Check it
monthly (section 5).

## 2. What needs a person

- **Deploys of Wasl, Nour and Community** run from GitHub Actions after CI passes on `main`, and only while the
  repository variable `DEPLOY_ENABLED` is `true`. With no CI, deploy by hand from a computer with Node 24:
  `npm ci`, then `npx wrangler login`, then the repository's deploy command (each `docs/DEPLOYMENT.md`).
- **Sadim releases** run only when the owner starts `release.yml` by hand and approves the `release` environment.
- **TWLM Playground releases** run only by hand after twlm-playground #62 (`desktop-release.yml`, Run workflow).
- **Keys and secrets** are only ever set by the owner (`SECRETS.md`).
- **Model training** (Zaki, TWLM, CGS, D-MoE) runs only when a person opens the Colab notebook.

## 3. The CI runners and the billing block

Until 2026-12-15 every private repository ran its checks on Blacksmith: 5,931 jobs and 12,819 runtime minutes in 30
days, $157.24. SadimBrowser ($69.44, before it went public), twlm-playground ($34.88) and Wasl ($29.11) were most of
it. Blacksmith charges a card; the budget is $0.

GitHub Free gives the whole organisation 2,000 minutes a month for private repositories on `ubuntu-24.04` (2 vCPUs).
Windows minutes count twice, macOS ten times, and each job is rounded up to a whole minute. Public repositories
(SadimBrowser, SShield-Extended, icons) use GitHub's runners for free.

**Today GitHub refuses every hosted job in SaqrCorp's private repositories** with "recent account payments have failed
or your spending limit needs to be increased". Only the owner can fix it, in GitHub, Organisation settings, Billing
and plans (section 6). Until then, the pull requests below would stop CI and the deploys that wait for it.

One pull request per repository moves CI to `ubuntu-24.04`, sized to fit the 2,000 minutes. None is merged.

| Repository | Pull request | Minutes a month (estimate) |
| --- | --- | --- |
| NourSearch | #171 (web build weekly) | 500 to 630, at most about 810 |
| Wasl | #278 | about 350 |
| twlm-playground | #62 (releases by hand, macOS opt-in) | 140 to 270, plus 70 to 90 per macOS build |
| saqrcorp.github.io | #89 | 90 to 165 |
| -Community | #27 | about 68 |
| ZakiPipeline | #17 | 15 to 60 |
| Zaki-Chat | #31 | 15 to 40, plus Dependabot |
| twlm-model-dev | #22 | 10 to 30 |
| D-MoE-Research | #19 | 10 to 30, plus up to 180 per E0 run |
| CGS-Research | #24 | 5 to 15, plus up to 60 per CPU run |
| SadimBrowser-internal | #71 (every job skipped here) | 0, plus 1 to 2 per push |
| icons.saqrtech.github.io | #31 (public) | free |
| **Total of the private ones** | | **about 1,150 to 1,650 in a typical month** |

The reserve is small. If the minutes run out, GitHub stops jobs until the 1st of next month. The cheapest ways to
save: fewer Dependabot runs (monthly instead of weekly), no macOS builds, and running research jobs on Colab.
Making a repository public makes its minutes free, but only for code that may be public (never Sidra or CGS weights).

## 4. Making a change without an agent

1. Clone the repository and read its `README.md` and `AGENTS.md`. The "Commands" table there lists install and
   checks. Every web project uses Node 24 (`.node-version`).
2. Make a branch, change the code, and run the "all checks" command from that table (for example `npm run check`).
3. Push the branch and open a pull request. CI runs once billing works.
4. Merge. Wasl, Nour and Community deploy themselves after CI passes on `main`; the company site and icons deploy
   through Cloudflare Workers Builds.
5. Open the live page in English and Arabic and check the change.

To undo a bad deploy:

| Product | How |
| --- | --- |
| Wasl | `npx wrangler rollback <version id> -m "Why"` in `server/`; the deploy's job summary gives the id (Wasl `docs/PIPELINE.md`) |
| Nour | `npx wrangler rollback` to the version labelled `main@<commit>` (NourSearch `docs/DEPLOYMENT.md`, "Rollback") |
| Community | Actions, "Roll back on Cloudflare", Run workflow |
| Company site, icons | Cloudflare dashboard, Workers, the Worker, Deployments, roll back |
| Sadim updates | Actions, `publish-updates.yml`, Run workflow with `halt` (empties a channel at once) |

## 5. Monthly checklist for the owner

1. GitHub, Organisation settings, Billing and plans: minutes used this month (stay under 2,000) and no failed
   payment.
2. Blacksmith dashboard (app.blacksmith.sh): no new charges once the pull requests above are merged.
3. Cloudflare dashboard, each account, Workers and Pages, Overview: requests under 100,000 a day. On 2026-12-15 the
   peak was 11,757 a day on kimo and 3,501 on SShield.
4. Cloudflare, Storage and databases, D1: rows written under 100,000 a day (peak 9,375 on kimo), and Workers AI under
   10,000 neurons a day (peak 3,079).
5. https://wasl.saqrcorp.tech/status: everything operational.
6. https://nour.saqrcorp.tech/api/v1/health: `ok`. Feeds that keep failing (arabnews returned 403 for 138 runs on
   2026-12-15) can be paused in NourSearch `sources/feeds.json`.
7. https://sadim-shield.sqr.workers.dev/manifest.json: `expires` is more than two weeks away.
8. GitHub, each repository, Actions: no red scheduled runs (Wasl backup, Nour builds, SShield publish).
9. `public/.well-known/security.txt` on the company site expires 2027-12-01: renew it a month before.
10. The `saqrcorp.tech` domain renewal date at the registrar.

## 6. Click by click: fix GitHub billing

1. Sign in to github.com as the SaqrCorp owner.
2. Click your picture, top right, then "Your organizations", then SaqrCorp, then "Settings".
3. In the left menu, "Billing and plans" (under Billing and licensing).
4. If it shows a failed payment, open "Payment information" and update or remove the card. On GitHub Free no card is
   needed for the 2,000 included minutes.
5. Open "Budgets and alerts" (or "Spending limit"). For Actions, set the budget to $0 with "Stop usage when budget
   limit is reached" ticked. Included minutes still run; nothing extra is charged.
6. Open any private repository, Actions, and re-run the last failed job. If it starts, billing is fixed.
7. Then review and merge the pull requests in section 3, one at a time, Wasl and Community first, NourSearch last.

---

# تشغيل صقر تك من دون وكلاء

كُتب في ١٥ ديسمبر ٢٠٢٦ بعد فحص حيّ لكل منتج، ولوحتي Cloudflare لحسابَي kimo وSShield، واستهلاك Blacksmith في الثلاثين
يومًا السابقة، وملفات سير العمل في كل مستودع. ما وُصف بأنه «تقدير» لم يُقَس. لم يكن حساب Cloudflare الخاص بنور متاحًا
لهذا الفحص.

## ١. ما يعمل وحده من دون أحد

هذه تعمل على مواعيد Cloudflare أو GitHub، ولا تحتاج إلى شخص ولا إلى وكيل.

| المنتج | ما الذي يعمل | متى | أين |
| --- | --- | --- | --- |
| وصل | المهام المجدولة التي يضبطها الأعضاء | كل دقيقة | جدولة Cloudflare، العامل `wasl` |
| وصل | فحص الحالة ثم رسائل قائمة الانتظار (حتى ٢٥ رسالة كل مرة، و٥٠٠ في اليوم من Gmail) | كل ٥ دقائق | العامل نفسه |
| وصل | نسخة احتياطية من D1 | أيام الاثنين ٠١:٤٠ بتوقيت UTC | GitHub Actions، `backup.yml` (تفشل اليوم لنقص الرمز والمفتاح، الخطوتان ١ و٢ في OWNER-STEPS.md) |
| نور | جلب الأخبار والأسواق | كل ١٥ دقيقة | جدولة Cloudflare، العامل `nour-ingest` |
| نور | تنظيف عامل البحث | كل دقيقتين من ٠٠:٠٠ إلى ٠٣:٥٩، ثم ٠٤:١٧ | جدولة Cloudflare |
| نور | مراقبة الاستهلاك | يوميًا ٠٦:١٧ | GitHub Actions، `usage.yml` |
| نور | بناء فهرس الويب | يوميًا ٠٥:٢٣ (أسبوعيًا بعد NourSearch #171) | GitHub Actions |
| نور | بناء ويكيبيديا وويكاموس والروابط والقرآن | يوم ١٠ من كل شهر (القرآن يوم ١) | GitHub Actions |
| المجتمع | تنظيف يومي | ٠٣:٤١ | جدولة Cloudflare |
| SShield | نشر الحزم الموقّعة | ٠٠:١٧ و٠٦:١٧ و١٢:١٧ و١٨:١٧ | GitHub Actions، مستودع عام |
| SShield | الفحص الحي، وتغذية الزاحف، ونشر الموقع، وتدقيقه | ٤ مرات يوميًا، وكل ٣ ساعات، ويوميًا، ويوميًا | GitHub Actions، مستودع عام |
| SShield | زاحف المواقع الخطرة؛ عامل قائمة الانتظار | كل ساعتين؛ كل ساعة | جدولة Cloudflare |
| موقع الشركة وSaqr Icons | النشر مع كل دفع إلى `main` | عند الدفع | Cloudflare Workers Builds، بلا دقائق GitHub |
| موقع الشركة | فحص الموقع الحي | يوميًا | GitHub Actions، `production.yml` |

تنتهي صلاحية حزم SShield بعد ٣٠ يومًا من توقيعها (الحزمة الحالية تنتهي في ١٤ يناير ٢٠٢٧). إذا توقف
`shield-publish.yml` شهرًا، يحتفظ مانع سديم بآخر قوائمه لكنه يرفض المنتهية. افحصه كل شهر (القسم ٥).

## ٢. ما يحتاج إلى شخص

- **نشر وصل ونور والمجتمع** يجري من GitHub Actions بعد نجاح الفحوص على `main`، وفقط ما دام المتغير `DEPLOY_ENABLED`
  قيمته `true`. إن توقفت الفحوص فانشر يدويًا من حاسوب عليه Node 24: `npm ci`، ثم `npx wrangler login`، ثم أمر النشر في
  ملف `docs/DEPLOYMENT.md` لكل مستودع.
- **إصدارات سديم** لا تبدأ إلا حين يشغّل المالك `release.yml` بيده ويوافق على بيئة `release`.
- **إصدارات TWLM Playground** تصبح يدوية فقط بعد twlm-playground #62.
- **المفاتيح والأسرار** يضبطها المالك وحده (`SECRETS.md`).
- **تدريب النماذج** (زكي، TWLM، CGS، D-MoE) لا يجري إلا حين يفتح شخص دفتر Colab.

## ٣. خوادم الفحص وحجب الفوترة

حتى ١٥ ديسمبر ٢٠٢٦ كانت كل المستودعات الخاصة تشغّل فحوصها على Blacksmith: ٥٬٩٣١ مهمة و١٢٬٨١٩ دقيقة تشغيل في ٣٠ يومًا،
بكلفة ١٥٧٫٢٤ دولارًا. أكبرها سديم (٦٩٫٤٤ دولارًا قبل أن يصبح عامًا) وTWLM Playground (٣٤٫٨٨) ووصل (٢٩٫١١). Blacksmith
يخصم من بطاقة، والميزانية صفر.

خطة GitHub المجانية تعطي المنظمة كلها ٢٬٠٠٠ دقيقة في الشهر للمستودعات الخاصة على `ubuntu-24.04` بمعالجين. دقيقة Windows
تُحسب دقيقتين، ودقيقة macOS عشر دقائق، وكل مهمة تُقرَّب إلى دقيقة كاملة. المستودعات العامة (SadimBrowser وSShield-Extended
وicons) مجانية.

**اليوم يرفض GitHub كل مهمة على خوادمه في مستودعات SaqrCorp الخاصة** برسالة تقول إن آخر عمليات الدفع فشلت أو إن حد الإنفاق
يحتاج إلى رفع. لا يصلح هذا إلا المالك، من إعدادات المنظمة، «Billing and plans» (القسم ٦). وحتى يُصلَح، فإن دمج طلبات السحب
أدناه يوقف الفحوص والنشر الذي ينتظرها.

لكل مستودع طلب سحب ينقل الفحوص إلى `ubuntu-24.04` بحجم يناسب ٢٬٠٠٠ دقيقة. لم يُدمج أي منها.

| المستودع | طلب السحب | الدقائق في الشهر (تقدير) |
| --- | --- | --- |
| NourSearch | #171 (بناء الويب أسبوعيًا) | ٥٠٠ إلى ٦٣٠، وحده الأقصى نحو ٨١٠ |
| Wasl | #278 | نحو ٣٥٠ |
| twlm-playground | #62 (الإصدار يدويًا، وmacOS باختيار) | ١٤٠ إلى ٢٧٠، و٧٠ إلى ٩٠ لكل بناء macOS |
| saqrcorp.github.io | #89 | ٩٠ إلى ١٦٥ |
| -Community | #27 | نحو ٦٨ |
| ZakiPipeline | #17 | ١٥ إلى ٦٠ |
| Zaki-Chat | #31 | ١٥ إلى ٤٠، مع تحديثات Dependabot |
| twlm-model-dev | #22 | ١٠ إلى ٣٠ |
| D-MoE-Research | #19 | ١٠ إلى ٣٠، وحتى ١٨٠ لكل تشغيل E0 |
| CGS-Research | #24 | ٥ إلى ١٥، وحتى ٦٠ لكل تشغيل على المعالج |
| SadimBrowser-internal | #71 (كل المهام تُتخطّى هنا) | صفر، ودقيقة أو دقيقتان لكل دفع |
| icons.saqrtech.github.io | #31 (عام) | مجاني |
| **مجموع الخاصة** | | **نحو ١٬١٥٠ إلى ١٬٦٥٠ في شهر عادي** |

الاحتياطي صغير. إن نفدت الدقائق أوقف GitHub المهام حتى أول الشهر التالي. أرخص طرق التوفير: تحديثات Dependabot شهرية بدل
أسبوعية، وبلا بناء macOS، وتشغيل أبحاث النماذج على Colab. جعل المستودع عامًا يجعل دقائقه مجانية، لكن فقط لشيفرة يجوز نشرها
(لا أوزان سدرة ولا CGS أبدًا).

## ٤. إجراء تغيير من دون وكيل

١. انسخ المستودع واقرأ `README.md` و`AGENTS.md`. جدول «Commands» فيهما يذكر التثبيت والفحوص. كل مشاريع الويب تستعمل Node 24.
٢. أنشئ فرعًا، وعدّل الشيفرة، وشغّل أمر «كل الفحوص» من الجدول (مثل `npm run check`).
٣. ادفع الفرع وافتح طلب سحب. تعمل الفحوص بعد إصلاح الفوترة.
٤. ادمج. وصل ونور والمجتمع تنشر نفسها بعد نجاح الفحوص على `main`، وموقع الشركة والأيقونات عبر Cloudflare Workers Builds.
٥. افتح الصفحة الحية بالعربية والإنجليزية وتأكد من التغيير.

للتراجع عن نشر سيئ:

| المنتج | الطريقة |
| --- | --- |
| وصل | `npx wrangler rollback <version id> -m "Why"` داخل `server/`، ورقم النسخة في ملخص مهمة النشر |
| نور | `npx wrangler rollback` إلى النسخة الموسومة `main@<commit>` |
| المجتمع | Actions ثم «Roll back on Cloudflare» ثم Run workflow |
| موقع الشركة والأيقونات | لوحة Cloudflare، Workers، العامل، Deployments، ثم التراجع |
| تحديثات سديم | Actions ثم `publish-updates.yml` ثم Run workflow مع `halt` (يفرغ القناة فورًا) |

## ٥. قائمة المالك الشهرية

١. GitHub، إعدادات المنظمة، «Billing and plans»: الدقائق المستهلكة هذا الشهر (أقل من ٢٬٠٠٠) ولا دفعة فاشلة.
٢. لوحة Blacksmith: لا رسوم جديدة بعد دمج طلبات السحب أعلاه.
٣. لوحة Cloudflare لكل حساب، «Workers and Pages»: الطلبات أقل من ١٠٠٬٠٠٠ في اليوم. في ١٥ ديسمبر كانت الذروة ١١٬٧٥٧ على kimo
   و٣٬٥٠١ على SShield.
٤. Cloudflare، D1: الصفوف المكتوبة أقل من ١٠٠٬٠٠٠ في اليوم (الذروة ٩٬٣٧٥)، وWorkers AI أقل من ١٠٬٠٠٠ نيورون (الذروة ٣٬٠٧٩).
٥. https://wasl.saqrcorp.tech/status: كل الأجزاء تعمل.
٦. https://nour.saqrcorp.tech/api/v1/health: `ok`. المصادر التي تفشل باستمرار (أعاد arabnews الرمز 403 في ١٣٨ تشغيلًا) يمكن
   إيقافها في `sources/feeds.json`.
٧. https://sadim-shield.sqr.workers.dev/manifest.json: تاريخ `expires` بعد أكثر من أسبوعين.
٨. GitHub، كل مستودع، Actions: لا تشغيلات مجدولة حمراء (نسخ وصل الاحتياطي، وبناء نور، ونشر SShield).
٩. ملف `security.txt` في موقع الشركة ينتهي في ١ ديسمبر ٢٠٢٧: جدّده قبلها بشهر.
١٠. موعد تجديد نطاق `saqrcorp.tech` لدى المسجّل.

## ٦. خطوة بخطوة: إصلاح فوترة GitHub

١. سجّل الدخول إلى github.com بحساب مالك SaqrCorp.
٢. اضغط صورتك أعلى الصفحة، ثم «Your organizations»، ثم SaqrCorp، ثم «Settings».
٣. من القائمة الجانبية اختر «Billing and plans».
٤. إن ظهرت دفعة فاشلة فافتح «Payment information» وحدّث البطاقة أو احذفها. الخطة المجانية لا تحتاج إلى بطاقة للدقائق
   المشمولة وعددها ٢٬٠٠٠.
٥. افتح «Budgets and alerts» (أو «Spending limit»)، واجعل ميزانية Actions صفرًا مع تفعيل إيقاف الاستخدام عند بلوغ الحد.
   تبقى الدقائق المشمولة تعمل ولا يُخصم شيء إضافي.
٦. افتح أي مستودع خاص، ثم Actions، وأعد تشغيل آخر مهمة فاشلة. إن بدأت فقد أُصلحت الفوترة.
٧. بعدها راجع طلبات السحب في القسم ٣ وادمجها واحدًا واحدًا: وصل والمجتمع أولًا، ونور آخرًا.
