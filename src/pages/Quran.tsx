import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Reader from '@/components/quran/Reader';
import SurahIndex from '@/components/quran/SurahIndex';
import type { Lang } from '@/lib/i18n';
import { PAGE_COUNT } from '@/lib/mushaf';
import { savePages, saveReader } from '@/lib/quranOffline';
import { pagePath } from '@/lib/seo';

const LAST_PAGE = 'sukun-quran-page';

const validPage = (value: string | null) => {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= PAGE_COUNT ? n : null;
};

/** The surah index, and the mushaf itself when the address has a page (?page=50) */
const Quran = ({ lang }: { lang: Lang }) => {
  const [params, setParams] = useSearchParams();
  // The built page is the index; the browser reads the address after it takes over
  const [ready, setReady] = useState(false);
  const [lastPage, setLastPage] = useState<number | null>(null);
  const page = ready ? validPage(params.get('page')) : null;

  useEffect(() => setReady(true), []);

  useEffect(() => {
    try {
      if (page) localStorage.setItem(LAST_PAGE, String(page));
      else setLastPage(validPage(localStorage.getItem(LAST_PAGE)));
    } catch {
      // Storage is off: reading still works, only the last page isn't remembered
    }
  }, [page]);

  // For reading without internet: the site's own page once it has settled, and the mushaf pages as they are read
  useEffect(() => {
    const timer = window.setTimeout(() => saveReader(`${import.meta.env.BASE_URL.replace(/\/$/, '')}${pagePath('quran', lang)}`), 3000);
    return () => window.clearTimeout(timer);
  }, [lang]);
  useEffect(() => {
    if (!page) return;
    const timer = window.setTimeout(() => savePages(page), 1000);
    return () => window.clearTimeout(timer);
  }, [page]);

  const onPage = useCallback((n: number) => setParams({ page: String(n) }, { replace: true }), [setParams]);
  const onIndex = useCallback(() => {
    setParams({});
    window.scrollTo(0, 0);
  }, [setParams]);

  return page ? <Reader lang={lang} page={page} onPage={onPage} onIndex={onIndex} /> : <SurahIndex lang={lang} lastPage={lastPage} />;
};

export default Quran;
