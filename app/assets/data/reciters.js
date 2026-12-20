/* Athar — recitations (per-surah mp3; streamed, or downloaded once and kept
   on the phone). mb is the measured size of the full mushaf for that reciter. */
var RECITERS = [
  {
    id: 'husary', mb: 2356,
    ar: 'محمود خليل الحصري', en: 'Mahmoud Khalil Al-Husary',
    sub_ar: 'المصحف المرتل', sub_en: 'Murattal mushaf',
    server: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/'
  },
  {
    id: 'minshawi', mb: 1593,
    ar: 'محمد صديق المنشاوي', en: 'Muhammad Siddiq Al-Minshawi',
    sub_ar: 'المصحف المرتل', sub_en: 'Murattal mushaf',
    server: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/'
  },
  {
    id: 'basit', mb: 428,
    ar: 'عبد الباسط عبد الصمد', en: 'Abdul Basit Abdul Samad',
    sub_ar: 'المصحف المرتل', sub_en: 'Murattal mushaf',
    server: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/'
  },
  {
    id: 'qatami', mb: 1742,
    ar: 'ناصر القطامي', en: 'Nasser Al-Qatami',
    sub_ar: 'مصحف رمضان ١٤٣٨هـ', sub_en: 'Ramadan 1438 AH mushaf',
    server: 'https://www.mazameer.com/Sounds/Al-Jazeerah/Naser_Al-Qtami/Musshaf_1438-2017/'
  },
  {
    id: 'dosari', mb: 1373,
    ar: 'ياسر الدوسري', en: 'Yasser Al-Dosari',
    sub_ar: 'المصحف المرتل', sub_en: 'Murattal mushaf',
    server: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/'
  },
  {
    id: 'muaiqly', mb: 676,
    ar: 'ماهر المعيقلي', en: 'Maher Al-Muaiqly',
    sub_ar: 'المصحف المرتل', sub_en: 'Murattal mushaf',
    server: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/'
  },
  {
    id: 'alafasy', mb: 1638,
    ar: 'مشاري راشد العفاسي', en: 'Mishary Rashid Alafasy',
    sub_ar: 'المصحف المرتل', sub_en: 'Murattal mushaf',
    server: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/'
  },
  {
    id: 'ajami', mb: 1761,
    ar: 'أحمد بن علي العجمي', en: 'Ahmad bin Ali Al-Ajami',
    sub_ar: 'المصحف المرتل', sub_en: 'Murattal mushaf',
    server: 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/'
  }
];
function reciterUrl(reciter, surah) {
  var n = ('00' + surah).slice(-3);
  return reciter.server + n + '.mp3';
}
