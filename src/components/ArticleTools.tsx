import { useState } from 'react';

const field =
  'mt-1.5 h-12 w-full rounded-xl border border-primary/40 bg-background px-3 text-center font-sans text-lg text-foreground [color-scheme:dark] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

const Results = ({ items }: { items: { label: string; value: string; main?: boolean }[] }) => (
  <dl aria-live="polite" className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
    {items.map(({ label, value, main }) => (
      <div key={label} className={`rounded-xl px-3 py-4 text-center ${main ? 'bg-primary text-primary-foreground' : 'bg-foreground/[0.06]'}`}>
        <dt className={main ? 'text-base' : 'text-base text-foreground/75'}>{label}</dt>
        <dd className={`mt-1 text-2xl font-bold ${main ? '' : 'text-primary'}`}>{value}</dd>
      </div>
    ))}
  </dl>
);

const minutesOf = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const clock = (total: number) => {
  const minutes = Math.round(total) % 1440;
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour < 12 ? 'ص' : 'م'}`;
};

const duration = (minutes: number) => {
  const rounded = Math.round(minutes);
  return `${Math.floor(rounded / 60)} س ${rounded % 60 ? `${rounded % 60} د` : ''}`.trim();
};

/** The night from Maghrib to Fajr */
const night = (maghrib: string, fajr: string) => {
  const start = minutesOf(maghrib);
  const length = (minutesOf(fajr) - start + 1440) % 1440;
  return { length, middle: start + length / 2, lastThird: start + (length * 2) / 3 };
};

export const NightTool = () => {
  const [maghrib, setMaghrib] = useState('17:00');
  const [fajr, setFajr] = useState('05:00');
  const ready = Boolean(maghrib && fajr && maghrib !== fajr);
  const { length, middle, lastThird } = night(maghrib || '17:00', fajr || '05:00');
  return (
    <div className="my-6 rounded-2xl border border-primary/30 bg-card p-5">
      <div className="grid grid-cols-2 gap-3">
        <label>أذان المغرب<input type="time" value={maghrib} onChange={e => setMaghrib(e.target.value)} className={field} /></label>
        <label>أذان الفجر<input type="time" value={fajr} onChange={e => setFajr(e.target.value)} className={field} /></label>
      </div>
      <Results
        items={[
          { label: 'يبدأ الثلث الأخير', value: ready ? clock(lastThird) : '–', main: true },
          { label: 'نصف الليل', value: ready ? clock(middle) : '–' },
          { label: 'مدة الثلث', value: ready ? duration(length / 3) : '–' },
        ]}
      />
    </div>
  );
};

const PAGES = 604;
const clamp = (text: string, max: number) => Math.min(max, Math.max(1, Math.floor(Number(text)) || 1));
const pagesText = (n: number) => (n === 1 ? 'صفحة' : n === 2 ? 'صفحتان' : `${n} ${n <= 10 ? 'صفحات' : 'صفحة'}`);

/** Pages a day, always enough to finish in time */
const pagesPerDay = (pages: number, days: number) => Math.ceil(pages / days);

export const KhatmaTool = () => {
  const [days, setDays] = useState('30');
  const [pages, setPages] = useState(String(PAGES));
  const [times, setTimes] = useState(1);
  const left = clamp(pages, PAGES) + PAGES * (times - 1);
  const daily = pagesPerDay(left, clamp(days, 365));
  const finish = Math.ceil(left / daily);
  const [low, high] = [Math.floor(daily / 5), Math.ceil(daily / 5)];
  return (
    <div className="my-6 rounded-2xl border border-primary/30 bg-card p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label>عدد الأيام<input type="number" inputMode="numeric" min={1} max={365} value={days} onChange={e => setDays(e.target.value)} className={field} /></label>
        <label>الصفحات الباقية<input type="number" inputMode="numeric" min={1} max={PAGES} value={pages} onChange={e => setPages(e.target.value)} className={field} /></label>
        <label>
          عدد الختمات
          <select value={times} onChange={e => setTimes(Number(e.target.value))} className={field}>
            {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <Results
        items={[
          { label: 'كل يوم', value: pagesText(daily), main: true },
          { label: 'بعد كل صلاة', value: low && low !== high ? `${low} أو ${pagesText(high)}` : pagesText(high) },
          { label: 'تنتهي في اليوم', value: String(finish) },
        ]}
      />
      <p className="mt-3 text-base text-foreground/75">الأرقام مقرّبة إلى أعلى، حتى تنتهي في موعدك أو قبله.</p>
    </div>
  );
};
