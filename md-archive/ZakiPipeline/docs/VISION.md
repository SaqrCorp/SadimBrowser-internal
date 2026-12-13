# Vision: Zaki and its pipeline

Status: draft, 2026-12-09, with the owner's decisions of the same day
(`docs/ROADMAP.md`, "Decisions"). Items still marked `[CONFIRM]` need a
decision from the owner. Numbers come from `alpha/PROVENANCE.md` and
`docs/RESEARCH.md`, where each one has a source.

## What Zaki is

Zaki (زكي) is Saqr Tech's assistant model family (`brand/SAQR_TECH.md`, section
4: "Zaki Alpha family (Instruct, Coder, Business)", status "In development").
Zaki is trained from scratch, in English and Arabic.

The first model is **Zaki 500M**: a 506.5M-parameter decoder trained by Saqr
Tech. The Hub repository is named `zaki-z1-1b-base`, but the model is not 1B
(see `alpha/PROVENANCE.md`). On 2026-12-08 its pretraining run was at step
127,000 of 200,000. That is about 8.3B of a planned 13.1B tokens. The token
counts are inferred from the batch size stated in `train_tpu.py`. The run
continues to step 200,000 (owner decision D3, 2026-12-09).

This model is the **alpha**: Saqr Tech's first model trained from scratch. It
will have flaws. Its job is to teach us what the next model needs, and to give
Zaki-Chat and Wasl a model of our own to wire up.

**Zaki weights may be released openly** (owner decision D1, revised
2026-12-09). The licence is still to confirm; Apache 2.0 is recommended
(`[CONFIRM]`, `docs/ROADMAP.md` Q2). Working files stay in private Hub
repositories named `SaqrCorp/zaki-500m-*` (D7) until a release; the alpha's
repository stays as it is.

Sidra and CGS (Contextual Generative Systems) are different: they are never
released as open weights, and none of their weights, data or code belongs in
this pipeline (AGENTS.md, section 5).

## Who it is for

People in Egypt and the wider Arabic-speaking region who work in Arabic,
English or both, and who want an assistant that runs on their own device.
The model reaches them through three Saqr Tech products:

| Product | How Zaki gets there | Today |
| --- | --- | --- |
| Zaki-Chat (mobile and desktop) | A GGUF file run on the device by llama.cpp | The app lists `saqrcorp/zaki*` Hub repositories that have a GGUF. None exists yet |
| Wasl (hosted chat) | A model entry with `family: "zaki"`, served from a notebook or an OpenAI-compatible server | The family and a status component `chat-zaki` exist; the example config entry is a placeholder |
| TWLM Playground (local evaluation) | The Python sidecar | Model ids must start with `twlm-`, so Zaki cannot load yet |

A model this size fits on a phone: at 4 to 5 bits per weight, 506.5M weights
come to roughly 0.3 GB (estimate; no GGUF has been built). Running on the device
is how Saqr Tech's second principle, "Private by default", applies to a model.

Open weights fit the Zaki-Chat row as it is built: the app finds models in
public `saqrcorp/zaki*` Hub repositories with a GGUF and downloads them to the
device. A release is what makes Zaki appear there.

## The goal

The owner's goal: **Zaki should be very good compared with models of the same
size.**

"The same size" means open base models from 135M to 1.2B parameters:
SmolLM2-135M and -360M, Qwen3-0.6B-Base, Gemma 3 270M and 1B, Llama 3.2 1B,
jais-family-590m, Falcon-H1-0.5B and Granite 4.0 350M (`docs/RESEARCH.md`,
section 1).

"Very good" has to be something we can measure and reproduce. The scoreboard is
defined in `docs/ROADMAP.md` ("How we will know"). It has three rules:

1. We run every model, Zaki and the others, ourselves, with the same harness,
   prompts and few-shot settings.
2. "Zaki beats X on Y" is said only when the gap is larger than the 95%
   confidence interval.
3. Every number in a model card is read from a result file in this repository.

### Where we stand

The models we compare against were trained on 2T to 36T tokens. Zaki 500M is
planned for 13.1B. Measured on the alpha run, two free T4 GPUs deliver about
15M tokens per hour (`docs/RESEARCH.md`, section 6; measured on Kaggle, which
we no longer use for company training, D9). Matching those models on total
tokens is out of reach. The compute plan is Google Colab for small jobs plus
Google's TPU Research Cloud for pretraining (D6), with no rented GPUs. TRC is
not available: the application was sent on 2026-05-24 and has had no reply, so
pretraining is blocked until a grant arrives and free Colab is the only
compute. That leaves these levers:

- **Arabic.** Small open models score close to chance on Arabic benchmarks:
  Llama 3.2 1B averages 30.2 and Qwen2.5-0.5B 26.6 on the Open Arabic LLM
  Leaderboard v2 (`docs/RESEARCH.md`, section 1). An Arabic share of 30 to 50%
  of a well-filtered mix is the clearest place a small model can be better
  than its peers.
- **Data quality per token.** Use educational filters (FineWeb-Edu,
  FineWeb2-HQ, FineMath), deduplicate, decontaminate, and train each token
  once (`docs/RESEARCH.md`, section 2).
