import type { ReactNode } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Lang, t } from '@/lib/i18n';

interface DownloadDialogProps {
  lang: Lang;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  emblem: ReactNode;
  title: string;
  text: string;
  playUrl?: string;
}

const goldText = 'bg-gradient-to-b from-[#FFE98A] to-[#C9A227] bg-clip-text text-transparent';
const goldButton = 'bg-gradient-to-r from-[#C9A227] via-[#FFE98A] to-[#C9A227] text-[#1A1405]';

/** "Download the app" window: Google Play, and the App Store as coming soon */
const DownloadDialog = ({
  lang,
  open,
  onOpenChange,
  emblem,
  title,
  text,
  playUrl = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun',
}: DownloadDialogProps) => {
  const tr = t(lang).salawat;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className="w-[calc(100%-2rem)] max-w-md gap-0 rounded-3xl border-[#E6C25A]/50 bg-gradient-to-b from-[#0E1F16] to-[#08120C] p-7 pt-9 text-center"
      >
        {emblem}
        <DialogTitle className={`mt-1 text-2xl font-bold leading-[1.6] ${goldText}`}>{title}</DialogTitle>
        <DialogDescription className="mt-2 text-base leading-relaxed text-[#D9DFD3]">{text}</DialogDescription>

        <a
          href={playUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 flex items-center justify-center gap-3 rounded-2xl px-6 py-3 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${goldButton}`}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
          </svg>
          <span className="text-start leading-tight">
            <span className="block text-xs">{tr.downloadFrom}</span>
            <span className="block text-lg font-bold">Google Play</span>
          </span>
        </a>

        <button
          type="button"
          disabled
          className="mt-3 flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-2xl border border-white/20 px-6 py-3 text-white/60"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
            <path d="M18.71,19.5C17.88,20.5 17,21.4 15.66,21.41C14.32,21.42 13.87,20.62 12.35,20.62C10.83,20.62 10.33,21.39 9.05,21.42C7.77,21.45 6.76,20.42 5.93,19.42C4.25,17.39 2.97,13.72 4.7,11.17C5.56,9.9 6.9,9.12 8.34,9.1C9.63,9.08 10.85,9.95 11.63,9.95C12.41,9.95 13.89,8.88 15.44,9.06C16.06,9.09 17.61,9.31 18.62,10.71C18.53,10.77 16.58,11.9 16.6,14.27C16.63,17.11 19.1,18.05 19.12,18.06C19.1,18.11 18.78,19.18 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
          </svg>
          <span className="text-start leading-tight">
            <span className="block text-xs">{tr.soon}</span>
            <span className="block text-lg font-bold">App Store</span>
          </span>
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default DownloadDialog;
