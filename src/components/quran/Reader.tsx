import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, List, Maximize, Play, ZoomIn } from 'lucide-react';
import DownloadDialog from '@/components/DownloadDialog';
import MushafPage from '@/components/quran/MushafPage';
import { AyahMenu, TafsirSheet } from '@/components/quran/Sheets';
import type { Lang } from '@/lib/i18n';
import { loadPage, PAGE_COUNT, SURAHS, type Ayah } from '@/lib/mushaf';
import { quranText } from '@/lib/quranText';

interface ReaderProps {
  lang: Lang;
  page: number;
  onPage: (page: number) => void;
  onIndex: () => void;
}

const iconButton =
  'grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1A3D28] text-[#2ECC71] transition-colors hover:bg-[#235236] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC71]';
const sideButton =
  'absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-[#1A3D28] text-[#2ECC71] transition-colors hover:bg-[#235236] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC71] disabled:opacity-30 lg:grid';
const TURN_MS = 260;

const Reader = ({ lang, page, onPage, onIndex }: ReaderProps) => {
  const tr = quranText[lang];
  const area = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [offset, setOffset] = useState(0);
  const [turning, setTurning] = useState(false);
  const drag = useRef<{ x: number; y: number; at: number; moved: boolean } | null>(null);
  const turnTimer = useRef(0);
  const [menu, setMenu] = useState<Ayah | null>(null);
  const [tafsir, setTafsir] = useState<Ayah | null>(null);
  const [app, setApp] = useState(false);
  const [surah, setSurah] = useState(() => SURAHS.filter(s => s.page <= page).pop() ?? SURAHS[0]);

  useLayoutEffect(() => {
    const el = area.current;
    if (!el) return;
    const measure = () => {
      const { clientWidth, clientHeight } = el;
      // On wide screens the page keeps a book's shape
      setBox({ width: Math.floor(Math.min(clientWidth, Math.max(320, clientHeight * 0.68))), height: clientHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The surah of the page's first ayah, as in the app; the pages around it are fetched ahead
  useEffect(() => {
    let live = true;
    loadPage(String(page)).then(
      loaded => {
        const first = Number(Object.keys(loaded.t)[0].split(':')[0]);
        if (live) setSurah(SURAHS[first - 1]);
        [page + 2, page - 2].filter(n => n >= 1 && n <= PAGE_COUNT).forEach(n => loadPage(String(n)).catch(() => undefined));
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, [page]);

  useEffect(() => () => window.clearTimeout(turnTimer.current), []);

  /** `by`: 1 for the next page (to the left, as in a mushaf), -1 for the one before, 0 to go back in place */
  const turn = useCallback(
    (by: -1 | 0 | 1) => {
      if (turnTimer.current) return;
      const to = page + by;
      const target = to >= 1 && to <= PAGE_COUNT ? by : 0;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const finish = () => {
        turnTimer.current = 0;
        setTurning(false);
        setOffset(0);
        if (target) onPage(to);
      };
      if (still) return finish();
      setTurning(true);
      setOffset(target * box.width);
      turnTimer.current = window.setTimeout(finish, TURN_MS);
    },
    [page, box.width, onPage],
  );

  const sheetOpen = menu !== null || tafsir !== null || app;
  useEffect(() => {
    if (sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') turn(1);
      if (e.key === 'ArrowRight') turn(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [turn, sheetOpen]);

  const onDown = (e: PointerEvent) => {
    if (turnTimer.current || !e.isPrimary || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, at: e.timeStamp, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !e.isPrimary) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const edge = (dx > 0 && page === PAGE_COUNT) || (dx < 0 && page === 1);
    setOffset(edge ? dx / 4 : dx);
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const dx = e.clientX - d.x;
    const quick = Math.abs(dx) > 30 && e.timeStamp - d.at < 250;
    turn(e.type === 'pointerup' && (quick || Math.abs(dx) > box.width * 0.25) ? (dx > 0 ? 1 : -1) : 0);
  };

  const name = lang === 'ar' ? surah.name : surah.englishName;
  const pages = [page - 1, page, page + 1].filter(n => n >= 1 && n <= PAGE_COUNT);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-[#0B1120]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <header className="flex items-center gap-2 bg-gradient-to-b from-[#0A2318] to-[#0B1120] px-3 py-2 pt-[calc(0.5rem+env(safe-area-inset-top))] sm:px-4">
        <button type="button" onClick={onIndex} aria-label={tr.back} className={iconButton}>
          <ArrowRight aria-hidden="true" className="h-5 w-5 ltr:rotate-180" />
        </button>
        <h1 className="min-w-0 flex-1 truncate px-1 text-lg font-bold leading-relaxed text-white">
          <span className="sr-only">{tr.title}: </span>
          {name}
        </h1>
        <button type="button" onClick={() => setApp(true)} aria-label={`${tr.zoom} (${tr.inApp})`} className={`${iconButton} max-[359px]:hidden`}>
          <ZoomIn aria-hidden="true" className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => setApp(true)} aria-label={`${tr.fullScreen} (${tr.inApp})`} className={`${iconButton} max-[359px]:hidden`}>
          <Maximize aria-hidden="true" className="h-5 w-5" />
        </button>
        <button type="button" onClick={onIndex} aria-label={tr.index} className={iconButton}>
          <List aria-hidden="true" className="h-5 w-5" />
        </button>
        <p aria-live="polite" className="shrink-0 rounded-[10px] bg-[#1A3D28] px-2.5 py-1 font-sans text-sm font-medium text-[#2ECC71]">
          <span className="sr-only">{tr.pageOf(page)}</span>
          <span aria-hidden="true" dir="ltr">{page} / 604</span>
        </p>
      </header>

      <div className="relative min-h-0 flex-1">
        <button type="button" onClick={() => turn(1)} disabled={page === PAGE_COUNT} aria-label={tr.next} className={`${sideButton} left-6`}>
          <ChevronLeft aria-hidden="true" className="h-7 w-7" />
        </button>
        <button type="button" onClick={() => turn(-1)} disabled={page === 1} aria-label={tr.previous} className={`${sideButton} right-6`}>
          <ChevronRight aria-hidden="true" className="h-7 w-7" />
        </button>
        <div
          ref={area}
          dir="ltr"
          className="mx-auto h-full w-full touch-pan-y select-none overflow-hidden [touch-action:pan-y_pinch-zoom] lg:w-[calc(100%-12rem)]"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onClickCapture={e => {
            // A swipe is not a tap on an ayah
            if (offset !== 0 || turnTimer.current) e.stopPropagation();
          }}
        >
          <div className="relative mx-auto h-full overflow-hidden" style={{ width: box.width || '100%' }}>
            {box.width > 0 &&
              pages.map(n => {
                // The two framed pages fill the space, the others have a small margin
                const [mx, my] = n <= 2 ? [0, 0] : [8, 6];
                return (
                  <div
                    key={n}
                    className="absolute inset-0"
                    style={{
                      padding: `${my}px ${mx}px`,
                      transform: `translateX(${(page - n) * box.width + offset}px)`,
                      transition: turning ? `transform ${TURN_MS}ms ease-out` : 'none',
                      visibility: n === page || offset !== 0 ? 'visible' : 'hidden',
                    }}
                  >
                    <MushafPage
                      number={n}
                      width={box.width - mx * 2}
                      height={box.height - my * 2}
                      lang={lang}
                      current={n === page}
                      highlight={n === page ? menu ?? tafsir : null}
                      onAyah={setMenu}
                      onApp={() => setApp(true)}
                    />
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      <div className="px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-1.5">
        <button
          type="button"
          onClick={() => setApp(true)}
          className="mx-auto flex min-h-14 w-full max-w-xl items-center gap-3 rounded-2xl border border-[#2E7D4F]/60 bg-[#0D2118] px-3 text-start transition-colors hover:bg-[#12301F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2ECC71]"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2ECC71] text-[#0A1A12]">
            <Play aria-hidden="true" className="h-5 w-5 fill-current" />
          </span>
          <span className="flex-1 text-base font-medium text-white">{tr.listen}</span>
          <span className="shrink-0 rounded-full bg-[#D4AF37]/15 px-3 py-0.5 text-sm text-[#E9CB6B]">{tr.inApp}</span>
        </button>
      </div>

      <AyahMenu
        lang={lang}
        ayah={menu}
        onClose={() => setMenu(null)}
        onTafsir={() => {
          setTafsir(menu);
          setMenu(null);
        }}
        onIndex={onIndex}
        onLocked={() => {
          setMenu(null);
          setApp(true);
        }}
      />
      <TafsirSheet lang={lang} page={page} ayah={tafsir} onClose={() => setTafsir(null)} />
      <DownloadDialog
        lang={lang}
        open={app}
        onOpenChange={setApp}
        emblem={<Play aria-hidden="true" className="mx-auto h-10 w-10 fill-[#E6C25A] text-[#E6C25A]" />}
        title={tr.appTitle}
        text={tr.appText}
      />
    </div>
  );
};

export default Reader;
