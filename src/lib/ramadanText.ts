import { DAY, type Ramadan } from '@/lib/hijri';
import type { Lang } from '@/lib/i18n';
import type { Column } from '@/lib/ramadan';

const columns: Record<Lang, Record<Column, string>> = {
  ar: { imsak: 'الإمساك', fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' },
  en: { imsak: 'Imsak', fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
};

export const gregorianYear = ({ first }: Ramadan) => new Date(first).getUTCFullYear();

/** The months the timetable covers, such as "February – March 2027" or "December 2030 – January 2031" */
const months = ({ first, days }: Ramadan, locale: string) => {
  const last = first + (days - 1) * DAY;
  const name = (day: number) => new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(day);
  const year = (day: number) => new Date(day).getUTCFullYear();
  if (name(first) === name(last)) return `${name(first)} ${year(first)}`;
  return `${name(first)}${year(first) === year(last) ? '' : ` ${year(first)}`} – ${name(last)} ${year(last)}`;
};

export const ramadanText = {
  ar: {
    title: 'إمساكية رمضان',
    years: (r: Ramadan) => `${gregorianYear(r)} م – ${r.hijriYear} هـ`,
    intro: (city: string) => `مواعيد السحور والإفطار ومواقيت الصلاة طوال شهر رمضان في ${city}.`,
    country: 'الدولة',
    governorate: 'المحافظة',
    cityLabel: 'المدينة',
    arabCountries: 'الدول العربية',
    otherCountries: 'دول أخرى',
    locate: 'حسب موقعي',
    locating: 'جارٍ تحديد موقعك…',
    located: 'تم حساب المواقيت حسب موقعك',
    locateDenied: 'لم نتمكن من معرفة موقعك. اسمح بالوصول للموقع من إعدادات المتصفح، أو اختر دولتك ومدينتك.',
    byLocation: 'المواقيت محسوبة لموقعك بالضبط. موقعك يبقى على جهازك ولا نحفظه.',
    byCity: (city: string) => `المواقيت محسوبة على توقيت ${city}. للمواقيت الأدق اضغط «حسب موقعي».`,
    imageAbroad: 'مواقيت تقديرية حسب الموقع، راجع الجهة الرسمية في بلدك',
    share: 'مشاركة الإمساكية',
    download: 'تحميل صورة',
    preparing: 'جارٍ التجهيز…',
    failed: 'تعذّر تجهيز الصورة، حاول مرة أخرى',
    downloaded: 'تم تحميل الإمساكية',
    shareText: (city: string, r: Ramadan) => `إمساكية رمضان ${gregorianYear(r)} – ${r.hijriYear} هـ في ${city}، من تطبيق سُكُون 🌙`,
    before: (n: number) => (n === 1 ? 'رمضان غدًا إن شاء الله' : n === 2 ? 'باقٍ يومان على رمضان' : `باقٍ ${n} ${n % 100 < 3 ? 'يوم' : n % 100 <= 10 ? 'أيام' : 'يومًا'} على رمضان`),
    today: (n: number) => `اليوم ${n} رمضان`,
    suhoor: 'أذان الفجر',
    iftar: 'الإفطار',
    first: 'أول أيام رمضان',
    fasting: 'ساعات الصيام',
    ramadan: 'رمضان',
    columns: columns.ar,
    appTitle: 'رمضان أسهل مع تطبيق سُكُون',
    appText: 'أذان وتنبيهات حسب موقعك بالضبط، وخطة ختمة القرآن، وأذكار، ورحلة رمضان اليومية.',
    appButton: 'حمّل من Google Play',
    imageMonths: (r: Ramadan) => months(r, 'ar-EG-u-ca-gregory-nu-latn'),
    imageNote: 'بداية الشهر ونهايته حسب رؤية الهلال • الإمساك قبل الفجر بـ10 دقائق للاحتياط',
    imageMethod: 'محسوبة بطريقة الهيئة المصرية العامة للمساحة',
    imageApp: 'تطبيق سُكُون',
  },
  en: {
    title: 'Ramadan Timetable',
    years: (r: Ramadan) => `${gregorianYear(r)} – ${r.hijriYear} AH`,
    intro: (city: string) => `Suhoor, iftar and prayer times for the whole month of Ramadan in ${city}.`,
    country: 'Country',
    governorate: 'Governorate',
    cityLabel: 'City',
    arabCountries: 'Arab countries',
    otherCountries: 'Other countries',
    locate: 'Use my location',
    locating: 'Finding your location…',
    located: 'Times now match your location',
    locateDenied: 'We could not get your location. Allow location access in your browser settings, or choose your country and city.',
    byLocation: 'Times are calculated for your exact location. It stays on your device and we do not store it.',
    byCity: (city: string) => `Times are calculated for ${city}. For the most accurate times, press “Use my location”.`,
    imageAbroad: 'Estimated times by location. Check with your local authority',
    share: 'Share timetable',
    download: 'Download image',
    preparing: 'Preparing…',
    failed: 'The image could not be prepared. Please try again.',
    downloaded: 'Timetable downloaded',
    shareText: (city: string, r: Ramadan) => `Ramadan ${gregorianYear(r)} (${r.hijriYear} AH) timetable for ${city}, from the Sukun app 🌙`,
    before: (n: number) => (n === 1 ? 'Ramadan starts tomorrow, in shaa Allah' : `${n} days until Ramadan`),
    today: (n: number) => `Today is Ramadan ${n}`,
    suhoor: 'Fajr',
    iftar: 'Iftar',
    first: 'First day of Ramadan',
    fasting: 'Fasting hours',
    ramadan: 'Day',
    columns: columns.en,
    appTitle: 'An easier Ramadan with Sukun',
    appText: 'Athan and reminders for your exact location, a Quran Khatma plan, Azkar and a daily Ramadan journey.',
    appButton: 'Get it on Google Play',
    imageMonths: (r: Ramadan) => months(r, 'en-GB'),
    imageNote: 'Start and end depend on the moon sighting • Imsak is 10 minutes before Fajr as a precaution',
    imageMethod: 'Calculated with the Egyptian General Authority of Survey method',
    imageApp: 'Sukun App',
  },
};