- **Recipe.** A WSD schedule, so we can stop at any time and still have a
  usable model. Small ablations before the big run. Choose `best` by held-out
  loss (`docs/RESEARCH.md`, section 4).
- **A new tokenizer.** 32,768 entries with about 40% Arabic (D5), so Arabic
  text costs fewer tokens.

Distillation from other companies' models is not a lever. The founder rule
stands (D2, 2026-12-09): no teachers from other companies, open or not.

## What the pipeline is

ZakiPipeline is the repository that takes Zaki from raw text to a released
model. It covers data, tokenizer, training, evaluation, export and release, as
code that is versioned, tested and reviewed.

Today the alpha's scripts live in its Hub repository, and the training notebook
downloads them from there. This repository keeps a copy of them in `alpha/` as
a record. The pipeline described in `docs/ARCHITECTURE.md` replaces them for
the next model.

## What it is not

- It does not contain a chat interface. That is Zaki-Chat and Wasl.
- It does not host anything. Serving belongs to Wasl and the devices.
- It does not change the alpha run while that run is going.
- It does not hold or publish anything from Sidra or CGS.

## Naming

- Name each model by its parameter count rounded to one significant figure:
  "Zaki 500M". New Hub repositories follow it (D7, 2026-12-09): the private
  working repositories `SaqrCorp/zaki-500m-base` (runs) and
  `SaqrCorp/zaki-500m-data` (shards), and a release repository, proposed
  `SaqrCorp/zaki-500m` (`[CONFIRM]`, `docs/ROADMAP.md` Q4), made public at
  release. The alpha's `SaqrCorp/zaki-z1-1b-base` is left as it is.
- Use these status labels exactly as `brand/SAQR_TECH.md` gives them. Zaki is
  "In development".
- In user-facing copy, downloaded artefacts are "model files"
  (twlm-playground `docs/STYLE.md`). "Checkpoint" is fine in code and in
  internal docs like this one.

## بالعربية

زكي عائلةُ نماذجِ المساعِد من صقر تك، ونُدرّبها من الصفر على العربية والإنجليزية
معًا. أول نموذج فيها هو «زكي 500M»: نحو نصف مليار مُعامِل. اسم مستودعه على
Hugging Face يذكر «1b»، لكن حجمه الحقيقي 506.5 مليون مُعامِل. هذه نسخة ألفا،
وهي أول تدريب كامل نجريه بأنفسنا، ونعرف أنها لن تخلو من العيوب. غايتها أن
نتعلّم منها ما يحتاجه النموذج التالي. سيُكمل تدريبها حتى نهايته.

يجوز نشر أوزان زكي للعموم. لم تُحسم الرخصة بعد، ونوصي برخصة Apache 2.0. تبقى
ملفات العمل في مستودعات خاصة باسم ‎`zaki-500m-*`‎ على Hugging Face حتى الإصدار.
أما «سدرة» وأنظمة CGS فلا تُنشر أوزانها أبدًا، ولا يدخل شيء منها هذا المستودع.

نبني زكي لمن يعمل بالعربية أو الإنجليزية أو بهما معًا في مصر والمنطقة العربية،
ويريد مساعِدًا يعمل على جهازه هو، فتبقى بياناته عنده. يصل النموذج إلى الناس عبر
تطبيق «زكي شات» على الهاتف والحاسوب، ومنصة «وصل»، وبيئة TWLM Playground
للتجربة.

هدفنا أن يتفوّق زكي على النماذج المفتوحة التي تماثله حجمًا. لن نقول إنه تفوّق
إلا بنتائج قسناها بأنفسنا بالأداة نفسها والإعدادات نفسها لكل النماذج، وبفارق
يتجاوز هامش الخطأ. تدرّبت تلك النماذج على تريليونات الكلمات، ولا تتيح لنا
قدرة الحوسبة المتاحة إلا جزءًا صغيرًا من ذلك: الحوسبة الوحيدة المتاحة لنا اليوم هي
النسخة المجانية من Google Colab. وقد أرسلنا طلب الانضمام إلى برنامج
TPU Research Cloud من Google للتدريب الكبير في 24 مايو 2026، ولم يصلنا ردّ حتى الآن،
فالخطط التي تعتمد عليه متوقفة إلى أن تصلنا الموافقة. ولا ندرّب نماذج الشركة على Kaggle،
لأن شروطه تقصر الاستخدام على الأغراض الداخلية والشخصية غير التجارية، ولذلك تبقى
أوزان النسخة التجريبية التي تدرّبت عليه للاستخدام الداخلي فقط. لذلك نراهن على العربية، وعلى مُقطِّع جديد
يكون نحو 40% من نصوص تدريبه عربيًا، وعلى جودة البيانات، وعلى وصفة تدريب نختبرها
على نماذج صغيرة قبل التدريب الكبير. ولا نُعلّم زكي من نماذج شركات أخرى.

هذا المستودع هو خط الإنتاج الذي يحمل زكي من النص الخام إلى نموذج جاهز في مستودع خاص: البيانات،
والمُقطِّع، والتدريب، والتقييم، والتصدير، والإصدار.
