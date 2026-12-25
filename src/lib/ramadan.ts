import { CalculationMethod, Coordinates, HighLatitudeRule, PrayerTimes, type CalculationParameters } from 'adhan';
import type { Lang } from '@/lib/i18n';

// ── To update for next year, change these three values ──
export const HIJRI_YEAR = 1448;
export const GREGORIAN_YEAR = 2027;
/** 1 Ramadan by astronomical calculation: Monday 8 February 2027. The moon sighting decides the real date. */
export const FIRST_DAY = Date.UTC(2027, 1, 8);

const DAY = 86_400_000;
const EGYPT_UTC_OFFSET = 2 * 3_600_000; // Ramadan falls in winter time
const IMSAK_MINUTES = 10;

export interface City {
  slug: string;
  name: Record<Lang, string>;
  lat: number;
  lng: number;
  /** Set only for a visitor's own location outside Egypt */
  timeZone?: string;
}

const city = (slug: string, ar: string, en: string, lat: number, lng: number): City => ({ slug, name: { ar, en }, lat, lng });

// Egypt's 27 governorates, each calculated at its capital
export const CITIES: City[] = [
  city('cairo', 'القاهرة', 'Cairo', 30.0444, 31.2357),
  city('giza', 'الجيزة', 'Giza', 30.0131, 31.2089),
  city('alexandria', 'الإسكندرية', 'Alexandria', 31.2001, 29.9187),
  city('qalyubia', 'القليوبية', 'Qalyubia', 30.466, 31.1848),
  city('dakahlia', 'الدقهلية', 'Dakahlia', 31.0409, 31.3785),
  city('sharqia', 'الشرقية', 'Sharqia', 30.5877, 31.502),
  city('gharbia', 'الغربية', 'Gharbia', 30.7865, 31.0004),
  city('monufia', 'المنوفية', 'Monufia', 30.5526, 31.009),
  city('beheira', 'البحيرة', 'Beheira', 31.0341, 30.4682),
  city('kafr-el-sheikh', 'كفر الشيخ', 'Kafr El Sheikh', 31.1107, 30.9388),
  city('damietta', 'دمياط', 'Damietta', 31.4165, 31.8133),
  city('port-said', 'بورسعيد', 'Port Said', 31.2653, 32.3019),
  city('ismailia', 'الإسماعيلية', 'Ismailia', 30.6043, 32.2723),
  city('suez', 'السويس', 'Suez', 29.9668, 32.5498),
  city('fayoum', 'الفيوم', 'Fayoum', 29.3084, 30.8428),
  city('beni-suef', 'بني سويف', 'Beni Suef', 29.0661, 31.0994),
  city('minya', 'المنيا', 'Minya', 28.0871, 30.7618),
  city('asyut', 'أسيوط', 'Asyut', 27.1809, 31.1837),
  city('sohag', 'سوهاج', 'Sohag', 26.5591, 31.6957),
  city('qena', 'قنا', 'Qena', 26.1551, 32.716),
  city('luxor', 'الأقصر', 'Luxor', 25.6872, 32.6396),
  city('aswan', 'أسوان', 'Aswan', 24.0889, 32.8998),
  city('red-sea', 'البحر الأحمر', 'Red Sea', 27.2579, 33.8116),
  city('new-valley', 'الوادي الجديد', 'New Valley', 25.439, 30.5586),
  city('matrouh', 'مطروح', 'Matrouh', 31.3543, 27.2373),
  city('north-sinai', 'شمال سيناء', 'North Sinai', 31.1316, 33.7984),
  city('south-sinai', 'جنوب سيناء', 'South Sinai', 28.241, 33.6222),
];

export const COLUMNS = ['imsak', 'fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
export type Column = (typeof COLUMNS)[number];

export interface RamadanDay {
  day: number;
  weekday: string;
  /** Day and month, such as 8/2 */
  date: string;
  times: Record<Column, string>;
  fasting: string;
}

const WEEKDAYS: Record<Lang, string[]> = {
  ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

const pad = (n: number) => String(n).padStart(2, '0');

/** How far a place's clocks are from UTC at one moment, in milliseconds */
const utcOffset = (time: Date, timeZone?: string) => {
  if (!timeZone) return EGYPT_UTC_OFFSET;
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
  }).formatToParts(time);
  const get = (type: string) => Number(parts.find(p => p.type === type)?.value);
  const local = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return local - Math.floor(time.getTime() / 1000) * 1000;
};

