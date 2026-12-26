import { PAGE_COUNT, pageFiles } from '@/lib/mushaf';

/** Pages saved ahead of the one being read */
const AHEAD = 5;
// The number changes with the mushaf's files (VERSION in mushaf.ts), so old copies are removed
const FILES = 'sukun-quran-files-1';
const SHELL = 'sukun-quran-shell';

const supported = () => import.meta.env.PROD && 'caches' in window && 'serviceWorker' in navigator;

const save = async (cache: Cache, url: string) => {
  if (await cache.match(url)) return;
  const response = await fetch(url);
  if (response.ok) await cache.put(url, response);
};

/** Saves the page itself, its scripts, styles and text fonts, and removes those of an older version of the site */
export const saveReader = async (path: string) => {
  if (!supported()) return;
  try {
    await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}quran-sw.js`);
    for (const name of await caches.keys()) {
      if (name.startsWith('sukun-quran-files-') && name !== FILES) await caches.delete(name);
    }
    const cache = await caches.open(SHELL);
    const page = new URL(path, location.origin).href;
    const parts = performance
      .getEntriesByType('resource')
      .map(entry => entry.name)
      .filter(url => url.startsWith(`${location.origin}${import.meta.env.BASE_URL}assets/`) || /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(url));
    const linked = [...document.querySelectorAll<HTMLElement>('script[src],link[rel="stylesheet"],link[rel="modulepreload"]')]
      .map(el => (el as HTMLScriptElement).src || (el as HTMLLinkElement).href)
      .filter(url => url.startsWith(location.origin) || /^https:\/\/fonts\.googleapis\.com\//.test(url));
    const wanted = new Set([...parts, ...linked]);

    const fresh = await fetch(page, { cache: 'no-cache' });
    if (!fresh.ok) return;
    await cache.put(page, fresh);
    const results = await Promise.allSettled([...wanted].map(url => save(cache, url)));
    if (results.some(r => r.status === 'rejected')) return;
    for (const { url } of await cache.keys()) if (url !== page && !wanted.has(url)) await cache.delete(url);
  } catch {
    // No internet, no room or storage is off: reading online still works
  }
};

let latest = 0;

/** Saves the page being read, then the next few, one at a time */
export const savePages = async (page: number) => {
  latest = page;
  if (!supported()) return;
  const { saveData } = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection ?? {};
  try {
    const cache = await caches.open(FILES);
    const last = Math.min(PAGE_COUNT, page + (saveData ? 0 : AHEAD));
    for (let n = page; n <= last; n++) {
      if (latest !== page) return; // the reader moved on
      await Promise.all(pageFiles(n).map(url => save(cache, url)));
    }
  } catch {
    // As above
  }
};
