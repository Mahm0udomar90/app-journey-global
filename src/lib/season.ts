import { useState } from 'react';
import { DAY, dayOf, ramadanOn, useDayChange } from '@/lib/hijri';
import type { Lang } from '@/lib/i18n';

/** What the site shows now. It repeats every year by itself, from the Hijri calendar in the visitor's browser. */
export type Season =
  | { kind: 'countdown'; hijriYear: number; start: number }
  | { kind: 'ramadan'; hijriYear: number; day: number }
  | { kind: 'eid'; hijriYear: number };

const COUNTDOWN_MONTHS = 2;

export const seasonOn = (now: Date): Season | null => {
  const today = dayOf(now);
  const { hijriYear, first, eid } = ramadanOn(today);
  if (today >= eid) return { kind: 'eid', hijriYear };
  if (today >= first) return { kind: 'ramadan', hijriYear, day: (today - first) / DAY + 1 };
  const opens = new Date(first);
  opens.setUTCMonth(opens.getUTCMonth() - COUNTDOWN_MONTHS);
  return today >= opens.getTime() ? { kind: 'countdown', hijriYear, start: first } : null;
};

/** The current season; null while the page is built and until the browser takes over */
export const useSeason = () => {
  const [shown, setShown] = useState<{ key: string; season: Season | null }>({ key: '', season: null });
  useDayChange(() => {
    const now = new Date();
    const season = seasonOn(now);
    // The date is part of it, so the days left are written again after midnight
    const key = JSON.stringify([season, now.toDateString()]);
    setShown(old => (old.key === key ? old : { key, season }));
  });
  return shown.season;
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
  Math.round((start - dayOf(now)) / DAY);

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
