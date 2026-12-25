import { useEffect, useState } from 'react';
import { Play, Search } from 'lucide-react';
import DownloadDialog from '@/components/DownloadDialog';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import type { Lang } from '@/lib/i18n';
import { fetchReciters, reciterText, RECITERS, searchable, type Reciter } from '@/lib/reciters';

const goldText = 'bg-gradient-to-b from-[#FFF3B0] via-[#FFD700] to-[#D9A520] bg-clip-text text-transparent';

/** The first letter of the name shows behind the photo, so it stays when a photo is missing or fails */
const Photo = ({ reciter, lang, className }: { reciter: Reciter; lang: Lang; className: string }) => {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`relative flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFE98A] via-[#B8922A] to-[#FFE98A] ${className}`}>
      <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#0B1322] text-2xl font-bold text-primary">
        <span aria-hidden="true">{reciter.name[lang].trim().charAt(0)}</span>
        {reciter.photo && !failed && (
          <img
            src={reciter.photo}
            alt=""
            width={96}
            height={96}
            loading="lazy"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </span>
    </span>
  );
};

const Badges = ({ reciter, lang }: { reciter: Reciter; lang: Lang }) => {
  const tr = reciterText[lang];
  return (
    <span className="flex flex-wrap gap-1.5">
      {[tr.riwaya[reciter.riwaya], tr.surahs(reciter.surahs), ...(reciter.mujawwad ? [tr.mujawwad] : [])].map(label => (
        <span key={label} className="rounded-md bg-primary/[0.12] px-2 py-0.5 text-sm text-[#E8D48B]">{label}</span>
      ))}
    </span>
  );
};

const Recitations = ({ lang }: { lang: Lang }) => {
  const tr = reciterText[lang];
  const isRtl = lang === 'ar';
  const [reciters, setReciters] = useState(RECITERS);
  const [query, setQuery] = useState('');
  const [mujawwadOnly, setMujawwadOnly] = useState(false);
  const [chosen, setChosen] = useState(RECITERS[0]);
  const [open, setOpen] = useState(false);

  // The same live list as the app; the built-in reciters stay if it can't be reached
  useEffect(() => {
    const controller = new AbortController();
    fetchReciters(controller.signal)
      .then(list => list.length > 0 && setReciters(list))
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  const listen = (reciter: Reciter) => {
    setChosen(reciter);
    setOpen(true);
  };

  const words = searchable(query).split(/\s+/).filter(Boolean);
  const filtering = words.length > 0 || mujawwadOnly;
  const matches = reciters.filter(r => {
    const name = searchable(`${r.name.ar} ${r.name.en}`).replace(/\s+/g, '');
    return (!mujawwadOnly || r.mujawwad) && words.every(word => name.includes(word));
  });
  const featured = filtering ? undefined : reciters[0];
  const list = featured ? matches.filter(r => r.id !== featured.id) : matches;

  return (
    <div className="min-h-screen bg-background grain relative" dir={isRtl ? 'rtl' : 'ltr'}>
      <Navbar lang={lang} />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-20 xl:px-6 pt-28 pb-20">
        <header className="text-center">
          <h1 className="font-bold text-gradient-gold text-4xl md:text-6xl leading-[1.5] md:leading-[1.4]">{tr.title}</h1>
          <p className="mt-2 text-lg text-foreground/75">{tr.count(reciters.length)}</p>
        </header>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <label className="flex h-12 shrink-0 items-center gap-3 rounded-xl border border-primary/30 sm:flex-1 bg-foreground/5 px-4 focus-within:ring-2 focus-within:ring-primary">
            <Search className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={tr.search}
              aria-label={tr.searchLabel}
              className="h-full w-full min-w-0 bg-transparent text-base text-foreground outline-none placeholder:text-foreground/55"
            />
          </label>
          <div className="flex gap-2">
            {[false, true].map(value => (
              <button
                key={String(value)}
                type="button"
                aria-pressed={mujawwadOnly === value}
                onClick={() => setMujawwadOnly(value)}
                className="h-12 rounded-full border border-primary/40 bg-primary/10 px-6 text-[#E8D48B] transition-colors aria-[pressed=true]:border-primary aria-[pressed=true]:bg-primary aria-[pressed=true]:font-bold aria-[pressed=true]:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                {value ? tr.mujawwad : tr.all}
              </button>
            ))}
          </div>
        </div>

        {featured && (
          <section
            className={`relative mt-6 rounded-[22px] border-[1.5px] border-[#E6C25A] p-5 sm:p-8 shadow-[0_0_50px_rgba(230,194,90,0.18)] from-[#453108] via-[#121B2E] to-[#0B1322] ${isRtl ? 'bg-gradient-to-bl' : 'bg-gradient-to-br'}`}
          >
            <div className="pointer-events-none absolute inset-1.5 rounded-[17px] border border-[#FFE98A]/20" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Photo reciter={featured} lang={lang} className="h-24 w-24 p-1 sm:h-28 sm:w-28" />
                <div>
                  <p className="text-sm font-bold text-[#FFE98A]">✦ {tr.featured}</p>
                  <h2 className={`text-2xl sm:text-3xl font-bold leading-[1.6] sm:leading-[1.6] ${goldText}`}>{featured.name[lang]}</h2>
                  <div className="mt-1"><Badges reciter={featured} lang={lang} /></div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => listen(featured)}
                className="group flex items-center gap-4 border-t border-[#E6C25A]/30 pt-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground sm:rounded-2xl sm:border-t-0 sm:pt-0"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFE98A] via-[#E6C25A] to-[#B8922A] text-[#1A1200] shadow-[0_0_24px_rgba(230,194,90,0.45)] transition-transform group-hover:scale-105">
                  <Play className="h-6 w-6 fill-current" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-[#FFE98A]">{tr.listen}</span>
                  <span className="block text-xl font-bold text-foreground">{tr.surah}</span>
                  <span className="block text-sm text-foreground/70">{tr.style}</span>
                </span>
              </button>
            </div>
          </section>
        )}

        <h2 className="mt-8 text-xl font-bold text-primary">{filtering ? tr.results : tr.list}</h2>
        {list.length === 0 && <p className="py-12 text-center text-foreground/75">{tr.empty}</p>}
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {list.map(reciter => (
            <li key={reciter.id}>
              <button
                type="button"
                onClick={() => listen(reciter)}
                aria-label={tr.play(reciter.name[lang])}
                className="group flex h-full w-full items-center gap-3 rounded-[18px] border border-primary/20 bg-[#0B1322]/80 p-3 text-start transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Photo reciter={reciter} lang={lang} className="h-16 w-16 p-0.5" />
                <span className="min-w-0 flex-1">
                  <span className="mb-1.5 block text-lg font-bold leading-snug text-foreground">{reciter.name[lang]}</span>
                  <Badges reciter={reciter} lang={lang} />
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </main>

      <DownloadDialog
        lang={lang}
        open={open}
        onOpenChange={setOpen}
        emblem={<Photo key={chosen.id} reciter={chosen} lang={lang} className="mx-auto h-24 w-24 p-1" />}
        title={tr.dialogTitle}
        text={tr.dialogText(chosen.name[lang])}
      />
      <Footer lang={lang} />
    </div>
  );
};

export default Recitations;
