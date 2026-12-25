import { useEffect, useState } from 'react';

/** Days are written as midnight UTC of a calendar date */
export const DAY = 86_400_000;

/** The Eid greeting stays this long; after it the site turns to next year's Ramadan */
export const EID_DAYS = 3;

export interface Ramadan {
  hijriYear: number;
  /** 1 Ramadan */
  first: number;
  /** 1 Shawwal */
  eid: number;
  /** Rows in the timetable. Thirty until the admin panel says otherwise, as in the app */
  days: number;
}

interface HijriDate {
  day: number;
  month: number;
  year: number;
}

const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
  day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC',
});
const supported = formatter.resolvedOptions().calendar === 'islamic-umalqura';

/** The arithmetic calendar, for a browser without Umm al-Qura: at most a day or two away from it */
const arithmeticStart = (year: number, month: number) =>
  (Math.floor((11 * year + 3) / 30) + 354 * year + 30 * month - Math.floor((month - 1) / 2) + 1 + 1_948_440 - 385 - 2_440_588) * DAY;

const hijriOf = (day: number): HijriDate => {
  if (!supported) {
    let year = Math.floor(day / DAY / 354.367) + 1389;
    while (arithmeticStart(year + 1, 1) <= day) year++;
    while (arithmeticStart(year, 1) > day) year--;
    let month = 12;
    while (arithmeticStart(year, month) > day) month--;
    return { year, month, day: (day - arithmeticStart(year, month)) / DAY + 1 };
  }
  const parts = formatter.formatToParts(day);
  const get = (type: string) => Number(parts.find(p => p.type === type)?.value);
  return { day: get('day'), month: get('month'), year: get('year') };
};

/** The first day of a Hijri month, found by stepping from a nearby day */
const monthStart = (year: number, month: number, near: number) => {
  let day = near;
  for (let i = 0; i < 40; i++) {
    const h = hijriOf(day);
    const months = (year - h.year) * 12 + month - h.month;
    if (months === 0) return day - (h.day - 1) * DAY;
    day += (Math.trunc(months * 29.53) + 15 - h.day) * DAY;
  }
  throw new Error(`Hijri month not found: ${month}/${year}`);
};

// ── The date set in the admin panel (app_config/imsakiya), the same one the apps use ──

interface Sighting {
  hijriYear: number;
  first: number;
  days: number;
}

let sighting: Sighting | null = null;
let request: Promise<void> | undefined;

const SIGHTING_URL = 'https://firestore.googleapis.com/v1/projects/sukun-172d0/databases/(default)/documents/app_config/imsakiya';

interface ConfigDocument {
  fields?: Record<string, { stringValue?: string; integerValue?: string; doubleValue?: number }>;
}

/** Null when the document is missing something, or is too far from the calendar to be a moon sighting */
export const parseSighting = ({ fields = {} }: ConfigDocument): Sighting | null => {
  const number = (key: string) => Number(fields[key]?.integerValue ?? fields[key]?.doubleValue);
  const hijriYear = number('hijriYear');
  const days = number('days');
  const date = fields.startDate?.stringValue ?? '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !(hijriYear >= 1400 && hijriYear <= 1590) || (days !== 29 && days !== 30)) return null;
  const first = Date.parse(date);
  if (!(Math.abs(first - monthStart(hijriYear, 9, first)) <= 3 * DAY)) return null;
  return { hijriYear, first, days };
};

export const setSighting = (value: Sighting | null) => {
  sighting = value;
};

/** Reads the admin panel's date once per visit. The calculated dates stay if it can't be reached. */
const loadSighting = () =>
  (request ??= fetch(SIGHTING_URL)
    .then(response => (response.ok ? response.json() : {}))
    .then((doc: ConfigDocument) => setSighting(parseSighting(doc)))
    .catch(() => undefined));

const ramadanOf = (hijriYear: number, near: number): Ramadan => {
  if (sighting?.hijriYear === hijriYear) {
    return { hijriYear, first: sighting.first, eid: sighting.first + sighting.days * DAY, days: sighting.days };
  }
  const first = monthStart(hijriYear, 9, near);
  return { hijriYear, first, eid: monthStart(hijriYear, 10, first), days: 30 };
};

/** The Ramadan being fasted, or the next one once its Eid is over. It moves to the next year by itself. */
export const ramadanOn = (today: number): Ramadan => {
  const { year } = hijriOf(today);
  const current = ramadanOf(year, today);
  return today < current.eid + EID_DAYS * DAY ? current : ramadanOf(year + 1, today);
};

/** The visitor's own calendar date */
export const dayOf = (now: Date) => Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

/** The day the pages were written */
export const BUILD_DAY = __BUILD_DAY__;

/** Runs when the page opens, when the admin panel's date arrives, at midnight, and when the visitor comes back to the tab */
export const useDayChange = (update: () => void) => {
  useEffect(() => {
    let timer = 0;
    let open = true;
    const refresh = () => {
      if (!open) return;
      window.clearTimeout(timer);
      update();
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
      timer = window.setTimeout(refresh, midnight - now.getTime() + 50);
    };
    refresh();
    loadSighting().then(refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      open = false;
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the updaters only set state from the clock
  }, []);
};

/** Starts from the build day, as the written page does, then follows the visitor's clock */
export const useRamadan = () => {
  const [ramadan, setRamadan] = useState(() => ramadanOn(BUILD_DAY));
  useDayChange(() => {
    const next = ramadanOn(dayOf(new Date()));
    setRamadan(shown => (JSON.stringify(shown) === JSON.stringify(next) ? shown : next));
  });
  return ramadan;
};
