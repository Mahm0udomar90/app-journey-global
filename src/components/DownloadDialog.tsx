import type { ReactNode } from 'react';
import StoreButtons from '@/components/StoreButtons';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import type { Lang } from '@/lib/i18n';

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

/** "Download the app" window: Google Play, and the App Store as coming soon */
const DownloadDialog = ({
  lang,
  open,
  onOpenChange,
  emblem,
  title,
  text,
  playUrl,
}: DownloadDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className="w-[calc(100%-2rem)] max-w-md gap-0 rounded-3xl border-[#E6C25A]/50 bg-gradient-to-b from-[#0E1F16] to-[#08120C] p-7 pt-9 text-center"
      >
        {emblem}
        <DialogTitle className={`mt-1 text-2xl font-bold leading-[1.6] ${goldText}`}>{title}</DialogTitle>
        <DialogDescription className="mt-2 text-base leading-relaxed text-[#D9DFD3]">{text}</DialogDescription>

        <StoreButtons lang={lang} playUrl={playUrl} className="mt-6 flex-col" />
      </DialogContent>
    </Dialog>
  );
};

export default DownloadDialog;
