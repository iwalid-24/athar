# أثر | Athar

تطبيق أندرويد عربي للقرآن الكريم والأذكار والسبحة ومواقيت الصلاة. واجهة عربية أولًا، وضع ليلي أسود (AMOLED) بلمسات ذهبية، ويعمل بدون إنترنت فيما عدا التلاوات الصوتية.

An Arabic-first Android app for the Quran, daily azkar, tasbih and prayer times. Night-mode black (AMOLED) interface with gold accents; everything works offline except the streamed recitations.

**[⬇ نزّل آخر إصدار جاهز للتثبيت](https://github.com/iwalid-24/athar/releases/latest)** — ملف APK واحد، مش محتاج تبني حاجة.

**[⬇ Download the latest release](https://github.com/iwalid-24/athar/releases/latest)** — a ready-to-install APK, no build needed.

![مواقيت الصلاة](docs/home.png)

---

## المزايا | Features

**مواقيت الصلاة**
- حساب فلكي حسب إحداثيات المدينة أو موقعك الحالي، وطرق حساب متعددة ومذهب للعصر.
- أوقات إضافية: الضحى، نهاية الثلث الأول، بداية الثلث الأخير (القيام)، الوتر.
- التاريخ الهجري والميلادي، وعدّاد تنازلي للصلاة القادمة.
- أذان يعمل والتطبيق مفتوح، وتنبيهات أذكار الصباح والمساء.
- ودجت بثلاثة مقاسات، بشفافية قابلة للضبط وأرقام عربية أو إنجليزية مستقلة عن أرقام التطبيق.

**القرآن**
- مصحف بخط حفص (مجمع الملك فهد) وتخطيط صفحات مصحف المدينة ١٤٤١هـ، نص حي قابل للتحديد والتكبير، ووضع قراءة بملء الشاشة.
- بحث في الآيات والسور، علامة قراءة، وحفظ موضع القراءة.
- تلاوات صوتية لعدة قرّاء (تُبثّ عبر الشبكة).
- التلاوة تنتقل تلقائيًا إلى السورة التالية عند انتهاء السورة.
- أسماء السور مقسّمة على ثلاثين جزءًا، بفاصل لكل جزء يذكر السورة والآية التي يبدأ منها.
- اضغط رقم الآية ليُفتح تفسيرها من داخل التطبيق بدون إنترنت.

**القبلة**
- بوصلة حقيقية من حسّاسات الجهاز (rotation vector، أو مقياس التسارع + المغناطيسية)، مع اتجاه القبلة بالدرجات من الشمال، وتنبيه عندما يكون الجهاز على الاتجاه.
- تتعامل بصراحة مع الجهاز الذي لا يحتوي على بوصلة أو الذي قراءته ضعيفة.

**الأذكار والسبحة**
- أذكار الصباح والمساء بعدّاد وتقدّم يومي.
- واحد وعشرون بابًا للأذكار على شكل أزرار — النوم، الوضوء، المسجد والصلاة، الأذان، الهم والكرب، الخلاء، المنزل، الثوب، السفر، السوق، المريض، الدين، الاستخارة، الاستغفار، العطاس، الوتر، المولود، المطر والريح والرعد، الطعام، الغضب، وأذكار الصباح والمساء — نصوصها من «حصن المسلم» حرفيًا.
- ترتيب الأبواب وأذكار الصباح والمساء بالسحب، مع أنيميشن سلس، ويُحفظ الترتيب.
- سبحة بأهداف وأذكار مخصصة، وورد يومي وخطة ختمة.
- إشعار داخل التطبيق لما تنزل نسخة جديدة، مع زر تحميل.

---

## البناء | Building

المتطلبات | Requirements:

- JDK 8 أو أحدث (`javac`, `keytool`)
- Android SDK يحتوي على `build-tools` (34.x) و`platforms/android-34`
- `zip`
- المتغير `ANDROID_HOME` أو `ANDROID_SDK_ROOT` مضبوط على مسار الـ SDK

Build:

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
./build.sh
```

ينتج `build/Athar.apk`. السكربت يستخدم أدوات الـ SDK مباشرة (`aapt2` + `javac` + `d8` + `zipalign` + `apksigner`) ولا يحتاج Gradle.

The script builds with the SDK build tools directly and needs no Gradle. It prints the version it built and the APK path.

### الإصدار | Version

رقم الإصدار في `app/AndroidManifest.xml`، ويمكن تجاوزه من البيئة:

```bash
VERSION_CODE=30 VERSION_NAME=3.12.9 ./build.sh
```

### التوقيع | Signing

السكربت لا يوقّع إلا إذا وُجد مفتاحك، ولا ينشئ مفاتيح ولا يخزّن كلمات مرور:

```bash
export ATHAR_KEYSTORE="$HOME/.android-keys/athar-release.jks"
export ATHAR_KS_PASS='...'        # كلمة مرور المفتاح
export ATHAR_KEY_ALIAS='athar'
./build.sh
```

بدون هذه المتغيرات يُبنى APK غير موقّع في `build/Athar-unsigned.apk`، وهو صالح للتجربة فقط ولا يُثبَّت فوق نسخة موقّعة.

**مهم:** احتفظ بملف المفتاح ونسخة احتياطية منه في مكانين. لو ضاع المفتاح لن تستطيع إصدار تحديث يُثبَّت فوق النسخ الموزَّعة، وسيضطر المستخدمون لحذف التطبيق وتثبيته من جديد. لا تضع المفتاح ولا كلمة مروره في هذا المستودع أبدًا.

Keep your keystore outside the repository and backed up in two places. Losing it means you can never ship an update that installs over existing copies. Never commit the keystore or its password.

---

## بنية المستودع | Repository layout

```
app/
  AndroidManifest.xml
  java/com/walid/noor/     كود جافا: الواجهة، الحساب الفلكي، الودجت، خدمة الأذان
  res/                     موارد أندرويد (التخطيطات، الأيقونات، القيم)
  assets/
    index.html, app.js, app.css   واجهة التطبيق (WebView)
    data/                  النص القرآني، تخطيط المصحف، التفسير، الأذكار، المدن، القرّاء
    fonts/                 خطوط حفص وأميري وطجوال ونسخ، مع نصوص تراخيصها
    audio/                 أصوات الأذان
data/                      ملفات المصدر التي وُلِّدت منها ملفات assets (للتوثيق)
art/                       الشعار والأيقونات
docs/                      صور للعرض
build.sh                   سكربت البناء
NOTICE.md                  المصادر والتراخيص لكل ما ليس من كود التطبيق
```

---

## المصادر والتراخيص | Credits and licenses

النص القرآني من مشروع تنزيل (CC BY 3.0، نسخ حرفي بلا تعديل)، وتخطيط الصفحات من KFGQPC V4 1441H عبر المكتبة القرآنية الشاملة QUL (CC BY 4.0)، وخط حفص من مجمع الملك فهد لطباعة المصحف الشريف بترخيصه الخاص، والتفسير «المختصر في تفسير القرآن الكريم» من QuranEnc.com الإصدار 1.0.0 بشروط إعادة نشره، والأذكار من حصن المسلم.

كل التفاصيل والشروط الحرفية في [NOTICE.md](NOTICE.md).

Quran text: Tanzil (CC BY 3.0, verbatim). Page layout: KFGQPC V4 1441H via QUL (CC BY 4.0). Hafs face: KFGQPC under its own EULA. Tafsir: «المختصر في تفسير القرآن الكريم», QuranEnc.com v1.0.0, redistributed under its terms. Azkar: Hisn al-Muslim. See [NOTICE.md](NOTICE.md) for the exact terms and required attributions.

---

## الإصدار الحالي | Current version

3.12.8 — versionCode 29.

ملف APK الجاهز للتثبيت موجود في صفحة Releases.
