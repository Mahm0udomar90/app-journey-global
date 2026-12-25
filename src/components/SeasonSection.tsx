import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crescent, Lantern, Skyline } from '@/components/SeasonArt';
import type { Lang } from '@/lib/i18n';
import { HIJRI_YEAR } from '@/lib/ramadan';
import { daysUntil, seasonText, timeLeft, type Season } from '@/lib/season';
import { pagePath } from '@/lib/seo';

const goldText = 'bg-gradient-to-b from-[#FFF3B8] via-[#FFE08A] to-[#D9A93A] bg-clip-text text-transparent';

const Tile = ({ value, label, large = false }: { value: string; label: string; large?: boolean }) => (
  <div>
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#E6C25A]/60 bg-[linear-gradient(#1D2A55,#141D40_50%,#0D1430_50%,#141D40)] ${
        large ? 'h-32 sm:h-40' : 'h-20 sm:h-28'
      }`}
    >
      <span
        key={value}
        className={`salawat-digit font-sans font-black tabular-nums leading-none ${large ? 'text-7xl sm:text-8xl' : 'text-4xl sm:text-6xl'} ${goldText}`}
      >
        {value}
      </span>
      <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-black/60" />
    </div>
    <span className={`mt-2 block text-[#DCE1F5] ${large ? 'text-2xl font-bold' : 'text-base sm:text-lg'}`}>{label}</span>
  </div>
);

/** Whole days until one day is left, then hours, minutes and seconds */
const Countdown = ({ start, lang }: { start: number; lang: Lang }) => {
  const tr = seasonText[lang];
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const days = daysUntil(start, now);
  const left = timeLeft(start, now);
  return (
    <>
      <p className="sr-only">{tr.pill.countdown(days)}</p>
      <div aria-hidden="true" className="mt-6">
        {days > 1 ? (
          <div className="mx-auto w-48 sm:w-60">
            <Tile large value={String(days)} label={tr.days(days)} />
          </div>
        ) : (
          <div className="mx-auto grid max-w-md grid-cols-3 gap-2 sm:gap-4">
            {(['hours', 'minutes', 'seconds'] as const).map(unit => (
              <Tile key={unit} value={String(left[unit]).padStart(2, '0')} label={tr.units[unit]} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const CONFETTI = ['#FFD66B', '#FF8A5C', '#7FE0C3', '#FFFFFF', '#FF9FB2'];

const SeasonSection = ({ lang, season }: { lang: Lang; season: Season }) => {
  const tr = seasonText[lang];
  const isEid = season.kind === 'eid';
  const timetable = !isEid && season.hijriYear === HIJRI_YEAR;

  return (
    <section id="season" className="relative py-16" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`relative mx-auto max-w-4xl overflow-hidden rounded-[28px] border-[1.5px] border-[#E6C25A]/70 px-4 pt-28 text-center shadow-[0_0_70px_rgba(230,194,90,0.16)] sm:px-10 sm:pt-14 ${
            isEid ? 'bg-gradient-to-b from-[#0E5A4C] via-[#0C4339] to-[#082A26]' : 'bg-gradient-to-b from-[#1B2350] via-[#141A3E] to-[#0B1029]'
          }`}
        >
          {[...Array(24)].map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`absolute ${isEid ? 'season-confetti h-2.5 w-1.5 rounded-[1px]' : 'animate-twinkle h-1 w-1 rounded-full'}`}
              style={{
                left: `${(i * 37) % 100}%`,
                top: isEid ? '-5%' : `${(i * 23) % 62}%`,
                background: isEid ? CONFETTI[i % 5] : '#FFE9A8',
                animationDelay: `${isEid ? -((i * 7) % 12) : (i % 6) * 0.7}s`,
              }}
            />
          ))}
          <Lantern glass={isEid ? '#E09A1C' : '#D8433A'} chain={8} className="absolute left-5 top-0 w-12 sm:left-10 sm:w-16" />
          <Lantern glass={isEid ? '#D8433A' : '#1F9E86'} chain={8} className="absolute right-5 top-0 w-12 sm:right-10 sm:w-16" />
          <Crescent className="absolute left-1/2 top-6 h-16 w-16 -translate-x-1/2 drop-shadow-[0_0_24px_rgba(255,224,138,0.55)] sm:static sm:mx-auto sm:h-20 sm:w-20 sm:translate-x-0" />
          <Skyline className={`absolute inset-x-0 bottom-0 h-24 w-full sm:h-32 ${isEid ? 'text-[#052420]' : 'text-[#070B1F]'}`} />

          <div className="relative pb-32 sm:pb-40">
            {season.kind === 'countdown' && (
              <>
                <h2 className={`text-3xl font-bold leading-[1.6] sm:text-5xl sm:leading-[1.5] ${goldText}`}>{tr.countdown}</h2>
                <p className="text-xl text-[#FFE9A8]">{tr.dua}</p>
                <Countdown start={season.start} lang={lang} />
                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#DCE1F5]">{tr.date(season.start, season.hijriYear)}</p>
              </>
            )}
            {season.kind === 'ramadan' && (
              <>
                <h2 className={`text-5xl font-bold leading-[1.6] sm:text-7xl sm:leading-[1.5] ${goldText}`}>{tr.ramadan}</h2>
                <p className="text-xl font-bold text-[#FFE9A8] sm:text-2xl">{tr.ramadanDay(season.day, season.hijriYear)}</p>
                <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#DCE1F5]">{tr.ramadanText}</p>
              </>
            )}
            {isEid && (
              <>
                <h2 className={`text-5xl font-bold leading-[1.6] sm:text-7xl sm:leading-[1.5] ${goldText}`}>{tr.eid}</h2>
                <p className="mx-auto mt-2 max-w-2xl text-xl leading-loose text-[#FFE9A8]">{tr.takbeer}</p>
                <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-[#E3F3EC]">{tr.eidText}</p>
              </>
            )}
            {timetable && (
              <Link
                to={pagePath('ramadan', lang)}
                className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-gradient-to-r from-[#C9A227] via-[#FFE98A] to-[#C9A227] px-8 py-3 text-lg font-bold text-[#1A1405] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {tr.timetable}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeasonSection;
