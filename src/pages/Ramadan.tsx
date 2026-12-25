import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Download, LocateFixed, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { COUNTRIES, countryName, visitorPlace } from '@/lib/countries';
import type { Lang } from '@/lib/i18n';
import { CITIES, COLUMNS, placeAt, ramadanDayNow, ramadanPage, timetable, type City } from '@/lib/ramadan';
import { drawTimetable } from '@/lib/ramadanImage';
import { ramadanText } from '@/lib/ramadanText';
import { pagePath, SITE_URL } from '@/lib/seo';

interface RamadanProps {
  lang: Lang;
  city: City;
}

const selectClass =
  'h-12 w-full sm:w-56 rounded-xl border border-primary/40 bg-card px-4 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun';

const Ramadan = ({ lang, city: pageCity }: RamadanProps) => {
  const tr = ramadanText[lang];
  const isRtl = lang === 'ar';
  const navigate = useNavigate();
  const [here, setHere] = useState<City | null>(null);
  const [locating, setLocating] = useState(false);
  const city = here ?? pageCity;
  const days = useMemo(() => timetable(city, lang), [city, lang]);
  const [today, setToday] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const cityName = city.name[lang];
  const countryCode = city.country ?? 'EG';
  const known = COUNTRIES.find(c => c.code === countryCode) ?? (countryCode === 'EG' ? { cities: CITIES } : undefined);
  const cities = known?.cities ?? [];
  const listed = !city.exact && cities.some(({ slug }) => slug === city.slug);

  // Set in the browser only, because the page itself is written once at build time
  useEffect(() => setToday(ramadanDayNow(city)), [city]);

  const locate = (silent = false) => {
    if (!navigator.geolocation) {
      if (!silent) toast.error(tr.locateDenied);
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setHere(placeAt(coords.latitude, coords.longitude));
        setLocating(false);
        if (!silent) toast.success(tr.located);
      },
      () => {
        setLocating(false);
        if (!silent) toast.error(tr.locateDenied);
      },
      { timeout: 15_000, maximumAge: 600_000 },
    );
  };

  // The main page opens on the visitor's own country, and on their exact place if they already allowed location
  useEffect(() => {
    if (pageCity.slug !== 'cairo') return;
    const place = visitorPlace();
    if (place) setHere(place);
    navigator.permissions
      ?.query({ name: 'geolocation' })
      .then(({ state }) => {
        if (state === 'granted') locate(true);
      })
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the page opens
  }, []);

  const show = (place: City) => {
    // Egypt's governorates have their own addresses; other cities show on the main page
    setHere(place.country ? place : null);
    const page = ramadanPage(place.country ? 'cairo' : place.slug);
    if (!place.country || pageCity.slug !== 'cairo') navigate(pagePath(page, lang), { state: { keepScroll: true } });
  };
  const chooseCountry = (code: string) => show(COUNTRIES.find(c => c.code === code)?.cities[0] ?? CITIES[0]);
  const chooseCity = (slug: string) => {
    const place = cities.find(c => c.slug === slug);
    if (place) show(place);
  };

  const inRamadan = today !== null && today >= 1 && today <= 30;
  const shown = days[inRamadan ? today - 1 : 0];
  const status = today === null || today > 30 ? null : inRamadan ? tr.today(today) : tr.before(1 - today);

  const save = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sukun-ramadan-1448-${city.slug}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };

  const run = async (action: (blob: Blob) => Promise<void> | void) => {
    if (busy) return;
    setBusy(true);
    try {
      await action(await drawTimetable(city, days, lang));
    } catch (error) {
      // Closing the phone's share menu is not a failure
      if ((error as Error).name !== 'AbortError') toast.error(tr.failed);
    } finally {
      setBusy(false);
    }
  };

  const download = () =>
    run(blob => {
      save(blob);
      toast.success(tr.downloaded);
    });

  const share = () => {
    const url = `${SITE_URL}${pagePath(ramadanPage(city.timeZone ? 'cairo' : city.slug), lang)}`;
    const message = `${tr.shareText(cityName)}\n${url}`;
    // Computers without a share menu go straight to WhatsApp with the link
    if (!navigator.share) {
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      return;
    }
    run(async blob => {
      const file = new File([blob], `sukun-ramadan-1448-${city.slug}.png`, { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text: message });
      else await navigator.share({ title: tr.title, text: tr.shareText(cityName), url });
    });
  };

  return (
    <div className="min-h-screen bg-background grain relative" dir={isRtl ? 'rtl' : 'ltr'}>
      <Navbar lang={lang} />

      <main className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-20 xl:px-6 pt-28 pb-20">
        <header className="text-center">
          <h1 className="font-bold text-gradient-gold text-4xl md:text-6xl leading-[1.5] md:leading-[1.4]">
            {tr.title} <span className="block text-2xl md:text-4xl leading-[1.6]">{tr.years} · {cityName}</span>
          </h1>
          <p className="mt-3 text-lg text-foreground/75">{tr.intro(cityName)}</p>
          <p className="mt-3 min-h-8 text-lg font-semibold text-primary">{status}</p>
        </header>

        <div className="mt-4 mx-auto grid max-w-xl grid-cols-3 gap-2 sm:gap-4 text-center">
          {[
            { label: tr.suhoor, value: shown.times.fajr },
            { label: tr.iftar, value: shown.times.maghrib },
            { label: tr.fasting, value: shown.fasting },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-2xl bg-glass-premium px-2 py-4">
              <span className="block text-sm text-foreground/70">{label}</span>
              <span className="mt-1 block font-sans text-2xl sm:text-3xl font-bold text-primary">{value}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-sm text-foreground/60">
          {inRamadan ? tr.today(today) : tr.first} · {shown.weekday} <bdi>{shown.date}</bdi>
        </p>

        <div className="mt-8 flex flex-wrap items-end justify-center gap-3">
          <button
            type="button"
            onClick={() => locate()}
            disabled={locating}
            aria-pressed={city.exact === true}
            className={`flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border px-6 font-bold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
              city.exact ? 'border-primary bg-primary/20 text-primary' : 'border-secondary bg-secondary/15 text-foreground hover:bg-secondary/30'
            }`}
          >
            <LocateFixed className="h-5 w-5" aria-hidden="true" />
            {locating ? tr.locating : tr.locate}
          </button>
          <label className="w-full sm:w-auto">
            <span className="mb-1.5 block text-sm text-foreground/75">{tr.country}</span>
            <select value={countryCode} onChange={e => chooseCountry(e.target.value)} className={selectClass}>
              {!known && <option value={countryCode} disabled>{countryCode === 'other' ? city.name[lang] : countryName(countryCode, lang)}</option>}
              <optgroup label={tr.arabCountries}>
                <option value="EG">{countryName('EG', lang)}</option>
                {COUNTRIES.filter(c => c.arab).map(({ code, name }) => <option key={code} value={code}>{name[lang]}</option>)}
              </optgroup>
              <optgroup label={tr.otherCountries}>
                {COUNTRIES.filter(c => !c.arab).map(({ code, name }) => <option key={code} value={code}>{name[lang]}</option>)}
              </optgroup>
            </select>
          </label>
          {known && (
            <label className="w-full sm:w-auto">
              <span className="mb-1.5 block text-sm text-foreground/75">{countryCode === 'EG' ? tr.governorate : tr.cityLabel}</span>
              <select value={listed ? city.slug : ''} onChange={e => chooseCity(e.target.value)} className={selectClass}>
                {!listed && <option value="" disabled>{city.name[lang]}</option>}
                {cities.map(({ slug, name, shortName }) => (
                  <option key={slug} value={slug}>{(shortName ?? name)[lang]}</option>
                ))}
              </select>
            </label>
          )}
          <span className="hidden basis-full sm:block" />
          <button
            type="button"
            onClick={share}
            disabled={busy}
            className="flex h-12 flex-1 sm:flex-none items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 sm:px-6 font-bold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
          >
            <Share2 className="h-5 w-5" aria-hidden="true" />
            {busy ? tr.preparing : tr.share}
          </button>
          <button
            type="button"
            onClick={download}
            disabled={busy}
            className="flex h-12 flex-1 sm:flex-none items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-primary/50 px-4 sm:px-6 font-bold text-primary transition-colors hover:bg-primary/10 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            {tr.download}
          </button>
        </div>
        <p className="mt-3 text-center text-sm text-foreground/70">{city.exact ? tr.byLocation : tr.byCity(cityName)}</p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-primary/25 bg-card/60">
          <table className="w-full text-center">
            <caption className="sr-only">{`${tr.title} ${tr.years} – ${cityName}`}</caption>
            <thead>
              <tr className="bg-primary text-primary-foreground text-[11px] sm:text-base">
                <th scope="col" className="px-1.5 sm:px-4 py-3 text-start">{tr.ramadan}</th>
                {COLUMNS.map(column => (
                  <th key={column} scope="col" className="px-px sm:px-2 py-3 font-bold">{tr.columns[column]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map(day => {
                const isToday = day.day === today;
                return (
                  <tr
                    key={day.day}
                    aria-current={isToday ? 'date' : undefined}
                    className={isToday ? 'bg-primary/25' : 'odd:bg-foreground/[0.03]'}
                  >
                    <th scope="row" className="px-1.5 sm:px-4 py-2 text-start font-normal">
                      <span className="flex items-center gap-1 sm:gap-3">
                        <span className="w-5 sm:w-7 font-sans text-sm sm:text-lg font-bold text-primary">{day.day}</span>
                        <span className="flex flex-col sm:flex-row sm:gap-3 text-[11px] sm:text-base leading-tight">
                          <span className="sm:w-20">{day.weekday}</span>
                          <bdi className="font-sans text-foreground/60">{day.date}</bdi>
                        </span>
                      </span>
                    </th>
                    {COLUMNS.map(column => (
                      <td
                        key={column}
                        className={`px-px sm:px-2 py-2 font-sans text-xs sm:text-base tabular-nums ${
                          column === 'fajr' || column === 'maghrib' ? 'font-bold text-primary' : 'text-foreground/85'
                        }`}
                      >
                        {day.times[column]}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-primary">{tr.notesTitle}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-base leading-relaxed text-foreground/80">
            {(city.timeZone ? [tr.abroadNote, ...tr.notes.slice(1, 3)] : tr.notes).map(note => <li key={note}>{note}</li>)}
          </ul>
        </section>

        <section className="mt-10 flex flex-col items-center gap-5 rounded-3xl bg-glass-premium p-7 text-center sm:flex-row sm:justify-between sm:text-start">
          <div>
            <h2 className="text-2xl font-bold text-primary">{tr.appTitle}</h2>
            <p className="mt-1 text-foreground/80">{tr.appText}</p>
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-xl bg-primary px-7 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            {tr.appButton}
          </a>
        </section>

        <nav className="mt-12" aria-label={tr.allTitle}>
          <h2 className="text-2xl font-bold text-primary">{tr.allTitle}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CITIES.map(({ slug, name }) => (
              <li key={slug}>
                <Link
                  to={pagePath(ramadanPage(slug), lang)}
                  onClick={() => setHere(null)}
                  aria-current={!here && slug === pageCity.slug ? 'page' : undefined}
                  className="block rounded-full border border-primary/25 px-4 py-2 text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary aria-[current=page]:border-primary aria-[current=page]:text-primary"
                >
                  {name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <Footer lang={lang} />
    </div>
  );
};

export default Ramadan;
