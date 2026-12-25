import { afterEach, describe, expect, it } from 'vitest';
import { DAY, parseSighting, ramadanOn, setSighting } from '@/lib/hijri';
import { CITIES, timetable } from '@/lib/ramadan';
import { ramadanText } from '@/lib/ramadanText';
import { seasonOn } from '@/lib/season';

const day = (date: string) => Date.parse(date);
const iso = (date: number) => new Date(date).toISOString().slice(0, 10);
const doc = (startDate: string, days: number, hijriYear = 1448) => ({
  fields: { startDate: { stringValue: startDate }, days: { integerValue: String(days) }, hijriYear: { integerValue: String(hijriYear) } },
});

afterEach(() => setSighting(null));

describe('the year moves by itself', () => {
  // The same starts as HijrahDate gives in the Android app
  it.each([
    ['2026-12-25', 1448, '2027-02-08'], ['2027-03-11', 1448, '2027-02-08'], ['2027-03-12', 1449, '2028-01-28'],
    ['2028-06-01', 1450, '2029-01-16'], ['2030-06-01', 1452, '2030-12-26'], ['2031-06-01', 1453, '2031-12-16'], ['2034-06-01', 1456, '2034-11-12'],
  ])('%s shows Ramadan %i', (today, year, first) => {
    const r = ramadanOn(day(today));
    expect([r.hijriYear, iso(r.first)]).toEqual([year, first]);
  });

  it('never skips a year or shows a finished Ramadan until 2060', () => {
    let year = 1448;
    for (let today = day('2026-12-25'); today < day('2060-01-01'); today += DAY) {
      const r = ramadanOn(today);
      expect(r.hijriYear === year || r.hijriYear === year + 1).toBe(true);
      expect(today).toBeLessThan(r.eid + 3 * DAY);
      expect([29, 30]).toContain((r.eid - r.first) / DAY);
      year = r.hijriYear;
    }
    expect(year).toBe(1482);
  });

  it('names two calendar years when Ramadan crosses them', () => {
    expect(ramadanText.en.imageMonths(ramadanOn(day('2030-12-01')))).toBe('December 2030 – January 2031');
    expect(ramadanText.ar.years(ramadanOn(day('2028-01-01')))).toBe('2028 م – 1449 هـ');
  });

  it('follows summer time when Ramadan reaches October', () => {
    const rows = timetable(CITIES[0], 'en', ramadanOn(day('2036-10-01'))); // 21 October to 19 November 2036
    expect([rows[0].times.dhuhr, rows[29].times.dhuhr]).toEqual(['12:41', '11:42']);
  });
});

describe('the date from the admin panel', () => {
  it('moves Ramadan and Eid', () => {
    setSighting(parseSighting(doc('2027-02-09', 29)));
    expect(seasonOn(new Date(2027, 1, 8, 12))?.kind).toBe('countdown');
    expect(seasonOn(new Date(2027, 1, 9, 12))).toEqual({ kind: 'ramadan', hijriYear: 1448, day: 1 });
    expect(seasonOn(new Date(2027, 2, 9, 12))?.kind).toBe('ramadan');
    expect(seasonOn(new Date(2027, 2, 10, 12))?.kind).toBe('eid');
  });

  it('is ignored for other years, and when it is wrong', () => {
    setSighting(parseSighting(doc('2027-02-09', 29)));
    expect(iso(ramadanOn(day('2027-06-01')).first)).toBe('2028-01-28');
    expect(parseSighting({})).toBeNull();
    expect(parseSighting(doc('2027-05-01', 30))).toBeNull();
    expect(parseSighting(doc('2027-02-08', 31))).toBeNull();
  });
});
