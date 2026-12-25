/* أثر | Athar — Quran · Azkar · Tasbih · Prayer times · Recitations */
(function () {
  'use strict';

  var QURAN = window.QURAN_DATA;
  var AZKAR = window.AZKAR_DATA;
  var NATIVE = window.Native || null;

  /* ------------------------------------------------------------------ i18n */
  var I18N = {
    ar: {
      dir: 'rtl', appName: 'أثر', appSub: 'قرآن · أذكار · سبحة',
      tabHome: 'المواقيت', tabQuran: 'القرآن', tabAudio: 'التلاوة', tabSettings: 'الإعدادات', tabAdhan: 'الأذان', tabAzkar: 'الأذكار', tabSebha: 'السبحة',
      search: 'ابحث عن سورة…',
      ayahWord: 'آية', makkiyah: 'مكية', madaniyah: 'مدنية', surahWord: 'سورة',
      morning: 'أذكار الصباح', evening: 'أذكار المساء',
      tap: 'سبّح', done: 'تم', virtue: 'الفضل', source: 'المصدر',
      translation: 'الترجمة', transliteration: 'النطق',
      progressOf: 'تم {0} من {1}', azkarDone: 'أتممت أذكار {0} — تقبّل الله',
      azcatMorningEvening: 'أذكار الصباح والمساء', azcatItems: '{0} ذكر', azcatSections: '{0} مواضع',
      azcatBack: 'الأذكار', azcatHint: 'اختر نوع الأذكار',
      dragHint: 'اضغط «ترتيب» وبعدين اسحب الذكر من المقبض أو استخدم الأسهم', dragHandle: 'اسحب للترتيب', juzFrom: 'يبدأ من سورة {0} · آية {1}',
      updTitle: 'نسخة جديدة {0} متاحة', updSub: 'أنت على {0} — اضغط للتحميل', updGet: 'تحميل النسخة الجديدة',
      updLater: 'لاحقًا', upToDate: 'أنت على أحدث نسخة', updCheck: 'تحقق من التحديث', updVersion: 'الإصدار {0}', updChecking: 'جارٍ التحقق…',
      updNoneTitle: 'لا يوجد تحديثات متاحة', updNoneBody: 'أنت على أحدث إصدار ({0}).',
      updNoneBoth: 'أنت على {0}، وأحدث إصدار على GitHub {1}.',
      updFoundTitle: 'يتوفر تحديث جديد', updFoundBody: 'الإصدار {0} متاح للتحميل، وأنت على {1}.', okWord: 'حسنًا',
      updErrTitle: 'تعذّر التحقق من التحديث', updErrBody: 'مش قادرين نوصل لجيت هَب دلوقتي. اتأكد من الإنترنت وجرّب تاني.',
      retryWord: 'حاول تاني', closeWord: 'إغلاق',
      reorder: 'ترتيب', reorderDone: 'تم', moveUp: 'أعلى', moveDown: 'أسفل',
      surahsIndex: 'السور', juzIndex: 'الأجزاء', juzOpen: 'افتح الجزء',
      shareTitle: 'شَارِك ولك الأجر', shareBody: 'شارك التطبيق مع من تحب، ولك مثل أجره بإذن الله',
      shareBtn: 'مشاركة التطبيق', shareCopied: 'تم نسخ اللينك', shareText: 'أثر | Athar — قرآن وأذكار وسبحة ومواقيت صلاة لأندرويد',
      bgTitle: 'الأذان والتنبيهات والتطبيق مقفول', bgSub: 'يحتاج السماح بالعمل في الخلفية',
      bgAllow: 'اسمح', bgOn: 'مفعّل', bgOff: 'غير مسموح', bgChecking: 'جارٍ التحقق…',
      supportTitle: 'دعم التطبيق', supportPaypalOnly: 'عبر PayPal',
      dhikrPick: 'اختر الذكر', target: 'الهدف', reset: 'تصفير', resetDone: 'تم تصفير العداد',
      cycleDone: 'أكملت {0} مرة — تقبّل الله',
      today: 'اليوم', cycles: 'الدورات', total: 'الإجمالي', times: 'مرة',
      of: 'من', endless: '∞', tapHint: 'اضغط في المنتصف للتسبيح',
      contactTitle: 'تواصل معنا', contactNote: 'يسعدنا استقبال ملاحظاتك واقتراحاتك',
      supportApp: 'دعم التطبيق', supportWays: 'PayPal أو تحويل بنكي', supportPaypal: 'افتح رابط PayPal', supportBank: 'تحويل بنكي', copyIban: 'نسخ الـ IBAN', ibanCopied: 'تم نسخ الـ IBAN', ibanCopyFailed: 'لو النسخ ما اشتغلش، اضغط مطوّلًا على الرقم وانسخه.',
      language: 'اللغة', langNote: 'اختر لغة التطبيق',
      prevSurah: 'السابقة', nextSurah: 'التالية', close: 'إغلاق',
      quranNote: 'النص القرآني من مشروع تنزيل، وهو المصدر المعتمد للنص في موقع المصحف الإلكتروني بجامعة الملك سعود.',
      azkarNote: 'الأذكار من كتاب حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني.',
      ayahCount: '{0} آية', emptySearch: 'لا توجد سورة بهذا الاسم',
      fontSmaller: 'تصغير الخط', fontLarger: 'تكبير الخط', noble: 'القرآن الكريم',
      /* prayer */
      fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء',
      prayerTimes: 'مواقيت الصلاة', nextPrayer: 'الصلاة القادمة', remaining: 'باقي {0}',
      hoursShort: 'س', minutesShort: 'د', city: 'المدينة', changeCity: 'تغيير المدينة',
      myLocation: 'موقعي الحالي', locating: 'جارٍ تحديد الموقع…', locationFailed: 'تعذّر تحديد الموقع، اختر مدينتك',
      method: 'طريقة الحساب', asrSchool: 'مذهب العصر', shafii: 'الشافعي', hanafi: 'الحنفي',
      adhan: 'الأذان', adhanOn: 'تشغيل الأذان', adhanOff: 'إيقاف الأذان',
      notifOn: 'التنبيهات مفعّلة', notifOff: 'التنبيهات متوقفة',
      settings: 'الإعدادات', sLang: 'اللغة', sClock: 'نظام الساعة', sDate: 'التاريخ', sDigits: 'الأرقام',
      sPrayer: 'ضبط حساب المواقيت', sPrayerSub: 'المدينة، طريقة الحساب، مذهب العصر', sTheme: 'الوضع',
      sWidget: 'شفافية الودجت', sWidgetDigits: 'أرقام الودجت', h12: '١٢ ساعة', h24: '٢٤ ساعة', hijri: 'هجري', gregorian: 'ميلادي',
      arDigits: 'عربية', enDigits: 'إنجليزية', darkMode: 'ليلي', lightMode: 'نهاري',
      alphaOn: 'معتم', alphaLight: 'خفيف', alphaMid: 'متوسط', alphaClear: 'شفاف', resetToday: 'تصفير اليوم', resetTodayDone: 'تم تصفير تسبيحات اليوم',
      resetTotal: 'تصفير الإجمالي', resetTotalDone: 'تم تصفير الإجمالي',
      muezzin: 'صوت الأذان', adhanMakkah: 'أذان الحرم المكي', adhanMadinah: 'أذان الحرم المدني', adhanQatami: 'أذان ناصر القطامي',
      playAdhan: 'تجربة الأذان', stopAdhan: 'إيقاف الأذان', adhanPlaying: 'الأذان يعمل الآن',
      adhanNote: 'الأذان يعمل والتطبيق مفتوح. اختَر الصوت من القائمة.',
      prayerNote: 'المواقيت محسوبة فلكيًا حسب إحداثيات مدينتك وتتحدث كل يوم تلقائيًا.',
      /* wird */
      wird: 'الورد اليومي', wirdTarget: 'هدف اليوم', openWird: 'افتح الورد',
      wdTab: 'الورد', wdLength: 'مدة الورد', wdLengthHint: 'دقايق في اليوم',
      wdMinShort: 'د', wdOfTarget: 'من {0} دقيقة', wdDoneToday: 'ورد النهاردة تم',
      wdStart: 'ابدأ الورد', wdMarkDone: 'علّم إنك خلصت', wdDoneMarked: 'تم الورد',
      wdStreak: 'يوم متتالي', wdStreakOne: 'يوم واحد', wdWeek: 'آخر ٧ أيام', wdBest: 'أطول استريك: {0}',
      wdRemind: 'تنبيه الورد', wdRemindAt: 'ميعاد التنبيه',
      wdRemindNote: 'لو اليوم عدّى ولسه ما قريتش وردك، هيجيلك تنبيه في الميعاد ده.',
      wdNote: 'الوقت بيتحسب وانت بتقرأ في المصحف جوه التطبيق. لو قريت بره التطبيق، علّم الورد بنفسك.',
      wdAvg: 'متوسط يومي', wdBestDay: 'أفضل يوم', wdDaysRead: 'أيام قرأت فيها',
      wsLeft: 'ورد اليوم · باقي {0} دقيقة', wsDone: 'تم ورد النهاردة ✓',
      wsDoneTitle: 'تم ورد النهاردة', wsDoneNote: 'قريت {0} دقيقة، والورد خلص. اللي بعده زيادة، مش ورد.',
      wsClose: 'اقفل', wsKeep: 'كمّل قراءة',
      dlResume: 'متابعة التنزيل', dlStopNow: 'إيقاف التحميل', dlGoNow: 'تشغيل التحميل',
      wdBasisMin: 'بالدقايق', wdBasisPages: 'بالصفحات', wdPageShort: 'ص',
      wdCustom: 'تخصيص', wdMinUnit: 'دقيقة', wdPageUnit: 'صفحة', wdSave: 'حفظ', dlDelete: 'حذف من التليفون',
      wdOfPages: 'من {0} صفحة', wdLengthHintPages: 'صفحات في اليوم',
      wsLeftPages: 'ورد اليوم · باقي {0} صفحة',
      wsDoneNotePages: 'قريت {0} صفحات، والورد خلص. اللي بعده زيادة، مش ورد.',
      wdMonth: 'آخر ٣٠ يوم', wdKhatmaPages: '{0} من {1} صفحة', wdKhatmaPct: '{0}٪ من المصحف',
      dlTitle: 'تنزيل التلاوات', dlAll: 'تنزيل الكل', dlClear: 'حذف المحمّل', dlStop: 'إيقاف',
      dlFullSize: 'المصحف كامل ≈ {0} ميجا', dlUsed: 'المحمّل {0} ميجا · {1} سورة',
      dlRunning: 'يتم التنزيل {0} من {1}', dlNote: 'المحمّل يشتغل من غير نت ويفضل بعد ما تقفل التطبيق. المساحة بتتحسب على التليفون.',
      dlCount: '{0} / {1} سورة', dlOf: '{0} / {1} ميجا', dlSpace: 'على مساحة التليفون', dlSurahs: 'سورة',
      dlOnPhone: 'على التليفون', dlNow: 'يتم التنزيل…', dlReady: 'تلاوات أوفلاين',
      khatma: 'الختمة', khatmaDays: 'خطة الختمة', khatmaProgress: '{0} من {1} آية',
      dayOf: 'يوم {0} من {1}', streak: 'أيام متتابعة', streakValue: '{0} يوم',
      ayahsToday: '{0} / {1} آية', khatmaDone: 'أتممت ختمة — تقبّل الله', markSurah: 'أتممت السورة',
      plan30: 'ختمة في ٣٠ يومًا', plan60: 'ختمة في ٦٠ يومًا', plan90: 'ختمة في ٩٠ يومًا', planFree: 'ورد خفيف (٢٠ آية)',
      /* audio */
      reciter: 'القارئ', recitations: 'التلاوات', playSurah: 'تشغيل', nowPlaying: 'يُشغَّل الآن',
      reciterNote: 'اختر القارئ المناسب', resumeReading: 'كمّل القراءة', resumeAt: 'سورة {0} · صفحة {1}', prevPage: 'الصفحة السابقة', nextPage: 'الصفحة التالية', exitHint: 'اضغط رجوع مرة تانية للخروج', juzWord: 'الجزء', hizbWord: 'الحزب', quarterWord: 'الربع', pageWord: 'صفحة',
      mushafNote: 'خط حفص: مجمع الملك فهد · تخطيط ١٤٤١ هـ: المكتبة القرآنية الشاملة', printCopyTip: 'نسخ الآية {0}', printCopied: 'تم نسخ الآية', printCopyFailed: 'حدّد نص الآية لنسخه', zoomPrintIn: 'تكبير الصفحة', zoomPrintOut: 'تصغير الصفحة', mushafGo: 'افتح الصفحة', fullReader: 'قراءة بملء الشاشة', exitReader: 'إنهاء ملء الشاشة',
      audioNote: 'التلاوات تُبثّ عبر الإنترنت، فتحتاج اتصالًا بالشبكة.',
      loading: 'جارٍ التحميل…', errorNet: 'تعذّر تشغيل التلاوة، تأكد من الإنترنت',
      /* share */
      shareAyah: 'مشاركة الآية كصورة', copyAyah: 'نسخ الآية', copied: 'تم نسخ الآية',
      shareNote: 'صورة الآية تُحفظ وتُفتح قائمة المشاركة', shareFailed: 'تعذّرت المشاركة',
      /* reminders */
      reminders: 'تنبيهات الأذكار', remindMorning: 'تنبيه أذكار الصباح', remindEvening: 'تنبيه أذكار المساء',
      remindersNote: 'تنبيه الصباح بعد الفجر بنص ساعة، والمساء بعد المغرب بربع ساعة.',
      notifDenied: 'الإشعارات مقفولة من النظام، فالتنبيهات مش هتوصل.',
      remindNote: 'التنبيه يظهر مرة واحدة يوميًا بعد الفجر وبعد العصر والتطبيق مفتوح.',
      on: 'مفعّل', off: 'متوقف',
      saved: 'تم الحفظ',
      /* search */
      searchAll: 'ابحث في القرآن…', ayahResults: 'نتائج الآيات', surahResults: 'السور',
      noResults: 'لا نتائج', resultCount: '{0} نتيجة', openAyah: 'افتح',
      /* bookmark */
      bookmark: 'علامة القراءة', bookmarkSet: 'وضع علامة هنا', bookmarkRemove: 'إزالة العلامة',
      bookmarkAt: 'العلامة عند {0} · آية {1}', bookmarkSaved: 'تم وضع العلامة',
      bookmarkRemoved: 'تم إزالة العلامة', myMark: 'علامتي', goToMark: 'اذهب للعلامة',
      /* custom dhikr */
      customDhikr: 'ذكر مخصص', addDhikr: 'أضف ذكرًا', dhikrText: 'نص الذكر',
      dhikrTarget: 'الهدف (اختياري)', save: 'حفظ', cancel: 'إلغاء', remove: 'حذف',
      myDhikr: 'أذكاري', dhikrSaved: 'تم إضافة الذكر',
      /* prayer extras */
      extras: 'أوقات إضافية', duha: 'الضحى', duhaRange: 'من {0} إلى {1}',
      firstThird: 'الثلث الأول ينتهي', lastThird: 'الثلث الأخير يبدأ (القيام)',
      witr: 'الوتر', witrRange: 'بعد العشاء حتى الفجر', bestTime: 'أفضله آخر الليل',
      nightFrom: 'الليل من المغرب إلى الفجر', until: 'حتى',
      /* adhan page */
      adhanPage: 'الأذان', adhanFor: 'الأذان', adhanSounds: 'أصوات الأذان',
      adhanPageNote: 'الأذان يشتغل حتى والتطبيق مقفول أو الشاشة مقفولة، مرة واحدة لكل صلاة. لو التنبيه مش بيوصل، اقفل المفتاح وشغّله تاني عشان إذن الإشعارات يظهر.',
      adhanPerPrayer: 'الأذان لكل صلاة',
      adhanPicker: 'الأذان والمؤذن', adhanPickerNote: 'اختر المؤذن',
      adhanCustomBtn: 'أذان مخصص من ملفاتك', adhanCustomNote: 'اختر ملف صوتي من تخزين الموبايل', adhanCustomRow: 'أذان مخصص',
      adhanOffNote: 'اقفل أذان صلاة معيّنة وهي هتفضل من غير أذان، لكن تنبيهها هيوصل زي أي صلاة.',
      tabDay: 'يومي', dayTitle: 'قائمة يومك', daySub: 'عشرة بنود، بتترجع من الأول كل يوم',
      dayDone: 'تمّيت كل حاجة النهارده', dayLeftNote: 'فاضل {0} من {1}',
      day_fajr: 'الفجر', day_dhuhr: 'الظهر', day_asr: 'العصر', day_maghrib: 'المغرب', day_isha: 'العشاء',
      day_witr: 'الشفع والوتر', day_duha: 'صلاة الضحى', day_sunan: 'سنن ما قبل وبعد الفريضة',
      day_morning: 'أذكار الصباح', day_evening: 'أذكار المساء',
      day_dua: 'الدعاء', day_wird: 'الورد', dayWirdHint: 'من الورد اللي في التطبيق',
      dayOfTotal: 'من {0}',
      dayOfWord: 'من',
      dayG1: 'الفروض', dayG2: 'السنن', dayG3: 'الأدعية والأذكار', dayG4: 'القرآن الكريم',
      dayRemind: 'تنبيه آخر اليوم', dayRemindAt: 'ميعاد التنبيه',
      dayRemindNote: 'إشعار واحد آخر اليوم باللي لسه فاضل. لو خلّصت القائمة، مفيش إشعار.',
      dayResetNote: 'القائمة بترجع من الأول كل يوم بعد نص الليل، والورد بيتحسب من صفحة الورد نفسها.',
      perPrayer: 'صلوات الأذان', testSound: 'تجربة', playingNow: 'يُشغَّل الآن',
      /* widget */
      widget: 'ويدجت مواقيت الصلاة', widgetNote: 'أضف الودجت من شاشة الهاتف الرئيسية: اضغط مطولًا على الشاشة ثم الودجت واختر أثر.',
      hijri: 'هجري', gregorian: 'ميلادي',
      /* qibla */
      qibla: 'القبلة', qiblaSub: 'اتجاه القبلة من {0}', qiblaFromNorth: '{0}° من الشمال',
      qiblaAligned: 'أنت في اتجاه القبلة', qiblaTurn: 'لفّ الجوال حتى توصل علامة الكعبة على المؤشر',
      qiblaNoSensor: 'الجوال ما فيه بوصلة، والرقم فوق هو اتجاه القبلة من الشمال',
      qiblaLowAcc: 'دقة البوصلة ضعيفة، ابعد الجوال عن المعادن وحرّكه على شكل رقم ٨',
      qiblaWait: 'جارٍ قراءة البوصلة…', qiblaOff: 'البوصلة متوقفة',
      /* tafsir */
      tafsir: 'التفسير', tafsirOpen: 'افتح تفسير الآية', tafsirOf: 'سورة {0} · آية {1}',
      tafsirSource: '<b>المختصر في تفسير القرآن الكريم</b>إصدار {0} · QuranEnc.com',
      tafsirMissing: 'لا يوجد تفسير لهذه الآية',
      tafsirNote: 'التفسير محفوظ داخل التطبيق ويعمل بدون إنترنت',
      sNotif: 'التنبيهات', sNotifSub: 'الأذان وأذكار الصباح والمساء'
    },
    en: {
      dir: 'ltr', appName: 'Athar', appSub: 'Quran · Azkar · Tasbih',
      tabHome: 'Times', tabQuran: 'Quran', tabAudio: 'Recitation', tabSettings: 'Settings', tabAdhan: 'Adhan', tabAzkar: 'Azkar', tabSebha: 'Tasbih',
      search: 'Search a surah…',
      ayahWord: 'verses', makkiyah: 'Meccan', madaniyah: 'Medinan', surahWord: 'Surah',
      morning: 'Morning azkar', evening: 'Evening azkar',
      tap: 'Recite', done: 'Done', virtue: 'Virtue', source: 'Source',
      translation: 'Translation', transliteration: 'Transliteration',
      progressOf: '{0} of {1} done', azkarDone: 'You finished {0} azkar — may Allah accept',
      azcatMorningEvening: 'Morning and evening azkar', azcatItems: '{0} adhkar', azcatSections: '{0} occasions',
      azcatBack: 'Azkar', azcatHint: 'Choose a category',
      dragHint: 'Tap Arrange, then drag an item by its handle or use the arrows', dragHandle: 'Drag to reorder', juzFrom: 'Starts at {0}, ayah {1}',
      updTitle: 'Version {0} is available', updSub: 'You are on {0} — tap to download', updGet: 'Download the update',
      updLater: 'Later', upToDate: 'You are up to date', updCheck: 'Check for updates', updVersion: 'Version {0}', updChecking: 'Checking…',
      updNoneTitle: 'No updates available', updNoneBody: 'You are on the latest version ({0}).',
      updNoneBoth: 'You are on {0}, and the latest on GitHub is {1}.',
      updFoundTitle: 'An update is available', updFoundBody: 'Version {0} is ready to download, you are on {1}.', okWord: 'OK',
      updErrTitle: 'Could not check for updates', updErrBody: 'We could not reach GitHub. Check your connection and try again.',
      retryWord: 'Try again', closeWord: 'Close',
      reorder: 'Arrange', reorderDone: 'Done', moveUp: 'Move up', moveDown: 'Move down',
      surahsIndex: 'Surahs', juzIndex: 'Juz', juzOpen: 'Open juz',
      shareTitle: 'Share it, and be rewarded', shareBody: 'Share the app with someone you love; you get the same reward, God willing',
      shareBtn: 'Share the app', shareCopied: 'Link copied', shareText: 'Athar — Quran, azkar, tasbih and prayer times for Android',
      bgTitle: 'Adhan and reminders with the app closed', bgSub: 'Needs permission to run in the background',
      bgAllow: 'Allow', bgOn: 'Allowed', bgOff: 'Not allowed', bgChecking: 'Checking…',
      supportTitle: 'Support the app', supportPaypalOnly: 'via PayPal',
      dhikrPick: 'Choose dhikr', target: 'Target', reset: 'Reset', resetDone: 'Counter reset',
      cycleDone: 'Completed {0} — may Allah accept',
      today: 'Today', cycles: 'Cycles', total: 'Total', times: 'times',
      of: 'of', endless: '∞', tapHint: 'Tap the centre to count',
      contactTitle: 'Contact us', contactNote: 'We would love to hear your feedback and suggestions',
      supportApp: 'Support the app', supportWays: 'PayPal or bank transfer', supportPaypal: 'Open PayPal link', supportBank: 'Bank transfer', copyIban: 'Copy IBAN', ibanCopied: 'IBAN copied', ibanCopyFailed: 'If copying fails, press and hold the number and copy it manually.',
      language: 'Language', langNote: 'Choose the app language',
      prevSurah: 'Previous', nextSurah: 'Next', close: 'Close',
      quranNote: 'Quran text from the Tanzil project, the text source used by the KSU Electronic Moshaf at quran.ksu.edu.sa.',
      azkarNote: 'Azkar from Hisn al-Muslim by Sheikh Sa‘id ibn Ali ibn Wahf al-Qahtani.',
      ayahCount: '{0} verses', emptySearch: 'No surah with that name',
      fontSmaller: 'Smaller text', fontLarger: 'Larger text', noble: 'The Noble Quran',
      fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha',
      prayerTimes: 'Prayer times', nextPrayer: 'Next prayer', remaining: '{0} left',
      hoursShort: 'h', minutesShort: 'm', city: 'City', changeCity: 'Change city',
      myLocation: 'My location', locating: 'Finding your location…', locationFailed: 'Location unavailable, pick your city',
      method: 'Calculation method', asrSchool: 'Asr school', shafii: 'Shafi‘i', hanafi: 'Hanafi',
      adhan: 'Adhan', adhanOn: 'Adhan on', adhanOff: 'Adhan off',
      notifOn: 'Notifications on', notifOff: 'Notifications off',
      settings: 'Settings', sLang: 'Language', sClock: 'Clock', sDate: 'Date', sDigits: 'Numbers',
      sPrayer: 'Prayer calculation', sPrayerSub: 'City, method, Asr school', sTheme: 'Appearance',
      sWidget: 'Widget transparency', sWidgetDigits: 'Widget digits', h12: '12-hour', h24: '24-hour', hijri: 'Hijri', gregorian: 'Gregorian',
      arDigits: 'Arabic', enDigits: 'English', darkMode: 'Night', lightMode: 'Day',
      alphaOn: 'Solid', alphaLight: 'Light', alphaMid: 'Medium', alphaClear: 'Clear', resetToday: 'Reset today', resetTodayDone: 'Today\'s count reset',
      resetTotal: 'Reset total', resetTotalDone: 'Total reset',
      muezzin: 'Adhan sound', adhanMakkah: 'Makkah Haram adhan', adhanMadinah: 'Madinah Haram adhan', adhanQatami: 'Nasser Al-Qatami adhan',
      playAdhan: 'Preview adhan', stopAdhan: 'Stop adhan', adhanPlaying: 'Adhan playing',
      adhanNote: 'The adhan plays while the app is open. Pick a sound below.',
      prayerNote: 'Times are calculated astronomically for your city and refresh every day.',
      wird: 'Daily wird', wirdTarget: "Today's target", openWird: 'Open wird',
      wdTab: 'Wird', wdLength: 'Wird length', wdLengthHint: 'minutes a day',
      wdMinShort: 'min', wdOfTarget: 'of {0} min', wdDoneToday: "Today's wird is done",
      wdStart: 'Start the wird', wdMarkDone: 'Mark it done', wdDoneMarked: 'Wird done',
      wdStreak: 'day streak', wdStreakOne: 'day streak', wdWeek: 'Last 7 days', wdBest: 'Best streak: {0}',
      wdRemind: 'Wird reminder', wdRemindAt: 'Reminder time',
      wdRemindNote: 'If the day passes and the wird is still unread, you get a reminder at this time.',
      wdNote: 'Time counts while you read in the mushaf inside the app. Read elsewhere and mark the wird done yourself.',
      wdAvg: 'Daily average', wdBestDay: 'Best day', wdDaysRead: 'Days read',
      wsLeft: "Today's wird · {0} min left", wsDone: "Today's wird is done ✓",
      wsDoneTitle: "Today's wird is done", wsDoneNote: 'You read {0} minutes and the wird is complete. Anything more is extra, not the wird.',
      wsClose: 'Close', wsKeep: 'Keep reading',
      dlResume: 'Resume download', dlStopNow: 'Stop download', dlGoNow: 'Start download',
      wdBasisMin: 'Minutes', wdBasisPages: 'Pages', wdPageShort: 'p',
      wdCustom: 'Custom', wdMinUnit: 'min', wdPageUnit: 'pages', wdSave: 'Save', dlDelete: 'Delete from phone',
      wdOfPages: 'of {0} pages', wdLengthHintPages: 'pages a day',
      wsLeftPages: "Today's wird · {0} pages left",
      wsDoneNotePages: 'You read {0} pages and the wird is complete. Anything more is extra, not the wird.',
      wdMonth: 'Last 30 days', wdKhatmaPages: '{0} of {1} pages', wdKhatmaPct: '{0}% of the mushaf',
      dlTitle: 'Download recitations', dlAll: 'Download all', dlClear: 'Delete downloads', dlStop: 'Stop',
      dlFullSize: 'Full mushaf ≈ {0} MB', dlUsed: '{0} MB · {1} surahs on the phone',
      dlRunning: 'Downloading {0} of {1}', dlNote: 'Downloaded surahs play with no network and stay after you close the app. The space counts against your phone.',
      dlCount: '{0} / {1} surahs', dlOf: '{0} / {1} MB', dlSpace: 'on your phone', dlSurahs: 'surahs',
      dlOnPhone: 'On the phone', dlNow: 'Downloading…', dlReady: 'Offline recitations',
      khatma: 'Khatma', khatmaDays: 'Khatma plan', khatmaProgress: '{0} of {1} verses',
      dayOf: 'Day {0} of {1}', streak: 'Day streak', streakValue: '{0} days',
      ayahsToday: '{0} / {1} verses', khatmaDone: 'You completed a khatma — may Allah accept', markSurah: 'Mark surah read',
      plan30: 'Khatma in 30 days', plan60: 'Khatma in 60 days', plan90: 'Khatma in 90 days', planFree: 'Light wird (20 verses)',
      reciter: 'Reciter', recitations: 'Recitations', playSurah: 'Play', nowPlaying: 'Now playing',
      reciterNote: 'Pick the reciter you want', resumeReading: 'Continue reading', resumeAt: '{0} · Page {1}', prevPage: 'Previous page', nextPage: 'Next page', exitHint: 'Press Back again to exit', juzWord: 'Juz', hizbWord: 'Hizb', quarterWord: 'Quarter', pageWord: 'Page',
      mushafNote: 'Hafs text: King Fahd Complex · 1441 AH layout: Quranic Universal Library', printCopyTip: 'Copy ayah {0}', printCopied: 'Ayah copied', printCopyFailed: 'Select the ayah to copy it', zoomPrintIn: 'Zoom in on the page', zoomPrintOut: 'Zoom out on the page', mushafGo: 'Open page', fullReader: 'Read fullscreen', exitReader: 'Exit fullscreen',
      audioNote: 'Recitations stream online, so a network connection is needed.',
      loading: 'Loading…', errorNet: 'Could not play, check your connection',
      shareAyah: 'Share ayah as image', copyAyah: 'Copy ayah', copied: 'Ayah copied',
      shareNote: 'The image is saved and the share sheet opens', shareFailed: 'Sharing failed',
      reminders: 'Azkar reminders', remindMorning: 'Morning azkar reminder', remindEvening: 'Evening azkar reminder',
      remindersNote: 'Morning reminder half an hour after Fajr, evening one a quarter of an hour after Maghrib.',
      notifDenied: 'Notifications are off in the system, so reminders cannot arrive.',
      remindNote: 'Reminders appear once a day after Fajr and after Asr while the app is open.',
      on: 'On', off: 'Off',
      saved: 'Saved',
      searchAll: 'Search the Quran…', ayahResults: 'Verse results', surahResults: 'Surahs',
      noResults: 'No results', resultCount: '{0} results', openAyah: 'Open',
      bookmark: 'Reading mark', bookmarkSet: 'Mark this verse', bookmarkRemove: 'Remove mark',
      bookmarkAt: '{0} · verse {1}', bookmarkSaved: 'Mark set', bookmarkRemoved: 'Mark removed',
      myMark: 'My mark', goToMark: 'Go to my mark',
      customDhikr: 'Custom dhikr', addDhikr: 'Add dhikr', dhikrText: 'Dhikr text',
      dhikrTarget: 'Target (optional)', save: 'Save', cancel: 'Cancel', remove: 'Delete',
      myDhikr: 'My dhikr', dhikrSaved: 'Dhikr added',
      extras: 'More times', duha: 'Duha', duhaRange: '{0} to {1}',
      firstThird: 'First third ends', lastThird: 'Last third begins (Qiyam)',
      witr: 'Witr', witrRange: 'After Isha until Fajr', bestTime: 'Best in the last third',
      nightFrom: 'Night runs from Maghrib to Fajr', until: 'until',
      adhanPage: 'Adhan', adhanFor: 'Adhan', adhanSounds: 'Adhan sounds',
      adhanPageNote: 'The adhan plays even with the app or the screen closed, once per prayer. If no notification arrives, switch this off and on again so the notification permission can be asked for.',
      adhanPerPrayer: 'Adhan for each prayer',
      adhanPicker: 'Adhan and muezzin', adhanPickerNote: 'Pick the muezzin',
      adhanCustomBtn: 'Custom adhan from your files', adhanCustomNote: 'Pick an audio file from your phone', adhanCustomRow: 'Custom adhan',
      adhanOffNote: 'Switch a prayer off and it stays without an adhan, but its notification still arrives like any other.',
      tabDay: 'My day', dayTitle: 'Your day', daySub: 'Ten things, reset every day',
      dayDone: 'All done today', dayLeftNote: '{0} of {1} left',
      day_fajr: 'Fajr', day_dhuhr: 'Dhuhr', day_asr: 'Asr', day_maghrib: 'Maghrib', day_isha: 'Isha',
      day_witr: "Shaf' and Witr", day_duha: 'Duha prayer', day_sunan: 'Sunnah before and after the fard',
      day_morning: 'Morning azkar', day_evening: 'Evening azkar',
      day_dua: 'Dua', day_wird: 'Wird', dayWirdHint: 'from the wird in the app',
      dayOfTotal: 'of {0}',
      dayOfWord: 'of',
      dayG1: 'The five prayers', dayG2: 'Sunnah', dayG3: 'Dua and azkar', dayG4: 'The Quran',
      dayRemind: 'End-of-day reminder', dayRemindAt: 'Reminder time',
      dayRemindNote: 'One notification at the end of the day with whatever is still open. If everything is done, nothing arrives.',
      dayResetNote: 'The list resets every day after midnight; the wird counts from the wird page itself.',
      perPrayer: 'Prayers', testSound: 'Preview', playingNow: 'Playing',
      widget: 'Prayer times widget', widgetNote: 'Add the widget from your home screen: long-press the screen, choose Widgets, then Athar.',
      hijri: 'Hijri', gregorian: 'Gregorian',
      qibla: 'Qibla', qiblaSub: 'Qibla direction from {0}', qiblaFromNorth: '{0}° from north',
      qiblaAligned: 'You are facing the qibla', qiblaTurn: 'Turn the phone until the Kaaba mark meets the pointer',
      qiblaNoSensor: 'This phone has no compass; the number above is the qibla direction from north',
      qiblaLowAcc: 'Compass accuracy is low, move away from metal and wave the phone in a figure 8',
      qiblaWait: 'Reading the compass…', qiblaOff: 'Compass stopped',
      tafsir: 'Tafsir', tafsirOpen: 'Open the tafsir of this verse', tafsirOf: '{0} · verse {1}',
      tafsirSource: '<b>Al-Mukhtasar fi Tafsir al-Quran al-Karim</b>version {0} · QuranEnc.com',
      tafsirMissing: 'No tafsir for this verse',
      tafsirNote: 'The tafsir is stored in the app and works offline',
      sNotif: 'Notifications', sNotifSub: 'Adhan and morning and evening azkar'
    }
  };

  var PHRASES = [
    { ar: 'سُبْحَانَ اللهِ', en: 'SubhanAllah' },
    { ar: 'الْحَمْدُ لِلَّهِ', en: 'Alhamdulillah' },
    { ar: 'اللهُ أَكْبَرُ', en: 'Allahu Akbar' },
    { ar: 'لَا إِلَهَ إِلَّا اللهُ', en: 'La ilaha illa Allah' },
    { ar: 'أَسْتَغْفِرُ اللهَ', en: 'Astaghfirullah' },
    { ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ', en: 'La hawla wa la quwwata illa billah' }
  ];

  /* ----------------------------------------------------------------- state */
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  var settings = load('noor.settings', {});
  var S = {
    lang: settings.lang || 'ar',
    theme: settings.theme || 'dark',
    qfs: Math.min(34, Math.max(16, +settings.qfs || 20)),
    tab: 'home',
    surah: null,
    azkarTab: 'morning',
    azkarCat: '',
    quranTab: 'surahs',
    reorder: false,
    method: settings.method || 'egypt',
    hanafi: !!settings.hanafi,
    city: settings.city || { ar: 'الإسكندرية', en: 'Alexandria', lat: 31.2001, lng: 29.9187, tz: 'Africa/Cairo' },
    adhanOn: settings.adhanOn !== false,
    notifOn: settings.notifOn !== false,
    clock: settings.clock || '12',
    dateMode: settings.dateMode || 'hijri',
    digits: settings.digits || 'ar',
    widgetAlpha: settings.widgetAlpha == null ? 0 : +settings.widgetAlpha,
    widgetDigits: settings.widgetDigits || 'ar',
    adhanKey: settings.adhanKey || 'makkah',
    adhanOff: Array.isArray(settings.adhanOff) ? settings.adhanOff.slice() : [],
    remindMorning: !!settings.remindMorning,
    remindEvening: !!settings.remindEvening,
    reciter: settings.reciter || 'minshawi'
  };

  /* v3.12.3: the defaults he asked for, applied once so an existing install lands
     on them. Every one of them stays a normal setting he can change afterwards. */
  if (!load('noor.defaults3123', false)) {
    settings.lang = S.lang = 'ar';
    settings.clock = S.clock = '12';
    settings.dateMode = S.dateMode = 'hijri';
    settings.digits = S.digits = 'ar';
    settings.theme = S.theme = 'dark';
    settings.widgetAlpha = S.widgetAlpha = 0;
    save('noor.settings', settings);
    save('noor.defaults3123', true);
  }

  /* v3.12.29 — the daily wird, back at his request with the three things he
     asked for: a length he sets himself, a reminder on the days it is still
     unread, and a streak. The length is minutes actually read in the mushaf. */
  var WIRD_TARGETS = [5, 10, 15, 20, 30, 45, 60, 90];
  var WIRD_PAGE_TARGETS = [1, 2, 3, 5, 10, 15, 20, 30];
  var wird = load('noor.wird', null);
  if (!wird || typeof wird !== 'object') wird = {};
  if (!wird.history || typeof wird.history !== 'object') wird.history = {};
  if (!wird.done || typeof wird.done !== 'object') wird.done = {};
  if (!wird.seen || typeof wird.seen !== 'object') wird.seen = {};
  if (WIRD_TARGETS.indexOf(+wird.target) === -1) wird.target = 10;
  if (typeof wird.todaySec !== 'number') wird.todaySec = 0;
  if (typeof wird.bonus !== 'number') wird.bonus = 0;
  if (wird.basis !== 'pages' && wird.basis !== 'min') wird.basis = 'min';
  if (!wird.pagesTarget) wird.pagesTarget = 5;
  if (!wird.pageSet || typeof wird.pageSet !== 'object') wird.pageSet = { date: todayKey(), pages: {} };
  if (typeof wird.best !== 'number') wird.best = 0;
  if (typeof wird.remindOn !== 'boolean') wird.remindOn = false;
  if (!/^[0-2]\d:[0-5]\d$/.test(wird.remindAt || '')) wird.remindAt = '20:00';

  function wirdTargetSec() { return Math.max(1, +wird.target || 10) * 60; }
  function wirdSecToday() { return Math.max(0, (+wird.todaySec || 0) + (+wird.bonus || 0)); }
  /* v3.12.33 — the wird has two bases: a length of time, or a number of pages.
     One setting, one ring, one streak, one session bar; only the unit changes. */
  function wirdByPages() { return wird.basis === 'pages'; }
  function wirdPagesTarget() { return Math.max(1, +wird.pagesTarget || 1); }
  function wirdPagesToday() {
    var set = wird.pageSet || {};
    if (set.date !== todayKey()) return 0;
    var n = 0;
    for (var k in (set.pages || {})) if (set.pages.hasOwnProperty(k)) n++;
    return n;
  }
  function wirdNeed() { return wirdByPages() ? wirdPagesTarget() : (+wird.target || 10); }
  function wirdHave() { return wirdByPages() ? wirdPagesToday() : Math.floor(wirdSecToday() / 60); }
  function wirdFrac() {
    if (wirdDoneToday()) return 1;
    return wirdByPages()
      ? Math.min(1, wirdPagesToday() / wirdPagesTarget())
      : Math.min(1, wirdSecToday() / wirdTargetSec());
  }
  function wirdDoneToday() {
    var hit = wirdByPages()
      ? wirdPagesToday() >= wirdPagesTarget()
      : wirdSecToday() >= wirdTargetSec();
    return hit || wird.doneByHand === todayKey();
  }
  function wirdSecOn(key) {
    return key === todayKey() ? wirdSecToday() : Math.max(0, +wird.history[key] || 0);
  }
  /* A day joins the streak once it was finished, and it stays finished even if
     he raises the wird length later: the day is recorded when it is met, not
     re-judged against whatever the length is today. */
  function wirdDoneOn(key) {
    if (key === todayKey()) return wirdDoneToday() || wird.done[key] === 1;
    return wird.done[key] === 1;
  }
  function wirdStreak() {
    var n = 0, d = new Date();
    if (!wirdDoneOn(todayKey())) d.setDate(d.getDate() - 1);
    for (var i = 0; i < 400; i++) {
      if (wirdDoneOn(todayKey(d))) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  }
  function wirdRollover() {
    if (wird.date === todayKey()) return false;
    if (wird.date && wirdSecToday() > 0) wird.history[wird.date] = Math.round(wirdSecToday());
    wird.date = todayKey();
    wird.todaySec = 0;
    wird.bonus = 0;
    wird.doneByHand = '';
    wird.pageSet = { date: todayKey(), pages: {} };
    return true;
  }
  var wirdPushed = '';
  function pushWirdReminder(force) {
    if (!NATIVE || !NATIVE.wirdReminder) return;
    var sig = (wird.remindOn ? '1' : '0') + '|' + wird.remindAt + '|' + (wirdDoneToday() ? '1' : '0') + '|' + (+wird.target || 10);
    if (!force && sig === wirdPushed) return;
    wirdPushed = sig;
    var hm = (wird.remindAt || '20:00').split(':');
    try { NATIVE.wirdReminder(!!wird.remindOn, +hm[0] || 20, +hm[1] || 0, wirdDoneToday(), +wird.target || 10); } catch (e) {}
  }
  function wirdSave() {
    wirdRollover();
    if (wirdSecToday() > 0) wird.history[wird.date] = Math.round(wirdSecToday());
    if (wirdDoneToday()) wird.done[wird.date] = 1;
    var st = wirdStreak();
    if (st > wird.best) wird.best = st;
    save('noor.wird', wird);
    pushWirdReminder();
    pushDayReminder();
  }
  /* ------------------------------------------------- v3.12.46 — the day tab
     Ten things he asked for, in his order: the five prayers, shaf' and witr
     together, morning and evening azkar, dua, and the wird. Ticks are plain
     daily marks, reset after midnight; the wird item is not a separate switch
     but the wird itself, so it fills in when he reads and clears when the day
     rolls over. */
  var DAY_ITEMS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'witr', 'duha', 'sunan', 'morning', 'evening', 'dua', 'wird'];
  /* v3.12.47: the ten under the four headings he named, keeping his order */
  var DAY_GROUPS = [
    { key: 'dayG1', items: ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] },
    { key: 'dayG2', items: ['witr', 'duha', 'sunan'] },
    { key: 'dayG3', items: ['morning', 'evening', 'dua'] },
    { key: 'dayG4', items: ['wird'] }
  ];
  var day = load('noor.day', null);
  if (!day || typeof day !== 'object') day = {};
  if (!day.done || typeof day.done !== 'object') day.done = {};
  if (typeof day.remindOn !== 'boolean') day.remindOn = true;
  if (!/^[0-2]\d:[0-5]\d$/.test(day.remindAt || '')) day.remindAt = '21:30';

  function dayRollover() {
    if (day.date === todayKey()) return false;
    day.date = todayKey();
    day.done = {};
    save('noor.day', day);
    return true;
  }
  function dayItemDone(k) {
    if (k === 'wird') return wirdDoneToday() || day.done.wird === 1;
    return day.done[k] === 1;
  }
  function dayCount() {
    var n = 0;
    for (var i = 0; i < DAY_ITEMS.length; i++) if (dayItemDone(DAY_ITEMS[i])) n++;
    return n;
  }
  function dayLeftLabels() {
    var out = [];
    for (var i = 0; i < DAY_ITEMS.length; i++) if (!dayItemDone(DAY_ITEMS[i])) out.push(t('day_' + DAY_ITEMS[i]));
    return out;
  }
  function dayAllLabels() {
    var out = [];
    for (var i = 0; i < DAY_ITEMS.length; i++) out.push(t('day_' + DAY_ITEMS[i]));
    return out;
  }
  var dayPushed = '';
  function pushDayReminder(force) {
    if (!NATIVE || !NATIVE.checklistReminder) return;
    var sig = (day.remindOn ? '1' : '0') + '|' + day.remindAt + '|' + dayCount() + '|' + todayKey();
    if (!force && sig === dayPushed) return;
    dayPushed = sig;
    var hm = (day.remindAt || '21:30').split(':');
    try {
      NATIVE.checklistReminder(!!day.remindOn, +hm[0] || 21, +hm[1] || 30,
        todayKey(), dayLeftLabels().join('|'), dayAllLabels().join('|'),
        num(dayCount()) + ' ' + t('dayOfWord') + ' ' + num(DAY_ITEMS.length));
    } catch (e) {}
  }
  function daySave() { save('noor.day', day); pushDayReminder(); }

  /* the clock that turns time spent on a mushaf page into the day's wird */
  var WC = { timer: 0, last: 0, idle: 0, pending: 0 };
  function wirdOnReadingRoute() {
    var p = (location.hash || '').replace(/^#\/?/, '').split('/');
    return p[0] === 'quran' && (p[1] === 'page' || /^\d+$/.test(p[1] || ''));
  }
  function wirdClockOn() {
    if (WC.timer) return;
    WC.last = Date.now(); WC.idle = 0;
    WC.timer = setInterval(wirdTick, 1000);
  }
  function wirdClockOff() {
    if (WC.timer) { clearInterval(WC.timer); WC.timer = 0; }
    if (WC.pending) { WC.pending = 0; wirdSave(); }
  }
  function wirdTouched() { WC.idle = 0; }
  function wirdTick() {
    var now = Date.now();
    var dt = Math.min(3, Math.max(0, Math.round((now - WC.last) / 1000)));
    WC.last = now;
    if (document.hidden || !wirdOnReadingRoute()) return;
    WC.idle += dt;
    if (WC.idle > 75) return;  /* page left open: stop counting after a minute with no touch */
    wirdRollover();
    wird.todaySec += dt;
    WC.pending += dt;
    if (WC.pending >= 10) { WC.pending = 0; wirdSave(); }
    checkWirdSession();
  }

  var azkarState = load('noor.azkar', { date: todayKey(), counts: {} });
  if (azkarState.date !== todayKey()) azkarState = { date: todayKey(), counts: {} };
  var sebha = load('noor.sebha', {
    count: 0, target: 33, phrase: 0, cycles: 0, today: 0, lifetime: 0, date: todayKey()
  });
  if (sebha.date !== todayKey()) { sebha.date = todayKey(); sebha.today = 0; }

  var bookmark = load('noor.bookmark', null);
  var customDhikr = load('noor.customDhikr', []);
  if (!Array.isArray(customDhikr)) customDhikr = [];

  /* --------------------------------------------------------------- helpers */
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  /* v3.12.15: digits follow the interface language until he picks one himself.
     An explicit choice in settings (digitsSet) always wins. */
  function syncDigitsToLang() {
    if (settings.digitsSet) return;
    var want = S.lang === 'en' ? 'en' : 'ar';
    if (S.digits !== want) {
      S.digits = want;
      settings.digits = want;
      save('noor.settings', settings);
    }
  }

  function num(n) {
    n = String(n);
    if (S.digits !== 'ar') return n;
    return n.replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  function t(key) {
    var v = (I18N[S.lang] && I18N[S.lang][key]) || I18N.ar[key] || key;
    for (var i = 1; i < arguments.length; i++) v = v.replace('{' + (i - 1) + '}', arguments[i]);
    return v;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function $(sel) { return document.querySelector(sel); }
  function vibrate(ms) {
    try {
      if (NATIVE && NATIVE.vibrate) { NATIVE.vibrate(ms); return; }
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (e) {}
  }
  var toastTimer = null;
  /* the floating toast notice was removed at his request: keep the call sites quiet */
  function toast(msg) {}
  function cityName() { return S.city[S.lang === 'ar' ? 'ar' : 'en'] || S.city.ar; }
  function reciterObj() {
    for (var i = 0; i < RECITERS.length; i++) if (RECITERS[i].id === S.reciter) return RECITERS[i];
    return RECITERS[0];
  }

  /* ------------------------------------------------------------- prayer times */
  var PRAYERS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var PT_CACHE = { key: '', times: null };

  function ymdIn(tz, d) {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' })
        .formatToParts(d || new Date());
      var m = {};
      for (var i = 0; i < p.length; i++) m[p[i].type] = p[i].value;
      return { y: +m.year, mo: +m.month, d: +m.day };
    } catch (e) {
      var x = d || new Date();
      return { y: x.getFullYear(), mo: x.getMonth() + 1, d: x.getDate() };
    }
  }

  function timesFor(y, mo, d) {
    var key = y + '-' + mo + '-' + d + '|' + S.city.lat + ',' + S.city.lng + '|' + S.method + '|' + S.hanafi + '|' + S.city.tz;
    if (PT_CACHE.key === key) return PT_CACHE.times;
    var t = PrayerTimes.timesForDay(y, mo, d, S.city.lat, S.city.lng, S.city.tz, S.method, S.hanafi);
    PT_CACHE = { key: key, times: t };
    return t;
  }

  function todayTimes() {
    var ymd = ymdIn(S.city.tz);
    return timesFor(ymd.y, ymd.mo, ymd.d);
  }

  function nextPrayer() {
    var now = Date.now();
    var t = todayTimes();
    for (var i = 0; i < PRAYERS.length; i++) {
      var k = PRAYERS[i];
      if (k === 'sunrise') continue;
      if (t[k] && t[k].getTime() > now) return { key: k, at: t[k] };
    }
    var ymd = ymdIn(S.city.tz, new Date(Date.now() + 86400000));
    var tm = timesFor(ymd.y, ymd.mo, ymd.d);
    return { key: 'fajr', at: tm.fajr };
  }

  function fmtTime(d) {
    if (!d) return '—';
    var h = d.getHours(), mi = d.getMinutes();
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: S.city.tz, hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(d);
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === 'hour') h = parseInt(parts[i].value, 10) % 24;
        if (parts[i].type === 'minute') mi = parseInt(parts[i].value, 10);
      }
    } catch (e) {}
    var suffix = '';
    if (S.clock === '12') {
      suffix = ' ' + (h < 12 ? (S.lang === 'ar' ? 'ص' : 'AM') : (S.lang === 'ar' ? 'م' : 'PM'));
      h = h % 12;
      if (h === 0) h = 12;
    }
    var str = (h < 10 ? '0' : '') + h + ':' + (mi < 10 ? '0' : '') + mi;
    return num(str) + suffix;
  }

  function pushWidgetConfig() {
    if (!NATIVE || !NATIVE.saveWidgetConfig) return;
    try {
      NATIVE.saveWidgetConfig(JSON.stringify({
        city: cityName(), lat: S.city.lat, lng: S.city.lng, tz: S.city.tz,
        method: S.method, hanafi: S.hanafi, hijri: hijriToday(), alpha: S.widgetAlpha,
        clock: S.clock, digits: S.digits, lang: S.lang, widgetDigits: S.widgetDigits,
        adhanOn: !!S.adhanOn, notifOn: !!(S.adhanOn || S.remindMorning || S.remindEvening), adhanKey: S.adhanKey,
        adhanOff: S.adhanOff.join(','),
        remindMorning: !!S.remindMorning, remindEvening: !!S.remindEvening
      }));
    } catch (e) {}
  }

  function hijriToday() {
    try {
      return new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-GB-u-ca-islamic-umalqura',
        { day: 'numeric', month: 'long', year: 'numeric', timeZone: S.city.tz }).format(new Date());
    } catch (e) { return ''; }
  }
  function gregToday() {
    try {
      return new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-EG' : 'en-GB',
        { weekday: 'long', day: 'numeric', month: 'long', timeZone: S.city.tz }).format(new Date());
    } catch (e) { return ''; }
  }

  function countdownText(at) {
    if (!at) return '';
    var ms = at.getTime() - Date.now();
    if (ms < 0) ms = 0;
    var mins = Math.floor(ms / 60000);
    var h = Math.floor(mins / 60), m = mins % 60;
    if (h > 0) return num(h) + ' ' + t('hoursShort') + ' ' + num(m) + ' ' + t('minutesShort');
    return num(m) + ' ' + t('minutesShort');
  }

  /* ------------------------------------------------------------------- home */
  function prayerExtras() {
    var t0 = todayTimes();
    var ymd = ymdIn(S.city.tz, new Date(Date.now() + 86400000));
    var tm = timesFor(ymd.y, ymd.mo, ymd.d);
    var out = {};
    if (t0.sunrise && t0.dhuhr) {
      out.duhaStart = new Date(t0.sunrise.getTime() + 20 * 60000);
      out.duhaEnd = new Date(t0.dhuhr.getTime() - 10 * 60000);
    }
    if (t0.maghrib && tm.fajr) {
      var night = tm.fajr.getTime() - t0.maghrib.getTime();
      if (night > 0) {
        out.firstThirdEnd = new Date(t0.maghrib.getTime() + night / 3);
        out.lastThirdStart = new Date(t0.maghrib.getTime() + 2 * night / 3);
        out.witrFrom = t0.isha || t0.maghrib;
        out.witrTo = tm.fajr;
      }
    }
    return out;
  }

  /* ---------------------------------------------------- update notice (3.12.14)
     The native side does one GET to the published release and calls back here. */
  var UPD = { latest: '', url: '', apk: '', installed: '' };

  function verParts(v) {
    var out = [0, 0, 0];
    if (!v) return out;
    var s = String(v).trim().replace(/^v/i, '');
    var cut = s.indexOf('-');
    if (cut > 0) s = s.slice(0, cut);
    var p = s.split('.');
    for (var i = 0; i < 3 && i < p.length; i++) out[i] = parseInt(p[i].replace(/[^0-9]/g, ''), 10) || 0;
    return out;
  }

  function verNewer(a, b) {
    var x = verParts(a), y = verParts(b);
    for (var i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
    return false;
  }

  function installedVersion() {
    try { if (NATIVE && NATIVE.appVersion) return NATIVE.appVersion() || ''; } catch (e) {}
    return UPD.installed || '';
  }

  function updateAvailable() { return !!(UPD.latest && verNewer(UPD.latest, installedVersion())); }

  function updateBannerHTML() {
    if (!updateAvailable()) return '';
    if (load('noor.update.dismissed', '') === String(UPD.latest)) return '';
    var v = String(UPD.latest).replace(/^v/i, '');
    return '<section class="card upd-card">' +
      '<div class="upd-top">' +
        '<span class="upd-ico"><svg><use href="#i-update"/></svg></span>' +
        '<span class="upd-txt"><b>' + esc(t('updTitle', num(v))) + '</b>' +
          '<span>' + esc(t('updSub', num(installedVersion()) || '—')) + '</span></span>' +
        '<button class="upd-x" data-act="upd-close" aria-label="' + esc(t('updLater')) + '"><svg><use href="#i-close"/></svg></button>' +
      '</div>' +
      '<a class="upd-btn" href="' + esc(UPD.apk || UPD.url) + '">' + esc(t('updGet')) + '</a>' +
    '</section>';
  }

  /* v3.12.19: the manual check always answers with a pop-up — no update, or the
     update with its download button right under it */
  function showUpdateDialog(kind, info) {
    var w = $('#dlgWrap');
    if (!w) return;
    var inst = num((info && info.installed) || installedVersion()) || '—';
    var tag = (info && info.latest) ? String(info.latest) : String(UPD.latest || '');
    var latest = num(tag.replace(/^v/i, ''));
    if (kind === 'error') {
      $('#dlgTitle').textContent = t('updErrTitle');
      $('#dlgBody').textContent = t('updErrBody');
      $('#dlgActs').innerHTML =
        '<button class="dlg-btn gold" data-act="check-again">' + esc(t('retryWord')) + '</button>' +
        '<button class="dlg-btn ghost" data-dlg-close="1">' + esc(t('closeWord')) + '</button>';
      w.classList.add('open');
      w.setAttribute('aria-hidden', 'false');
      return;
    }
    if (kind === 'update') {
      $('#dlgTitle').textContent = t('updFoundTitle');
      $('#dlgBody').textContent = t('updFoundBody', latest, inst);
      $('#dlgActs').innerHTML =
        '<a class="dlg-btn gold" href="' + esc(UPD.apk || UPD.url || '') + '">' + esc(t('updGet')) + '</a>' +
        '<button class="dlg-btn ghost" data-dlg-close="1">' + esc(t('updLater')) + '</button>';
    } else {
      $('#dlgTitle').textContent = t('updNoneTitle');
      $('#dlgBody').textContent = (latest && latest !== inst)
        ? t('updNoneBoth', inst, latest)
        : t('updNoneBody', inst);
      $('#dlgActs').innerHTML = '<button class="dlg-btn gold" data-dlg-close="1">' + esc(t('okWord')) + '</button>';
    }
    w.classList.add('open');
    w.setAttribute('aria-hidden', 'false');
  }

  function closeUpdateDialog() {
    var w = $('#dlgWrap');
    if (!w) return;
    w.classList.remove('open');
    w.setAttribute('aria-hidden', 'true');
  }

  var updPending = false;

  function clearUpdLoading() {
    var row = document.getElementById('updRow');
    if (!row) return;
    row.classList.remove('loading');
    var lb = row.querySelector('.upd-row-label');
    if (lb) lb.textContent = t('updCheck');
  }

  /* v3.12.17: the app looks for a new release by itself — on launch, when it comes
     back to the foreground and every quarter of an hour while it stays open */
  function autoCheckUpdate() {
    try { if (NATIVE && NATIVE.checkUpdateAuto) NATIVE.checkUpdateAuto(); } catch (e) {}
  }

  window.__atharUpdate = function (info) {
    clearUpdLoading();
    if (!info) return;
    UPD.installed = info.installed || UPD.installed;
    UPD.latest = info.latest || '';
    UPD.url = info.url || '';
    UPD.apk = info.apk || info.url || '';
    if (info.installed) UPD.installed = info.installed;
    if (!updateAvailable()) { if (updPending || info.manual) showUpdateDialog('none', info); updPending = false; return; }
    if (updPending || info.manual) showUpdateDialog('update', info);
    updPending = false;
    if (overlayOpen()) return;
    if (S.tab === 'home') renderHome();
    else toast(t('updTitle', num(String(UPD.latest).replace(/^v/i, ''))));
  };

  window.__atharNoUpdate = function (info) {
    clearUpdLoading();
    if (info && info.installed) UPD.installed = info.installed;
    /* the app's own bridge did not always send the manual flag, so a check the
       user asked for is remembered here as well */
    var asked = !!(info && info.manual) || updPending;
    updPending = false;
    if (!asked) { if (!(info && info.error)) toast(t('upToDate')); return; }
    showUpdateDialog(info && info.error ? 'error' : 'none', info);
  };

  function renderHome() {
    S.surah = null;
    view.onscroll = null;
    var t0 = todayTimes();
    var np = nextPrayer();
    var ex = prayerExtras();
    var rows = PRAYERS.map(function (k) {
      var on = np.key === k;
      return '<div class="p-row' + (on ? ' next' : '') + '">' +
        '<span class="p-ico' + (on ? ' gold' : '') + '">' + (on ? '<svg><use href="#i-bell"/></svg>' : '') + '</span>' +
        '<span class="p-name">' + t(k) + '</span>' +
        '<span class="p-time">' + fmtTime(t0[k]) + '</span>' +
      '</div>';
    }).join('');

    var extraRows = '';
    if (ex.duhaStart && ex.duhaEnd) {
      extraRows += '<div class="p-row"><span class="p-ico"></span><span class="p-name">' + t('duha') +
        '</span><span class="p-time small range">' + fmtTime(ex.duhaStart) + ' – ' + fmtTime(ex.duhaEnd) + '</span></div>';
    }
    if (ex.firstThirdEnd) {
      extraRows += '<div class="p-row"><span class="p-ico"></span><span class="p-name">' + t('firstThird') +
        '</span><span class="p-time small">' + fmtTime(ex.firstThirdEnd) + '</span></div>' +
        '<div class="p-row"><span class="p-ico gold"></span><span class="p-name">' + t('lastThird') +
        '</span><span class="p-time small">' + fmtTime(ex.lastThirdStart) + '</span></div>';
    }
    if (ex.witrFrom && ex.witrTo) {
      extraRows += '<div class="p-row"><span class="p-ico"></span><span class="p-name">' + t('witr') +
        '<span class="p-sub">' + t('bestTime') + '</span></span><span class="p-time small range">' +
        fmtTime(ex.witrFrom) + ' – ' + fmtTime(ex.witrTo) + '</span></div>';
    }

    var markCard = '';
    if (bookmark && bookmark.surah) {
      var bs = QURAN.surahs[bookmark.surah - 1];
      markCard = '<section class="card mark-card">' +
        '<button class="mark-row" data-act="go-mark">' +
          '<span class="mk-ico"><svg><use href="#i-bookmark"/></svg></span>' +
          '<span class="mk-main"><span class="mk-kicker">' + t('myMark') + '</span>' +
          '<span class="mk-name">' + t('bookmarkAt', esc(bs.name), num(bookmark.ayah + 1)) + '</span></span>' +
          '<span class="mk-go"><svg><use href="#i-chevron"/></svg></span>' +
        '</button></section>';
    }

    var html = '<div class="page">' +
      updateBannerHTML() +
      '<section class="hero">' +
        '<div class="hero-top">' +
          '<button class="city-chip" data-act="city"><svg><use href="#i-loc"/></svg>' + esc(cityName()) + '<svg class="chev"><use href="#i-chevron"/></svg></button>' +
          '<span class="hijri">' + esc(S.dateMode === 'greg' ? gregToday() : hijriToday()) + '</span>' +
        '</div>' +
        '<div class="hero-main">' +
          '<div class="hp-label">' + t('nextPrayer') + '</div>' +
          '<div class="hp-name">' + t(np.key) + '</div>' +
          '<div class="hp-time">' + fmtTime(np.at) + '</div>' +
          '<div class="hp-left" id="countdown">' + t('remaining', countdownText(np.at)) + '</div>' +
        '</div>' +
        '<div class="hero-foot"><span>' + esc(S.dateMode === 'greg' ? hijriToday() : gregToday()) + '</span></div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="card-head"><h3>' + t('prayerTimes') + '</h3>' +
          '<button class="link-btn" data-act="settings"><svg><use href="#i-loc"/></svg></button></div>' +
        '<div class="p-list">' + rows + '</div>' +
        (extraRows ? '<div class="p-sub-head">' + t('extras') + '</div><div class="p-list">' + extraRows + '</div>' : '') +
        '<p class="note">' + t('prayerNote') + '</p>' +
      '</section>' +

      markCard +

    '</div>';
    view.innerHTML = html;
    view.scrollTop = 0;
  }

  function tickCountdown() {
    var el = $('#countdown');
    if (!el) return;
    var np = nextPrayer();
    el.textContent = t('remaining', countdownText(np.at));
  }

  /* ------------------------------------------------------------------ qibla */
  /* The bearing is computed here from the same city the prayer times use; the
     phone's own heading comes from the native sensors (rotation vector, or
     accelerometer + magnetometer) and is pushed in through window.__qibla. */
  var KAABA = { lat: 21.422487, lng: 39.826206 };
  var QB = { bearing: 0, heading: null, acc: -1, has: false, reason: '', painted: 0, raf: 0 };

  function qiblaBearing(lat, lng) {
    var p1 = lat * Math.PI / 180, p2 = KAABA.lat * Math.PI / 180;
    var dl = (KAABA.lng - lng) * Math.PI / 180;
    var y = Math.sin(dl) * Math.cos(p2);
    var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    var b = Math.atan2(y, x) * 180 / Math.PI;
    return (b + 360) % 360;
  }

  var QB_LABELS = [['شمال', 0], ['شرق', 90], ['جنوب', 180], ['غرب', 270]];

  function qiblaDialHTML() {
    var arms = '', i, a, cards = '', k;
    for (i = 0; i < 12; i++) {
      a = i * 30;
      arms += '<span class="qb-arm" style="--a:' + a + 'deg"><i class="qb-tick' + (a % 90 === 0 ? ' big' : '') + '"></i></span>';
    }
    for (k = 0; k < QB_LABELS.length; k++) {
      cards += '<span class="qb-arm" style="--a:' + QB_LABELS[k][1] + 'deg"><b class="qb-card">' +
        QB_LABELS[k][0] + '</b></span>';
    }
    var qb = QB.bearing.toFixed(1);
    return '<div class="qb-rot" id="qbRot">' +
        '<span class="qb-arm" style="--a:' + qb + 'deg"><i class="qb-needle"></i><b class="qb-kb"><i></i></b></span>' +
        arms + cards +
      '</div>' +
      '<span class="qb-hub"></span>' +
      '<span class="qb-idx"></span>';
  }

  function qiblaSheetHTML() {
    var lat = +S.city.lat, lng = +S.city.lng;
    if (!isFinite(lat) || !isFinite(lng)) { lat = 31.2001; lng = 29.9187; }
    QB.bearing = qiblaBearing(lat, lng);
    QB.heading = null;
    QB.has = false;
    QB.acc = -1;
    QB.reason = '';
    return '<div class="qb-sheet" id="qiblaCard">' +
      '<div class="qb-deg-wrap"><span class="qb-deg" id="qbDeg">' +
        t('qiblaFromNorth', num(Math.round(QB.bearing))) + '</span></div>' +
      '<div class="qb-dial-wrap"><div class="qb-dial" id="qbDial">' + qiblaDialHTML() + '</div></div>' +
      '<p class="qb-state" id="qbState">' + t('qiblaWait') + '</p>' +
      '<p class="note">' + t('qiblaSub', esc(cityName())) + '</p>' +
    '</div>';
  }

  function paintQibla() {
    var card = $('#qiblaCard');
    if (!card) return;
    var ring = card.querySelector('#qbRot'), state = card.querySelector('#qbState');
    var live = QB.has && QB.heading != null;
    var lowAcc = live && QB.acc >= 0 && QB.acc <= 1;
    var delta = live ? Math.abs(((QB.heading - QB.bearing) % 360 + 540) % 360 - 180) : 999;
    var aligned = live && !lowAcc && delta <= 6;
    if (ring) ring.style.setProperty('--h', (live ? QB.heading.toFixed(1) : '0') + 'deg');
    card.classList.toggle('aligned', aligned);
    card.classList.toggle('warn', !!lowAcc);
    card.classList.toggle('no-sensor', !QB.has && QB.reason !== '');
    if (state) {
      if (!QB.has) state.textContent = QB.reason ? t('qiblaNoSensor') : t('qiblaWait');
      else if (lowAcc) state.textContent = t('qiblaLowAcc');
      else if (aligned) state.textContent = t('qiblaAligned');
      else state.textContent = t('qiblaTurn');
    }
  }

  function queueQiblaPaint() {
    if (QB.raf) return;
    QB.raf = (window.requestAnimationFrame || function (f) { return setTimeout(f, 16); })(function () {
      QB.raf = 0;
      paintQibla();
    });
  }

  window.__qibla = function (d) {
    if (!d) return;
    if (d.has === false || d.ok === 0) {
      QB.has = false;
      QB.heading = null;
      QB.reason = d.reason || 'unavailable';
      queueQiblaPaint();
      return;
    }
    var h = +d.h;
    if (!isFinite(h)) return;
    QB.has = true;
    QB.reason = '';
    QB.heading = ((h % 360) + 360) % 360;
    QB.acc = d.acc == null ? -1 : +d.acc;
    queueQiblaPaint();
  };

  function openQibla() {
    openSheet(sheetHead(t('qibla')) + qiblaSheetHTML());
    if (!(NATIVE && NATIVE.startQibla)) {
      QB.has = false;
      QB.heading = null;
      QB.reason = 'no_bridge';
      paintQibla();
      return;
    }
    paintQibla();
    try { NATIVE.startQibla(); } catch (e) {}
  }

  function stopQibla() {
    if (NATIVE && NATIVE.stopQibla) {
      try { NATIVE.stopQibla(); } catch (e) {}
    }
  }

  /* ----------------------------------------------------------------- tafsir */
  /* Text: المختصر في تفسير القرآن الكريم, bundled verbatim from QuranEnc.com
     (version 1.0.0). Digits are swapped to the app's Arabic-Indic style at
     display time only; the bundled text is untouched. */
  var TAFSIR = window.TAFSIR_DATA || null;

  function tfDigits(s) {
    return String(s).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }

  function tafsirText(s, a) {
    if (!TAFSIR || !TAFSIR.t) return '';
    return TAFSIR.t[s + ':' + a] || '';
  }

  function openTafsir(s, a) {
    var surah = QURAN.surahs[s - 1];
    if (!surah) return;
    var text = tafsirText(s, a);
    var ayah = surah.ayahs[a - 1] || '';
    var html = '<div class="tf-grip"></div>' +
      '<div class="tf-head"><div class="tf-title">' +
        '<h2>' + esc(t('tafsirOf', esc(surah.name), num(a))) + '</h2>' +
        '<span class="tf-kicker">' + t('tafsir') + '</span></div>' +
        '<button class="icon-btn ghost" data-tfclose="1" aria-label="' + t('close') + '"><svg><use href="#i-close"/></svg></button></div>' +
      '<div class="tf-body" id="tfBody">' +
        '<div class="tf-ayah" lang="ar" dir="rtl">' + esc(hafsText(ayah)) + '</div>' +
        (text ? '<div class="tf-text" lang="ar" dir="rtl">' + esc(tfDigits(text)) + '</div>'
              : '<p class="tf-missing">' + t('tafsirMissing') + '</p>') +
      '</div>' +
      '<div class="tf-foot">' +
        '<div class="tf-acts">' +
          '<button class="tf-copy" data-act="print-copy-ayah" data-key="' + s + ':' + a + '">' +
            '<svg><use href="#i-copy"/></svg>' + t('copyAyah') + '</button>' +
          '<button class="tf-copy" data-act="share-ayah" data-s="' + s + '" data-i="' + (a - 1) + '">' +
            '<svg><use href="#i-share"/></svg>' + t('shareAyah') + '</button>' +
          '<button class="tf-copy tf-icon' + ((bookmark && bookmark.surah === s && bookmark.ayah === a - 1) ? ' on' : '') +
            '" aria-label="' + esc(t((bookmark && bookmark.surah === s && bookmark.ayah === a - 1) ? 'bookmarkRemove' : 'bookmarkSet')) +
            '" data-act="' + ((bookmark && bookmark.surah === s && bookmark.ayah === a - 1) ? 'unmark-ayah' : 'mark-ayah') +
            '" data-s="' + s + '" data-i="' + (a - 1) + '">' +
            '<svg><use href="#i-bookmark"/></svg></button>' +
        '</div>' +
        '<span class="tf-credit">' + t('tafsirSource', tfDigits(TAFSIR ? TAFSIR.version : '')) + '</span>' +
      '</div>';
    var wrap = $('#tfWrap'), sheet = $('#tfSheet');
    if (!wrap || !sheet) return;
    sheet.innerHTML = html;
    wrap.classList.add('open');
    wrap.setAttribute('aria-hidden', 'false');
    var body = $('#tfBody');
    if (body) body.scrollTop = 0;
  }

  function closeTafsir() {
    var wrap = $('#tfWrap');
    if (!wrap) return;
    wrap.classList.remove('open');
    wrap.setAttribute('aria-hidden', 'true');
  }

  function tafsirOpen() {
    var wrap = $('#tfWrap');
    return !!(wrap && wrap.classList.contains('open'));
  }

  /* ------------------------------------------------------------------ quran */
  function surahRow(s) {
    var on = A.surah === s.id;
    return '<button class="surah-row" data-surah="' + s.id + '">' +
      '<span class="s-num">' + num(s.id) + '</span>' +
      '<span class="s-main"><span class="s-name">' + esc(s.name) + '</span>' +
        '<span class="s-sub">' + esc(S.lang === 'ar' ? s.tname : s.ename) + ' · ' +
          (s.type === 'makkiyah' ? t('makkiyah') : t('madaniyah')) + '</span></span>' +
      '<span class="s-side"><span class="s-ayahs">' + num(s.count) + ' ' + t('ayahWord') + '</span>' +
        '<span class="s-play" data-play="' + s.id + '"><svg><use href="#' +
          (on && A.playing ? 'i-pause' : 'i-play') + '"/></svg></span></span>' +
    '</button>';
  }

  function setFab(html) {
    var host = $('#fabHost');
    if (host) host.innerHTML = html || '';
    if (!html) setFabAway(false);
  }

  /* v3.12.35 — the floating reciter button steps out of the way while the
     custom wird field is open, so the keyboard never lifts it over the field,
     and comes back exactly as it was when that field closes or saves */
  function setFabAway(away) {
    document.body.classList.toggle('fab-away', !!away);
  }
  function syncWirdFab() {
    var crow = $('#wdCustomRow');
    setFabAway(!!(crow && !crow.hidden));
  }

  function reciterFab() {
    var r = reciterObj();
    return '<button class="rec-fab" data-act="rec-picker">' +
      '<span class="rf-ico"><svg><use href="#i-mic"/></svg></span>' +
      '<span class="rf-txt"><span class="rf-k">' + t('reciter') + '</span>' +
        '<span class="rf-n" id="rfName">' + esc(S.lang === 'ar' ? r.ar : r.en) + '</span></span>' +
      '<span class="rf-go"><svg><use href="#i-chevron"/></svg></span></button>';
  }


  /* ------------------------------------------------------- offline recitations
     v3.12.30: a surah downloaded once plays with no network and stays on the
     phone. Files live in the app's own folder, so uninstalling removes them and
     no permission is needed. The native side does the downloading. */
  var RECDL = { rid: '', timer: 0, lastHave: -1, lastSurah: 0, paused: false, pausedAt: 0, job: null };

  /* v3.12.35 — a download job remembers what it was asked to fetch, and only
     that. A single-surah tap stays a single surah through stop and start;
     only "تنزيل الكل" ever queues the whole reciter. */
  function recJobLoad() {
    try {
      var j = JSON.parse(localStorage.getItem('noor.recjob') || 'null');
      if (j && j.rid && j.list && j.list.length) RECDL.job = j;
    } catch (e) {}
  }
  function recJobSave() {
    try {
      if (RECDL.job) localStorage.setItem('noor.recjob', JSON.stringify(RECDL.job));
      else localStorage.removeItem('noor.recjob');
    } catch (e) {}
  }
  function recJobSet(rid, list) {
    RECDL.job = { rid: rid, list: list.slice(0) };
    recJobSave();
  }
  function recJobFor(rid) {
    if (!RECDL.job || RECDL.job.rid !== rid) return null;
    return RECDL.job.list;
  }
  function recJobClear(rid) {
    if (RECDL.job && (!rid || RECDL.job.rid === rid)) { RECDL.job = null; recJobSave(); }
  }
  /* true when every surah the job asked for is already on the phone */
  function recJobDone(rid) {
    var list = recJobFor(rid);
    if (!list) return true;
    var have = recHave(rid);
    for (var i = 0; i < list.length; i++) if (!have[list[i]]) return false;
    return true;
  }
  recJobLoad();

  function recNative() { return (NATIVE && NATIVE.recFiles) ? NATIVE : null; }
  function recHave(rid) {
    var out = {};
    var n = recNative();
    if (!n) return out;
    try {
      var a = JSON.parse(n.recFiles(rid) || '[]');
      for (var i = 0; i < a.length; i++) out[a[i]] = 1;
    } catch (e) {}
    return out;
  }
  function recCount(rid) {
    var have = recHave(rid), n = 0;
    for (var k in have) if (have.hasOwnProperty(k)) n++;
    return n;
  }
  function recBytes(rid) {
    var n = recNative();
    if (!n) return 0;
    try { return +n.recBytes(rid) || 0; } catch (e) { return 0; }
  }
  function recRunning() {
    var n = recNative();
    if (!n) return false;
    try { return !!n.recRunning(); } catch (e) { return false; }
  }
  function recState(rid) {
    var n = recNative();
    if (!n || !n.recState) return null;
    try { return JSON.parse(n.recState(rid) || 'null'); } catch (e) { return null; }
  }
  function recMb(bytes) { return num(Math.max(0, Math.round(bytes / 1048576))); }

  /* the marker next to the reciter's name in the picker */
  function recBadge(rid) {
    var have = recCount(rid);
    /* v3.12.43 — the count of downloaded surahs is gone from the reciter list;
       the marker alone says whether the mushaf is here or still to fetch */
    if (have >= 114) return '<svg><use href="#i-check"/></svg>';
    return '<svg><use href="#i-dl"/></svg>';
  }
  function recStatusRid() {
    var n = recNative();
    if (!n) return '';
    try { var st = String(n.recStatus() || ''); return st.split(':')[0]; } catch (e) { return ''; }
  }

  function openRecDownload(rid) {
    RECDL.rid = rid;
    RECDL.lastHave = -1;
    RECDL.lastSurah = 0;
    RECDL.paused = false;
    /* a job whose surahs are all here is forgotten, so the sheet offers
       "تنزيل الكل" and not a resume that has nothing left to do */
    if (recJobFor(rid) && recJobDone(rid)) recJobClear(rid);
    drawRecDownload();
    recPoll(true);
  }

  /* v3.12.34 — what sits at the end of a surah row:
     nothing when it is not on the phone (tap the row to fetch it), the stop or
     start pill while that file is being written, and once it is there a check
     with a delete button of its own. A tap on the row itself never deletes. */
  function rowAct(rid, surah, got, busy, held) {
    if (busy) return '<button class="dl-stop" data-dlstop="1">' + t('dlStopNow') + '</button>';
    if (held) return '<button class="dl-stop go" data-dlresume="1">' + t('dlGoNow') + '</button>';
    if (got) {
      /* the check that replaced the old "على التليفون" words is the disc itself;
         the only thing at this end is the delete button */
      return '<button class="dl-del" data-dldel="' + rid + '|' + surah + '" aria-label="' + esc(t('dlDelete')) + '">' +
        '<svg><use href="#i-trash"/></svg></button>';
    }
    return '';
  }

  function dlActsHTML(rid, running, n) {
    return (running
      ? '<button class="btn ghost" data-dlstop="1">' + t('dlStop') + '</button>'
      : (recJobFor(rid)
          ? '<button class="btn gold" data-dlresume="1">' + t('dlResume') + '</button>'
          : '<button class="btn gold" data-dlall="' + rid + '">' + t('dlAll') + '</button>')) +
      (n ? '<button class="btn ghost" data-dlclear="' + rid + '">' + t('dlClear') + '</button>' : '');
  }

  /* v3.12.36 — every change inside the sheet is written onto the node that owns
     it: the control row, the ring, and the one row that changed. The sheet is
     never rebuilt, so a stop, a start or a delete leaves him exactly where he
     was, same scroll, same place in the list. */
  function syncDlSheet(rid) {
    rid = rid || RECDL.rid;
    var wrap = $('#sheetWrap');
    if (!rid || !wrap || !wrap.classList.contains('open')) return;
    var st = recState(rid) || {};
    var have = recHave(rid), n = 0;
    for (var k in have) if (have.hasOwnProperty(k)) n++;
    var running = !!(st.running && st.rid === rid && !RECDL.paused);
    var C = 2 * Math.PI * 52;
    var frac = running && st.total ? (n + Math.min(1, st.done / st.total)) / 114 : n / 114;
    var arc = $('#dlArc');
    if (arc) {
      var off = (C * (1 - frac)).toFixed(1);
      if (arc.getAttribute('stroke-dashoffset') !== off) arc.setAttribute('stroke-dashoffset', off);
    }
    var pct = $('#dlPct');
    if (pct) {
      var pt = num(Math.round(frac * 100)) + '٪';
      if (pct.textContent !== pt) pct.textContent = pt;
    }
    var cnt = $('#dlCnt');
    if (cnt) {
      var ct = t('dlCount', num(n), num(114));
      if (cnt.textContent !== ct) cnt.textContent = ct;
    }
    var mb = $('#dlMb');
    if (mb) {
      var shown = st.bytes || 0;
      if (running && st.total) shown += st.done;
      var mt = t('dlOf', recMb(shown), num(recMbOf(rid) || 0));
      if (mb.textContent !== mt) mb.textContent = mt;
    }
    var acts = wrap.querySelector('.dl-acts');
    if (acts) {
      var ah = dlActsHTML(rid, running, n);
      if (acts.innerHTML !== ah) acts.innerHTML = ah;
    }
    var rows = wrap.querySelectorAll('.dl-row');
    for (var i = 0; i < rows.length; i++) {
      var parts = rows[i].getAttribute('data-dlsurah').split('|');
      var su = +parts[1], got = !!have[su];
      var busy = running && st.surah === su;
      var held = !running && RECDL.paused && RECDL.pausedAt === su;
      if (got !== rows[i].classList.contains('on')) rows[i].classList.toggle('on', got);
      if (busy !== rows[i].classList.contains('busy')) rows[i].classList.toggle('busy', busy);
      if (held !== rows[i].classList.contains('held')) rows[i].classList.toggle('held', held);
      if (!got && rows[i].classList.contains('del')) rows[i].classList.remove('del');
      var slot = rows[i].querySelector('.dl-act');
      if (slot) {
        var want = rowAct(rid, su, got, busy, held);
        if (slot.innerHTML !== want) slot.innerHTML = want;
      }
    }
  }

  /* the sheet is drawn once; everything after that is a value written onto the
     node that owns it, so the bar moves without the list being rebuilt */
  function drawRecDownload(quiet) {
    var rid = RECDL.rid, rc = null;
    for (var i = 0; i < RECITERS.length; i++) if (RECITERS[i].id === rid) rc = RECITERS[i];
    if (!rc) return;
    var have = recHave(rid), n = 0;
    for (var k in have) if (have.hasOwnProperty(k)) n++;
    var st = recState(rid);
    var running = !!(st && st.running && st.rid === rid && !RECDL.paused);
    var frac = running && st.total ? (n + Math.min(1, st.done / st.total)) / 114 : n / 114;
    var C = 2 * Math.PI * 52;
    var rows = QURAN.surahs.map(function (su, idx) {
      var got = !!have[su.id];
      var busy = running && st.surah === su.id;
      var held = !running && RECDL.paused && RECDL.pausedAt === su.id;
      return '<div class="dl-row' + (got ? ' on' : '') + (busy ? ' busy' : '') + (held ? ' held' : '') + '" data-dlsurah="' + rid + '|' + su.id + '" style="--i:' + Math.min(idx, 18) + '">' +
        '<span class="dl-disc">' +
          '<svg class="dl-dr" viewBox="0 0 40 40"><circle class="dl-dtrack" cx="20" cy="20" r="17"/>' +
          '<circle class="dl-darc" cx="20" cy="20" r="17" stroke-dasharray="' + (2 * Math.PI * 17).toFixed(1) + '" stroke-dashoffset="' + (2 * Math.PI * 17).toFixed(1) + '"/></svg>' +
          '<svg class="dl-dic"><use href="#i-dl"/></svg>' +
          '<svg class="dl-dck"><use href="#i-check"/></svg>' +
        '</span>' +
        '<span class="dl-main"><span class="dl-name">' + esc(su.name) + '</span>' +
          '<span class="dl-sub">' + num(su.count) + ' ' + t('ayahWord') + '</span></span>' +
        '<span class="dl-act">' + rowAct(rid, su.id, got, busy, held) + '</span>' +
      '</div>';
    }).join('');

    openSheet(sheetHead(t('dlTitle'), (S.lang === 'ar' ? rc.ar : rc.en) + ' · ' + (S.lang === 'ar' ? rc.sub_ar : rc.sub_en)) +
      '<div class="dl-hero">' +
        '<div class="dl-ring">' +
          '<svg viewBox="0 0 120 120"><circle class="dl-rtrack" cx="60" cy="60" r="52"/>' +
          '<circle class="dl-rarc" id="dlArc" cx="60" cy="60" r="52" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - frac)).toFixed(1) + '"/></svg>' +
          '<div class="dl-rcenter"><b id="dlPct">' + num(Math.round(frac * 100)) + '٪</b>' +
            '<span>' + t('dlSurahs') + '</span></div>' +
        '</div>' +
        '<div class="dl-hmeta"><b id="dlCnt">' + t('dlCount', num(n), num(114)) + '</b>' +
          '<span id="dlMb">' + t('dlOf', recMb(st ? st.bytes : recBytes(rid)), num(rc.mb)) + '</span>' +
          '<span class="dl-space">' + t('dlSpace') + '</span></div>' +
      '</div>' +
      '<div class="dl-acts">' + dlActsHTML(rid, running, n) + '</div>' +
      '<div class="dl-list' + (quiet ? ' no-anim' : '') + '">' + rows + '</div>');
  }

  /* every 120 ms while a download runs: real bytes from the native thread */
  function recPoll(on) {
    if (RECDL.timer) { clearInterval(RECDL.timer); RECDL.timer = 0; }
    if (!on) return;
    RECDL.timer = setInterval(recTick, 120);
  }

  function recTick() {
    var rid = RECDL.rid;
    if (!rid || !$('#sheetWrap') || !$('#sheetWrap').classList.contains('open')) { recPoll(false); return; }
    var st = recState(rid);
    if (!st) return;
    var running = !!st.running && st.rid === rid;
    if (!running && recJobDone(rid)) recJobClear(rid);
    syncDlSheet(rid);
    /* the row being written carries its own arc, driven by that file's bytes */
    if (running && st.surah) {
      var busyRow = document.querySelector('#sheetWrap [data-dlsurah="' + rid + '|' + st.surah + '"]');
      if (busyRow) {
        var f = st.total ? Math.min(1, st.done / st.total) : 0;
        var darc = busyRow.querySelector('.dl-darc');
        if (darc) darc.setAttribute('stroke-dashoffset', ((2 * Math.PI * 17) * (1 - f)).toFixed(1));
        busyRow.style.setProperty('--p', f.toFixed(3));
      }
    }
    RECDL.lastHave = st.have;
    RECDL.lastSurah = st.surah;
    if (!running) recPoll(false);
  }
  function recMbOf(rid) {
    for (var i = 0; i < RECITERS.length; i++) if (RECITERS[i].id === rid) return RECITERS[i].mb;
    return 0;
  }

  function recStart(rid, surahs) {
    var n = recNative();
    if (!n || !n.recStart) return;
    var rc = null;
    for (var i = 0; i < RECITERS.length; i++) if (RECITERS[i].id === rid) rc = RECITERS[i];
    if (!rc) return;
    try { n.recStart(rid, rc.server, surahs.join(',')); } catch (e) {}
    recJobSet(rid, surahs);
    RECDL.lastHave = -1;
    recPoll(true);
  }

  function openReciterPicker() {
    var rows = RECITERS.map(function (r) {
      var on = r.id === S.reciter;
      var have = recCount(r.id);
      return '<div class="rec-row">' +
        '<button class="rec-pick' + (on ? ' active' : '') + '" data-reciter="' + r.id + '">' +
          '<span class="rp-main"><span class="rp-name">' + esc(S.lang === 'ar' ? r.ar : r.en) + '</span>' +
            '<span class="rp-sub">' + esc(S.lang === 'ar' ? r.sub_ar : r.sub_en) + '</span></span>' +
          (on ? '<span class="rp-tick"><svg><use href="#i-check"/></svg></span>' : '') +
        '</button>' +
        '<button class="rec-dl' + (have ? ' on' : '') + '" data-recdl="' + r.id + '" aria-label="' + esc(t('dlTitle')) + '">' +
          recBadge(r.id) + '</button>' +
      '</div>';
    }).join('');
    openSheet(sheetHead(t('reciter'), t('reciterNote')) + '<div class="rec-pick-list">' + rows + '</div>');
  }

  /* --- normalisation: the same pipeline for the query and for the text --- */
  var AR_STRIP = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u08D3-\u08FF]/g;
  var AR_PUNCT = /[\u060C\u061B\u061F\u066B\u066C\u06DD\u06DE\u200E\u200F\u061E]/g;

  function normAr(str) {
    return String(str == null ? '' : str)
      .replace(AR_STRIP, '')
      .replace(AR_PUNCT, ' ')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')   /* أ إ آ ٱ -> ا */
      .replace(/\u0649/g, '\u064A')                           /* ى -> ي */
      .replace(/\u0629/g, '\u0647')                           /* ة -> ه */
      .replace(/\u0624/g, '\u0648')                           /* ؤ -> و */
      .replace(/\u0626/g, '\u064A')                           /* ئ -> ي */
      .replace(/\u0621/g, '')                                  /* bare hamza: drop, never a word of its own */
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  /* same, but with the weak letters removed: catches modern spelling of the
     Uthmani text, e.g. الصابرين -> الصبرين */
  function looseAr(str) {
    return normAr(str).replace(/[\u0627\u0648\u064A]/g, '');
  }

  var NORM_CACHE = null;
  function normSurahs() {
    if (NORM_CACHE) return NORM_CACHE;
    NORM_CACHE = [];
    for (var i = 0; i < QURAN.surahs.length; i++) {
      var s = QURAN.surahs[i];
      var arr = [];
      for (var a = 0; a < s.ayahs.length; a++) {
        var n = normAr(s.ayahs[a]);
        arr.push({ n: n, l: n.replace(/[\u0627\u0648\u064A]/g, '') });
      }
      NORM_CACHE.push(arr);
    }
    return NORM_CACHE;
  }

  function scoreAyah(q, ql, tokens, tl, a) {
    /* 6 exact phrase · 5 loose phrase · 3 all words · 1 most words */
    var idx = a.n.indexOf(q);
    if (idx !== -1) return { s: 6, at: idx };
    idx = ql.length >= 3 ? a.l.indexOf(ql) : -1;
    if (idx !== -1) return { s: 5, at: idx };
    var hit = 0, first = 1e9;
    for (var i = 0; i < tokens.length; i++) {
      var p = a.n.indexOf(tokens[i]);
      if (p === -1 && tl[i].length >= 3) p = a.l.indexOf(tl[i]);
      if (p !== -1) { hit++; if (p < first) first = p; }
    }
    if (hit === tokens.length) return { s: 3, at: first };
    if (tokens.length > 1 && hit >= Math.ceil(tokens.length * 0.6)) return { s: 1, at: first };
    return null;
  }

  function wordPrefixHit(a, t) {
    var words = a.n.split(' ');
    for (var i = 0; i < words.length; i++) {
      if (words[i].indexOf(t) === 0) return true;
      if (words[i].length > 3 && words[i].indexOf(t) !== -1 && t.length >= 3) return true;
    }
    return false;
  }

  function searchAyahs(q, limit) {
    var nq = normAr(q);
    if (nq.length < 2) return [];
    /* a 2-3 letter query is too short for free substring matching */
    if (nq.length <= 3 && nq.indexOf(' ') === -1) {
      var short = [];
      var c0 = normSurahs();
      for (var si2 = 0; si2 < c0.length; si2++) {
        for (var ai2 = 0; ai2 < c0[si2].length; ai2++) {
          if (wordPrefixHit(c0[si2][ai2], nq)) short.push({ s: QURAN.surahs[si2], i: ai2 });
        }
      }
      return short.slice(0, limit || 60);
    }
    var ql = looseAr(q);
    var tokens = nq.split(' ').filter(function (x) { return x.length > 0; });
    var tl = tokens.map(looseAr);
    var cache = normSurahs();
    var hits = [];
    for (var si = 0; si < cache.length; si++) {
      var arr = cache[si];
      for (var ai = 0; ai < arr.length; ai++) {
        var r = scoreAyah(nq, ql, tokens, tl, arr[ai]);
        if (r) hits.push({ s: si, i: ai, score: r.s, at: r.at, len: arr[ai].n.length, ord: hits.length });
      }
    }
    hits.sort(function (x, y) {
      if (y.score !== x.score) return y.score - x.score;
      /* same tier: the hit that fills more of a shorter ayah wins */
      var dx = x.at / Math.max(20, x.len), dy = y.at / Math.max(20, y.len);
      if (Math.abs(dx - dy) > 0.02) return dx - dy;
      if (x.at !== y.at) return x.at - y.at;
      return x.ord - y.ord;
    });
    return hits.slice(0, limit || 60).map(function (h) {
      return { s: QURAN.surahs[h.s], i: h.i };
    });
  }

  /* surah search: arabic name, transliteration, english name or number */
  function matchSurahs(q) {
    var nq = normAr(q).replace(/^سوره\s+/, '');
    var ql = looseAr(nq);
    if (!nq) return [];
    return QURAN.surahs.filter(function (s) {
      if (String(s.id) === nq) return true;
      var n = normAr(s.name);
      if (n.indexOf(nq) !== -1) return true;
      if (ql.length >= 3 && n.replace(/[\u0627\u0648\u064A]/g, '').indexOf(ql) !== -1) return true;
      var en = String(s.tname + ' ' + s.ename).toLowerCase();
      return en.indexOf(String(q).toLowerCase().trim()) !== -1;
    });
  }

  function snippet(text, q) {
    var n = normAr(text), idx = n.indexOf(normAr(q));
    if (idx < 0) idx = looseAr(text).indexOf(looseAr(q));
    if (idx < 0) idx = 0;
    /* map the normalised offset back onto the real text by walking it */
    var raw = String(text), cnt = -1, from = 0;
    for (var i = 0; i < raw.length; i++) {
      var c = normAr(raw.charAt(i));
      if (!c) continue;
      cnt++;
      if (cnt >= Math.max(0, idx - 25)) { from = i; break; }
    }
    return (from > 0 ? '… ' : '') + raw.slice(from, from + 110) + (raw.length > from + 110 ? ' …' : '');
  }

  function ayahResultRow(r, q) {
    return '<button class="ayah-row" data-open-ayah="' + r.s.id + '/' + r.i + '">' +
      '<span class="ar-head"><span class="ar-surah">' + esc(r.s.name) + '</span>' +
        '<span class="ar-num">' + t('ayahWord') + ' ' + num(r.i + 1) + '</span></span>' +
      '<span class="ar-text">' + esc(snippet(r.s.ayahs[r.i], q)) + '</span>' +
    '</button>';
  }

  function resumeCard() {
    var pg = MUSHAF.pages[reading.page - 1];
    if (!pg) return '';
    var surah = QURAN.surahs[+pg.a.split(':')[0] - 1];
    return '<button class="mark-row compact resume-row" data-act="resume-reading">' +
      '<span class="mk-ico resume-ico"><svg><use href="#i-book"/></svg></span>' +
      '<span class="mk-main"><span class="mk-kicker">' + t('resumeReading') + '</span>' +
      '<span class="mk-name">' + t('resumeAt', esc(S.lang === 'ar' ? surah.name : surah.tname), num(pg.p)) + '</span></span>' +
      '<span class="mk-go"><svg><use href="#i-chevron"/></svg></span></button>';
  }

  /* v3.12.13: juz boundaries come from the shipped mushaf layout itself — the
     first page of each juz and the ayah it opens with. Nothing hard-coded. */
  /* v3.12.16: the 30 juz starts are the published table, not derived from the
     layout. Checked on 2026-12-19 against three independent sources, which agree
     on all 30: api.quran.com/api/v4/juzs, api.alquran.cloud/v1/meta and Tanzil's
     quran-data (the Juz array). The page is looked up in the shipped mushaf, so
     a row opens the page that actually holds that juz's first ayah. */
  var JUZ_TABLE = [[1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111],
    [7, 88], [8, 41], [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1],
    [23, 1], [25, 21], [27, 56], [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1],
    [51, 31], [58, 1], [67, 1], [78, 1]];
  var JUZ_STARTS = null;

  function pageOfAyah(surah, ayah) {
    var key = surah + ':' + ayah, best = 1;
    for (var i = 0; i < MUSHAF.pages.length; i++) {
      var pg = MUSHAF.pages[i];
      if (pg.V && pg.V.indexOf(key) >= 0) return +pg.p;
      var a = String(pg.a || '').split(':');
      if (+a[0] < surah || (+a[0] === surah && +a[1] <= ayah)) best = +pg.p;
    }
    return best;
  }

  function juzStarts() {
    if (JUZ_STARTS) return JUZ_STARTS;
    var out = [];
    for (var i = 0; i < JUZ_TABLE.length; i++) {
      out.push({ juz: i + 1, surah: JUZ_TABLE[i][0], ayah: JUZ_TABLE[i][1],
                 page: pageOfAyah(JUZ_TABLE[i][0], JUZ_TABLE[i][1]) });
    }
    JUZ_STARTS = out;
    return out;
  }

  var JUZ_ORD_AR = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر',
    'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر', 'العشرون',
    'الحادي والعشرون', 'الثاني والعشرون', 'الثالث والعشرون', 'الرابع والعشرون', 'الخامس والعشرون', 'السادس والعشرون',
    'السابع والعشرون', 'الثامن والعشرون', 'التاسع والعشرون', 'الثلاثون'];

  function juzRowHTML(j) {
    var s = QURAN.surahs[j.surah - 1];
    if (!s) return '';
    var name = esc(S.lang === 'ar' ? s.name : s.tname);
    var label = S.lang === 'ar'
      ? t('juzWord') + ' ' + (JUZ_ORD_AR[j.juz - 1] || num(j.juz))
      : t('juzWord') + ' ' + num(j.juz);
    return '<button class="juz-row" data-juzpage="' + j.page + '">' +
      '<span class="jz-num">' + num(j.juz) + '</span>' +
      '<span class="jz-main">' +
        '<span class="jz-name">' + esc(label) + '</span>' +
        '<span class="jz-sub">' + t('juzFrom', name, num(j.ayah)) + '</span>' +
      '</span>' +
      '<span class="jz-page">' + t('pageWord') + ' ' + num(j.page) + '</span>' +
      '<span class="jz-go"><svg><use href="#i-chevron"/></svg></span>' +
    '</button>';
  }


  /* v3.12.17: switching between the surah list and the juz list swaps only the
     list itself, so nothing reloads and the search box keeps what was typed */
  function switchQuranTab(tab) {
    if (tab !== 'surahs' && tab !== 'juz' && tab !== 'wird') return;
    if (tab === S.quranTab) return;
    S.quranTab = tab;
    var segs = view.querySelectorAll('.quran-seg [data-qt]');
    for (var i = 0; i < segs.length; i++) {
      segs[i].classList.toggle('active', segs[i].getAttribute('data-qt') === tab);
    }
    var body = document.getElementById('qbody');
    if (!body) { renderQuranIndex(); return; }
    if (tab === 'wird') {
      wirdRollover();
      body.innerHTML = wirdHTML();
      bindWirdInputs();
      pushWirdReminder();
      setFab('');
      return;
    }
    body.innerHTML = tab === 'juz'
      ? '<div class="juz-list">' + juzStarts().map(juzRowHTML).join('') + '</div>'
      : '<div class="section-title">' + t('tabQuran') + '</div>' +
        '<div class="surah-list" id="slist">' + QURAN.surahs.map(surahRow).join('') + '</div>';
    setFab(reciterFab());
  }

  /* ---------------------------------------------------------------- the wird */
  var WD_DAYS_AR = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  var WD_DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];


  /* v3.12.30 — the wird grows three things a daily Quran habit needs: how much
     of the mushaf he has actually opened (a khatma measure that cannot be
     faked), a month of days instead of a week, and the week's own numbers. */
  function wirdPagesSeen() {
    var seen = wird.seen || {}, n = 0;
    for (var k in seen) if (seen.hasOwnProperty(k) && seen[k]) n++;
    return n;
  }
  function wirdMarkPage(page) {
    if (!page) return;
    if (!wird.seen || typeof wird.seen !== 'object') wird.seen = {};
    var changed = false;
    if (!wird.seen[page]) {
      wird.seen[page] = 1;
      changed = true;
    }
    if (!wird.pageSet || typeof wird.pageSet !== 'object') wird.pageSet = { date: todayKey(), pages: {} };
    if (wird.pageSet.date !== todayKey()) wird.pageSet = { date: todayKey(), pages: {} };
    if (!wird.pageSet.pages[page]) {
      wird.pageSet.pages[page] = 1;
      changed = true;
    }
    if (changed) save('noor.wird', wird);
  }
  function wirdWeekStats() {
    var sum = 0, best = 0, days = 0;
    for (var i = 0; i < 7; i++) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      var sec = wirdSecOn(todayKey(d));
      sum += sec;
      if (sec > best) best = sec;
      if (sec > 0) days++;
    }
    return { avg: Math.round(sum / 7 / 60), best: Math.round(best / 60), days: days };
  }
  function wirdMonthHTML() {
    var cells = '', d = new Date();
    var start = new Date();
    start.setDate(start.getDate() - 29);
    for (var i = 0; i < 30; i++) {
      var day = new Date(start.getTime());
      day.setDate(start.getDate() + i);
      var k = todayKey(day);
      var sec = wirdSecOn(k);
      var lvl = 0;
      if (sec > 0) lvl = 1;
      if (sec >= wirdTargetSec() * 0.5) lvl = 2;
      if (wirdDoneOn(k)) lvl = 3;
      cells += '<i class="wd-cell l' + lvl + (k === todayKey() ? ' today' : '') + '" title="' + esc(k) + '"></i>';
    }
    return '<div class="wd-month">' + cells + '</div>';
  }

  function wirdHTML() {
    var done = wirdDoneToday();
    var have = wirdHave();
    var need = wirdNeed();
    var streak = wirdStreak();
    var C = 2 * Math.PI * 92;
    var off = C * (1 - wirdFrac());
    var pagesSeen = wirdPagesSeen();
    var khatmaPct = Math.min(100, Math.round(pagesSeen / 604 * 100));
    var basisSeg = '<div class="segmented small wd-basis">' +
      '<button class="seg-item' + (wirdByPages() ? '' : ' active') + '" data-act="wird-basis" data-wb="min">' + t('wdBasisMin') + '</button>' +
      '<button class="seg-item' + (wirdByPages() ? ' active' : '') + '" data-act="wird-basis" data-wb="pages">' + t('wdBasisPages') + '</button>' +
      '</div>';
    var presets = wirdByPages() ? WIRD_PAGE_TARGETS : WIRD_TARGETS;
    var curVal = wirdByPages() ? wirdPagesTarget() : (+wird.target || 10);
    /* v3.12.43 — تخصيص sits in the presets row itself, in the place of that
       row's last chip, instead of dropping alone onto a line underneath */
    var rowPresets = presets.slice(0, -1);
    var chips = rowPresets.map(function (m) {
      return '<button class="wd-chip' + (curVal === m ? ' active' : '') + '" data-act="wird-target" data-wt="' + m + '">' +
        num(m) + ' <i>' + t(wirdByPages() ? 'wdPageShort' : 'wdMinShort') + '</i></button>';
    }).join('');
    var customOn = rowPresets.indexOf(curVal) === -1;
    chips += '<button class="wd-chip custom' + (customOn ? ' active' : '') + '" data-act="wird-custom">+ ' + t('wdCustom') + '</button>';
    return '<div class="wd-wrap">' +
      '<section class="card wd-hero">' +
        '<div class="wd-ring">' +
          '<svg class="ring-svg" viewBox="0 0 200 200">' +
            '<defs><linearGradient id="wdGold" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#F3DCA0"/><stop offset="60%" stop-color="#D9B24C"/><stop offset="100%" stop-color="#C1912A"/>' +
            '</linearGradient></defs>' +
            '<circle class="ring-track" cx="100" cy="100" r="92"/>' +
            '<circle class="ring-prog wd-prog" cx="100" cy="100" r="92" stroke="url(#wdGold)" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
          '</svg>' +
          '<div class="wd-center">' +
            '<span class="wd-big">' + num(have) + '</span>' +
            '<span class="wd-of">' + (done ? t('wdDoneToday') : t(wirdByPages() ? 'wdOfPages' : 'wdOfTarget', num(need))) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="wd-streak' + (streak ? ' on' : '') + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 0.67s0.74 2.65 0.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l0.03-0.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-0.36 3.6-1.21 4.62-2.58 0.39 1.29 0.59 2.65 0.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" fill="currentColor"/></svg>' +
          '<b>' + num(streak) + '</b><span>' + t(streak === 1 ? 'wdStreakOne' : 'wdStreak') + '</span>' +
        '</div>' +
        '<div class="wd-actions">' +
          '<button class="btn gold" data-act="wird-start"><svg><use href="#i-book"/></svg>' + t('wdStart') + '</button>' +
          (done
            ? '<span class="btn ghost wd-done-mark">' + t('wdDoneMarked') + '</span>'
            : '<button class="btn ghost" data-act="wird-done">' + t('wdMarkDone') + '</button>') +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head"><h3>' + t('wdLength') + '</h3><span class="wd-hint">' + t(wirdByPages() ? 'wdLengthHintPages' : 'wdLengthHint') + '</span></div>' +
        basisSeg +
        '<div class="wd-chips">' + chips + '</div>' +
        '<div class="wd-custom" id="wdCustomRow" hidden>' +
          '<input id="wdCustomVal" type="number" inputmode="numeric" min="1" max="604" value="' + curVal + '">' +
          '<span class="wd-custom-u">' + t(wirdByPages() ? 'wdPageUnit' : 'wdMinUnit') + '</span>' +
          '<button class="btn gold" data-act="wird-custom-save">' + t('wdSave') + '</button>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head"><h3>' + t('wdRemind') + '</h3>' +
          '<button class="switch' + (wird.remindOn ? ' on' : '') + '" data-act="wird-remind" aria-checked="' + (wird.remindOn ? 'true' : 'false') + '"><span></span></button></div>' +
        '<div class="wd-time-row' + (wird.remindOn ? '' : ' off') + '">' +
          '<label for="wirdTime">' + t('wdRemindAt') + '</label>' +
          '<input id="wirdTime" type="time" value="' + esc(wird.remindAt) + '"' + (wird.remindOn ? '' : ' disabled') + '>' +
        '</div>' +
        '<p class="note">' + t('wdRemindNote') + '</p>' +
      '</section>' +
      '<section class="card">' +
        '<div class="card-head"><h3>' + t('wdMonth') + '</h3>' +
          '<span class="wd-hint">' + t('wdKhatmaPct', num(khatmaPct)) + '</span></div>' +
        wirdMonthHTML() +
        '<div class="wd-khatma"><div class="wd-kbar"><i style="width:' + khatmaPct + '%"></i></div>' +
          '<span>' + t('wdKhatmaPages', num(pagesSeen), num(604)) + '</span></div>' +
      '</section>' +
      '<p class="source-note">' + t('wdNote') + '</p>' +
    '</div>';
  }

  function bindWirdInputs() {
    var ti = $('#wirdTime');
    if (!ti) return;
    ti.addEventListener('change', function () {
      var v = ti.value || '';
      if (!/^[0-2]\d:[0-5]\d$/.test(v)) return;
      wird.remindAt = v;
      wirdSave();
      pushWirdReminder(true);
    });
  }

  function refreshWirdPage() {
    var body = document.getElementById('qbody');
    if (!body || S.quranTab !== 'wird') return;
    body.innerHTML = wirdHTML();
    bindWirdInputs();
    syncWirdFab();
  }

  /* v3.12.32 — "ابدأ الورد" opens a session, not the whole mushaf.
     The session carries today's remaining wird on a slim bar over the reader,
     counts it down as he reads, and when the day's wird is met it says so and
     stops counting: reading past it becomes an explicit choice, never a slip. */
  var WS = { on: false, done: false };

  function wirdLeftSec() { return Math.max(0, wirdTargetSec() - wirdSecToday()); }

  function startWirdSession() {
    wirdRollover();
    if (wirdDoneToday()) { openWirdFinished(); return; }
    WS.on = true;
    WS.done = false;
    var p = (reading && reading.page) ? reading.page : (MUSHAF.surahPage[1] || 1);
    go('#/quran/page/' + p);
    drawSessionBar();
  }

  function endWirdSession(keepReading) {
    WS.on = false;
    WS.done = false;
    var bar = $('#wdSess');
    if (bar) bar.hidden = true;
    if (!keepReading && S.tab === 'quran') go('#/quran/wird');
  }

  function drawSessionBar() {
    var bar = $('#wdSess');
    if (!bar) return;
    bar.hidden = !WS.on;
    if (!WS.on) return;
    var done = wirdDoneToday();
    bar.classList.toggle('done', done);
    var txt = $('#wsTxt');
    if (!txt) return;
    if (done) {
      txt.textContent = t('wsDone');
    } else if (wirdByPages()) {
      txt.textContent = t('wsLeftPages', num(Math.max(0, wirdPagesTarget() - wirdPagesToday())));
    } else {
      txt.textContent = t('wsLeft', num(Math.ceil(wirdLeftSec() / 60)));
    }
  }

  /* called from the reading clock: the moment the day's wird is met */
  function checkWirdSession() {
    if (!WS.on || WS.done) return;
    if (!wirdDoneToday()) return;
    WS.done = true;
    drawSessionBar();
    vibrate(35);
    openWirdFinished();
  }

  function openWirdFinished() {
    var mins = wirdByPages() ? wirdPagesToday() : Math.round(wirdSecToday() / 60);
    openSheet(sheetHead(t('wsDoneTitle'), t(wirdByPages() ? 'wsDoneNotePages' : 'wsDoneNote', num(mins))) +
      '<div class="row-btns">' +
        '<button class="btn gold" data-act="wird-end">' + t('wsClose') + '</button>' +
        '<button class="btn ghost" data-act="wird-keep">' + t('wsKeep') + '</button>' +
      '</div>');
  }

  function renderQuranIndex() {
    S.surah = null;
    view.onscroll = null;
    var markChip = '';
    if (bookmark && bookmark.surah) {
      var bs = QURAN.surahs[bookmark.surah - 1];
      markChip = '<button class="mark-row compact" data-act="go-mark">' +
        '<span class="mk-ico"><svg><use href="#i-bookmark"/></svg></span>' +
        '<span class="mk-main"><span class="mk-kicker">' + t('myMark') + '</span>' +
        '<span class="mk-name">' + t('bookmarkAt', esc(bs.name), num(bookmark.ayah + 1)) + '</span></span>' +
        '<span class="mk-go"><svg><use href="#i-chevron"/></svg></span></button>';
    }
    var isJuz = S.quranTab === 'juz';
    var isWird = S.quranTab === 'wird';
    var body = isWird
      ? wirdHTML()
      : (isJuz
        ? '<div class="juz-list">' + juzStarts().map(juzRowHTML).join('') + '</div>'
        : '<div class="section-title">' + t('tabQuran') + '</div>' +
          '<div class="surah-list" id="slist">' + QURAN.surahs.map(surahRow).join('') + '</div>');
    var html = '<div class="page quran-index">' +
      '<div class="searchbar"><svg><use href="#i-search"/></svg>' +
      '<input id="q" type="search" inputmode="search" placeholder="' + t('searchAll') + '" autocomplete="off"></div>' +
      resumeCard() + markChip +
      '<div id="qresults"></div>' +
      '<div id="qdefault">' +
        '<div class="segmented quran-seg three">' +
          '<button class="seg-item' + (!isJuz && !isWird ? ' active' : '') + '" data-qt="surahs">' + t('surahsIndex') + '</button>' +
          '<button class="seg-item' + (isJuz ? ' active' : '') + '" data-qt="juz">' + t('juzIndex') + '</button>' +
          '<button class="seg-item' + (isWird ? ' active' : '') + '" data-qt="wird">' + t('wdTab') + '</button>' +
        '</div>' +
        '<div id="qbody">' + body + '</div>' +
      '<p class="source-note">' + t('quranNote') + '</p></div></div>';
    view.innerHTML = html;
    setFab(isWird ? '' : reciterFab());
    view.scrollTop = 0;
    if (isWird) { bindWirdInputs(); pushWirdReminder(); syncWirdFab(); }

    /* v3.12.31: bound once on the document (see the search listener below), so
       repainting the index can never stack a second handler on the same box */

    window.__quranSearch = runSearch;
    function runSearch(q) {
      var res = $('#qresults'), def = $('#qdefault');
      if (!q) { res.innerHTML = ''; def.hidden = false; return; }
      def.hidden = true;
      var surahs = matchSurahs(q);
      var ayahs = searchAyahs(q, 60);
      var out = '';
      if (ayahs.length) {
        out += '<div class="section-title">' + t('ayahResults') + ' · ' + num(ayahs.length) + '</div>' +
          '<div class="ayah-results">' + ayahs.map(function (r) { return ayahResultRow(r, q); }).join('') + '</div>';
      }
      if (surahs.length) {
        out += '<div class="section-title">' + t('surahResults') + '</div><div class="surah-list">' +
          surahs.map(surahRow).join('') + '</div>';
      }
      if (!out) out = '<div class="empty">' + t('noResults') + '</div>';
      res.innerHTML = out;
    }
  }


  function mushafHTML(s) {
    var out = '';
    var marked = (bookmark && bookmark.surah === s.id) ? bookmark.ayah : -1;
    for (var i = 0; i < s.ayahs.length; i++) {
      out += '<span class="v' + (i === marked ? ' marked' : '') + '" data-s="' + s.id + '" data-a="' + (i + 1) + '">' +
        (i === marked ? '<span class="mark-flag"><svg><use href="#i-bookmark"/></svg></span>' : '') +
        esc(s.ayahs[i]) + '<span class="num">' + num(i + 1) + '</span></span> ';
    }
    return out;
  }

  /* ---------------------------------------------------- mushaf page reader */
  var MF = { page: 1, bound: false, initializingScroll: false, fullscreen: false, turn: null };
  var reading = load('noor.reading', null) || { page: +settings.page || 0, top: 0 };
  var readingTimer;
  var printZoom = Math.max(0, Math.min(4, Math.round(+settings.printZoom || 0)));
  var printCopyTimer;
  function saveReadingPosition() {
    if (MF.initializingScroll || !$('#mfFrame')) return;
    var lane = $('#mfFrame .mf-print-scroll');
    var left = lane ? lane.scrollLeft : 0;
    if (reading.page !== MF.page || reading.top !== view.scrollTop || reading.left !== left) {
      reading = { page: MF.page, top: view.scrollTop, left: left };
      save('noor.reading', reading);
    }
  }
  function hafsText(s) {
    // The original face covers the decomposed alif and maddah separately.
    return s.replace(/\u0622/g, '\u0627\u0653');
  }
  var AYAH_PAGE = null;

  function buildAyahPage() {
    if (AYAH_PAGE) return AYAH_PAGE;
    AYAH_PAGE = {};
    var ps = MUSHAF.pages;
    for (var i = 0; i < ps.length; i++) {
      var V = ps[i].V;
      for (var k = 0; k < V.length; k++) AYAH_PAGE[V[k]] = ps[i].p;
    }
    return AYAH_PAGE;
  }

  function ayahPage(s, a) {
    var m = buildAyahPage();
    return m[s + ':' + (a + 1)] || MUSHAF.surahPage[s] || 1;
  }

  function digitsIn(str) {
    if (S.digits !== 'en') return String(str);
    return String(str).replace(/[\u0660-\u0669]/g, function (d) {
      return String(d.charCodeAt(0) - 0x0660);
    });
  }

  function mushafPageHTML(pg) {
    var html = '';
    for (var i = 0; i < pg.L.length; i++) {
      var line = pg.L[i];
      if (line.h) {
        var hs = QURAN.surahs[line.h - 1];
        html += '<div class="mt-band">' + (S.lang === 'ar' ? 'سورة ' + esc(hs.name) : 'Surah ' + esc(hs.tname)) + '</div>';
        continue;
      }
      if (line.b) {
        html += '<div class="mt-basmala" lang="ar">' + esc(line.text || 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ') + '</div>';
        continue;
      }
      if (!line.w) continue;
      html += '<div class="mt-line' + (line.c ? ' centered' : '') + '" lang="ar" dir="rtl">';
      for (var j = 0; j < line.w.length; j++) {
        var w = line.w[j];
        if (typeof w[0] === 'number') {
          var mkp = String(w[2]).split(':');
          var isMark = bookmark && bookmark.surah === (+mkp[0]) && (bookmark.ayah + 1) === (+mkp[1]);
          html += '<button aria-label="' + t('tafsirOpen') + '" class="mt-ayah' + (isMark ? ' marked' : '') +
            '" data-act="ayah-tafsir" data-key="' + w[2] + '" data-advance="' + w[1] + '">' + num(w[0]) +
            (isMark ? '<span class="mt-mark"><svg><use href="#i-bookmark"/></svg></span>' : '') + '</button> ';
        } else {
          var kp = String(w[2]).split(':');
          html += '<span class="mt-word" data-advance="' + w[1] + '" data-s="' + kp[0] + '" data-a="' + kp[1] + '">' + esc(w[0]) + ' </span>';
        }
      }
      html += '</div>';
    }
    return html;
  }

  var PRINT_ZOOMS = [1, 1.12, 1.25, 1.4, 1.57];

  function fitMushaf(center) {
    var frame = $('#mfFrame'), lane = frame && frame.querySelector('.mf-print-scroll');
    if (!lane) return;
    var plate = lane.querySelector('.mt-page');
    if (!plate) return;
    var max = Math.max(0, lane.scrollWidth - lane.clientWidth);
    var ratio = max ? lane.scrollLeft / max : .5;
    var zoom = PRINT_ZOOMS[printZoom] || 1;
    frame.classList.toggle('print-zoomed', printZoom > 0);
    var style = getComputedStyle(plate);
    var padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    var padY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    var availW = lane.clientWidth || 360;
    var minH = parseFloat(getComputedStyle(frame).minHeight) || 0;
    var availH = (minH > 140 ? minH : frame.clientHeight || 480) - padY - 2;
    var width = Math.round(availW * zoom);
    plate.style.width = width + 'px';
    var fitW = availW - padX - 1.5, fillW = width - padX - 1.5;
    var lines = plate.querySelectorAll('.mt-line'), i, j, kids, sum;

    function measure(size) {
      plate.style.fontSize = size + 'px';
      plate.style.setProperty('--lh', '2.08');
      var rows = [];
      for (var k = 0; k < lines.length; k++) {
        kids = lines[k].children; sum = 0;
        for (j = 0; j < kids.length; j++) { kids[j].style.marginInlineEnd = '0px'; sum += kids[j].getBoundingClientRect().width; }
        rows.push({ n: kids.length, sum: sum });
      }
      return { rows: rows, height: plate.getBoundingClientRect().height - padY };
    }

    var base = measure(60), em = [], emH = Math.max(1, base.height / 60);
    for (i = 0; i < base.rows.length; i++) em.push(base.rows[i].sum / 60);
    var fit = availH / emH;
    for (i = 0; i < em.length; i++) if (base.rows[i].n > 1 && em[i] > 0) fit = Math.min(fit, (fitW - .07 * (base.rows[i].n - 1)) / em[i]);
    if (!isFinite(fit) || !(fit > 0)) fit = 17;
    fit = Math.max(11, fit);

    var even = measure(fit);
    var extra = Math.min(Math.max(0, (availH - even.height) / Math.max(1, lines.length - 1)), .95 * fit);
    var lh = (2.08 * fit + extra) / fit;

    var size = fit * zoom, got = measure(size);
    for (i = 0; i < lines.length; i++) {
      var row = got.rows[i], line = lines[i], n = row.n;
      if (n < 2 || !(row.sum > 0)) continue;
      var gap = line.classList.contains('centered') ? .14 * size
        : Math.min(Math.max((fillW - row.sum) / (n - 1), .02 * size), 1.4 * size);
      for (j = 0; j < line.children.length; j++) line.children[j].style.marginInlineEnd = (j === line.children.length - 1 ? 0 : gap) + 'px';
    }
    plate.style.setProperty('--lh', lh);
    var grown = plate.getBoundingClientRect().height - padY;
    if (grown > availH + .5 && lines.length > 1) {
      plate.style.setProperty('--lh', Math.max(1.85, lh - (grown - availH) / ((lines.length - 1) * fit)));
    }
    var updatedMax = Math.max(0, lane.scrollWidth - lane.clientWidth);
    if (updatedMax) lane.scrollLeft = Math.round(updatedMax * (center ? .5 : ratio));
    $('#fsPlus').disabled = printZoom === PRINT_ZOOMS.length - 1;
    $('#fsMinus').disabled = printZoom === 0;
  }

  function copyPrintAyah(key) {
    var words = [], pages = MUSHAF.pages;
    for (var p = 0; p < pages.length; p++) {
      if (pages[p].V.indexOf(key) === -1) continue;
      pages[p].L.forEach(function(line) {
        if (!line.w) return;
        line.w.forEach(function(w) { if (w[2] === key && typeof w[0] === 'string') words.push(w[0]); });
      });
    }
    if (!words.length) return;
    var text = words.join(' ');
    function status(ok) {
      var box = $('#mfCopyStatus');
      if (!box) return;
      clearTimeout(printCopyTimer);
      box.hidden = false;
      box.textContent = t(ok ? 'printCopied' : 'printCopyFailed');
      printCopyTimer = setTimeout(function() { box.hidden = true; box.textContent = ''; }, 2400);
    }
    if (NATIVE && NATIVE.copyText) {
      try { if (NATIVE.copyText(text) === true) { status(true); return; } } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { status(true); }, function () { status(false); });
    } else status(false);
  }

  function stopMushafTurn() {
    var turn = MF.turn;
    if (!turn) return;
    MF.turn = null;
    clearTimeout(turn.timer);
    for (var i = 0; i < turn.animations.length; i++) turn.animations[i].cancel();
    turn.outgoing.remove();
    turn.stage.classList.remove('turning');
    turn.stage.style.minHeight = '';
  }

  function setMushafFullscreen(on, focusButton) {
    on = !!on && !!$('#mfFrame');
    if (MF.fullscreen === on) return;
    stopMushafTurn();
    var frame = $('#mfFrame'), top = view.scrollTop;
    var fraction = frame && frame.clientHeight ? top / frame.clientHeight : 0;
    MF.fullscreen = on;
    document.documentElement.classList.toggle('mushaf-full', on);
    if (NATIVE && NATIVE.setReaderFullscreen) {
      try { NATIVE.setReaderFullscreen(on); } catch (e) {}
    }
    if (frame) {
      fitMushaf();
      if (fraction) view.scrollTop = Math.round(fraction * frame.clientHeight);
      saveReadingPosition();
    }
    if (focusButton) {
      var control = on ? $('#mfExitFull') : $('#mfExpand');
      if (control) {
        try { control.focus({preventScroll: true}); } catch (e) { control.focus(); }
      }
    }
  }
  $('#mfExitFull').onclick = function () { setMushafFullscreen(false, true); };
  window.addEventListener('resize', function () {
    if ($('#mfFrame')) { stopMushafTurn(); fitMushaf(); }
  });
  function renderMushaf(pageNo, restoreTop, restoreLeft) {
    var pg = MUSHAF.pages[pageNo - 1];
    if (!pg) return renderQuranIndex();
    MF.page = pageNo;
    wirdClockOn();
    wirdMarkPage(pageNo);
    S.surah = +pg.a.split(':')[0];
    var hs = QURAN.surahs[S.surah - 1];
    var frame = $('#mfFrame');
    if (!frame) {
      view.innerHTML = '<div class="page mf-page">' +
        '<div class="mf-top">' +
          '<button class="icon-btn" id="mfBack" aria-label="' + t('close') + '"><svg><use href="#i-back"/></svg></button>' +
          '<div class="mf-head"><span class="mf-sname"></span><span class="mf-meta"></span></div>' +
          '<div class="fs-group">' +
            '<button class="fs-btn" id="fsMinus" aria-label="' + t('fontSmaller') + '">A-</button>' +
            '<button class="fs-btn" id="fsPlus" aria-label="' + t('fontLarger') + '">A+</button>' +
          '</div>' +
          '<button class="icon-btn mf-expand" id="mfExpand" aria-label="' + t('fullReader') + '"><svg><use href="#i-expand"/></svg></button>' +
        '</div>' +
        '<div class="mf-stage" id="mfStage"><div class="mf-frame" id="mfFrame"></div></div>' +
        '<div class="mf-foot">' +
          '<button class="mf-nav" id="mfPrev" aria-label="' + t('prevPage') + '"><svg><use href="#i-chevron"/></svg></button>' +
          '<span class="mf-pnum" dir="ltr" aria-live="polite"><bdi></bdi><span>/</span><bdi></bdi></span>' +
          '<button class="mf-nav next" id="mfNext" aria-label="' + t('nextPage') + '"><svg><use href="#i-chevron"/></svg></button>' +
        '</div>' +
        '<p class="source-note"><a id="mushafCredit" href="https://qul.tarteel.ai/resources/mushaf-layout/kfgqpc-v4-layout-1441h-print?tab=licence">' + t('mushafNote') + '</a></p>' +
      '</div>';
      frame = $('#mfFrame');
      $('#fsMinus').onclick = function () { setFont(-1); };
      $('#fsPlus').onclick = function () { setFont(1); };
      $('#mfBack').onclick = function () { go('#/quran'); };
      $('#mfExpand').onclick = function () { setMushafFullscreen(true, true); };
      $('#mfPrev').onclick = function () { goPage(MF.page - 1); };
      $('#mfNext').onclick = function () { goPage(MF.page + 1); };
      bindSwipe();
      setFab('');
    }
    clearTimeout(readingTimer);
    MF.initializingScroll = true;
    frame.innerHTML = '<div class="mf-print-scroll" dir="ltr"><div class="mt-page' + (pageNo < 3 ? ' mt-opening' : '') + '" dir="rtl">' + mushafPageHTML(pg) + '</div></div>';
    var lane = frame.querySelector('.mf-print-scroll');
    var surahName = S.lang === 'ar' ? hs.name : hs.tname;
    var pageMeta = t('juzWord') + ' ' + num(pg.j) + ' · ' + t('hizbWord') + ' ' + num(pg.h) + ' · ' + t('quarterWord') + ' ' + num(pg.q);
    $('.mf-sname').textContent = surahName;
    $('.mf-meta').textContent = pageMeta;
    $('#mfFullName').textContent = surahName;
    $('#mfFullMeta').textContent = pageMeta;
    $('#mfFullNumber').textContent = t('pageWord') + ' ' + num(pageNo);
    $('.mf-pnum').children[0].textContent = num(pageNo);
    $('.mf-pnum').children[2].textContent = num(604);
    $('#mfBack').setAttribute('aria-label', t('close'));
    $('#mfExpand').setAttribute('aria-label', t('fullReader'));
    $('#mfExitFull').setAttribute('aria-label', t('exitReader'));
    $('#fsMinus').setAttribute('aria-label', t('zoomPrintOut'));
    $('#fsPlus').setAttribute('aria-label', t('zoomPrintIn'));
    $('#mfPrev').setAttribute('aria-label', t('prevPage'));
    $('#mfNext').setAttribute('aria-label', t('nextPage'));
    $('#mushafCredit').textContent = t('mushafNote');
    $('#mfPrev').disabled = pageNo <= 1;
    $('#mfNext').disabled = pageNo >= 604;
    fitMushaf(true);
    if (restoreLeft != null) lane.scrollLeft = +restoreLeft || 0;
    view.scrollTop = +restoreTop || 0;
    reading = { page: pageNo, top: view.scrollTop, left: lane.scrollLeft };
    save('noor.reading', reading);
    MF.initializingScroll = false;
    var onScroll = function () {
      if (MF.initializingScroll) return;
      clearTimeout(readingTimer);
      readingTimer = setTimeout(saveReadingPosition, 150);
    };
    view.onscroll = onScroll;
    lane.onscroll = onScroll;
    if (document.fonts && document.fonts.ready && !document.fonts.check('16px \"KFGQPC Hafs\"', 'كلمة')) {
      document.fonts.ready.then(function() {
        if (!lane.isConnected || MF.turn) return;
        fitMushaf();
        if (restoreLeft != null) lane.scrollLeft = +restoreLeft || 0;
        if (restoreTop) view.scrollTop = +restoreTop || 0;
        saveReadingPosition();
      });
    }
  }

  function goPage(n) {
    if (!$('#mfFrame') || n < 1 || n > 604 || n === MF.page || MF.turn) return;
    var selection = window.getSelection && window.getSelection();
    if (selection && !selection.isCollapsed) return;
    animatePrintTurn(n);
  }
  function animatePrintTurn(n) {
    var frame = $('#mfFrame'), stage = $('#mfStage');
    if (!frame || !stage) return;
    var motion = !!frame.animate && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var dir = n > MF.page ? 1 : -1;
    var outgoing = motion ? frame.cloneNode(true) : null;
    var oldRect = motion ? frame.getBoundingClientRect() : null;
    if (outgoing) {
      outgoing.removeAttribute('id');
      outgoing.classList.add('mf-outgoing');
      outgoing.setAttribute('aria-hidden', 'true');
      outgoing.style.height = oldRect.height + 'px';
      var oldLane = frame.querySelector('.mf-print-scroll');
      var oldLeft = oldLane ? oldLane.scrollLeft : 0;
    }
    history.replaceState(null, '', '#/quran/page/' + n);
    renderMushaf(n);
    if (!outgoing) return;
    var now = stage.getBoundingClientRect();
    var fromY = Math.min(0, oldRect.top - now.top);
    var dist = now.width + 8;
    outgoing.style.top = fromY + 'px';
    stage.style.minHeight = Math.max(now.height, oldRect.height + fromY) + 'px';
    stage.classList.add('turning');
    stage.appendChild(outgoing);
    var clonedLane = outgoing.querySelector('.mf-print-scroll');
    if (clonedLane) clonedLane.scrollLeft = oldLeft;
    var timing = { duration: 295, easing: 'cubic-bezier(.22,.66,.26,1)', fill: 'both' };
    var into = frame.animate([{transform:'translateX(' + (-dir * dist) + 'px)'}, {transform:'translateX(0)'}], timing);
    var away = outgoing.animate([{transform:'translateX(0)'}, {transform:'translateX(' + (dir * dist) + 'px)'}], timing);
    var turn = MF.turn = { stage: stage, outgoing: outgoing, animations: [into, away] };
    into.onfinish = function () { if (MF.turn === turn) stopMushafTurn(); };
    turn.timer = setTimeout(function () { if (MF.turn === turn) stopMushafTurn(); }, 500);
  }

  function bindSwipe() {
    if (MF.bound) return;
    MF.bound = true;
    var sx = 0, sy = 0, active = false, lane, originX, maxX, panned;
    view.addEventListener('touchstart', function (e) {
      active = e.touches && e.touches.length === 1;
      if (!active) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      lane = printZoom ? $('#mfFrame .mf-print-scroll') : null;
      originX = lane ? lane.scrollLeft : 0;
      maxX = lane ? lane.scrollWidth - lane.clientWidth : 0;
      panned = false;
    }, { passive: true });
    view.addEventListener('touchmove', function (e) {
      if (!active || !lane || maxX <= 0 || !e.touches.length) return;
      var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      if (panned || (dx > 0 && originX > 2) || (dx < 0 && originX < maxX - 2)) {
        panned = true;
        lane.scrollLeft = originX - dx;
      }
    }, { passive: true });
    view.addEventListener('touchcancel', function () { active = false; }, { passive: true });
    view.addEventListener('touchend', function (e) {
      if (!active) return;
      active = false;
      if (panned || S.tab !== 'quran' || !$('#mfFrame') || !e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      goPage(dx > 0 ? MF.page + 1 : MF.page - 1);
    }, { passive: true });
  }

  function renderSurah(id, focusAyah) {
    var s = QURAN.surahs[id - 1];
    if (!s) return renderQuranIndex();
    S.surah = id;
    var page = (focusAyah != null && focusAyah >= 0) ? ayahPage(id, focusAyah) : (MUSHAF.surahPage[id] || 1);
    renderMushaf(page);
  }

  function setFont(delta) {
    var f = $('#mfFrame');
    if (!f || MF.turn) return;
    var fraction = view.scrollTop / Math.max(1, f.clientHeight);
    printZoom = Math.min(4, Math.max(0, printZoom + delta));
    settings.printZoom = printZoom;
    save('noor.settings', settings);
    fitMushaf();
    view.scrollTop = Math.round(fraction * f.clientHeight);
    saveReadingPosition();
  }

  /* -------------------------------------------------------------- recitation */
  var audioEl = null;
  var A = { surah: 0, playing: false, ready: false, local: false };

  function ensureAudio() {
    if (audioEl) return audioEl;
    audioEl = new Audio();
    audioEl.preload = 'none';
    audioEl.addEventListener('timeupdate', updatePlayer);
    /* v3.12.13: a surah that finishes rolls straight into the next one */
    audioEl.addEventListener('ended', function () {
      A.playing = false; syncPlayerIcons();
      if (A.surah && A.surah < QURAN.surahs.length) playSurah(A.surah + 1);
    });
    audioEl.addEventListener('pause', function () { A.playing = false; syncPlayerIcons(); mediaPush(true); });
    audioEl.addEventListener('play', function () { A.playing = true; syncPlayerIcons(); mediaPush(true); });
    audioEl.addEventListener('error', function () {
      /* a downloaded copy that will not open (a cut file, a moved folder) falls
         back to the stream instead of failing outright */
      if (A.local && A.surah) {
        A.local = false;
        audioEl.src = reciterUrl(reciterObj(), A.surah);
        audioEl.play().catch(function () { A.playing = false; syncPlayerIcons(); });
        return;
      }
      A.playing = false; syncPlayerIcons(); toast(t('errorNet'));
    });
    return audioEl;
  }

  /* v3.12.40 — the media notification. What is playing goes to Android, which
     draws the shade and lock-screen player; its buttons come back here as
     window.__mediaCmd. The page keeps the sound, so nothing changes about how
     a surah plays. */
  var mediaAt = 0;
  function mediaSurah() {
    for (var i = 0; i < QURAN.surahs.length; i++) if (QURAN.surahs[i].id === A.surah) return QURAN.surahs[i];
    return null;
  }
  function mediaPush(force) {
    if (!NATIVE || !NATIVE.mediaState || !A.surah) return;
    var now = Date.now();
    if (!force && now - mediaAt < 900) return;
    mediaAt = now;
    var su = mediaSurah(), r = reciterObj(), el = audioEl;
    try {
      var nm = su ? ((S.lang === 'ar' ? 'سورة ' : 'Surah ') + su.name) : '';
      var meta = su ? (num(su.count) + ' ' + t('ayahWord')) : '';
      NATIVE.mediaState(nm, S.lang === 'ar' ? r.ar : r.en, !!A.playing,
        el ? Math.round((el.currentTime || 0) * 1000) : 0,
        el ? Math.round((el.duration || 0) * 1000) : 0,
        A.surah || 0, meta);
    } catch (e) {}
  }
  function mediaOff() {
    if (!NATIVE || !NATIVE.mediaStop) return;
    try { NATIVE.mediaStop(); } catch (e) {}
  }
  window.__mediaCmd = function (cmd) {
    if (cmd === 'play') {
      if (!A.surah) return;
      ensureAudio().play().catch(function () {});
    } else if (cmd === 'pause') {
      if (audioEl && !audioEl.paused) audioEl.pause();
    } else if (cmd === 'next') {
      if (A.surah && A.surah < QURAN.surahs.length) playSurah(A.surah + 1);
    } else if (cmd === 'prev') {
      if (A.surah > 1) playSurah(A.surah - 1);
    }
  };

  function audioUrl(id) {
    var r = reciterObj();
    if (NATIVE && NATIVE.recPath) {
      try { var p = NATIVE.recPath(r.id, id); if (p) return p; } catch (e) {}
    }
    return reciterUrl(r, id);
  }
  function audioLocal(id) {
    if (!NATIVE || !NATIVE.recPath) return false;
    try { return !!NATIVE.recPath(reciterObj().id, id); } catch (e) { return false; }
  }

  function playSurah(id) {
    var el = ensureAudio();
    SEEK.on = false;
    A.surah = id;
    A.local = audioLocal(id);
    el.src = audioUrl(id);
    el.play().then(function () { A.playing = true; syncPlayerIcons(); })
      .catch(function () { A.playing = false; syncPlayerIcons(); toast(t('errorNet')); });
    showPlayer(true);
    updatePlayer(true);
    if (S.tab === 'quran') refreshAudioList();
  }

  function togglePlay() {
    var el = ensureAudio();
    if (!A.surah) return;
    if (el.paused) { el.play().catch(function () {}); } else { el.pause(); }
  }

  function showPlayer(on) {
    var p = $('#player');
    if (!p) return;
    p.hidden = !on;
    document.body.classList.toggle('has-player', !!on);
  }

  function fmtSec(s) {
    if (!isFinite(s)) s = 0;
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  /* ---------------------------------------------------------------- seeking */
  var SEEK = { on: false, ratio: 0 };

  function paintSeek(ratio, dur, curSec) {
    var pct = Math.min(100, Math.max(0, ratio * 100));
    var f = $('#plFill');
    if (f) f.style.width = pct + '%';
    var th = $('#plThumb');
    if (th) th.style.left = pct + '%';
    var now = $('#plNow');
    if (now) now.textContent = num(fmtSec(curSec == null ? ratio * (dur || 0) : curSec));
  }

  function seekPoint(e) {
    var bar = $('#plBar');
    if (!bar) return null;
    var x = null;
    if (e.clientX != null) x = e.clientX;
    else if (e.changedTouches && e.changedTouches[0]) x = e.changedTouches[0].clientX;
    else if (e.touches && e.touches[0]) x = e.touches[0].clientX;
    if (x == null) return null;
    var r = bar.getBoundingClientRect();
    if (!r.width) return null;
    return Math.min(1, Math.max(0, (x - r.left) / r.width));
  }

  function seekStart(e) {
    if (!audioEl || !isFinite(audioEl.duration) || !audioEl.duration) return;
    SEEK.on = true;
    var bar = $('#plBar');
    if (bar) bar.classList.add('seeking');
    var r = seekPoint(e);
    if (r != null) { SEEK.ratio = r; paintSeek(r, audioEl.duration); }
  }

  function seekMove(e) {
    if (!SEEK.on) return;
    var r = seekPoint(e);
    if (r == null) return;
    SEEK.ratio = r;
    paintSeek(r, audioEl.duration || 0);
  }

  function seekEnd(e) {
    if (!SEEK.on) return;
    SEEK.on = false;
    var bar = $('#plBar');
    if (bar) bar.classList.remove('seeking');
    var r = seekPoint(e);
    if (r != null) SEEK.ratio = r;
    if (audioEl && isFinite(audioEl.duration) && audioEl.duration) {
      var wasPlaying = !audioEl.paused && !audioEl.ended;
      var t = SEEK.ratio * audioEl.duration;
      try { audioEl.currentTime = Math.min(t, Math.max(0, audioEl.duration - 0.3)); } catch (err) {}
      if (wasPlaying) { var pr = audioEl.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
    updatePlayer(true);
  }

  function initSeek() {
    var seek = $('#plSeek');
    if (!seek || seek.dataset.wired) return;
    seek.dataset.wired = '1';
    if (window.PointerEvent) {
      seek.addEventListener('pointerdown', function (e) {
        if (e.button && e.button !== 0) return;
        e.preventDefault();
        try { seek.setPointerCapture(e.pointerId); } catch (err) {}
        seekStart(e);
      });
      seek.addEventListener('pointermove', function (e) {
        if (!SEEK.on) return;
        e.preventDefault();
        seekMove(e);
      });
      seek.addEventListener('pointerup', seekEnd);
      seek.addEventListener('pointercancel', seekEnd);
    } else {
      seek.addEventListener('mousedown', function (e) {
        e.preventDefault();
        seekStart(e);
        function mm(ev) { seekMove(ev); }
        function mu(ev) { document.removeEventListener('mousemove', mm); document.removeEventListener('mouseup', mu); seekEnd(ev); }
        document.addEventListener('mousemove', mm);
        document.addEventListener('mouseup', mu);
      });
      seek.addEventListener('touchstart', function (e) { seekStart(e); }, { passive: true });
      seek.addEventListener('touchmove', function (e) { if (SEEK.on) { e.preventDefault(); seekMove(e); } }, { passive: false });
      seek.addEventListener('touchend', function (e) { seekEnd(e); });
      seek.addEventListener('touchcancel', function (e) { seekEnd(e); });
    }
  }

  function updatePlayer(force) {
    var p = $('#player');
    if (!p || p.hidden) return;
    var s = QURAN.surahs[(A.surah || 1) - 1];
    $('#plTitle').textContent = s ? (t('surahWord') + ' ' + s.name) : '';
    $('#plSub').textContent = S.lang === 'ar' ? reciterObj().ar : reciterObj().en;
    var dur = audioEl ? audioEl.duration : 0;
    var cur = audioEl ? audioEl.currentTime : 0;
    if (!SEEK.on) paintSeek(dur ? (cur / dur) : 0, dur, cur);
    $('#plDur').textContent = dur ? num(fmtSec(dur)) : '—';
    syncPlayerIcons();
    mediaPush(false);
  }

  function syncPlayerIcons() {
    var ic = $('#plIcon');
    if (ic) ic.setAttribute('href', A.playing ? '#i-pause' : '#i-play');
  }

  function renderAudio() {
    S.surah = null;
    view.onscroll = null;
    var rec = reciterObj();
    var chips = RECITERS.map(function (r) {
      return '<button class="rec-chip' + (r.id === S.reciter ? ' active' : '') + '" data-reciter="' + r.id + '">' +
        '<span class="rc-name">' + esc(S.lang === 'ar' ? r.ar : r.en) + '</span>' +
        '<span class="rc-sub">' + esc(S.lang === 'ar' ? r.sub_ar : r.sub_en) + '</span></button>';
    }).join('');

    var list = QURAN.surahs.map(function (s) {
      var on = A.surah === s.id;
      return '<button class="track-row' + (on ? ' playing' : '') + '" data-play="' + s.id + '">' +
        '<span class="tr-num">' + num(s.id) + '</span>' +
        '<span class="tr-main"><span class="tr-name">' + esc(s.name) + '</span>' +
          '<span class="tr-sub">' + num(s.count) + ' ' + t('ayahWord') + ' · ' +
          (s.type === 'makkiyah' ? t('makkiyah') : t('madaniyah')) + '</span></span>' +
        '<span class="tr-ico"><svg><use href="#' + (on && A.playing ? 'i-pause' : 'i-play') + '"/></svg></span>' +
      '</button>';
    }).join('');

    view.innerHTML = '<div class="page">' +
      '<div class="section-title">' + t('reciter') + '</div>' +
      '<div class="rec-list">' + chips + '</div>' +
      '<p class="note">' + t('audioNote') + '</p>' +
      '<div class="section-title" id="recHead">' + t('recitations') + ' · ' + esc(S.lang === 'ar' ? rec.ar : rec.en) + '</div>' +
      '<div class="track-list">' + list + '</div>' +
    '</div>';
    view.scrollTop = 0;
  }

  /* change the reciter in place: no re-render, the page keeps its scroll */
  function selectReciter(id) {
    S.reciter = id;
    settings.reciter = id;
    save('noor.settings', settings);
    var rec = reciterObj();
    var chips = view.querySelectorAll('[data-reciter]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('active', chips[i].getAttribute('data-reciter') === id);
    }
    var head = $('#recHead');
    if (head) head.textContent = t('recitations') + ' · ' + (S.lang === 'ar' ? rec.ar : rec.en);
    var sub = $('#plSub');
    if (sub && !$('#player').hidden) sub.textContent = S.lang === 'ar' ? rec.ar : rec.en;
    var fab = $('#rfName');
    if (fab) fab.textContent = S.lang === 'ar' ? rec.ar : rec.en;
    var picks = view.querySelectorAll('.rec-pick');
    for (var j = 0; j < picks.length; j++) {
      picks[j].classList.toggle('active', picks[j].getAttribute('data-reciter') === id);
    }
    closeSheet();
  }

  /* previous / next surah from the player bar, keeping the play state */
  function stepSurah(d) {
    if (!A.surah) return;
    var total = QURAN.surahs.length;
    var n = A.surah + d;
    if (n < 1) n = total;
    if (n > total) n = 1;
    if (A.playing) { playSurah(n); return; }
    A.surah = n;
    A.local = audioLocal(n);
    ensureAudio().src = audioUrl(n);
    showPlayer(true);
    updatePlayer(true);
    if (S.tab === 'quran') refreshAudioList();
  }

  function refreshAudioList() {
    if (S.tab !== 'quran') return;
    var rows = view.querySelectorAll('.s-play[data-play]');
    for (var i = 0; i < rows.length; i++) {
      var id = +rows[i].getAttribute('data-play');
      var on = id === A.surah;
      rows[i].classList.toggle('playing', on);
      var use = rows[i].querySelector('use');
      if (use) use.setAttribute('href', (on && A.playing) ? '#i-pause' : '#i-play');
    }
  }

  /* ------------------------------------------------------------------ adhan */
  var ADHAN_SOUNDS = [
    { k: 'makkah', ar: 'أذان الحرم المكي', en: 'Makkah Haram adhan', sub_ar: 'المسجد الحرام', sub_en: 'Masjid al-Haram' },
    { k: 'madinah', ar: 'أذان الحرم المدني', en: 'Madinah Haram adhan', sub_ar: 'المسجد النبوي', sub_en: 'The Prophet\'s Mosque' },
    { k: 'qatami', ar: 'أذان ناصر القطامي', en: 'Nasser Al-Qatami adhan', sub_ar: 'الشيخ ناصر القطامي', sub_en: 'Sheikh Nasser Al-Qatami' },
    { k: 'alafasy', ar: 'أذان مشاري العفاسي', en: 'Mishary Alafasy adhan', sub_ar: 'الشيخ مشاري راشد العفاسي', sub_en: 'Sheikh Mishary Rashid Alafasy' }
  ];

  function renderAdhan() {
    S.surah = null;
    view.onscroll = null;
    var t0 = todayTimes();
    var np = nextPrayer();
    var cur = adhanSound();

    var prayerRows = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (k) {
      var on = S.adhanOff.indexOf(k) === -1;
      return '<div class="p-row' + (np.key === k ? ' next' : '') + '">' +
        '<span class="p-ico' + (np.key === k ? ' gold' : '') + '">' + (np.key === k ? '<svg><use href="#i-bell"/></svg>' : '') + '</span>' +
        '<span class="p-name">' + t(k) + '</span>' +
        '<span class="p-time">' + fmtTime(t0[k]) + '</span>' +
        '<button class="switch sw-sm' + (on ? ' on' : '') + (S.adhanOn ? '' : ' dim') + '" data-act="adhan-prayer" data-p="' + k + '" aria-checked="' + (on ? 'true' : 'false') + '"><span></span></button>' +
        '</div>';
    }).join('');

    view.innerHTML = '<div class="page">' +
      '<section class="card">' +
        '<div class="card-head"><h3>' + t('adhanFor') + '</h3>' +
          '<button class="switch' + (S.adhanOn ? ' on' : '') + '" data-act="adhan-toggle"><span></span></button></div>' +
        '<div class="p-list">' + prayerRows + '</div>' +
        '<p class="note" style="margin-top:6px">' + t('adhanOffNote') + '</p>' +
        '<div class="row-btns">' +
          '<button class="btn gold" data-act="adhan-test"><svg><use href="#i-play"/></svg>' + t('playAdhan') + '</button>' +
          '<button class="btn ghost" data-act="adhan-stop"><svg><use href="#i-stop"/></svg>' + t('stopAdhan') + '</button>' +
        '</div>' +
        '<p class="note">' + t('adhanPageNote') + '</p>' +
      '</section>' +
      '<button class="adhan-btn" data-act="adhan-picker">' +
        '<span class="ab-ico"><svg><use href="#i-mosque"/></svg></span>' +
        '<span class="ab-txt"><span class="ab-k">' + t('adhanPicker') + '</span>' +
          '<span class="ab-n" id="adhanPickName">' + esc(adhanName()) + '</span></span>' +
        '<span class="ab-go"><svg><use href="#i-chevron"/></svg></span></button>' +
      '<button class="adhan-btn alt" data-act="adhan-custom">' +
        '<span class="ab-ico"><svg><use href="#i-folder"/></svg></span>' +
        '<span class="ab-txt"><span class="ab-k">' + t('adhanCustomBtn') + '</span>' +
          '<span class="ab-n" id="adhanCustomName">' + esc(customAdhanName() || t('adhanCustomNote')) + '</span></span>' +
        '<span class="ab-go"><svg><use href="#i-chevron"/></svg></span></button>' +

    '</div>';
    view.scrollTop = 0;
  }

  /* v3.12.47 — the muezzin moved out of the page and into a sheet, the same
     shape as the reciter picker: one button that says who is chosen now. */
  function adhanSound() {
    for (var i = 0; i < ADHAN_SOUNDS.length; i++) if (ADHAN_SOUNDS[i].k === S.adhanKey) return ADHAN_SOUNDS[i];
    return ADHAN_SOUNDS[0];
  }

  function customAdhanName() {
    try { return NATIVE && NATIVE.adhanCustomName ? (NATIVE.adhanCustomName() || '') : ''; } catch (e) { return ''; }
  }

  function adhanName() {
    if (S.adhanKey === 'custom') {
      var n = customAdhanName();
      return n ? t('adhanCustomRow') + ' · ' + n : t('adhanCustomRow');
    }
    var a = adhanSound();
    return S.lang === 'ar' ? a.ar : a.en;
  }

  /* the file picker answers through this, so the page never reloads */
  window.__adhanCustomPicked = function (name) {
    S.adhanKey = 'custom';
    settings.adhanKey = 'custom';
    save('noor.settings', settings);
    var nm = document.getElementById('adhanPickName');
    if (nm) nm.textContent = adhanName();
    var cn = document.getElementById('adhanCustomName');
    if (cn) cn.textContent = name || customAdhanName() || t('adhanCustomNote');
    pushWidgetConfig();
  };

  function openAdhanPicker() {
    var custom = customAdhanName();
    var customRow = custom ? '<button class="rec-pick' + (S.adhanKey === 'custom' ? ' active' : '') + '" data-adhan-pick="custom">' +
        '<span class="rp-ico"><svg><use href="#i-folder"/></svg></span>' +
        '<span class="rp-main"><span class="rp-name">' + esc(t('adhanCustomRow')) + '</span>' +
          '<span class="rp-sub">' + esc(custom) + '</span></span>' +
        (S.adhanKey === 'custom' ? '<span class="rp-tick"><svg><use href="#i-check"/></svg></span>' : '') +
      '</button>' : '';
    var rows = ADHAN_SOUNDS.map(function (a) {
      var on = S.adhanKey === a.k;
      return '<button class="rec-pick' + (on ? ' active' : '') + '" data-adhan-pick="' + a.k + '">' +
        '<span class="rp-ico"><svg><use href="#i-' + (a.k === 'qatami' ? 'mic' : 'mosque') + '"/></svg></span>' +
        '<span class="rp-main"><span class="rp-name">' + esc(S.lang === 'ar' ? a.ar : a.en) + '</span>' +
          '<span class="rp-sub">' + esc(S.lang === 'ar' ? a.sub_ar : a.sub_en) + '</span></span>' +
        (on ? '<span class="rp-tick"><svg><use href="#i-check"/></svg></span>' : '') +
      '</button>';
    }).join('');
    openSheet(sheetHead(t('adhanPicker'), t('adhanPickerNote')) + '<div class="rec-pick-list">' + customRow + rows + '</div>');
  }

  function dayRingSVG(done, total) {
    var C = 2 * Math.PI * 44;
    var off = C * (1 - (total ? done / total : 0));
    return '<svg class="day-ring-svg" viewBox="0 0 100 100" aria-hidden="true">' +
        '<defs><linearGradient id="dayGold" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#F3DCA0"/><stop offset="60%" stop-color="#D9B24C"/><stop offset="100%" stop-color="#C1912A"/>' +
        '</linearGradient></defs>' +
        '<circle class="ring-track" cx="50" cy="50" r="44" stroke-width="6"/>' +
        '<circle class="day-prog" cx="50" cy="50" r="44" stroke-width="6" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      '</svg>' +
      '<span class="day-ring-c"><b class="day-big">' + num(done) + '</b><span class="day-of">' + t('dayOfTotal', num(total)) + '</span></span>';
  }

  function renderDay() {
    S.surah = null;
    view.onscroll = null;
    dayRollover();
    var done = dayCount(), total = DAY_ITEMS.length;

    var groups = DAY_GROUPS.map(function (g, gi) {
      var gDone = 0;
      var rows = g.items.map(function (k) {
        var on = dayItemDone(k);
        if (on) gDone++;
        return '<button class="day-row' + (on ? ' done' : '') + '" data-act="day-tick" data-d="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="day-tick"><svg><use href="#i-check"/></svg></span>' +
          '<span class="day-name">' + t('day_' + k) + '</span>' +
          (k === 'wird' ? '<span class="day-hint">' + t('dayWirdHint') + '</span>' : '') +
        '</button>';
      }).join('');
      return '<section class="card day-card">' +
        '<div class="day-group">' +
          '<span class="day-group-k">' + t(g.key) + '</span>' +
          '<span class="day-group-n" data-g="' + gi + '">' + num(gDone) + ' ' + t('dayOfWord') + ' ' + num(g.items.length) + '</span>' +
        '</div>' +
        '<div class="day-list">' + rows + '</div>' +
      '</section>';
    }).join('');

    view.innerHTML = '<div class="page">' +
      '<section class="card day-hero">' +
        '<div class="day-top">' +
          '<div class="day-ring" id="dayRing">' + dayRingSVG(done, total) + '</div>' +
          '<div class="day-hero-txt">' +
            '<h3 class="day-hero-title">' + t('dayTitle') + '</h3>' +
            '<p class="day-line">' + (done === total ? t('dayDone') : t('dayLeftNote', num(total - done), num(total))) + '</p>' +

          '</div>' +
        '</div>' +
        '<div class="day-bar"><i style="width:' + Math.round(done * 100 / total) + '%"></i></div>' +
      '</section>' +
      groups +
      '<section class="card">' +
        '<div class="card-head"><h3>' + t('dayRemind') + '</h3>' +
          '<button class="switch' + (day.remindOn ? ' on' : '') + '" data-act="day-remind" aria-checked="' + (day.remindOn ? 'true' : 'false') + '"><span></span></button></div>' +
        '<div class="wd-time-row' + (day.remindOn ? '' : ' off') + '">' +
          '<label for="dayTime">' + t('dayRemindAt') + '</label>' +
          '<input id="dayTime" type="time" value="' + esc(day.remindAt) + '"' + (day.remindOn ? '' : ' disabled') + '>' +
        '</div>' +
        '<p class="note">' + t('dayRemindNote') + '</p>' +
      '</section>' +
      '<p class="source-note">' + t('dayResetNote') + '</p>' +
    '</div>';
    bindDayInputs();
    view.scrollTop = 0;
    pushDayReminder();
    if (day.remindOn && !day.asked && !notifAllowed()) {
      day.asked = 1;
      save('noor.day', day);
      askNotif();
    }
  }

  function bindDayInputs() {
    var ti = $('#dayTime');
    if (!ti) return;
    ti.addEventListener('change', function () {
      var v = ti.value || '';
      if (!/^[0-2]\d:[0-5]\d$/.test(v)) return;
      day.remindAt = v;
      daySave();
      pushDayReminder(true);
    });
  }

  /* ticking a row updates the page in place: no re-render, no scroll jump */
  function updateDayView() {
    /* every group has its own list, so look across the whole page */
    if (!view.querySelector('.day-row')) return;
    for (var i = 0; i < DAY_ITEMS.length; i++) {
      var k = DAY_ITEMS[i];
      var row = view.querySelector('.day-row[data-d="' + k + '"]');
      if (!row) continue;
      var on = dayItemDone(k);
      row.classList.toggle('done', on);
      row.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var done = dayCount(), total = DAY_ITEMS.length;
    var ring = $('#dayRing');
    if (ring) ring.innerHTML = dayRingSVG(done, total);
    var line = view.querySelector('.day-line');
    if (line) line.textContent = done === total ? t('dayDone') : t('dayLeftNote', num(total - done), num(total));
    var bar = view.querySelector('.day-bar i');
    if (bar) bar.style.width = Math.round(done * 100 / total) + '%';
    for (var gi = 0; gi < DAY_GROUPS.length; gi++) {
      var g = DAY_GROUPS[gi], gn = 0;
      for (var j = 0; j < g.items.length; j++) if (dayItemDone(g.items[j])) gn++;
      var el = view.querySelector('.day-group-n[data-g="' + gi + '"]');
      if (el) el.textContent = num(gn) + ' ' + t('dayOfWord') + ' ' + num(g.items.length);
    }
  }

  /* ------------------------------------------------ drag to reorder (3.12.13) */
  function orderKey(k) { return 'noor.order.' + k; }
  function savedOrder(k) { var v = load(orderKey(k), null); return (v && v.length) ? v : []; }

  function sortByIds(items, ids, idOf) {
    if (!ids || !ids.length) return items;
    var pos = {};
    for (var i = 0; i < ids.length; i++) pos[String(ids[i])] = i;
    return items.slice().sort(function (a, b) {
      var pa = pos[String(idOf(a))], pb = pos[String(idOf(b))];
      if (pa == null && pb == null) return 0;
      if (pa == null) return 1;
      if (pb == null) return -1;
      return pa - pb;
    });
  }

  function persistOrder(container, k, attr) {
    var ids = [];
    for (var i = 0; i < container.children.length; i++) {
      var c = container.children[i];
      if (c.getAttribute && c.getAttribute(attr) != null) ids.push(c.getAttribute(attr));
    }
    save(orderKey(k), ids);
  }

  /* Long-press (or the grip handle) picks an item up; the list makes room for it
     with a short FLIP transition, so nothing jumps. Order is saved on drop. */
  /* v3.12.16: the gesture is real touch now — touchstart on the six-dot handle
     with preventDefault, so the page never steals the drag. A move by the arrow
     buttons uses the same save path, and works even if the gesture fails. */
  function enableDragSort(container, k, attr) {
    if (!container || container.dataset.dragOn) return;
    container.dataset.dragOn = '1';
    var drag = null, startY = 0, suppress = 0;

    function items() {
      var out = [];
      for (var i = 0; i < container.children.length; i++) {
        var c = container.children[i];
        if (c.getAttribute && c.getAttribute(attr) != null) out.push(c);
      }
      return out;
    }

    function begin(el, y) {
      drag = { el: el };
      startY = y;
      el.classList.add('drag-live');
      document.body.classList.add('dragging');
      suppress = 1;
      vibrate(15);
    }

    function move(y) {
      if (!drag) return;
      var el = drag.el;
      el.style.transform = 'translateY(' + (y - startY) + 'px)';
      var list = items();
      var idx = list.indexOf(el);
      if (idx < 0) return;
      var r = el.getBoundingClientRect();
      var center = r.top + r.height / 2;
      var target = null, after = false;
      for (var i = 0; i < list.length; i++) {
        if (list[i] === el) continue;
        var sr = list[i].getBoundingClientRect();
        var sc = sr.top + sr.height / 2;
        if (i > idx && center > sc) { target = list[i]; after = true; break; }
        if (i < idx && center < sc) { target = list[i]; after = false; break; }
      }
      if (!target) return;
      var others = list.filter(function (x) { return x !== el; });
      var first = others.map(function (x) { return x.getBoundingClientRect().top; });
      var topBefore = el.getBoundingClientRect().top;
      container.insertBefore(el, after ? target.nextSibling : target);
      var topAfter = el.getBoundingClientRect().top;
      startY += (topAfter - topBefore);
      el.style.transform = 'translateY(' + (y - startY) + 'px)';
      others.forEach(function (x, i2) {
        var d = first[i2] - x.getBoundingClientRect().top;
        if (!d) return;
        x.style.transition = 'none';
        x.style.transform = 'translateY(' + d + 'px)';
        requestAnimationFrame(function () {
          x.style.transition = 'transform .19s cubic-bezier(.2,.85,.2,1)';
          x.style.transform = '';
        });
      });
    }

    function end() {
      if (!drag) return;
      var el = drag.el;
      drag = null;
      el.style.transition = 'transform .16s cubic-bezier(.2,.85,.2,1)';
      el.style.transform = '';
      el.classList.remove('drag-live');
      document.body.classList.remove('dragging');
      setTimeout(function () {
        el.style.transition = '';
        suppress = 0;
      }, 180);
      persistOrder(container, k, attr);
    }

    function handleFor(t) {
      var h = t && t.closest ? t.closest('.drag-handle') : null;
      if (!h) return null;
      var el = h.closest('[' + attr + ']');
      if (!el || el.parentNode !== container) return null;
      return el;
    }

    container.addEventListener('touchstart', function (e) {
      var el = handleFor(e.target);
      if (!el) return;
      if (e.cancelable) e.preventDefault();
      begin(el, e.touches[0].clientY);
    }, { passive: false });

    container.addEventListener('touchmove', function (e) {
      if (!drag) return;
      if (e.cancelable) e.preventDefault();
      move(e.touches[0].clientY);
    }, { passive: false });

    container.addEventListener('touchend', function () { end(); });
    container.addEventListener('touchcancel', function () { end(); });

    /* mouse, for the desktop preview and screenshots */
    container.addEventListener('mousedown', function (e) {
      var el = handleFor(e.target);
      if (!el) return;
      e.preventDefault();
      begin(el, e.clientY);
      function mm(ev) { move(ev.clientY); }
      function mu() {
        document.removeEventListener('mousemove', mm);
        document.removeEventListener('mouseup', mu);
        end();
      }
      document.addEventListener('mousemove', mm);
      document.addEventListener('mouseup', mu);
    });

    container.addEventListener('click', function (e) {
      if (suppress) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }

  /* move one card up or down by its arrow buttons, animated the same way */
  function moveItem(container, id, dir, key, attr) {
    if (!container) return;
    var el = container.querySelector('[' + attr + '="' + id + '"]');
    if (!el) return;
    var sib = dir < 0 ? el.previousElementSibling : el.nextElementSibling;
    while (sib && sib.getAttribute(attr) == null) {
      sib = dir < 0 ? sib.previousElementSibling : sib.nextElementSibling;
    }
    if (!sib) return;
    var all = [];
    for (var i = 0; i < container.children.length; i++) {
      if (container.children[i].getAttribute(attr) != null) all.push(container.children[i]);
    }
    var first = all.map(function (x) { return x.getBoundingClientRect().top; });
    container.insertBefore(el, dir < 0 ? sib : sib.nextSibling);
    all.forEach(function (x, i2) {
      var d = first[i2] - x.getBoundingClientRect().top;
      if (!d) return;
      x.style.transition = 'none';
      x.style.transform = 'translateY(' + d + 'px)';
      requestAnimationFrame(function () {
        x.style.transition = 'transform .2s cubic-bezier(.2,.85,.2,1)';
        x.style.transform = '';
      });
    });
    persistOrder(container, key, attr);
    vibrate(10);
  }

  function ordArrows(kind, id) {
    return '<span class="ord-btns">' +
      '<button class="ord-btn" data-' + kind + '-up="' + id + '" aria-label="' + esc(t('moveUp')) + '"><svg><use href="#i-up"/></svg></button>' +
      '<button class="ord-btn" data-' + kind + '-down="' + id + '" aria-label="' + esc(t('moveDown')) + '"><svg><use href="#i-down"/></svg></button>' +
    '</span>';
  }

  /* ------------------------------------------------------------------ azkar */
  function azkarList() { return S.azkarTab === 'morning' ? AZKAR.morning : AZKAR.evening; }

  /* v3.12.11: category menu. The extra categories are Hisn al-Muslim chapters,
     copied verbatim from the publisher's API (see data/azkar-extra.js). */
  var AZX = window.AZKAR_EXTRA || { cats: [] };

  function azkarCatById(id) {
    for (var i = 0; i < AZX.cats.length; i++) if (AZX.cats[i].id === id) return AZX.cats[i];
    return null;
  }

  function azcatItems(c) {
    var n = 0;
    for (var i = 0; i < c.sections.length; i++) n += c.sections[i].items.length;
    return n;
  }

  function azkarBackBar(title) {
    return '<div class="azcat-bar">' +
      '<button class="azcat-back" data-azback="1" aria-label="' + esc(t('azcatBack')) + '">' +
        '<svg><use href="#i-chevron"/></svg><span>' + esc(t('azcatBack')) + '</span></button>' +
      '<span class="azcat-bar-title">' + esc(title) + '</span>' +
    '</div>';
  }

  function renderAzkarMenu() {
    S.surah = null;
    view.onscroll = null;
    var tag = S.reorder ? 'div' : 'button';
    var cardList = [];
    cardList.push({ id: 'morning-evening', html: '<' + tag + ' class="azcat" data-azcat="morning-evening">' +
        '<span class="azcat-ico"><svg><use href="#i-sun"/></svg></span>' +
        '<span class="azcat-main"><span class="azcat-name">' + esc(t('azcatMorningEvening')) + '</span>' +
          '<span class="azcat-meta">' + esc(t('azcatItems', num(AZKAR.morning.length + AZKAR.evening.length))) + '</span></span>' +
        (S.reorder ? '<span class="drag-handle" role="button" aria-label="' + esc(t('dragHandle')) + '"><svg><use href="#i-grip"/></svg></span>' : '') +
        (S.reorder ? ordArrows('az', 'morning-evening') : '<span class="azcat-go"><svg><use href="#i-chevron"/></svg></span>') +
      '</' + tag + '>' });
    for (var i = 0; i < AZX.cats.length; i++) {
      var c = AZX.cats[i];
      cardList.push({ id: c.id, html: '<' + tag + ' class="azcat" data-azcat="' + c.id + '">' +
        '<span class="azcat-ico"><svg><use href="#i-azkar"/></svg></span>' +
        '<span class="azcat-main"><span class="azcat-name">' + esc(S.lang === 'ar' ? c.ar : c.en) + '</span>' +
          '<span class="azcat-meta">' + esc(t('azcatItems', num(azcatItems(c)))) +
          (c.sections.length > 1 ? ' · ' + esc(t('azcatSections', num(c.sections.length))) : '') + '</span></span>' +
        (S.reorder ? '<span class="drag-handle" role="button" aria-label="' + esc(t('dragHandle')) + '"><svg><use href="#i-grip"/></svg></span>' : '') +
        (S.reorder ? ordArrows('az', c.id) : '<span class="azcat-go"><svg><use href="#i-chevron"/></svg></span>') +
      '</' + tag + '>' });
    }
    cardList = sortByIds(cardList, savedOrder('azcat'), function (x) { return x.id; });
    var cards = cardList.map(function (x) { return x.html; }).join('');
    view.innerHTML = '<div class="page' + (S.reorder ? ' reorder-on' : '') + '">' +
      '<div class="page-head-row">' +
        '<span class="section-title" style="margin:0">' + esc(t('tabAzkar')) + '</span>' +
        '<button class="ord-toggle' + (S.reorder ? ' on' : '') + '" data-act="reorder">' +
          '<svg><use href="#i-' + (S.reorder ? 'check' : 'grip') + '"/></svg>' + esc(t(S.reorder ? 'reorderDone' : 'reorder')) +
        '</button>' +
      '</div>' +
      '<section class="card"><div class="card-head"><h3>' + esc(t('reminders')) + '</h3>' +
        '<button class="switch' + (azkarNotifOn() ? ' on' : '') + '" data-act="azkar-notif" aria-checked="' + (azkarNotifOn() ? 'true' : 'false') + '"><span></span></button></div>' +
        '<p class="note" style="margin-top:0">' + esc(t('remindersNote')) + '</p></section>' +
      '<p class="note azcat-hint">' + esc(t(S.reorder ? 'dragHint' : 'azcatHint')) + '</p>' +
      '<div class="azcat-list">' + cards + '</div>' +
      '<p class="source-note">' + esc(t('azkarNote')) + '</p></div>';
    view.scrollTop = 0;
    if (S.reorder) enableDragSort(view.querySelector('.azcat-list'), 'azcat', 'data-azcat');
  }


  function renderAzkarCat(id) {
    var c = azkarCatById(id);
    if (!c) return renderAzkarMenu();
    S.surah = null;
    view.onscroll = null;
    var html = '<div class="page">' + azkarBackBar(S.lang === 'ar' ? c.ar : c.en);
    for (var s = 0; s < c.sections.length; s++) {
      var sec = c.sections[s];
      html += '<div class="azsec-head">' + esc(S.lang === 'ar' ? sec.ar : sec.en) + '</div>';
      for (var k = 0; k < sec.items.length; k++) {
        var it = sec.items[k];
        html += '<article class="zikr azref">' +
          '<div class="zikr-head">' +
            '<span class="zikr-tag">' + esc(S.lang === 'ar' ? sec.chapterTitle : sec.en) + ' · ' + num(k + 1) + '</span>' +
            '<span class="repeat-chip">×' + num(it.n) + '</span>' +
          '</div>' +
          '<p class="zikr-text">' + esc(it.ar) + '</p>' +
        '</article>';
      }
    }
    html += '<p class="source-note">' + esc(t('azkarNote')) + '</p></div>';
    view.innerHTML = html;
    view.scrollTop = 0;
  }

  function azkarCardsHTML() {
    var list = sortByIds(azkarList(), savedOrder('azkar-' + S.azkarTab), function (z) { return z.order; });
    var counts = azkarState.counts;
    var out = '';
    list.forEach(function (z, i) {
      var c = counts[z.order] || 0;
      var done = c >= z.count;
      var body = S.lang === 'ar' ?
        (z.fadl_ar ? '<div class="dd"><b>' + t('virtue') + '</b><p>' + esc(z.fadl_ar) + '</p></div>' : '') +
        (z.src_ar ? '<div class="dd"><b>' + t('source') + '</b><p>' + esc(z.src_ar) + '</p></div>' : '')
        :
        (z.tr ? '<div class="dd"><b>' + t('transliteration') + '</b><p>' + esc(z.tr) + '</p></div>' : '') +
        (z.src_en ? '<div class="dd"><b>' + t('source') + '</b><p>' + esc(z.src_en) + '</p></div>' : '');

      out += '<article class="zikr' + (done ? ' done' : '') + '" data-z="' + z.order + '">' +
        '<div class="zikr-head">' +
          '<span class="zikr-tag">' + (S.azkarTab === 'morning' ? t('morning') : t('evening')) + ' · ' + num(i + 1) + '</span>' +
          (S.reorder ? '<span class="drag-handle" role="button" aria-label="' + esc(t('dragHandle')) + '"><svg><use href="#i-grip"/></svg></span>' : '') +
          (S.reorder ? ordArrows('z', z.order) : '') +
          '<span class="repeat-chip">×' + num(z.count) + '</span>' +
        '</div>' +
        '<p class="zikr-text">' + esc(z.ar) + '</p>' +
        (S.lang === 'en' && z.en ? '<p class="zikr-en">' + esc(z.en) + '</p>' : '') +
        '<div class="zikr-actions">' +
          '<button class="tap-btn' + (done ? ' done' : '') + '" data-zap="' + z.order + '">' +
            (done ? '<svg><use href="#i-check"/></svg><span class="tb-label">' + t('done') + '</span>' :
              '<span class="tb-label">' + t('tap') + '</span><span class="tb-count">' + num(c) + '/' + num(z.count) + '</span>') +
          '</button>' +
          '<button class="more-btn" data-zmore="' + z.order + '">' + (S.lang === 'ar' ? t('virtue') : 'More') + '</button>' +
        '</div>' +
        '<div class="zikr-details" id="zd-' + z.order + '" hidden>' + body + '</div>' +
      '</article>';
    });
    return out;
  }

  function azkarProgressHTML() {
    var list = azkarList();
    var counts = azkarState.counts;
    var doneCount = list.filter(function (z) { return (counts[z.order] || 0) >= z.count; }).length;
    var pct = list.length ? Math.round(doneCount / list.length * 100) : 0;
    return '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="progress-txt">' + t('progressOf', num(doneCount), num(list.length)) + '</div>' +
      '<button class="ord-toggle small' + (S.reorder ? ' on' : '') + '" data-act="reorder">' +
        '<svg><use href="#i-' + (S.reorder ? 'check' : 'grip') + '"/></svg>' + esc(t(S.reorder ? 'reorderDone' : 'reorder')) +
      '</button>';
  }

  function renderAzkar() {
    if (!S.azkarCat) return renderAzkarMenu();
    if (S.azkarCat !== 'morning-evening') return renderAzkarCat(S.azkarCat);
    S.surah = null;
    view.onscroll = null;
    var html = '<div class="page' + (S.reorder ? ' reorder-on' : '') + '">' +
      azkarBackBar(t('azcatMorningEvening')) +
      '<div class="segmented">' +
        '<button class="seg-item' + (S.azkarTab === 'morning' ? ' active' : '') + '" data-az="morning">' + t('morning') + '</button>' +
        '<button class="seg-item' + (S.azkarTab === 'evening' ? ' active' : '') + '" data-az="evening">' + t('evening') + '</button>' +
      '</div>' +
      '<div class="progress-wrap" id="azkProg">' + azkarProgressHTML() + '</div>' +
      '<div id="azkList">' + azkarCardsHTML() + '</div>' +
      '<p class="source-note">' + t('azkarNote') + '</p></div>';
    view.innerHTML = html;
    view.scrollTop = 0;
    var zpage = view.querySelector('.page');
    if (zpage) enableDragSort(zpage, 'azkar-' + S.azkarTab, 'data-z');
  }

  /* v3.12.17: switching between morning and evening redraws only the list and the
     progress line — no page reload, no scroll jump */
  function switchAzkarTab(tab) {
    if (tab !== 'morning' && tab !== 'evening') return;
    if (tab === S.azkarTab) return;
    S.azkarTab = tab;
    var segs = view.querySelectorAll('.segmented [data-az]');
    for (var i = 0; i < segs.length; i++) {
      segs[i].classList.toggle('active', segs[i].getAttribute('data-az') === tab);
    }
    var prog = $('#azkProg');
    if (prog) prog.innerHTML = azkarProgressHTML();
    var list = $('#azkList');
    if (list) list.innerHTML = azkarCardsHTML();
    var zpage = view.querySelector('.page');
    if (zpage) {
      delete zpage.dataset.dragOn;
      enableDragSort(zpage, 'azkar-' + S.azkarTab, 'data-z');
    }
  }


  function azkarProgress() {
    var list = azkarList();
    var counts = azkarState.counts;
    var doneCount = list.filter(function (z) { return (counts[z.order] || 0) >= z.count; }).length;
    var pct = list.length ? Math.round(doneCount / list.length * 100) : 0;
    var fill = $('.progress-fill');
    if (fill) fill.style.width = pct + '%';
    var txt = $('.progress-txt');
    if (txt) txt.textContent = t('progressOf', num(doneCount), num(list.length));
  }

  /* update one zikr card and the progress bar without touching the rest of
     the page, so the list keeps its scroll position while tapping */
  function updateZikr(order) {
    var list = azkarList();
    var z = list.filter(function (x) { return x.order === order; })[0];
    if (!z) return;
    var c = azkarState.counts[order] || 0;
    var done = c >= z.count;
    var art = view.querySelector('.zikr[data-z="' + order + '"]');
    if (art) {
      if (done) art.classList.add('done'); else art.classList.remove('done');
      var btn = art.querySelector('.tap-btn');
      if (btn) {
        if (done) btn.classList.add('done'); else btn.classList.remove('done');
        btn.innerHTML = done ?
          '<svg><use href="#i-check"/></svg><span class="tb-label">' + t('done') + '</span>' :
          '<span class="tb-label">' + t('tap') + '</span><span class="tb-count">' + num(c) + '/' + num(z.count) + '</span>';
      }
    }
    azkarProgress();
  }

  /* ------------------------------------------------------------------ sebha */
  var TARGETS = [33, 99, 100, 0];

  /* the tasbih counter uses latin digits: the Arabic-Indic zero is a dot and
     reads like a missing glyph at counter size */
  function sNum(n) { return String(n); }

  function allPhrases() {
    var list = PHRASES.map(function (p) { return { ar: p.ar, en: p.en, kind: 'std', target: 0 }; });
    for (var i = 0; i < customDhikr.length; i++) {
      var c = customDhikr[i];
      list.push({ ar: c.text, en: c.text, kind: 'custom', id: c.id, target: c.target || 0 });
    }
    return list;
  }
  function renderSebha() {
    S.surah = null;
    view.onscroll = null;
    var phrases = allPhrases();
    if (sebha.phrase >= phrases.length) sebha.phrase = 0;
    var p = phrases[sebha.phrase] || phrases[0];
    var html = '<div class="page sebha-wrap">' +
      '<div class="sebha-stats">' +
        '<div class="stat"><b>' + sNum(sebha.today) + '</b><span>' + t('today') + '</span></div>' +
        '<div class="stat"><b>' + sNum(sebha.cycles) + '</b><span>' + t('cycles') + '</span></div>' +
        '<div class="stat"><b>' + sNum(sebha.lifetime) + '</b><span>' + t('total') + '</span></div>' +
      '</div>' +
      '<div class="ring">' +
        '<svg class="ring-svg" viewBox="0 0 200 200">' +
          '<defs><linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#F3DCA0"/><stop offset="60%" stop-color="#D9B24C"/><stop offset="100%" stop-color="#C1912A"/>' +
          '</linearGradient></defs>' +
          '<circle class="ring-track" cx="100" cy="100" r="92"/>' +
          '<circle class="ring-prog" id="ringProg" cx="100" cy="100" r="92" stroke-dasharray="578" stroke-dashoffset="578"/>' +
        '</svg>' +
        '<div class="ring-glow"></div>' +
        '<button class="tap-area" id="tapArea">' +
          '<span class="dhikr-label">' + esc(S.lang === 'ar' ? p.ar : p.en) + '</span>' +
          '<span class="big-count" id="bigCount">' + sNum(sebha.count) + '</span>' +
          '<span class="of-label" id="ofLabel">' + (sebha.target ? t('of') + ' ' + sNum(sebha.target) : '<span class="inf">' + t('endless') + '</span>') + '</span>' +
          '<span class="ripple" id="ripple"></span>' +
        '</button>' +
      '</div>' +
      '<div class="chips">' +
        phrases.map(function (ph, i) {
          var del = ph.kind === 'custom' ?
            '<span class="chip-x" data-del-dhikr="' + ph.id + '">×</span>' : '';
          return '<button class="chip' + (i === sebha.phrase ? ' active' : '') + (ph.kind === 'custom' ? ' custom' : '') +
            '" data-ph="' + i + '">' + esc(S.lang === 'ar' ? ph.ar : ph.en) + del + '</button>';
        }).join('') +
        '<button class="chip add-chip" data-act="add-dhikr">+ ' + t('addDhikr') + '</button>' +
      '</div>' +
      '<div class="target-seg">' +
        TARGETS.map(function (tg) {
          return '<button data-tg="' + tg + '" class="' + (sebha.target === tg ? 'active' : '') + '">' + (tg ? sNum(tg) : '<span class="inf">' + t('endless') + '</span>') + '</button>';
        }).join('') +
      '</div>' +
      '<div class="sebha-controls" style="margin-top:8px">' +
        '<button class="ctrl" id="resetBtn"><svg><use href="#i-reset"/></svg>' + t('reset') + '</button>' +
        '<button class="ctrl" id="resetTodayBtn"><svg><use href="#i-reset"/></svg>' + t('resetToday') + '</button>' +
        '<button class="ctrl" id="resetTotalBtn"><svg><use href="#i-reset"/></svg>' + t('resetTotal') + '</button>' +
      '</div>' +
    '</div>';
    view.innerHTML = html;
    view.scrollTop = 0;
    updateRing();
  }

  function updateRing() {
    var prog = $('#ringProg');
    if (!prog) return;
    var target = sebha.target || 33;
    var frac = Math.min(1, (sebha.count % target) / target);
    if (sebha.target === 0) frac = (sebha.count % 33) / 33;
    var C = 2 * Math.PI * 92;
    prog.setAttribute('stroke-dasharray', C.toFixed(1));
    prog.setAttribute('stroke-dashoffset', (C * (1 - frac)).toFixed(1));
  }

  /* refresh the sebha in place so the page never jumps */
  function applySebha() {
    var phrases = allPhrases();
    if (sebha.phrase >= phrases.length) sebha.phrase = 0;
    var p = phrases[sebha.phrase] || phrases[0];
    var lbl = view.querySelector('.dhikr-label');
    if (lbl) lbl.textContent = S.lang === 'ar' ? p.ar : p.en;
    var bc = $('#bigCount');
    if (bc) bc.textContent = sNum(sebha.count);
    var of = $('#ofLabel');
    var targetLabel = sebha.target ? t('of') + ' ' + sNum(sebha.target) : '<span class="inf">' + t('endless') + '</span>';
    if (of && of.innerHTML !== targetLabel) of.innerHTML = targetLabel;
    var stats = view.querySelectorAll('.sebha-stats .stat b');
    if (stats.length === 3) {
      stats[0].textContent = sNum(sebha.today);
      stats[1].textContent = sNum(sebha.cycles);
      stats[2].textContent = sNum(sebha.lifetime);
    }
    var chips = view.querySelectorAll('.chip[data-ph]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('active', +chips[i].getAttribute('data-ph') === sebha.phrase);
    }
    var segs = view.querySelectorAll('[data-tg]');
    for (var j = 0; j < segs.length; j++) {
      segs[j].classList.toggle('active', +segs[j].getAttribute('data-tg') === sebha.target);
    }
    updateRing();
  }

  function countTap() {
    sebha.count++;
    sebha.today++;
    sebha.lifetime++;
    sebha.date = todayKey();
    var rip = $('#ripple');
    if (rip) { rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go'); }
    if (sebha.target && sebha.count >= sebha.target) {
      sebha.cycles++;
      vibrate(60);
      var done = sebha.target;
      sebha.count = 0;
      save('noor.sebha', sebha);
      toast(t('cycleDone', sNum(done)));
      applySebha();
      return;
    }
    vibrate(12);
    save('noor.sebha', sebha);
    applySebha();
  }

  /* ----------------------------------------------------------------- sheets */
  function openSheet(html, instant) {
    var w = $('#sheetWrap');
    w.classList.toggle('instant', !!instant);
    $('#sheetBody').innerHTML = html;
    w.classList.add('open');
    w.setAttribute('aria-hidden', 'false');
  }
  function closeSheet() {
    stopQibla();
    var w = $('#sheetWrap');
    w.classList.remove('open');
    w.setAttribute('aria-hidden', 'true');
  }

  function sheetHead(title, note) {
    return '<div class="sheet-grip"></div>' +
      '<div class="sheet-head"><h2>' + esc(title) + '</h2>' +
      '<button class="icon-btn ghost" data-close="1"><svg><use href="#i-close"/></svg></button></div>' +
      (note ? '<p class="sheet-note">' + esc(note) + '</p>' : '');
  }

  function openLang() {
    var rows = [['ar', 'العربية'], ['en', 'English']].map(function (p) {
      var on = S.lang === p[0];
      return '<button class="city-row' + (on ? ' active' : '') + '" data-lang="' + p[0] + '">' +
        '<span>' + p[1] + '</span>' +
        (on ? '<svg><use href="#i-check"/></svg>' : '') + '</button>';
    }).join('');
    openSheet(sheetHead(t('language'), t('langNote')) +
      '<div class="city-list">' + rows + '</div>');
  }

  function openContact() {
    openSheet(sheetHead(t('contactTitle'), t('contactNote')) +
      '<div class="contact-list">' +
        '<a class="contact-row" href="https://wa.me/201142528337">' +
          '<span class="c-ico wa"><svg><use href="#i-whatsapp"/></svg></span>' +
          '<span class="c-body"><span class="c-label">WhatsApp</span><span class="c-value">+20 114 252 8337</span></span>' +
          '<span class="c-arrow">›</span></a>' +
        '<a class="contact-row" href="https://instagram.com/iwalid_24">' +
          '<span class="c-ico ig"><svg><use href="#i-instagram"/></svg></span>' +
          '<span class="c-body"><span class="c-label">Instagram</span><span class="c-value">@iwalid_24</span></span>' +
          '<span class="c-arrow">›</span></a>' +
        '<a class="contact-row" href="mailto:walid.priv01@gmail.com">' +
          '<span class="c-ico ml"><svg><use href="#i-mail"/></svg></span>' +
          '<span class="c-body"><span class="c-label">Email</span><span class="c-value">walid.priv01@gmail.com</span></span>' +
          '<span class="c-arrow">›</span></a>' + supportEntry() +
      '</div>');
  }

  var SUPPORT_PAYPAL = 'https://paypal.me/walids1';
  var SUPPORT_IBAN = '';
  /* v3.12.17: PayPal only — the bank-transfer option is gone from the app */
  function supportEntry() {
    return '<a class="contact-row support-entry" href="' + SUPPORT_PAYPAL + '">' +
      '<span class="c-ico support-ico"><svg><use href="#i-support"/></svg></span>' +
      '<span class="c-body"><span class="c-label" data-t="supportApp">' + t('supportApp') + '</span><span class="support-sub" data-t="supportPaypalOnly">' + t('supportPaypalOnly') + '</span></span>' +
      '<span class="c-arrow" aria-hidden="true">›</span></a>';
  }
  function openSettings() {
    var cities = CITIES.map(function (c, i) {
      var on = Math.abs(c.lat - S.city.lat) < 0.001 && Math.abs(c.lng - S.city.lng) < 0.001;
      return '<button class="city-row' + (on ? ' active' : '') + '" data-city="' + i + '">' +
        '<span>' + esc(S.lang === 'ar' ? c.ar : c.en) + '</span>' +
        (on ? '<svg><use href="#i-check"/></svg>' : '') + '</button>';
    }).join('');
    var methods = Object.keys(PrayerTimes.METHODS).map(function (k) {
      return '<button class="chip' + (S.method === k ? ' active' : '') + '" data-method="' + k + '">' +
        esc(PrayerTimes.METHODS[k].name) + '</button>';
    }).join('');
    openSheet(sheetHead(t('prayerTimes')) +
      '<button class="btn ghost wide" data-act="my-location"><svg><use href="#i-loc"/></svg>' + t('myLocation') + '</button>' +
      '<div class="sheet-sub">' + t('city') + '</div>' +
      '<div class="city-list">' + cities + '</div>' +
      '<div class="sheet-sub">' + t('method') + '</div>' +
      '<div class="chips tight">' + methods + '</div>' +
      '<div class="sheet-sub">' + t('asrSchool') + '</div>' +
      '<div class="segmented small">' +
        '<button class="seg-item' + (S.hanafi ? '' : ' active') + '" data-asr="0">' + t('shafii') + '</button>' +
        '<button class="seg-item' + (S.hanafi ? ' active' : '') + '" data-asr="1">' + t('hanafi') + '</button>' +
      '</div>');
  }

  function openWirdPlan() {
    var opts = [
      { d: 30, label: t('plan30') },
      { d: 60, label: t('plan60') },
      { d: 90, label: t('plan90') },
      { d: 0, label: t('planFree') }
    ];
    openSheet(sheetHead(t('khatmaDays')) + '<div class="plan-list">' +
      opts.map(function (o) {
        return '<button class="plan-row' + ((wird.days === o.d || (o.d === 0 && wird.days === 0)) ? ' active' : '') + '" data-plan="' + o.d + '">' +
          '<span>' + esc(o.label) + '</span>' +
          (o.d ? '<span class="muted">' + num(Math.ceil(6236 / o.d)) + ' ' + t('ayahWord') + '</span>' : '') +
        '</button>';
      }).join('') + '</div>');
  }

  function openDhikrSheet() {
    openSheet(sheetHead(t('customDhikr')) +
      '<label class="field"><span>' + t('dhikrText') + '</span>' +
        '<input id="dText" type="text" maxlength="140" placeholder="سُبْحَانَ اللهِ وَبِحَمْدِهِ"></label>' +
      '<label class="field"><span>' + t('dhikrTarget') + '</span>' +
        '<input id="dTarget" type="number" inputmode="numeric" min="0" max="100000" placeholder="33"></label>' +
      '<div class="row-btns">' +
        '<button class="btn ghost" data-close="1">' + t('cancel') + '</button>' +
        '<button class="btn gold" data-act="save-dhikr">' + t('save') + '</button>' +
      '</div>');
  }

  function saveDhikr() {
    var tx = $('#dText') ? $('#dText').value : '';
    if (!tx || !tx.trim()) return;
    var tg = parseInt($('#dTarget') ? $('#dTarget').value : '0', 10);
    if (!tg || tg < 0) tg = 0;
    customDhikr.push({ id: 'c' + Date.now(), text: tx.trim(), target: tg });
    save('noor.customDhikr', customDhikr);
    closeSheet();
    toast(t('dhikrSaved'));
    renderSebha();
  }

  function deleteDhikr(id) {
    customDhikr = customDhikr.filter(function (c) { return c.id !== id; });
    save('noor.customDhikr', customDhikr);
    if (sebha.phrase >= allPhrases().length) sebha.phrase = 0;
    save('noor.sebha', sebha);
    renderSebha();
  }

  function setBookmark(sid, aidx) {
    bookmark = { surah: sid, ayah: aidx };
    save('noor.bookmark', bookmark);
    closeSheet();
    toast(t('bookmarkSaved'));
    renderSurah(sid, aidx);
  }

  function clearBookmark(sid, aidx) {
    bookmark = null;
    save('noor.bookmark', bookmark);
    closeSheet();
    toast(t('bookmarkRemoved'));
    if (sid) renderSurah(sid, aidx); else route();
  }

  /* v3.12.19: toggling the mark from the tafsir sheet keeps the sheet open, turns
     the button gold while the mark is set, and puts a badge on the ayah number */
  function paintBookmarkButton(btn, on) {
    if (!btn) return;
    btn.classList.toggle('on', !!on);
    btn.setAttribute('data-act', on ? 'unmark-ayah' : 'mark-ayah');
    btn.setAttribute('aria-label', t(on ? 'bookmarkRemove' : 'bookmarkSet'));
  }

  function refreshMushafMark() {
    var frame = document.getElementById('mfFrame');
    if (!frame) return;
    var btns = frame.querySelectorAll('.mt-ayah[data-key]');
    for (var i = 0; i < btns.length; i++) {
      var k = String(btns[i].getAttribute('data-key') || '').split(':');
      var on = !!bookmark && bookmark.surah === (+k[0]) && (bookmark.ayah + 1) === (+k[1]);
      btns[i].classList.toggle('marked', on);
      var badge = btns[i].querySelector('.mt-mark');
      if (on && !badge) {
        var sp = document.createElement('span');
        sp.className = 'mt-mark';
        sp.innerHTML = '<svg><use href="#i-bookmark"/></svg>';
        btns[i].appendChild(sp);
      } else if (!on && badge) {
        badge.remove();
      }
    }
  }

  function toggleBookmark(sid, aidx, on, keepOpen, btn) {
    bookmark = on ? { surah: sid, ayah: aidx } : null;
    save('noor.bookmark', bookmark);
    toast(t(on ? 'bookmarkSaved' : 'bookmarkRemoved'));
    refreshMushafMark();
    if (keepOpen) {
      paintBookmarkButton(btn, on);
      return;
    }
    closeSheet();
    if (sid) renderSurah(sid, aidx); else route();
  }

  /* --------------------------------------------------------- share ayah image */
  function ayahText(s, i) { return s.ayahs[i] || ''; }

  function buildAyahCanvas(s, i, cb) {
    var W = 1080, H = 1350;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);
    var g = ctx.createRadialGradient(W / 2, H * 0.34, 40, W / 2, H * 0.34, H * 0.8);
    g.addColorStop(0, 'rgba(217,178,76,0.16)');
    g.addColorStop(0.55, 'rgba(217,178,76,0.05)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    /* frame */
    ctx.strokeStyle = 'rgba(217,178,76,0.55)';
    ctx.lineWidth = 3;
    roundRect(ctx, 48, 48, W - 96, H - 96, 42);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(217,178,76,0.18)';
    ctx.lineWidth = 2;
    roundRect(ctx, 68, 68, W - 136, H - 136, 30);
    ctx.stroke();

    /* header */
    ctx.textAlign = 'center';
    ctx.fillStyle = '#D9B24C';
    /* v3.12.20: the banner carries the app's exact name, taken from the header */
    var brandEl = document.getElementById('appTitle');
    var brand = (brandEl && brandEl.textContent.trim()) || 'أثر | Athar';
    ctx.font = '600 40px Tajawal, serif';
    ctx.fillText(brand, W / 2, 150);

    ctx.fillStyle = 'rgba(244,241,232,0.65)';
    ctx.font = '400 32px Tajawal, serif';
    ctx.fillText('سورة ' + s.name + ' · ' + t('ayahWord') + ' ' + num(i + 1), W / 2, 205);

    /* ayah text */
    var text = ayahText(s, i);
    ctx.fillStyle = '#F6F2E6';
    ctx.direction = 'rtl';
    var size = 58, maxW = W - 220, lines = [];
    do {
      ctx.font = '400 ' + size + 'px "Amiri Quran", Amiri, serif';
      lines = wrapLines(ctx, text, maxW);
      if (lines.length * size * 1.85 <= H - 520) break;
      size -= 3;
    } while (size > 30);

    var lh = size * 1.85;
    var startY = H / 2 - (lines.length - 1) * lh / 2 + size * 0.2;
    for (var k = 0; k < lines.length; k++) ctx.fillText(lines[k], W / 2, startY + k * lh);

    /* footer */
    ctx.fillStyle = 'rgba(217,178,76,0.8)';
    ctx.font = '400 30px Tajawal, serif';
    ctx.fillText('﴿ ' + num(i + 1) + ' ﴾', W / 2, H - 210);
    ctx.fillStyle = 'rgba(244,241,232,0.35)';
    ctx.font = '400 26px Tajawal, serif';
    ctx.fillText(t('noble'), W / 2, H - 130);

    cb(cv);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW) {
    var words = String(text).split(' '), lines = [], line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line); line = words[i];
      } else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }

  function shareAyah(surahId, ayahIdx) {
    var s = QURAN.surahs[surahId - 1];
    if (!s) return;
    closeSheet();
    var go2 = function () {
      buildAyahCanvas(s, ayahIdx, function (cv) {
        var dataUrl = cv.toDataURL('image/png');
        if (NATIVE && NATIVE.shareImage) {
          try { NATIVE.shareImage(dataUrl, 'athar-ayah-' + surahId + '-' + (ayahIdx + 1) + '.png'); }
          catch (e) { toast(t('shareFailed')); }
        } else {
          var a = document.createElement('a');
          a.href = dataUrl;
          a.download = 'athar-ayah.png';
          a.click();
        }
      });
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go2); else go2();
  }

  function copyAyah(surahId, ayahIdx) {
    var s = QURAN.surahs[surahId - 1];
    if (!s) return;
    var txt = ayahText(s, ayahIdx) + ' ﴿' + (ayahIdx + 1) + '﴾ — سورة ' + s.name;
    closeSheet();
    if (NATIVE && NATIVE.copyText) { NATIVE.copyText(txt); toast(t('copied')); return; }
    try {
      navigator.clipboard.writeText(txt).then(function () { toast(t('copied')); });
    } catch (e) { toast(t('copied')); }
  }

  /* --------------------------------------------------------------- wird/adhan */
  /* the daily-wird feature was removed at his request: reading no longer
     tracks or announces anything */
  function addRead(n) {
    vibrate(20);
  }

  function playedToday() {
    var p = load('noor.played', null);
    if (!p || p.date !== todayKey()) p = { date: todayKey(), keys: [] };
    return p;
  }
  function markPlayed(key) {
    var p = playedToday();
    if (p.keys.indexOf(key) === -1) p.keys.push(key);
    save('noor.played', p);
  }

  function playAdhan() {
    if (NATIVE && NATIVE.playAdhan) {
      try { NATIVE.playAdhan(S.adhanKey); return; } catch (e) {}
    }
    toast(t('adhanPlaying'));
  }
  function stopAdhan() {
    if (NATIVE && NATIVE.stopAdhan) { try { NATIVE.stopAdhan(); } catch (e) {} }
  }

  var SCHED_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  function checkSchedule() {
    try {
      if (dayRollover()) {
        if (S.tab === 'day') renderDay();
        pushDayReminder(true);
      }
      var now = Date.now();
      var t0 = todayTimes();
      var played = playedToday();

      if (S.adhanOn) {
        for (var i = 0; i < SCHED_KEYS.length; i++) {
          var k = SCHED_KEYS[i], at = t0[k];
          if (!at) continue;
          var diff = now - at.getTime();
          if (S.adhanOff.indexOf(k) !== -1) continue;
          if (diff >= 0 && diff < 45000 && played.keys.indexOf(k) === -1) {
            markPlayed(k);
            playAdhan();
            break;
          }
        }
      }

      if (S.remindMorning && t0.fajr) {
        var mAt = t0.fajr.getTime() + 30 * 60000;
        if (now >= mAt && now - mAt < 60000 && played.keys.indexOf('rem-m') === -1) {
          markPlayed('rem-m');
          notifyAzkar(t('morning'));
        }
      }
      if (S.remindEvening && t0.maghrib) {
        var eAt = t0.maghrib.getTime() + 15 * 60000;
        if (now >= eAt && now - eAt < 60000 && played.keys.indexOf('rem-e') === -1) {
          markPlayed('rem-e');
          notifyAzkar(t('evening'));
        }
      }
    } catch (e) {}
  }

  /* v3.12.42 — every notification switch now asks for the permission itself,
     in place: flip it on and, if the system has not granted it yet, the dialog
     comes up right there. If he says no, the switch goes back off and says so. */
  var notifAsked = 0;
  function notifAllowed() {
    try {
      if (NATIVE && NATIVE.prayerStatus) {
        var st = JSON.parse(NATIVE.prayerStatus());
        return !!(st && st.notif);
      }
    } catch (e) {}
    return true;
  }
  function askNotif() {
    if (notifAllowed()) return;
    notifAsked = Date.now();
    if (NATIVE && NATIVE.requestNotifications) {
      try { NATIVE.requestNotifications(); } catch (e) {}
    }
  }
  function azkarNotifOn() {
    return !!(S.remindMorning || S.remindEvening);
  }
  function setAzkarNotif(on) {
    S.remindMorning = on;
    S.remindEvening = on;
    settings.remindMorning = on;
    settings.remindEvening = on;
    save('noor.settings', settings);
    pushWidgetConfig();
  }

  function notifyAzkar(which) {
    if (NATIVE && NATIVE.notify) {
      try { NATIVE.notify('أثر | Athar', which); return; } catch (e) {}
    }
    toast(which);
  }

  /* ------------------------------------------------------------------ chrome */
  function seg(key, cur, opts) {
    return '<div class="set-seg">' + opts.map(function (o) {
      return '<button class="' + (String(cur) === String(o[0]) ? 'active' : '') +
        '" data-set="' + key + '|' + o[0] + '"' +
        (o[2] ? ' data-t="' + o[2] + '"' : '') + '>' + esc(o[1]) + '</button>';
    }).join('') + '</div>';
  }

  /* v3.12.13: the settings page is gone. The same controls live in a bottom
     sheet opened from the header button that replaced the language button. */
  function bgReady() {
    var st = null;
    try { if (NATIVE && NATIVE.prayerStatus) st = JSON.parse(NATIVE.prayerStatus()); } catch (e) { st = null; }
    return !!(st && st.exact && st.battery && st.notif);
  }

  function overlayOpen() {
    var sh = $('#sheetWrap'), dg = $('#dlgWrap');
    return !!((sh && sh.classList.contains('open')) || (dg && dg.classList.contains('open')));
  }

  function settingsSheetBody() {
    /* v3.12.20: the permission row is drawn in its final state, so nothing in the
       sheet changes after it appears — opening settings is a single, quiet render */
    var bgOk = bgReady();
    return '' +
      '<section class="card">' +
        '<div class="set-row"><div><div class="set-label" data-t="sLang">' + t('sLang') + '</div></div>' +
          seg('lang', S.lang, [['ar', 'العربية'], ['en', 'English']]) + '</div>' +
        '<div class="set-row"><div><div class="set-label" data-t="sClock">' + t('sClock') + '</div></div>' +
          seg('clock', S.clock, [['12', t('h12'), 'h12'], ['24', t('h24'), 'h24']]) + '</div>' +
        '<div class="set-row"><div><div class="set-label" data-t="sDate">' + t('sDate') + '</div></div>' +
          seg('date', S.dateMode, [['hijri', t('hijri'), 'hijri'], ['greg', t('gregorian'), 'gregorian']]) + '</div>' +
        '<div class="set-row"><div><div class="set-label" data-t="sDigits">' + t('sDigits') + '</div></div>' +
          seg('digits', S.digits, [['ar', t('arDigits'), 'arDigits'], ['en', t('enDigits'), 'enDigits']]) + '</div>' +
        '<div class="set-row"><div><div class="set-label" data-t="sTheme">' + t('sTheme') + '</div></div>' +
          seg('theme', S.theme, [['dark', t('darkMode'), 'darkMode'], ['light', t('lightMode'), 'lightMode']]) + '</div>' +
        '<div class="set-row"><div><div class="set-label" data-t="sWidget">' + t('sWidget') + '</div>' +
          '</div>' +
          seg('alpha', S.widgetAlpha, [[0, t('alphaOn'), 'alphaOn'], [1, t('alphaLight'), 'alphaLight'], [2, t('alphaMid'), 'alphaMid'], [4, t('alphaClear'), 'alphaClear']]) + '</div>' +
        '<div class="set-row"><div><div class="set-label" data-t="sWidgetDigits">' + t('sWidgetDigits') + '</div></div>' +
          seg('wdigits', S.widgetDigits, [['ar', t('arDigits'), 'arDigits'], ['en', t('enDigits'), 'enDigits']]) + '</div>' +
        '<div class="bg-row' + (bgOk ? ' ok' : '') + '" id="bgRow">' +
          '<span class="bg-main"><span class="bg-title">' + t('bgTitle') + '</span>' +
            '<span class="set-sub">' + t(bgOk ? 'bgOn' : 'bgSub') + '</span></span>' +
          '<button class="bg-btn" data-act="bg-allow"' + (bgOk ? ' disabled' : '') + '>' + t(bgOk ? 'bgOn' : 'bgAllow') + '</button>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<button class="plan-row" data-act="settings" style="width:100%">' +
          '<span><span data-t="sPrayer">' + t('sPrayer') + '</span><span class="set-sub" style="display:block" data-t="sPrayerSub">' + t('sPrayerSub') + '</span></span>' +
          '<svg><use href="#i-chevron"/></svg></button>' +
      '</section>' +
      '<section class="card">' +
        '<button class="plan-row upd-row" id="updRow" data-act="check-update" style="width:100%">' +
          '<span><span class="upd-row-label">' + t('updCheck') + '</span>' +
          '<span class="set-sub" style="display:block">' + esc(t('updVersion', num(installedVersion()) || '—')) + '</span></span>' +
          '<span class="upd-row-ico"><svg><use href="#i-update"/></svg></span></button>' +
      '</section>' +
      shareBannerHTML();
  }

  function openSettingsSheet() {
    /* v3.12.21: settings appears in one frame — the slide plus the blurred
       backdrop is what showed as a blink on his phone */
    openSheet(sheetHead(t('settings')) + settingsSheetBody());
  }

  /* v3.12.17: the share banner sits at the very bottom of settings */
  function shareBannerHTML() {
    return '<section class="share-banner">' +
      '<div class="sb-top">' +
        '<span class="sb-ico"><svg><use href="#i-share"/></svg></span>' +
        '<span class="sb-txt"><b>' + esc(t('shareTitle')) + '</b>' +
          '<span>' + esc(t('shareBody')) + '</span></span>' +
      '</div>' +
      '<button class="sb-btn" data-act="share-app"><svg><use href="#i-share"/></svg>' + esc(t('shareBtn')) + '</button>' +
    '</section>';
  }

  function shareApp() {
    var url = 'https://github.com/iwalid-24/athar/releases/latest';
    var text = t('shareText');
    /* v3.12.18: hand it to Android so he picks the app himself */
    try { if (NATIVE && NATIVE.shareText) { NATIVE.shareText(text, url); return; } } catch (e) {}
    try {
      if (navigator.share) {
        navigator.share({ title: 'أثر | Athar', text: text, url: url }).catch(function () {});
        return;
      }
    } catch (e) {}
    var done = false;
    try { if (NATIVE && NATIVE.copyText) done = NATIVE.copyText(url); } catch (e) {}
    toast(t(done ? 'shareCopied' : 'shareBtn'));
  }

  /* v3.12.35 — the background row turns on the moment the grant lands: a short
     200 ms watch while he is inside the system screens, the native callback the
     instant he comes back, and nothing left running once it is on */
  var bgTimer = 0;
  function bgWatch() {
    if (bgTimer) clearInterval(bgTimer);
    var until = Date.now() + 45000;
    bgTimer = setInterval(function () {
      updateBgRow();
      if (bgReady() || Date.now() > until || !$('#bgRow')) {
        clearInterval(bgTimer);
        bgTimer = 0;
      }
    }, 200);
  }

  function updateBgRow() {
    var row = $('#bgRow');
    if (!row) return;
    var st = null;
    try { if (NATIVE && NATIVE.prayerStatus) st = JSON.parse(NATIVE.prayerStatus()); } catch (e) { st = null; }
    var ok = !!(st && st.exact && st.battery && st.notif);
    row.classList.toggle('ok', ok);
    var btn = row.querySelector('.bg-btn');
    if (btn) {
      btn.textContent = ok ? t('bgOn') : t('bgAllow');
      btn.disabled = ok;
    }
    var sub = row.querySelector('.set-sub');
    if (sub) sub.textContent = ok ? t('bgOn') : t('bgSub');
  }

  function applySetting(k, v) {
    if (k === 'lang') {
      if (v !== S.lang) {
        S.lang = v; settings.lang = v; save('noor.settings', settings); applyLang();
        if ($('#sheetWrap') && $('#sheetWrap').classList.contains('open')) openSettingsSheet();
      }
    } else if (k === 'clock') {
      S.clock = v; settings.clock = v; save('noor.settings', settings);
    } else if (k === 'date') {
      S.dateMode = v; settings.dateMode = v; save('noor.settings', settings);
    } else if (k === 'digits') {
      S.digits = v; settings.digits = v; settings.digitsSet = true; save('noor.settings', settings);
    } else if (k === 'theme') {
      S.theme = v; settings.theme = v; save('noor.settings', settings); applyTheme();
    } else if (k === 'alpha') {
      S.widgetAlpha = +v; settings.widgetAlpha = +v; save('noor.settings', settings); pushWidgetConfig();
    } else if (k === 'wdigits') {
      S.widgetDigits = v; settings.widgetDigits = v; save('noor.settings', settings); pushWidgetConfig();
    }
    /* v3.12.30: the sheet row updates itself, and the page behind it is redrawn
       in place so the change is visible the moment it is made */
    refreshLive();
  }


  /* v3.12.31 — a setting changes the value on the page, and nothing else.
     The previous version redrew the whole screen, which he rightly called a
     refresh. This builds the screen the setting would produce into a detached
     copy and then walks the two trees together, writing only the text (and the
     odd class or icon reference) that actually differs. No node is replaced
     when the shape matches, so no image reloads, no list rebuilds, nothing
     moves, and the scroll position cannot jump. */
  function patchTree(a, b) {
    var ac = a.childNodes, bc = b.childNodes, i;
    for (i = 0; i < bc.length; i++) {
      var bn = bc[i], an = ac[i];
      if (!an) { a.appendChild(bn.cloneNode(true)); continue; }
      if (an.nodeType !== bn.nodeType || an.nodeName !== bn.nodeName) {
        a.replaceChild(bn.cloneNode(true), an);
        continue;
      }
      if (an.nodeType === 3) {
        if (an.nodeValue !== bn.nodeValue) an.nodeValue = bn.nodeValue;
      } else if (an.nodeType === 1) {
        var ca = an.getAttribute('class'), cb = bn.getAttribute('class');
        if (ca !== cb) an.setAttribute('class', cb || '');
        if (an.nodeName === 'USE') {
          var ha = an.getAttribute('href'), hb = bn.getAttribute('href');
          if (ha !== hb) an.setAttribute('href', hb);
        }
        patchTree(an, bn);
      }
    }
    while (a.childNodes.length > bc.length) a.removeChild(a.lastChild);
  }

  function refreshLive() {
    var h = location.hash || '#/home';
    var p = h.replace(/^#\/?/, '').split('/');
    if (p[0] === 'quran' && (p[1] === 'page' || /^\d+$/.test(p[1] || ''))) return;
    /* the page element is the browser's own id global, so it is swapped through
       window (the file runs in strict mode) */
    var real = window.view;
    var tmp = document.createElement('div');
    var keepSurah = S.surah, keepQTab = S.quranTab;
    window.view = tmp;
    try { route(); } catch (e) { window.view = real; return; }
    window.view = real;
    S.surah = keepSurah;
    S.quranTab = keepQTab;
    try { patchTree(real, tmp); } catch (e) {}
  }

  function renderTabs() {
    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-tab') === S.tab);
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', S.theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', S.theme === 'dark' ? '#000000' : '#F8F2E4');
    var ic = $('#themeIcon');
    if (ic) ic.setAttribute('href', S.theme === 'dark' ? '#i-moon' : '#i-sun');
    if (NATIVE && NATIVE.setTheme) { try { NATIVE.setTheme(S.theme === 'dark'); } catch (e) {} }
  }

  function applyNotif() {
    var b = $('#btnNotif'), ic = $('#notifIcon');
    if (!b || !ic) return;
    var anyOn = !!(S.adhanOn || S.remindMorning || S.remindEvening);
    ic.setAttribute('href', anyOn ? '#i-bell' : '#i-bell-off');
    b.style.color = anyOn ? 'var(--gold)' : 'var(--muted-2)';
    b.setAttribute('aria-pressed', anyOn ? 'true' : 'false');
  }

  function applyLang() {
    syncDigitsToLang();
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    $('#appTitle').textContent = 'أثر | Athar';
    var els = document.querySelectorAll('[data-t]');
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-t'));
  }

  /* ----------------------------------------------------------------- router */
  function go(hash) {
    /* v3.12.13: tapping the tab you are already on does nothing — no reload */
    if (location.hash === hash) return;
    location.hash = hash;
  }

  function route() {
    clearExitPrompt();
    saveReadingPosition();
    wirdClockOff();
    if (WS.on) drawSessionBar();
    stopMushafTurn();
    stopQibla();
    closeTafsir();
    setMushafFullscreen(false, false);
    setFab('');
    var h = location.hash || '#/home';
    var parts = h.replace(/^#\/?/, '').split('/');
    var tab = parts[0] || 'home';
    if (['home', 'quran', 'adhan', 'azkar', 'sebha', 'day'].indexOf(tab) === -1) tab = 'home';
    S.tab = tab;
    renderTabs();
    if (tab === 'home') { renderHome(); return; }
    if (tab === 'quran') {
      if (parts[1] === 'wird') { S.quranTab = 'wird'; renderQuranIndex(); return; }
      if (parts[1] === 'page' && MUSHAF.pages[(+parts[2]) - 1]) {
        var page = +parts[2];
        renderMushaf(page, reading.page === page ? reading.top : 0, reading.page === page ? reading.left : null);
        return;
      }
      if (parts[1]) {
        var id = parseInt(parts[1], 10);
        var focus = parts[2] != null ? parseInt(parts[2], 10) : null;
        if (id >= 1 && id <= 114) { renderSurah(id, focus); return; }
      }
      renderQuranIndex();
      return;
    }
    if (tab === 'adhan') { renderAdhan(); return; }
    if (tab === 'day') { renderDay(); return; }
    if (tab === 'azkar') { S.azkarCat = parts[1] || ''; renderAzkar(); return; }
    renderSebha();
  }

  /* ----------------------------------------------------------------- events */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') closeUpdateDialog();
  });

  /* v3.12.31: the Quran search box is bound here, once, not on every render */
  var qSearchTimer = null;
  document.addEventListener('input', function (e) {
    if (!e.target || e.target.id !== 'q') return;
    var box = e.target;
    clearTimeout(qSearchTimer);
    qSearchTimer = setTimeout(function () {
      if (window.__quranSearch) window.__quranSearch(box.value.trim());
    }, 120);
  });

  /* v3.12.29: the wird clock pauses when the reader is left untouched */
  ['touchstart', 'touchmove', 'keydown', 'wheel'].forEach(function (ev) {
    document.addEventListener(ev, wirdTouched, { passive: true });
  });
  view.addEventListener('scroll', wirdTouched, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      WC.idle = 999;
      if (WC.pending) { WC.pending = 0; wirdSave(); }
    } else {
      WC.idle = 0;
    }
  });

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest(
      '[data-surah],[data-tab],[data-az],[data-zap],[data-zmore],[data-ph],[data-tg],[data-act],' +
      '[data-azcat],[data-azback],' +
      '[data-adhan-pick],[data-city],[data-method],[data-asr],[data-plan],[data-reciter],[data-recdl],[data-dlall],[data-dlstop],[data-dlresume],[data-dlclear],[data-dldel],[data-dlsurah],[data-play],[data-adhan-key],' +
      '[data-lang],[data-set],[data-a],[data-open-ayah],[data-del-dhikr],[data-close],[data-tfclose],[data-qt],[data-juzpage],[data-dlg-close],' +
      '[data-az-up],[data-az-down],[data-z-up],[data-z-down],#resetBtn,#resetTodayBtn,#resetTotalBtn,#tapArea'
    ) : null;
    if (!el) return;

    if (el.hasAttribute('data-dlg-close')) { closeUpdateDialog(); return; }

    if (el.hasAttribute('data-close')) { closeSheet(); return; }

    if (el.hasAttribute('data-tfclose')) { closeTafsir(); return; }

    if (el.hasAttribute('data-del-dhikr')) { deleteDhikr(el.getAttribute('data-del-dhikr')); return; }

    if (el.hasAttribute('data-open-ayah')) {
      var pcs = el.getAttribute('data-open-ayah').split('/');
      go('#/quran/' + pcs[0] + '/' + pcs[1]);
      return;
    }

    if (el.hasAttribute('data-act')) {
      var act = el.getAttribute('data-act');
      if (act === 'city' || act === 'settings') { openSettings(); return; }
      if (act === 'adhan-toggle') {
        S.adhanOn = !S.adhanOn; settings.adhanOn = S.adhanOn; save('noor.settings', settings);
        el.classList.toggle('on', S.adhanOn);
        el.setAttribute('aria-checked', String(S.adhanOn));
        var sws = view.querySelectorAll('.p-row .switch');
        for (var si = 0; si < sws.length; si++) sws[si].classList.toggle('dim', !S.adhanOn);
        if (!S.adhanOn) stopAdhan();
        else askNotif();
        applyNotif();
        pushWidgetConfig();
        return;
      }
      if (act === 'adhan-prayer') {
        var pk = el.getAttribute('data-p');
        var pi = S.adhanOff.indexOf(pk);
        if (pi === -1) S.adhanOff.push(pk); else S.adhanOff.splice(pi, 1);
        settings.adhanOff = S.adhanOff.slice();
        save('noor.settings', settings);
        var nowOn = S.adhanOff.indexOf(pk) === -1;
        el.classList.toggle('on', nowOn);
        el.setAttribute('aria-checked', String(nowOn));
        if (nowOn) askNotif();
        applyNotif();
        pushWidgetConfig();
        return;
      }
      if (act === 'adhan-picker') { openAdhanPicker(); return; }
      if (act === 'adhan-custom') {
        if (NATIVE && NATIVE.pickAdhan) { try { NATIVE.pickAdhan(); return; } catch (e) {} }
        return;
      }
      if (act === 'adhan-test') { playAdhan(); return; }
      if (act === 'adhan-stop') { stopAdhan(); return; }
      if (act === 'mark-read') { addRead(+el.getAttribute('data-n')); return; }
      if (act === 'wird-target') {
        var wm = +el.getAttribute('data-wt');
        if (wirdByPages()) {
          if (WIRD_PAGE_TARGETS.indexOf(wm) === -1) return;
          wird.pagesTarget = wm;
        } else {
          if (WIRD_TARGETS.indexOf(wm) === -1) return;
          wird.target = wm;
        }
        wirdSave();
        refreshWirdPage();
        return;
      }
      if (act === 'wird-custom') {
        var crow = $('#wdCustomRow');
        if (!crow) return;
        crow.hidden = !crow.hidden;
        if (!crow.hidden) {
          var cin = $('#wdCustomVal');
          if (cin) { cin.value = wirdByPages() ? wirdPagesTarget() : (+wird.target || 10); cin.focus(); cin.select(); }
        }
        syncWirdFab();
        return;
      }
      if (act === 'wird-custom-save') {
        var vin = $('#wdCustomVal');
        var val = Math.round(+((vin && vin.value) || 0));
        if (!val || val < 1) { syncWirdFab(); return; }
        if (wirdByPages()) {
          wird.pagesTarget = Math.min(604, val);
        } else {
          wird.target = Math.min(600, val);
        }
        wirdSave();
        refreshWirdPage();
        return;
      }
      if (act === 'wird-basis') {
        var wb = el.getAttribute('data-wb');
        if (wb !== 'min' && wb !== 'pages') return;
        wird.basis = wb;
        wirdSave();
        refreshWirdPage();
        return;
      }
      if (act === 'wird-remind') {
        wird.remindOn = !wird.remindOn;
        el.classList.toggle('on', wird.remindOn);
        el.setAttribute('aria-checked', wird.remindOn ? 'true' : 'false');
        var wtr = view.querySelector('.wd-time-row'), wti = $('#wirdTime');
        if (wtr) wtr.classList.toggle('off', !wird.remindOn);
        if (wti) wti.disabled = !wird.remindOn;
        if (wird.remindOn && NATIVE && NATIVE.requestNotifications) { try { NATIVE.requestNotifications(); } catch (e) {} }
        wirdSave();
        return;
      }
      if (act === 'wird-done') {
        if (wirdByPages()) {
          wird.doneByHand = todayKey();
        } else {
          wird.bonus = Math.max(0, wirdTargetSec() - (+wird.todaySec || 0));
        }
        wirdSave();
        refreshWirdPage();
        return;
      }
      if (act === 'day-tick') {
        var dk = el.getAttribute('data-d');
        if (dk === 'wird') {
          /* the wird item is the wird itself: ticking it is the wird page's
             own "mark it done", and unticking it undoes a hand mark only */
          if (!wirdDoneToday()) {
            /* the rollover inside wirdSave would wipe a mark set before it */
            wirdRollover();
            if (wirdByPages()) wird.doneByHand = todayKey();
            else wird.bonus = Math.max(0, wirdTargetSec() - (+wird.todaySec || 0));
            wirdSave();
          } else if (wird.doneByHand === todayKey() || (+wird.bonus || 0) > 0) {
            /* undoing the hand mark; a wird actually read in the mushaf stays read */
            wird.doneByHand = '';
            wird.bonus = 0;
            wirdSave();
          }
        } else {
          if (day.done[dk] === 1) delete day.done[dk]; else day.done[dk] = 1;
          daySave();
        }
        updateDayView();
        return;
      }
      if (act === 'day-remind') {
        day.remindOn = !day.remindOn;
        el.classList.toggle('on', day.remindOn);
        el.setAttribute('aria-checked', String(day.remindOn));
        var drow = view.querySelector('.wd-time-row');
        var dti = $('#dayTime');
        if (drow) drow.classList.toggle('off', !day.remindOn);
        if (dti) dti.disabled = !day.remindOn;
        if (day.remindOn && NATIVE && NATIVE.requestNotifications) { try { NATIVE.requestNotifications(); } catch (e) {} }
        daySave();
        return;
      }
      if (act === 'wird-start') { startWirdSession(); return; }
      if (act === 'wird-end') { closeSheet(); endWirdSession(false); return; }
      if (act === 'wird-keep') { closeSheet(); endWirdSession(true); return; }
      if (act === 'azkar-notif') {
        var onA = !azkarNotifOn();
        setAzkarNotif(onA);
        el.classList.toggle('on', onA);
        el.setAttribute('aria-checked', String(onA));
        if (onA) askNotif();
        applyNotif();
        return;
      }
      if (act === 'rem-morning') {
        S.remindMorning = !S.remindMorning; settings.remindMorning = S.remindMorning;
        save('noor.settings', settings); el.classList.toggle('on', S.remindMorning);
        if (S.remindMorning && NATIVE && NATIVE.requestNotifications) { try { NATIVE.requestNotifications(); } catch (e) {} }
        pushWidgetConfig();
        return;
      }
      if (act === 'rem-evening') {
        S.remindEvening = !S.remindEvening; settings.remindEvening = S.remindEvening;
        save('noor.settings', settings); el.classList.toggle('on', S.remindEvening);
        if (S.remindEvening && NATIVE && NATIVE.requestNotifications) { try { NATIVE.requestNotifications(); } catch (e) {} }
        pushWidgetConfig();
        return;
      }
      if (act === 'my-location') { useMyLocation(); return; }
      if (act === 'add-dhikr') { openDhikrSheet(); return; }
      if (act === 'save-dhikr') { saveDhikr(); return; }
      if (act === 'print-copy-ayah') { copyPrintAyah(el.getAttribute('data-key')); return; }
      if (act === 'ayah-tafsir') {
        var kk = (el.getAttribute('data-key') || '').split(':');
        openTafsir(+kk[0], +kk[1]);
        return;
      }
      if (act === 'upd-close') {
        save('noor.update.dismissed', String(UPD.latest));
        var uc = document.querySelector('.upd-card');
        if (uc) uc.remove();
        return;
      }
      if (act === 'reorder') {
        S.reorder = !S.reorder;
        if (S.tab === 'azkar') { if (S.azkarCat) renderAzkar(); else renderAzkarMenu(); }
        return;
      }
      if (act === 'check-again') {
        closeUpdateDialog();
        updPending = true;
        if (NATIVE && NATIVE.checkUpdate) NATIVE.checkUpdate();
        else updPending = false;
        return;
      }
      if (act === 'check-update') {
        updPending = true;
        var urow = document.getElementById('updRow');
        if (urow) {
          urow.classList.add('loading');
          var lb = urow.querySelector('.upd-row-label');
          if (lb) lb.textContent = t('updChecking');
        }
        if (NATIVE && NATIVE.checkUpdate) NATIVE.checkUpdate();
        else { clearUpdLoading(); toast(t('upToDate')); }
        return;
      }
      if (act === 'share-app') { shareApp(); return; }
      if (act === 'egg-check') { eggCheck(); return; }
      if (act === 'egg-close') { eggClose(); return; }
      if (act === 'bg-allow') {
        if (NATIVE && NATIVE.requestBackground) NATIVE.requestBackground();
        bgWatch();
        return;
      }
      if (act === 'rec-picker') { openReciterPicker(); return; }
      if (act === 'resume-reading') { if (MUSHAF.pages[reading.page - 1]) go('#/quran/page/' + reading.page); return; }
      if (act === 'go-mark') { if (bookmark) go('#/quran/' + bookmark.surah + '/' + bookmark.ayah); return; }
      if (act === 'mark-ayah' || act === 'unmark-ayah') {
        var bs = +el.getAttribute('data-s'), ba = +el.getAttribute('data-i');
        var inTf = !!(el.closest && el.closest('.tf-acts'));
        toggleBookmark(bs, ba, act === 'mark-ayah', inTf, el);
        return;
      }
      if (act === 'share-ayah') { shareAyah(+el.getAttribute('data-s'), +el.getAttribute('data-i')); return; }
      if (act === 'copy-ayah') { copyAyah(+el.getAttribute('data-s'), +el.getAttribute('data-i')); return; }
      return;
    }

    if (el.hasAttribute('data-adhan-pick')) {
      S.adhanKey = el.getAttribute('data-adhan-pick');
      settings.adhanKey = S.adhanKey; save('noor.settings', settings);
      var nm = document.getElementById('adhanPickName');
      if (nm) nm.textContent = adhanName();
      pushWidgetConfig();
      closeSheet();
      return;
    }

    if (el.hasAttribute('data-adhan-key')) {
      S.adhanKey = el.getAttribute('data-adhan-key');
      settings.adhanKey = S.adhanKey; save('noor.settings', settings);
      var chips = view.querySelectorAll('[data-adhan-key]');
      for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('active', chips[i] === el);
      pushWidgetConfig();
      refreshLive();
      return;
    }

    if (el.hasAttribute('data-city')) {
      S.city = CITIES[+el.getAttribute('data-city')];
      settings.city = S.city; save('noor.settings', settings);
      PT_CACHE = { key: '', times: null };
      closeSheet(); refreshLive(); pushWidgetConfig();
      return;
    }
    if (el.hasAttribute('data-method')) {
      S.method = el.getAttribute('data-method');
      settings.method = S.method; save('noor.settings', settings);
      PT_CACHE = { key: '', times: null };
      var ms = el.parentNode.querySelectorAll('[data-method]');
      for (var j = 0; j < ms.length; j++) ms[j].classList.toggle('active', ms[j] === el);
      pushWidgetConfig();
      refreshLive();
      return;
    }
    if (el.hasAttribute('data-asr')) {
      S.hanafi = el.getAttribute('data-asr') === '1';
      settings.hanafi = S.hanafi; save('noor.settings', settings);
      PT_CACHE = { key: '', times: null };
      var as = el.parentNode.querySelectorAll('[data-asr]');
      for (var q = 0; q < as.length; q++) as[q].classList.toggle('active', as[q] === el);
      pushWidgetConfig();
      refreshLive();
      return;
    }
    if (el.hasAttribute('data-plan')) {
      var d = +el.getAttribute('data-plan');
      wird.days = d || 0;
      if (!d) wird.days = 0;
      save('noor.wird', wird);
      closeSheet(); renderHome();
      return;
    }
    if (el.hasAttribute('data-set')) {
      var sp2 = el.getAttribute('data-set').split('|');
      applySetting(sp2[0], sp2[1]);
      var grp = el.parentNode;
      if (grp && grp.classList.contains('set-seg')) {
        var btns = grp.querySelectorAll('[data-set]');
        for (var bi = 0; bi < btns.length; bi++) btns[bi].classList.toggle('active', btns[bi] === el);
      }
      return;
    }
    if (el.hasAttribute('data-lang')) {
      var lg = el.getAttribute('data-lang');
      if (lg !== S.lang) {
        S.lang = lg;
        settings.lang = lg;
        save('noor.settings', settings);
        applyLang();
      }
      closeSheet();
      route();
      return;
    }
    if (el.hasAttribute('data-reciter')) {
      selectReciter(el.getAttribute('data-reciter'));
      return;
    }
    if (el.hasAttribute('data-recdl')) { openRecDownload(el.getAttribute('data-recdl')); return; }
    if (el.hasAttribute('data-dlall')) {
      var all = [];
      for (var dq = 1; dq <= 114; dq++) all.push(dq);
      RECDL.paused = false;
      RECDL.pausedAt = 0;
      recStart(el.getAttribute('data-dlall'), all);
      syncDlSheet();
      return;
    }
    if (el.hasAttribute('data-dlstop')) {
      var st0 = recState(RECDL.rid);
      RECDL.pausedAt = st0 && st0.surah ? st0.surah : (RECDL.lastSurah || 0);
      RECDL.paused = true;
      try { NATIVE.recStop(); } catch (e) {}
      recPoll(false);
      syncDlSheet();
      return;
    }
    if (el.hasAttribute('data-dlresume')) {
      /* v3.12.35: resume the job that was asked for, never a bigger one */
      RECDL.paused = false;
      var jl = recJobFor(RECDL.rid);
      if (!jl && RECDL.pausedAt) jl = [RECDL.pausedAt];
      if (jl) recStart(RECDL.rid, jl);
      RECDL.pausedAt = 0;
      syncDlSheet();
      return;
    }
    if (el.hasAttribute('data-dlclear')) {
      var cr = el.getAttribute('data-dlclear');
      try { NATIVE.recDeleteAll(cr); } catch (e) {}
      syncDlSheet();
      return;
    }
    if (el.hasAttribute('data-dlsurah')) {
      if (el.classList.contains('busy') || el.classList.contains('held') || el.classList.contains('on')) return;
      var dp = el.getAttribute('data-dlsurah').split('|');
      var drid = dp[0], dsn = +dp[1];
      var lbl = el.querySelector('.dl-act');
      if (lbl) lbl.innerHTML = rowAct(drid, dsn, false, true, false);
      el.classList.add('busy');
      RECDL.paused = false;
      RECDL.pausedAt = 0;
      recStart(drid, [dsn]);
      return;
    }
    if (el.hasAttribute('data-dldel')) {
      var dd = el.getAttribute('data-dldel').split('|');
      var rowEl = el.closest('.dl-row');
      if (rowEl) rowEl.classList.add('del');
      try { NATIVE.recDelete(dd[0], +dd[1]); } catch (e) {}
      setTimeout(function () { syncDlSheet(); }, 220);
      return;
    }
    if (el.hasAttribute('data-play')) {
      var sid = +el.getAttribute('data-play');
      if (A.surah === sid) { togglePlay(); refreshAudioList(); }
      else playSurah(sid);
      return;
    }
    if (el.hasAttribute('data-a')) {
      /* v3.12.17: a tap anywhere in the ayah opens its tafsir, not just the number */
      openTafsir(+el.getAttribute('data-s'), +el.getAttribute('data-a'));
      return;
    }
    if (false && el.hasAttribute('data-a')) {
      var sId = +el.getAttribute('data-s'), aIdx = +el.getAttribute('data-a');
      var isMark = bookmark && bookmark.surah === sId && bookmark.ayah === aIdx;
      openSheet(sheetHead(t('surahWord') + ' ' + QURAN.surahs[sId - 1].name + ' · ' + t('ayahWord') + ' ' + num(aIdx + 1)) +
        '<div class="ayah-preview">' + esc(ayahText(QURAN.surahs[sId - 1], aIdx)) + '</div>' +
        '<button class="btn gold wide" data-act="share-ayah" data-s="' + sId + '" data-i="' + aIdx + '">' +
          '<svg><use href="#i-share"/></svg>' + t('shareAyah') + '</button>' +
        '<button class="btn ghost wide" data-act="' + (isMark ? 'unmark-ayah' : 'mark-ayah') + '" data-s="' + sId + '" data-i="' + aIdx + '">' +
          '<svg><use href="#i-bookmark"/></svg>' + t(isMark ? 'bookmarkRemove' : 'bookmarkSet') + '</button>' +
        '<button class="btn ghost wide" data-act="copy-ayah" data-s="' + sId + '" data-i="' + aIdx + '">' +
          '<svg><use href="#i-copy"/></svg>' + t('copyAyah') + '</button>');
      return;
    }

    if (el.hasAttribute('data-surah')) {
      var id = +el.getAttribute('data-surah');
      if (id >= 1 && id <= 114) go('#/quran/' + id);
      return;
    }
    if (el.hasAttribute('data-tab')) { go('#/' + el.getAttribute('data-tab')); return; }
    if (el.hasAttribute('data-qt')) {
      switchQuranTab(el.getAttribute('data-qt'));
      return;
    }
    if (el.hasAttribute('data-juzpage')) {
      go('#/quran/page/' + el.getAttribute('data-juzpage'));
      return;
    }
    if (el.hasAttribute('data-az-up') || el.hasAttribute('data-az-down')) {
      var up1 = el.hasAttribute('data-az-up');
      moveItem(view.querySelector('.azcat-list'), el.getAttribute(up1 ? 'data-az-up' : 'data-az-down'), up1 ? -1 : 1, 'azcat', 'data-azcat');
      return;
    }
    if (el.hasAttribute('data-z-up') || el.hasAttribute('data-z-down')) {
      var up2 = el.hasAttribute('data-z-up');
      moveItem(view.querySelector('.page'), el.getAttribute(up2 ? 'data-z-up' : 'data-z-down'), up2 ? -1 : 1, 'azkar-' + S.azkarTab, 'data-z');
      return;
    }
    if (el.hasAttribute('data-azcat')) {
      go('#/azkar/' + el.getAttribute('data-azcat'));
      return;
    }
    if (el.hasAttribute('data-azback')) {
      go('#/azkar');
      return;
    }
    if (el.hasAttribute('data-az')) {
      switchAzkarTab(el.getAttribute('data-az'));
      return;
    }
    if (el.hasAttribute('data-zap')) {
      var order = +el.getAttribute('data-zap');
      var list = azkarList();
      var z = list.filter(function (x) { return x.order === order; })[0];
      if (!z) return;
      var prev = azkarState.counts[order] || 0;
      if (prev >= z.count) return;
      var wasAll = list.every(function (x) { return (azkarState.counts[x.order] || 0) >= x.count; });
      azkarState.counts[order] = prev + 1;
      save('noor.azkar', azkarState);
      vibrate(prev + 1 >= z.count ? 45 : 12);
      updateZikr(order);
      if (!wasAll) {
        var counts = azkarState.counts;
        if (list.every(function (x) { return (counts[x.order] || 0) >= x.count; })) {
          toast(t('azkarDone', S.azkarTab === 'morning' ? t('morning') : t('evening')));
        }
      }
      return;
    }
    if (el.hasAttribute('data-zmore')) {
      var dd = document.getElementById('zd-' + el.getAttribute('data-zmore'));
      if (dd) dd.hidden = !dd.hidden;
      return;
    }
    if (el.hasAttribute('data-ph')) {
      sebha.phrase = +el.getAttribute('data-ph');
      var ph = allPhrases()[sebha.phrase];
      if (ph && ph.kind === 'custom' && ph.target) sebha.target = ph.target;
      sebha.count = 0;
      save('noor.sebha', sebha);
      applySebha();
      return;
    }
    if (el.hasAttribute('data-tg')) {
      sebha.target = +el.getAttribute('data-tg');
      sebha.count = 0;
      save('noor.sebha', sebha);
      applySebha();
      return;
    }
    if (el.id === 'resetTodayBtn') {
      sebha.today = 0;
      save('noor.sebha', sebha);
      applySebha();
      toast(t('resetTodayDone'));
      vibrate(25);
      return;
    }
    if (el.id === 'resetTotalBtn') {
      sebha.lifetime = 0;
      save('noor.sebha', sebha);
      applySebha();
      toast(t('resetTotalDone'));
      vibrate(25);
      return;
    }
    if (el.id === 'resetBtn') {
      sebha.count = 0;
      sebha.cycles = 0;
      save('noor.sebha', sebha);
      applySebha();
      toast(t('resetDone'));
      vibrate(25);
      return;
    }
    if (el.id === 'tapArea') { countTap(); return; }
  });


  /* -------------------------------------------------------------- geolocation */
  function dist(a1, o1, a2, o2) {
    var R = 6371, dA = (a2 - a1) * Math.PI / 180, dO = (o2 - o1) * Math.PI / 180;
    var h = Math.sin(dA / 2) * Math.sin(dA / 2) +
      Math.cos(a1 * Math.PI / 180) * Math.cos(a2 * Math.PI / 180) * Math.sin(dO / 2) * Math.sin(dO / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function useMyLocation() {
    if (!navigator.geolocation) { toast(t('locationFailed')); return; }
    toast(t('locating'));
    navigator.geolocation.getCurrentPosition(function (pos) {
      var lat = pos.coords.latitude, lng = pos.coords.longitude;
      var best = null, bd = 1e9;
      for (var i = 0; i < CITIES.length; i++) {
        var d = dist(lat, lng, CITIES[i].lat, CITIES[i].lng);
        if (d < bd) { bd = d; best = CITIES[i]; }
      }
      var tz = best ? best.tz : (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo');
      S.city = {
        ar: best ? best.ar : 'موقعي', en: best ? best.en : 'My location',
        lat: lat, lng: lng, tz: tz
      };
      settings.city = S.city;
      save('noor.settings', settings);
      PT_CACHE = { key: '', times: null };
      closeSheet();
      renderHome();
      pushWidgetConfig();
      toast(S.city[S.lang === 'ar' ? 'ar' : 'en']);
    }, function () {
      toast(t('locationFailed'));
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 900000 });
  }

  /* -------------------------------------------------------------- player bar */
  $('#plToggle').addEventListener('click', function () { togglePlay(); });
  $('#plPrev').addEventListener('click', function () { stepSurah(-1); });
  $('#plNext').addEventListener('click', function () { stepSurah(1); });
  $('#plClose').addEventListener('click', function () {
    if (audioEl) { try { audioEl.pause(); } catch (e) {} }
    A.playing = false;
    A.surah = 0;
    showPlayer(false);
    mediaOff();
    refreshAudioList();
  });

  $('#btnSettings').addEventListener('click', function () {
    openSettingsSheet();
  });
  $('#btnQibla').addEventListener('click', function () {
    openQibla();
  });
  $('#btnTheme').addEventListener('click', function () {
    S.theme = S.theme === 'dark' ? 'light' : 'dark';
    settings.theme = S.theme;
    save('noor.settings', settings);
    applyTheme();
  });
  $('#btnContact').addEventListener('click', openContact);

  var exitUntil = 0, exitTimer;
  function clearExitPrompt() {
    exitUntil = 0;
    clearTimeout(exitTimer);
    var hint = $('#exitHint');
    if (hint) { hint.classList.remove('visible'); hint.textContent = ''; }
  }
  window.__back = function () {
    if (tafsirOpen()) { clearExitPrompt(); closeTafsir(); return true; }
    var w = $('#sheetWrap');
    if (w && w.classList.contains('open')) { clearExitPrompt(); closeSheet(); return true; }
    if (MF.fullscreen) { setMushafFullscreen(false, true); return true; }
    if (S.tab === 'quran' && $('#mfFrame')) { clearExitPrompt(); go('#/quran'); return true; }
    /* v3.12.17: back returns to the page before, not straight to the home screen */
    if (history.length > 1) { clearExitPrompt(); history.back(); return true; }
    if (S.tab !== 'home') { clearExitPrompt(); go('#/home'); return true; }
    if (exitUntil > Date.now()) { clearExitPrompt(); return false; }
    exitUntil = Date.now() + 2500;
    var hint = $('#exitHint');
    hint.textContent = t('exitHint');
    hint.classList.add('visible');
    exitTimer = setTimeout(clearExitPrompt, 2500);
    return true;
  };

  /* v3.12.36 — the white heart beside the name: a long press asks for the
     password, and the right one shows his message. A wrong one only says it is
     wrong. The heart is the only mark on screen; nothing else hints at it. */
  function eggClose() {
    var w = $('#dlgWrap');
    if (!w) return;
    w.classList.remove('open', 'egg');
    w.setAttribute('aria-hidden', 'true');
  }

  function eggAsk() {
    var w = $('#dlgWrap');
    if (!w) return;
    w.classList.add('egg');
    $('#dlgTitle').textContent = 'كلمة السر';
    $('#dlgBody').innerHTML =
      '<span class="egg-in"><input id="eggPass" type="tel" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="—"></span>' +
      '<span class="egg-err" id="eggErr"></span>';
    $('#dlgActs').innerHTML =
      '<button class="dlg-btn gold" data-act="egg-check">دخول</button>' +
      '<button class="dlg-btn ghost" data-act="egg-close">إغلاق</button>';
    w.classList.add('open');
    w.setAttribute('aria-hidden', 'false');
    var inp = $('#eggPass');
    if (inp) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 80);
  }

  function eggShow() {
    var w = $('#dlgWrap');
    if (!w) return;
    w.classList.add('egg');
    $('#dlgTitle').textContent = '';
    $('#dlgBody').innerHTML =
      '<span class="egg-msg">' +
        '<span class="egg-l1">وصل الشخص الـ VIP اللي هو أكيد ميوووش</span>' +
        '<span class="egg-l1">ودي دعوة VIP من وليد للشخص الـ VIP 💚</span>' +
        '<span class="egg-quote">«ربنا ييسرلك امورك و يشرحلك صدرك و يفتحلك أبواب الخير و التوفيق من حيث لا تحتسبي و يصرف عنك كل سوء و مكروه و يرزقك الجنة بغير حساب ولا سابقة عذاب»</span>' +
      '</span>';
    $('#dlgActs').innerHTML = '<button class="dlg-btn gold" data-act="egg-close">اللهم آمين</button>';
    w.classList.add('open');
    w.setAttribute('aria-hidden', 'false');
  }

  (function () {
    var h = $('#sadaqaHeart');
    if (!h) return;
    var t0 = 0;
    function cancel() { if (t0) { clearTimeout(t0); t0 = 0; } }
    h.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      cancel();
      t0 = setTimeout(function () { t0 = 0; eggAsk(); }, 650);
    });
    h.addEventListener('pointerup', cancel);
    h.addEventListener('pointerleave', cancel);
    h.addEventListener('pointercancel', cancel);
    h.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var ip = document.getElementById('eggPass');
      if (ip && document.activeElement === ip) { e.preventDefault(); eggCheck(); }
    });
  })();

  /* v3.12.39 — the heart's password is never written in the source: only a
     salted hash of it is, and the typed digits are hashed the same way and
     compared. He still types the same four digits. */
  var EGG_SALT = 'q7m2';
  var EGG_H = '6a9cb0d0';

  function eggHash(s) {
    var h = 0x811c9dc5, x = EGG_SALT + '|' + s;
    for (var i = 0; i < x.length; i++) {
      h ^= x.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    var out = (h >>> 0).toString(16);
    while (out.length < 8) out = '0' + out;
    return out;
  }

  function eggCheck() {
    var ip = $('#eggPass');
    var v = ip ? String(ip.value).replace(/\s/g, '') : '';
    if (v && eggHash(v) === EGG_H) { eggShow(); return; }
    var er = $('#eggErr');
    if (er) er.textContent = 'كلمة السر غلط';
    if (ip) { ip.value = ''; try { ip.focus(); } catch (e) {} }
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('keydown', function (e) {
    if (!$('#mfFrame') || $('#sheetWrap').classList.contains('open')) return;
    if (MF.fullscreen && e.key === 'Escape') { setMushafFullscreen(false, true); e.preventDefault(); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      goPage(MF.page + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });

  /* ------------------------------------------------------------------- boot */
  /* ?lang=ar|en & ?theme=dark|light override for previews/screenshots */
  try {
    var qp = location.search.replace(/^\?/, '').split('&');
    for (var qi = 0; qi < qp.length; qi++) {
      var kv = qp[qi].split('=');
      if (kv[0] === 'lang' && (kv[1] === 'ar' || kv[1] === 'en')) S.lang = kv[1];
      if (kv[0] === 'theme' && (kv[1] === 'dark' || kv[1] === 'light')) S.theme = kv[1];
    }
  } catch (e) {}

  applyTheme();
  applyLang();
  applyNotif();
  initSeek();
  renderTabs();
  route();

  pushWidgetConfig();
  setTimeout(autoCheckUpdate, 4000);
  setInterval(autoCheckUpdate, 15 * 60 * 1000);
  setInterval(tickCountdown, 1000);
  setInterval(checkSchedule, 20000);
  setTimeout(checkSchedule, 1500);

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { checkSchedule(); tickCountdown(); autoCheckUpdate(); updateBgRow(); }
    else { saveReadingPosition(); clearExitPrompt(); }
  });

  /* v3.12.34: the moment Android answers a permission request, the rows that
     depend on it are redrawn — no waiting for a poll or for the app to come back */
  window.__permChanged = function () {
    try { updateBgRow(); } catch (e) {}
    try {
      if (notifAsked && !notifAllowed()) {
        notifAsked = 0;
        if (S.adhanOn) { S.adhanOn = false; settings.adhanOn = false; }
        if (azkarNotifOn()) setAzkarNotif(false);
        save('noor.settings', settings);
        try {
          if (day.remindOn) { day.remindOn = false; save('noor.day', day); pushDayReminder(true); }
        } catch (e) {}
        applyNotif();
        try { if (NATIVE && NATIVE.toast) NATIVE.toast(t('notifDenied')); } catch (e) {}
        route();
      } else if (notifAllowed()) {
        notifAsked = 0;
      }
    } catch (e) {}
    try { if (bgTimer && bgReady()) { clearInterval(bgTimer); bgTimer = 0; } } catch (e) {}
    try { applyNotif(); } catch (e) {}
    try {
      var sw = document.querySelector('[data-act="wird-remind"]');
      if (sw) {
        sw.classList.toggle('on', !!wird.remindOn);
        sw.setAttribute('aria-checked', wird.remindOn ? 'true' : 'false');
      }
      pushWirdReminder(true);
    } catch (e) {}
  };

  /* v3.12.29: the wird reminder is armed by the page, so every launch hands the
     saved state to the native side once — a new day, a reinstall or a settings
     change can never leave the alarm pointing at the wrong day */
  setTimeout(function () { pushWirdReminder(true); }, 800);
})();
