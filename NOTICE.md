# المصادر والتراخيص | Third-party notices

كل ما في هذا المستودع من نص قرآني أو تخطيط مصحف أو خطوط أو تفسير أو أذكار هو ملك أصحابه، ومستخدم هنا وفق شروطهم المذكورة أدناه. كود التطبيق وحده هو ما يخص المؤلف.

Everything below belongs to its owners and is used here under the terms listed. Only the app code itself belongs to the author.

---

## 1. النص القرآني | Quran text

**Tanzil Quran Text (Uthmani)**

- Copyright (C) 2007-2021 Tanzil Project
- License: Creative Commons Attribution 3.0
- https://tanzil.net/docs/text_license
- الشرط: يُسمح بنسخ النص وتوزيعه حرفيًا كما هو، **ولا يجوز تغييره**. النص في `app/assets/data/quran.js` منقول حرفيًا.

## 2. تخطيط المصحف | Mushaf page layout

**QUL — KFGQPC V4 layout (1441H print)**, Quranic Universal Library

- License: Creative Commons Attribution 4.0 International (CC BY 4.0)
- https://qul.tarteel.ai/resources/mushaf-layout/kfgqpc-v4-layout-1441h-print?tab=licence
- https://creativecommons.org/licenses/by/4.0/
- التغيير الذي أُجري (معلن كما يشترط الترخيص): التطبيق لا يعرض صور الصفحات المطبوعة، بل يبني كل صفحة من النص الحي بخط حفص، ويوزّع الكلمات على السطور بقياس عرض الكلمة في الخط الأصلي، مع أدوات قراءة خاصة بالتطبيق (تكبير، ملء الشاشة، تقليب). ملف الإفادة موجود أيضًا في `app/assets/data/mushaf-LAYOUT-CREDIT.txt`.

## 3. الخطوط | Fonts

| الخط | المالك | الترخيص |
| --- | --- | --- |
| KFGQPC Hafs V3.0 (`KFGQPC-Hafs-V30.ttf`) | King Fahd Glorious Quran Printing Complex (KFGQPC) | ترخيص المستخدم النهائي الإلكتروني الخاص بالمجمع، منسوخ في `app/assets/fonts/KFGQPC-Hafs-V30-LICENSE.txt`. يسمح بالاستخدام والنسخ والتوزيع مجانًا بشرط عدم البيع أو التعديل أو فك الترميز. المصدر: https://qurancomplex.gov.sa/fonts/hafs |
| Amiri, Amiri Quran | The Amiri Project Authors | SIL Open Font License 1.1 |
| Noto Naskh Arabic (`QuranNaskh.ttf`) | Google LLC | SIL Open Font License 1.1 |
| Tajawal | Boutros International | SIL Open Font License 1.1 |

نص رخصة SIL OFL 1.1 كامل في `app/assets/fonts/OFL.txt`.

## 4. التفسير | Tafsir

**«المختصر في تفسير القرآن الكريم»** — QuranEnc.com، الإصدار 1.0.0، آخر تحديث 2017-02-15.

- المصدر: https://quranenc.com/ar/browse/arabic_mokhtasar
- شروط إعادة النشر: https://quranenc.com/ar/home/about/conditions
- الشروط كما وردت، وكلها مطبقة هنا: عدم التعديل أو الإضافة أو الحذف على المحتوى؛ الإشارة بوضوح للناشر وللمصدر QuranEnc.com؛ ذكر رقم الإصدار عند إعادة النشر؛ إفادة المصدر بأي ملاحظة على الترجمة؛ تطوير الترجمات وفق النسخ الجديدة الصادرة من المصدر.
- النص في `app/assets/data/tafsir.js` منقول كما ورد من المصدر دون تغيير. رقم الإصدار مذكور في رأس الملف، ويظهر في التطبيق أسفل لوحة التفسير مع اسم المصدر.
- ملاحظة عرض فقط: التطبيق يستبدل شكل الأرقام 0-9 بـ ٠-٩ عند الرسم على الشاشة؛ الملف المحفوظ يحتفظ بأرقام المصدر كما هي.

## 5. الأذكار | Azkar

**حصن المسلم** — الشيخ سعيد بن علي بن وهف القحطاني. النصوص من `Morning-And-Evening-Adhkar-DB` (رخصة MIT) وترجماتها من hisnmuslim.com، كما هو مذكور في رأس `app/assets/data/azkar.js`.

**أبواب الأذكار المتنوعة** في `app/assets/data/azkar-extra.js` منقولة حرفيًا من واجهة الناشر نفسه: `https://hisnmuslim.com/api/ar/<chapter>.json` — الأبواب ١، ٢، ٣، ٤، ٥، ٦، ٧، ٨، ٩، ١٠، ١١، ١٢، ١٣، ١٤، ١٥، ٢٥، ٢٦، ٢٨، ٣٢، ٣٣، ٣٤، ٣٥، ٤١، ٤٣، ٤٧، ٤٨، ٤٩، ٦١، ٦٢، ٦٣، ٦٤، ٦٥، ٦٩، ٧٠، ٧٧، ٨٢، ٩٥، ٩٦، ٩٧، ٩٨، ١٠٤، ١٠٥، ١٢٤، ١٢٩. الموقع لا ينشر نصًّا للترخيص؛ والنص منسوب إلى الكتاب ومؤلفه، والتطبيق مجاني وغير تجاري. الملف مولَّد آليًا ولا يُحرَّر يدويًا.

## 6. التلاوات | Recitations

التلاوات الصوتية للقرآن (المنشاوي، الحصري، عبد الباسط، وغيرهم) تُبثّ من خوادم عامة عبر الشبكة ولا تُحزم داخل التطبيق. التطبيق لا يدّعي أي حق عليها.

## 7. أصوات الأذان | Adhan recordings

ملفات الأذان الأربعة في `app/assets/audio/` (الحرم المكي، الحرم المدني، ناصر القطامي، مشاري العفاسي) مسجّلة من إذاعات عامة، ولا يوجد لها ترخيص مكتوب موثق. هي موجودة هنا لأنها تُوزَّع فعلاً داخل ملف APK. إن كنت تنشر هذا المستودع على نطاق واسع وتريد تجنّب أي إشكال، استبدلها بتسجيلات لديك حق نشرها، أو احذف المجلد — التطبيق يعمل بدونها ويظهر رسالة "تعذّر تشغيل الأذان" عند غياب الملف.

## 8. الشعار والرسومات | Logo and artwork

`art/` و`app/res/mipmap-*` و`app/assets/img/logo-mark.png` من عمل صاحب التطبيق.
