import { useEffect } from 'react';
import { dayOf } from '@/lib/hijri';
import type { Lang } from '@/lib/i18n';
import { getMeta, type PageKey } from '@/lib/seo';

// Each page's HTML file already has its tags; this keeps them right when visitors move between pages
const PageMeta = ({ page, lang }: { page: PageKey; lang: Lang }) => {
  useEffect(() => {
    const { title, description, canonical } = getMeta(page, lang, dayOf(new Date()));
    document.documentElement.lang = lang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
  }, [page, lang]);

  return null;
};

export default PageMeta;
