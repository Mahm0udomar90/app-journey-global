import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes, type CalculationParameters } from 'adhan';
import { countryName, deviceCountry, deviceTimeZone } from '@/lib/countries';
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
  /** The city alone, for lists under its country's name */
  shortName?: Record<Lang, string>;
  /** Both are set only outside Egypt */
  timeZone?: string;
  country?: string;
  /** The visitor's own position, not a city's */
  exact?: boolean;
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

const custom = (fajr: number, isha: number, adjustments: Partial<Record<'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha', number>>) => {
  const method = CalculationMethod.Other();
  method.fajrAngle = fajr;
  method.ishaAngle = isha;
  Object.assign(method.adjustments, adjustments);
  return method;
};

const inList = (list: string, country: string) => list.split(' ').includes(country);

// The same method for each country as in the app (LocationMethodDetector.kt)
const methodOf = (country: string): CalculationParameters => {
  switch (country) {
    case 'SA':
    case 'YE':
    case 'IQ': {
      const method = CalculationMethod.UmmAlQura();
      method.adjustments.isha = 30; // Isha is two hours after Maghrib in Ramadan
      return method;
    }
    case 'AE':
      return CalculationMethod.Dubai();
    case 'KW':
    case 'BH':
    case 'OM':
      return CalculationMethod.Kuwait();
    case 'QA':
      return CalculationMethod.Qatar();
    case 'MA':
      return custom(19, 17, { dhuhr: 5, maghrib: 4 });
    case 'ID':
      return custom(20, 18, { fajr: 2, sunrise: -2, dhuhr: 2, asr: 2, maghrib: 2, isha: 2 });
  }
  if (inList('EG LY TN SD SS MR SO DJ ER ET SY LB JO PS NG GH SN ML BF NE TD CM GN SL LR GM GW CI TG BJ MZ TZ KE UG RW BI MG KM', country)) {
    return CalculationMethod.Egyptian();
  }
  if (inList('TR AZ TM', country)) return CalculationMethod.Turkey();
  if (inList('IR PK AF IN BD LK NP MV BT MM', country)) return CalculationMethod.Karachi();
  if (inList('MY SG BN', country)) return CalculationMethod.Singapore();
  if (inList('GB IE BA AL MK ME XK', country)) return CalculationMethod.MoonsightingCommittee();
  if (inList('US CA MX', country)) return CalculationMethod.NorthAmerica();
  return CalculationMethod.MuslimWorldLeague();
};

const methodFor = ({ lat, lng, country = 'EG' }: City): CalculationParameters => {
  const method = methodOf(country);
  if (country === 'EG') return method;
  if (inList('PK IN BD AF', country)) method.madhab = Madhab.Hanafi;
  method.highLatitudeRule = HighLatitudeRule.recommended(new Coordinates(lat, lng));
  return method;
};

/** A place at the visitor's exact position. The position stays in their browser. */
export const placeAt = (lat: number, lng: number): City => {
  const timeZone = deviceTimeZone();
  const inEgypt = timeZone === 'Africa/Cairo' && lat > 21.9 && lat < 31.8 && lng > 24.6 && lng < 37;
  if (!inEgypt) {
    const country = deviceCountry();
    const where = (l: Lang) => (country && country !== 'EG' ? ` (${countryName(country, l)})` : '');
    return {
      slug: 'my-location',
      name: { ar: `موقعك الحالي${where('ar')}`, en: `your location${where('en')}` },
      lat,
      lng,
      timeZone,
      country: country === 'EG' ? undefined : country ?? 'other',
      exact: true,
    };
  }
  const distance = (c: City) => (c.lat - lat) ** 2 + ((c.lng - lng) * Math.cos((lat * Math.PI) / 180)) ** 2;
  const near = CITIES.reduce((best, c) => (distance(c) < distance(best) ? c : best));
  return { slug: near.slug, name: { ar: `${near.name.ar} (حسب موقعك)`, en: `${near.name.en} (your location)` }, lat, lng, exact: true };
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
