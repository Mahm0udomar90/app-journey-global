import { useEffect, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { FIRST_DAY, HIJRI_YEAR } from '@/lib/ramadan';

/** What the site shows now. It repeats every year by itself, from the Hijri calendar in the visitor's browser. */
export type Season =
  | { kind: 'countdown'; hijriYear: number; start: number }
  | { kind: 'ramadan'; hijriYear: number; day: number }
  | { kind: 'eid'; hijriYear: number };

const COUNTDOWN_MONTHS = 2;
const EID_DAYS = 3;

// The dates are calculated (Umm al-Qura calendar). When a moon sighting moves one by a day, write the real date here:
// [Hijri year]: Date.UTC(year, month - 1, day)
const RAMADAN_SIGHTED: Record<number, number> = { [HIJRI_YEAR]: FIRST_DAY };
const EID_SIGHTED: Record<number, number> = {};

const DAY = 86_400_000;

let formatter: Intl.DateTimeFormat | undefined;
const hijri = (day: number) => {
  formatter ??= new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
    day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
  // A browser without this calendar would answer with ordinary months
  if (!formatter.resolvedOptions().calendar.startsWith('islamic')) return null;
  const parts = formatter.formatToParts(day);
  const get = (type: string) => Number(parts.find(p => p.type === type)?.value);
  return { day: get('day'), month: get('month'), year: get('year') };
};

/** Days are written as midnight UTC of the visitor's own calendar date */
export const seasonOn = (now: Date): Season | null => {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const starts = new Map<number, number>();
  const eids = new Map<number, number>();
  for (let day = today - 40 * DAY; day <= today + 70 * DAY; day += DAY) {
    const date = hijri(day);
    if (!date) return null;
    if (date.day !== 1) continue;
    if (date.month === 9) starts.set(date.year, RAMADAN_SIGHTED[date.year] ?? day);
    if (date.month === 10) eids.set(date.year, EID_SIGHTED[date.year] ?? day);
  }
  for (const [hijriYear, start] of starts) {
    const eid = eids.get(hijriYear) ?? start + 30 * DAY;
    if (today >= eid + EID_DAYS * DAY) continue;
    if (today >= eid) return { kind: 'eid', hijriYear };
    if (today >= start) return { kind: 'ramadan', hijriYear, day: (today - start) / DAY + 1 };
    const opens = new Date(start);
    opens.setUTCMonth(opens.getUTCMonth() - COUNTDOWN_MONTHS);
    return today >= opens.getTime() ? { kind: 'countdown', hijriYear, start } : null;
  }
  return null;
};

/** The current season; null while the page is built and until the browser takes over */
export const useSeason = () => {
  const [season, setSeason] = useState<Season | null>(null);
  useEffect(() => {
    let shown = '';
    const update = () => {
      const now = new Date();
      const next = seasonOn(now);
      // The date is part of it, so the days left are written again after midnight
      const key = JSON.stringify([next, now.toDateString()]);
      if (key !== shown) setSeason(next);
      shown = key;
    };
    let timer = 0;
    // Also changes over at midnight on a page that stays open
    const midnight = () => {
      const now = new Date();
      const wait = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime();
      timer = window.setTimeout(refresh, wait + 50);
    };
    const refresh = () => {
      window.clearTimeout(timer);
      update();
      midnight();
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return season;
};

/** Time left on the last day before Ramadan, until it starts on the visitor's clock */
export const timeLeft = (start: number, now: Date) => {
  const first = new Date(start);
  const target = new Date(first.getUTCFullYear(), first.getUTCMonth(), first.getUTCDate());
  const seconds = Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 1000));
  return {
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
  };
};

export const daysUntil = (start: number, now: Date) =>
  Math.round((start - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / DAY);

const dateText = (start: number, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-ca-gregory-nu-latn' : 'en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(start);

export const seasonText = {
  ar: {
    countdown: 'العد التنازلي لشهر رمضان',
    dua: 'اللهم بلّغنا رمضان',
    days: (n: number) => (n === 2 ? 'يومان' : n <= 10 ? 'أيام' : 'يومًا'),
    units: { hours: 'ساعة', minutes: 'دقيقة', seconds: 'ثانية' },
    date: (start: number, year: number) => `أول رمضان ${year} هـ: ${dateText(start, 'ar')} فلكيًا، والموعد النهائي حسب رؤية الهلال.`,
    timetable: 'إمساكية رمضان',
    ramadan: 'رمضان كريم',
    ramadanDay: (day: number, year: number) => `اليوم ${day} من رمضان ${year} هـ`,
    ramadanText: 'كل عام وأنتم بخير، تقبّل الله منا ومنكم الصيام والقيام وصالح الأعمال.',
    eid: 'عيد فطر مبارك',
    takbeer: 'الله أكبر الله أكبر الله أكبر، لا إله إلا الله، الله أكبر الله أكبر ولله الحمد',
    eidText: 'تقبّل الله منا ومنكم، وكل عام وأنتم وأحبابكم بخير وسعادة.',
    pill: {
      countdown: (n: number) =>
        n === 1 ? 'رمضان غدًا إن شاء الله' : n === 2 ? 'باقٍ يومان على رمضان' : `باقٍ ${n} ${n <= 10 ? 'أيام' : 'يومًا'} على رمضان`,
      ramadan: 'رمضان كريم',
      eid: 'عيد فطر مبارك',
    },
  },
  en: {
    countdown: 'Countdown to Ramadan',
    dua: 'O Allah, let us reach Ramadan',
    days: () => 'days',
    units: { hours: 'hours', minutes: 'minutes', seconds: 'seconds' },
    date: (start: number, year: number) => `1 Ramadan ${year} AH: ${dateText(start, 'en')} by calculation. The moon sighting decides the final date.`,
    timetable: 'Ramadan timetable',
    ramadan: 'Ramadan Kareem',
    ramadanDay: (day: number, year: number) => `Day ${day} of Ramadan ${year} AH`,
    ramadanText: 'May Allah accept your fasting, prayers and good deeds.',
    eid: 'Eid Mubarak',
    takbeer: 'Allahu Akbar, Allahu Akbar, wa lillahil hamd',
    eidText: 'May Allah accept from us and from you. Wishing you and your loved ones a blessed Eid al-Fitr.',
    pill: {
      countdown: (n: number) => (n === 1 ? 'Ramadan is tomorrow, in sha Allah' : `${n} days to Ramadan`),
      ramadan: 'Ramadan Kareem',
      eid: 'Eid Mubarak',
    },
  },
};
