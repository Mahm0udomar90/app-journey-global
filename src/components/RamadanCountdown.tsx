import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Lang } from '@/lib/i18n';
import { daysUntil, seasonText, timeLeft } from '@/lib/season';
import { pagePath } from '@/lib/seo';

const MONTH = 29.53;

/** The lit part of the moon `before` nights before the first night of Ramadan, in a circle of radius 10 */
const moonPath = (before: number) => {
  // 0 is the new moon, 0.5 the full moon. The first night of a month already shows a thin crescent
  const phase = ((((1.6 - before) % MONTH) + MONTH) % MONTH) / MONTH;
  const waxing = phase < 0.5;
  const edge = Math.cos(phase * 2 * Math.PI) * 10;
  const bulge = Math.abs(edge).toFixed(2);
  // Waxing moons are lit on the right, waning moons on the left
  const outer = waxing ? 1 : 0;
  const inner = edge > 0 === waxing ? 0 : 1;
  return `M0-10A10 10 0 0 ${outer} 0 10A${bulge} 10 0 0 ${inner} 0-10Z`;
};

/** The crescent of the first night, wide enough to hold the number */
const Hilal = () => {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 340 340" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}g`} x1=".1" y1="1" x2="1" y2=".1">
          <stop offset="0" stopColor="#B98524" />
          <stop offset=".45" stopColor="#FFF1BF" />
          <stop offset="1" stopColor="#C8932C" />
        </linearGradient>
        <radialGradient id={`${id}d`} cx=".62" cy=".68" r=".7">
          <stop offset="0" stopColor="#17403F" />
          <stop offset="1" stopColor="#0A2329" />
        </radialGradient>
        <radialGradient id={`${id}h`}>
          <stop offset=".55" stopColor="#F2C462" stopOpacity=".26" />
          <stop offset="1" stopColor="#F2C462" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="184" cy="188" r="196" fill={`url(#${id}h)`} />
      <circle cx="170" cy="170" r="150" fill={`url(#${id}d)`} />
      <path d="M276 64A150 150 0 1 1 64 276A151.5 151.5 0 0 0 276 64Z" fill={`url(#${id}g)`} />
    </svg>
  );
};

/** One moon for every night left, ending with the crescent of Ramadan */
const Nights = ({ days }: { days: number }) => (
  <div aria-hidden="true" className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2.5 sm:flex-nowrap sm:justify-between sm:gap-x-1">
    {[...Array(days + 1)].map((_, i) => {
      const before = days - i;
      const isRamadan = before === 0;
      return (
        <svg key={before} viewBox="-11 -11 22 22" className={isRamadan ? 'h-7 w-7 shrink-0' : 'h-3.5 w-3.5 sm:min-w-0 sm:shrink'}>
          <circle r="10" fill={isRamadan ? '#17403F' : '#12313A'} />
          <path d={isRamadan ? 'M7.1-7.1A10 10 0 1 1-7.1 7.1A10.6 10.6 0 0 0 7.1-7.1Z' : moonPath(before)} fill={isRamadan ? '#FFD978' : '#C9D3CC'} />
        </svg>
      );
    })}
  </div>
);

/** Whole days until one day is left, then hours, minutes and seconds */
const RamadanCountdown = ({ lang, start, hijriYear }: { lang: Lang; start: number; hijriYear: number }) => {
  const tr = seasonText[lang];
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const days = Math.max(0, daysUntil(start, now));
  const left = timeLeft(start, now);

  return (
    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-primary/25 bg-[radial-gradient(90%_70%_at_50%_112%,rgba(214,140,58,0.30),transparent_70%),linear-gradient(#071A20,#0B2A2E_70%,#12322F)]">
      <div className="grid items-center gap-10 px-6 pb-10 pt-12 sm:px-12 md:grid-cols-[1fr_auto] md:gap-14 md:pb-12 md:pt-14">
        <div className="text-center md:text-start">
          <h2 className="text-balance text-4xl font-bold leading-[1.5] text-[#FFF3D0] sm:text-5xl sm:leading-[1.45] lg:text-6xl lg:leading-[1.4]">{tr.dua}</h2>
          <p className="mx-auto mt-4 max-w-md text-lg leading-loose text-[#C4D3CE] md:mx-0">{tr.date(start, hijriYear)}</p>
          <Link
            to={pagePath('ramadan', lang)}
            className="mt-7 inline-flex min-h-12 items-center rounded-full bg-primary px-8 py-3 text-lg font-bold text-primary-foreground transition-colors hover:bg-[#F3CC6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A2E]"
          >
            {tr.timetable}
          </Link>
        </div>

        <div className="relative order-first mx-auto h-64 w-64 sm:h-80 sm:w-80 md:order-none">
          <Hilal />
          <p className="sr-only">{tr.pill.countdown(days)}</p>
          <div aria-hidden="true" className="relative flex h-full flex-col items-center justify-center -translate-x-[2%]">
            <span className="text-xl leading-none text-[#E8C98A] sm:text-2xl">{days > 1 ? tr.left : tr.tomorrow}</span>
            {days > 1 ? (
              <span className="my-2 font-display text-[7rem] font-bold lining-nums leading-none text-[#FFF3D0] sm:text-[9rem]">{days}</span>
            ) : (
              <span dir="ltr" className="my-5 font-display text-4xl font-bold lining-nums tabular-nums leading-none text-[#FFF3D0] sm:text-5xl">
                {[left.hours, left.minutes, left.seconds].map(n => String(n).padStart(2, '0')).join(':')}
              </span>
            )}
            {days > 1 && <span className="text-2xl font-bold leading-none text-[#E8C98A] sm:text-3xl">{tr.days(days)}</span>}
          </div>
        </div>
      </div>

      {days > 1 && (
        <div className="border-t border-primary/15 px-6 py-6 sm:px-12">
          <p className="mb-4 text-center text-base text-[#A9BDB7] md:text-start">{tr.nights}</p>
          <Nights days={days} />
        </div>
      )}
    </div>
  );
};

export default RamadanCountdown;
