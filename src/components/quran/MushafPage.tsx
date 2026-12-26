import { useEffect, useRef, useState } from 'react';
import { ayahAt, drawPage, loadPage, type Ayah, type LoadedPage, type Placed } from '@/lib/mushaf';
import { quranText } from '@/lib/quranText';
import type { Lang } from '@/lib/i18n';

interface MushafPageProps {
  number: number;
  width: number;
  height: number;
  lang: Lang;
  /** Only the page in view answers taps and is read aloud by screen readers */
  current: boolean;
  highlight: Ayah | null;
  onAyah: (ayah: Ayah) => void;
  /** Opens the "download the app" window */
  onApp: () => void;
}

const MushafPage = ({ number, width, height, lang, current, highlight, onAyah, onApp }: MushafPageProps) => {
  const tr = quranText[lang];
  const canvas = useRef<HTMLCanvasElement>(null);
  const placed = useRef<Placed[]>([]);
  const [page, setPage] = useState<LoadedPage | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setFailed(false);
    loadPage(String(number)).then(
      loaded => live && setPage(loaded),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [number, attempt]);

  // The internet came back
  useEffect(() => {
    if (!failed) return;
    const again = () => setAttempt(n => n + 1);
    window.addEventListener('online', again);
    return () => window.removeEventListener('online', again);
  }, [failed]);

  useEffect(() => {
    if (page && canvas.current) placed.current = drawPage(canvas.current, page, width, height, highlight);
  }, [page, width, height, highlight]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg bg-[#F8F3E6]" aria-hidden={!current}>
      {page ? (
        <>
          <canvas
            ref={canvas}
            aria-hidden="true"
            className="block h-full w-full cursor-pointer"
            onClick={e => {
              const box = e.currentTarget.getBoundingClientRect();
              const ayah = ayahAt(placed.current, e.clientX - box.left, e.clientY - box.top);
              if (ayah) onAyah(ayah);
            }}
          />
          {current && (
            <ul className="sr-only" lang="ar" dir="rtl">
              {Object.entries(page.t).map(([key, text]) => {
                const [surah, ayah] = key.split(':').map(Number);
                return (
                  <li key={key}>
                    <button type="button" onClick={() => onAyah([surah, ayah])}>{`${text} (${ayah})`}</button>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      ) : failed ? (
        <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center text-[#33281C]">
          <p className="max-w-xs text-lg leading-relaxed">{tr.failed}</p>
          <button
            type="button"
            onClick={() => setAttempt(n => n + 1)}
            className="min-h-11 rounded-xl bg-[#2E7D4F] px-6 text-base font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#33281C]"
          >
            {tr.retry}
          </button>
          <button
            type="button"
            onClick={onApp}
            className="min-h-11 rounded-xl px-4 text-base font-bold text-[#2E7D4F] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#33281C]"
          >
            {tr.wholeOffline}
          </button>
        </div>
      ) : (
        <div role="status" aria-label={tr.loading} className="flex h-full flex-col justify-evenly px-3.5 py-2.5">
          {[...Array(15)].map((_, i) => (
            <span key={i} className="h-1.5 rounded-full bg-black/[0.045]" />
          ))}
        </div>
      )}
    </div>
  );
};

export default MushafPage;
