import { useEffect, useState, type ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { BookOpen, Flag, Image as ImageIcon, List, Lock, Play, X, type LucideIcon } from 'lucide-react';
import type { Lang } from '@/lib/i18n';
import { loadPage, loadTafsir, SURAHS, type Ayah } from '@/lib/mushaf';
import { quranText } from '@/lib/quranText';

const Sheet = ({ lang, open, onClose, className, children }: { lang: Lang; open: boolean; onClose: () => void; className: string; children: ReactNode }) => (
  <Dialog.Root open={open} onOpenChange={next => !next && onClose()}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <Dialog.Content
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        aria-describedby={undefined}
        className={`fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-[28px] focus:outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom motion-reduce:animate-none ${className}`}
      >
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

interface AyahMenuProps {
  lang: Lang;
  ayah: Ayah | null;
  onClose: () => void;
  onTafsir: () => void;
  onIndex: () => void;
  onLocked: () => void;
}

/** The app's ayah menu: tafsir and the index work here, the rest open the app */
export const AyahMenu = ({ lang, ayah, onClose, onTafsir, onIndex, onLocked }: AyahMenuProps) => {
  const tr = quranText[lang];
  const options: { label: string; icon: LucideIcon; run?: () => void }[] = [
    { label: tr.tafsir, icon: BookOpen, run: onTafsir },
    { label: tr.startHere, icon: Play },
    { label: tr.endHere, icon: Flag },
    { label: tr.design, icon: ImageIcon },
    { label: tr.lockScreen, icon: Lock },
    { label: tr.index, icon: List, run: onIndex },
  ];
  const number = ayah ? (lang === 'ar' ? ayah[1].toLocaleString('ar-EG') : String(ayah[1])) : '';
  return (
    <Sheet lang={lang} open={ayah !== null} onClose={onClose} className="bg-[#061826] px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
      <span aria-hidden="true" className="mx-auto block h-1 w-8 rounded-full bg-[#7FD9B8]/60" />
      <Dialog.Title className="py-5 text-center text-xl font-bold leading-relaxed text-white">{tr.ayah(number)}</Dialog.Title>
      <div className="flex flex-col gap-2">
        {options.map(({ label, icon: Icon, run }) => (
          <button
            key={label}
            type="button"
            onClick={run ?? onLocked}
            className="flex min-h-[52px] items-center gap-4 rounded-[14px] border border-[#5DB79B]/45 px-5 text-start text-base text-white transition-colors hover:bg-[#5DB79B]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD9B8]"
          >
            <Icon aria-hidden="true" className={`h-5 w-5 shrink-0 ${run ? 'text-[#7FD9B8]' : 'text-[#7FD9B8]/55'}`} />
            <span className={`flex-1 ${run ? '' : 'text-white/75'}`}>{label}</span>
            {!run && <span className="shrink-0 rounded-full bg-[#D4AF37]/15 px-3 py-0.5 text-sm text-[#E9CB6B]">{tr.inApp}</span>}
          </button>
        ))}
        <button
          type="button"
          onClick={onClose}
          className="mt-2 min-h-12 rounded-[14px] border border-white/20 text-base text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD9B8]"
        >
          {tr.cancel}
        </button>
      </div>
    </Sheet>
  );
};

/** Tafsir Ibn Kathir for one ayah, as in the app */
export const TafsirSheet = ({ lang, page, ayah, onClose }: { lang: Lang; page: number; ayah: Ayah | null; onClose: () => void }) => {
  const tr = quranText[lang];
  const [state, setState] = useState<{ key: string; text: string; tafsir: string | null } | 'failed' | null>(null);
  const key = ayah?.join(':') ?? '';

  useEffect(() => {
    if (!key) return;
    let live = true;
    setState(null);
    Promise.all([loadPage(String(page)), loadTafsir(String(page))]).then(
      ([loaded, tafsir]) => live && setState({ key, text: loaded.t[key] ?? '', tafsir: tafsir[key] || null }),
      () => live && setState('failed'),
    );
    return () => {
      live = false;
    };
  }, [key, page]);

  const surah = ayah && SURAHS[ayah[0] - 1];
  return (
    <Sheet lang={lang} open={ayah !== null} onClose={onClose} className="bg-[#061810]">
      <span aria-hidden="true" className="block h-[3px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      <div className="sticky top-0 z-10 flex items-center justify-between bg-[#061810] px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0D2B18] text-[#D4AF37]">
            <BookOpen aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <Dialog.Title className="text-base font-bold leading-normal text-white">{tr.tafsirTitle}</Dialog.Title>
            {surah && <p className="text-sm text-[#8FAE9C]">{tr.tafsirPlace(lang === 'ar' ? surah.name : surah.englishName, ayah[1])}</p>}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={tr.close}
          className="grid h-11 w-11 place-items-center rounded-full text-[#8FAE9C] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      <div className="space-y-4 px-5 pb-[calc(1.75rem+env(safe-area-inset-bottom))]">
        {state === 'failed' ? (
          <p className="py-10 text-center text-base text-[#D4EAD8]">{tr.tafsirFailed}</p>
        ) : state === null ? (
          <p role="status" className="py-10 text-center text-base text-[#8FAE9C]">{tr.loading}</p>
        ) : (
          <>
            <p lang="ar" dir="rtl" className="rounded-2xl bg-[#0A2E1A] p-4 text-center font-arabic text-2xl leading-[1.9] text-white">
              {state.text}
            </p>
            <p lang="ar" dir="rtl" className="whitespace-pre-line rounded-2xl bg-[#0A1F14] p-[18px] text-start font-arabic text-lg leading-[1.9] text-[#D4EAD8]">
              {state.tafsir ?? tr.tafsirNone}
            </p>
          </>
        )}
      </div>
    </Sheet>
  );
};
