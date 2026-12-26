import { useState } from 'react';
import { ArrowRight, BookOpen, Download, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import DownloadDialog from '@/components/DownloadDialog';
import type { Lang } from '@/lib/i18n';
import { SURAHS } from '@/lib/mushaf';
import { quranText } from '@/lib/quranText';
import { pagePath } from '@/lib/seo';

/** Arabic letters people type in different ways, made the same */
const plain = (s: string) => s.replace(/[\u064B-\u0652\u0670]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim().toLowerCase();

const SurahIndex = ({ lang, lastPage }: { lang: Lang; lastPage: number | null }) => {
  const tr = quranText[lang];
  const [query, setQuery] = useState('');
  const [app, setApp] = useState(false);
  const wanted = plain(query);
  const shown = wanted
    ? SURAHS.filter(s => plain(s.name).includes(wanted) || s.englishName.toLowerCase().includes(wanted) || String(s.number) === wanted)
    : SURAHS;
  const base = pagePath('quran', lang);

  return (
    <div className="min-h-screen bg-[#0B1120] pb-16" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <header className="bg-gradient-to-b from-[#0A2318] to-[#0B1120] px-5 pb-5 pt-4">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3">
            <Link
              to={pagePath('home', lang)}
              aria-label={tr.back}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1A3D28] text-[#2ECC71] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC71]"
            >
              <ArrowRight aria-hidden="true" className="h-5 w-5 ltr:rotate-180" />
            </Link>
            <h1 className="text-2xl font-bold leading-relaxed text-white">{tr.title}</h1>
          </div>
          <p lang="ar" dir="rtl" className="mt-5 rounded-2xl bg-gradient-to-r from-[#1A5C30]/25 via-[#112B1C] to-[#1A5C30]/25 py-4 text-center font-arabic text-2xl leading-relaxed text-[#D4AF37]">
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <p className="mt-4 text-center text-base leading-relaxed text-[#B7CCBF]">{tr.intro}</p>
          <label className="mt-4 flex min-h-[52px] items-center gap-3 rounded-[14px] border border-[#1A5C30] bg-[#0D2118] px-4 focus-within:border-[#2ECC71]">
            <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-[#2ECC71]" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={tr.search}
              aria-label={tr.search}
              className="w-full bg-transparent text-base text-white outline-none placeholder:text-[#7F9F8D]"
            />
          </label>
          {lastPage && !wanted && (
            <Link
              to={`${base}?page=${lastPage}`}
              className="mt-3 flex min-h-[52px] items-center justify-center gap-3 rounded-[14px] bg-[#2E7D4F] px-4 text-base font-bold text-white transition-colors hover:bg-[#35905B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <BookOpen aria-hidden="true" className="h-5 w-5" />
              {tr.continueReading(lastPage)}
            </Link>
          )}
          {!wanted && (
            <button
              type="button"
              onClick={() => setApp(true)}
              className="mt-3 flex min-h-[60px] w-full items-center gap-3 rounded-[14px] border border-[#2E7D4F]/60 bg-[#0D2118] px-4 py-2 text-start transition-colors hover:bg-[#12301F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC71]"
            >
              <Download aria-hidden="true" className="h-5 w-5 shrink-0 text-[#2ECC71]" />
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold leading-relaxed text-white">{tr.download}</span>
                <span className="block text-sm text-[#8FAE9C]">{tr.downloadText}</span>
              </span>
              <span className="shrink-0 rounded-full bg-[#D4AF37]/15 px-3 py-0.5 text-sm text-[#E9CB6B]">{tr.inApp}</span>
            </button>
          )}
        </div>
      </header>

      <ul className="mx-auto max-w-3xl px-5">
        {shown.map(s => (
          <li key={s.number} className="border-b border-[#1A2E22]">
            <Link
              to={`${base}?page=${s.page}`}
              className="flex items-center gap-3.5 rounded-lg py-2.5 transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC71]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0D2118] text-sm font-semibold text-[#2ECC71]">{s.number}</span>
              <span className="min-w-0 flex-1">
                <span lang="ar" className="block text-lg font-semibold leading-relaxed text-white">{s.name}</span>
                <span className="block text-sm text-[#8FAE9C]">
                  <span dir="ltr">{s.englishName}</span> • {s.meccan ? tr.meccan : tr.medinan} • {tr.ayahs(s.ayahs)}
                </span>
              </span>
              <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#4C7560] rtl:rotate-180" />
            </Link>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="px-5 py-12 text-center text-base text-[#B7CCBF]">{tr.noResults}</p>}
      <p className="px-5 pt-8 text-center text-sm text-[#8FAE9C]">{tr.source}</p>
      <DownloadDialog
        lang={lang}
        open={app}
        onOpenChange={setApp}
        emblem={<Download aria-hidden="true" className="mx-auto h-10 w-10 text-[#E6C25A]" />}
        title={tr.offlineTitle}
        text={tr.offlineText}
      />
    </div>
  );
};

export default SurahIndex;