// The usual calculation method around each time zone; Muslim World League elsewhere
const methodFor = ({ lat, lng, timeZone }: City): CalculationParameters => {
  if (!timeZone) return CalculationMethod.Egyptian();
  const pick = () => {
    switch (timeZone) {
      case 'Asia/Riyadh':
      case 'Asia/Aden':
      case 'Asia/Bahrain': {
        const method = CalculationMethod.UmmAlQura();
        method.adjustments.isha = 30; // Isha is two hours after Maghrib in Ramadan
        return method;
      }
      case 'Asia/Dubai':
      case 'Asia/Muscat':
        return CalculationMethod.Dubai();
      case 'Asia/Kuwait':
        return CalculationMethod.Kuwait();
      case 'Asia/Qatar':
        return CalculationMethod.Qatar();
      case 'Europe/Istanbul':
        return CalculationMethod.Turkey();
      case 'Asia/Karachi':
      case 'Asia/Kolkata':
      case 'Asia/Calcutta':
      case 'Asia/Dhaka':
        return CalculationMethod.Karachi();
      case 'Asia/Singapore':
      case 'Asia/Kuala_Lumpur':
        return CalculationMethod.Singapore();
      default:
        return timeZone.startsWith('America/') ? CalculationMethod.NorthAmerica() : CalculationMethod.MuslimWorldLeague();
    }
  };
  const method = pick();
  method.highLatitudeRule = HighLatitudeRule.recommended(new Coordinates(lat, lng));
  return method;
};

/** A place at the visitor's exact position. The position stays in their browser. */
export const placeAt = (lat: number, lng: number): City => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const inEgypt = timeZone === 'Africa/Cairo' && lat > 21.9 && lat < 31.8 && lng > 24.6 && lng < 37;
  if (!inEgypt) {
    return { slug: 'my-location', name: { ar: 'موقعك الحالي', en: 'your location' }, lat, lng, timeZone };
  }
  const distance = (c: City) => (c.lat - lat) ** 2 + ((c.lng - lng) * Math.cos((lat * Math.PI) / 180)) ** 2;
  const near = CITIES.reduce((best, c) => (distance(c) < distance(best) ? c : best));
  return { slug: near.slug, name: { ar: `${near.name.ar} (حسب موقعك)`, en: `${near.name.en} (your location)` }, lat, lng };
};

const clock = (time: Date, timeZone?: string) => {
  const local = new Date(time.getTime() + utcOffset(time, timeZone));
  return `${local.getUTCHours() % 12 || 12}:${pad(local.getUTCMinutes())}`;
};

export const timetable = (place: City, lang: Lang): RamadanDay[] => {
  const { lat, lng, timeZone } = place;
  const coordinates = new Coordinates(lat, lng);
  const method = methodFor(place);
  return [...Array(30)].map((_, i) => {
    const date = new Date(FIRST_DAY + i * DAY);
    const p = new PrayerTimes(
      coordinates,
      new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
      method,
    );
    const minutes = Math.round((p.maghrib.getTime() - p.fajr.getTime()) / 60_000);
    return {
      day: i + 1,
      weekday: WEEKDAYS[lang][date.getUTCDay()],
      date: `${date.getUTCDate()}/${date.getUTCMonth() + 1}`,
      times: {
        imsak: clock(new Date(p.fajr.getTime() - IMSAK_MINUTES * 60_000), timeZone),
        fajr: clock(p.fajr, timeZone),
        sunrise: clock(p.sunrise, timeZone),
        dhuhr: clock(p.dhuhr, timeZone),
        asr: clock(p.asr, timeZone),
        maghrib: clock(p.maghrib, timeZone),
        isha: clock(p.isha, timeZone),
      },
      fasting: `${Math.floor(minutes / 60)}:${pad(minutes % 60)}`,
    };
  });
};

/** 1 to 30 during Ramadan, 0 or below before it (0 = tomorrow is day 1), above 30 after it */
export const ramadanDayNow = ({ timeZone }: City) => {
  const today = Math.floor((Date.now() + utcOffset(new Date(), timeZone)) / DAY) * DAY;
  return (today - FIRST_DAY) / DAY + 1;
};

// Cairo is the main page, so it has one address only
export const ramadanPage = (slug: string) => (slug === 'cairo' ? 'ramadan' : (`ramadan/${slug}` as const));
