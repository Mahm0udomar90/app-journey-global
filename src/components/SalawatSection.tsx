import { useEffect, useRef, useState } from 'react';
import DownloadDialog from '@/components/DownloadDialog';
import { Lang, t } from '@/lib/i18n';
import { FALLBACK_CHALLENGE, fetchChallenge, HADITHS, type SalawatChallenge } from '@/lib/salawat';

interface SalawatSectionProps {
  lang: Lang;
}

// The app reads "utm_source=salawat" after its first install and opens on the challenge card
const PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.mahmoud.sukun&referrer=' +
  encodeURIComponent('utm_source=salawat&utm_content=&utm_term=');

const goldText = 'bg-gradient-to-b from-[#FFE98A] to-[#C9A227] bg-clip-text text-transparent';
const goldButton = 'bg-gradient-to-r from-[#C9A227] via-[#FFE98A] to-[#C9A227] text-[#1A1405]';

const splitTitle = (title: string) => {
  const words = title.trim().split(/\s+/);
  if (words.length < 4) return [title];
  const half = Math.floor(words.length / 2);
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')];
};

const StarPattern = () => {
  const points = [...Array(16)]
    .map((_, i) => {
      const angle = (Math.PI / 8) * i - Math.PI / 2;
      const radius = i % 2 === 0 ? 11 : 5;
      return `${(14 + radius * Math.cos(angle)).toFixed(2)},${(14 + radius * Math.sin(angle)).toFixed(2)}`;
    })
    .join(' ');
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-x-0 top-0 w-full h-[45%] opacity-[0.16] [mask-image:linear-gradient(#000,transparent)]"
    >
      <pattern id="salawat-stars" width="28" height="28" patternUnits="userSpaceOnUse">
        <polygon points={points} fill="none" stroke="#E6C25A" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#salawat-stars)" />
    </svg>
  );
};

const SalawatSection = ({ lang }: SalawatSectionProps) => {
  const tr = t(lang).salawat;
  const isRtl = lang === 'ar';
  const dir = isRtl ? 'rtl' : 'ltr';
  const sectionRef = useRef<HTMLElement>(null);
  const [challenge, setChallenge] = useState<SalawatChallenge | null>(FALLBACK_CHALLENGE);
  const [inView, setInView] = useState(false);
  const [hadith, setHadith] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '300px' });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Live numbers: read when the card is near the screen, then once a minute while it stays there
  useEffect(() => {
    if (!inView) return;
    const controller = new AbortController();
    const load = () => {
      if (document.hidden) return;
      fetchChallenge(controller.signal)
        .then(setChallenge)
        .catch(() => undefined); // keep the last known numbers
    };
    load();
    const timer = window.setInterval(load, 60_000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [inView]);

  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setHadith(i => (i + 1) % HADITHS.length), 12_000);
    return () => window.clearInterval(timer);
  }, [inView]);

  if (!challenge) return null;

  const { goal, total, participants } = challenge;
  const fraction = Math.min(1, total / goal);
  const totalText = String(total);
  const digits = totalText.padStart(3, '0');
  const leadingZeros = digits.length - totalText.length;
  const digitClass =
    digits.length <= 3
      ? 'text-7xl sm:text-8xl h-28 sm:h-32'
      : digits.length <= 5
        ? 'text-5xl sm:text-6xl h-24'
        : 'text-3xl sm:text-5xl h-16 sm:h-20';
  const number = (n: number) => n.toLocaleString('en-US');

  return (
    <section id="salawat" ref={sectionRef} className="py-24 relative" dir={dir}>
      <div className="container mx-auto px-6">
        <div className="relative mx-auto max-w-lg overflow-hidden rounded-[28px] border-[1.5px] border-[#E6C25A]/70 bg-gradient-to-b from-[#0B1A12] via-[#0E1912] to-[#08120C] p-5 sm:p-7 shadow-[0_0_60px_rgba(230,194,90,0.12)]">
          <StarPattern />
          <div className="pointer-events-none absolute inset-1.5 rounded-[22px] border border-[#E6C25A]/20" />

          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <h2 className={`text-3xl sm:text-4xl font-extrabold leading-[1.5] sm:leading-[1.5] ${goldText}`}>
                {splitTitle(challenge.title[lang]).map(line => (
                  <span key={line} className="block">{line} </span>
                ))}
              </h2>
              <span aria-hidden="true" className={`shrink-0 text-5xl leading-[1.5] font-bold ${goldText}`}>ﷺ</span>
            </div>
            <p className="mt-1 text-base sm:text-lg leading-relaxed text-[#EEF1EA]/90">{challenge.desc[lang]}</p>

            {/* Counter */}
            <p className="sr-only">{`${number(total)} / ${number(goal)}`}</p>
            <div aria-hidden="true" dir="ltr" className="mt-5 flex gap-2">
              {digits.split('').map((digit, i) => {
                const active = i >= leadingZeros;
                return (
                  <div
                    key={digits.length - i}
                    className={`relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl border-[1.5px] font-sans font-black leading-none bg-[linear-gradient(#16261C,#0C170F_50%,#070E09_50%,#0E1A12)] ${digitClass} ${
                      active ? 'salawat-tile border-[#F6DE80]' : 'border-[#E6C25A]/40'
                    }`}
                  >
                    <span
                      key={digit}
                      className={`salawat-digit bg-gradient-to-b from-[#FFF3B8] via-[#FFE98A] to-[#C9A227] bg-clip-text text-transparent ${
                        active ? 'drop-shadow-[0_0_14px_rgba(255,233,138,0.6)]' : 'opacity-35'
                      }`}
                    >
                      {digit}
                    </span>
                    <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 border-b border-[#E6C25A]/45 bg-black/85" />
                  </div>
                );
              })}
            </div>

            {/* Progress */}
            <div dir="ltr" className="relative mt-5 h-6">
              <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 overflow-hidden rounded-full border-[1.5px] border-[#E6C25A]/80 bg-[#07100B]">
                <div className="h-full bg-gradient-to-r from-[#C9A227] to-[#FFE98A]" style={{ width: `${fraction * 100}%` }} />
              </div>
              <div
                className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-[1.5px] border-[#E6C25A] bg-[radial-gradient(#fff,#FFE98A_55%,#C9A227)] shadow-[0_0_22px_7px_rgba(255,233,138,0.45)]"
                style={{ left: `calc((100% - 1.25rem) * ${fraction})` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-sm">
              <span className="font-bold text-[#E6C25A]">{tr.goal} {number(goal)}</span>
              <span className="text-[#B4BFB0]">{number(participants)} {tr.participants}</span>
              <span dir="ltr" className="font-bold text-[#E6C25A]">{Math.floor(fraction * 100)}%</span>
            </div>

            {/* Hadiths: stacked in one place, so the card keeps its height when they change */}
            <div className="mt-5 grid items-center rounded-[18px] border border-[#E6C25A]/30 bg-[#E6C25A]/[0.06] px-4 py-3 text-center">
              {HADITHS.map((item, i) => (
                <figure
                  key={i}
                  aria-hidden={i !== hadith}
                  className={`[grid-area:1/1] transition-opacity duration-700 ${i === hadith ? 'opacity-100' : 'opacity-0'}`}
                >
                  <blockquote className="text-base leading-loose text-[#D9DFD3]">
                    {isRtl ? `«${item.ar.text}»` : `“${item.en.text}”`}
                  </blockquote>
                  <figcaption className="mt-1 text-sm text-[#A3AEA0]">{item[lang].source}</figcaption>
                </figure>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`mt-5 min-h-14 w-full rounded-[18px] px-4 py-3 text-lg font-extrabold transition-transform hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${goldButton}`}
            >
              {tr.join}
            </button>
            <p className="mt-2 text-center text-sm text-[#A3AEA0]">{tr.once}</p>
          </div>
        </div>
      </div>

      <DownloadDialog
        lang={lang}
        open={open}
        onOpenChange={setOpen}
        emblem={<span aria-hidden="true" className={`mx-auto text-5xl leading-[1.5] font-bold ${goldText}`}>ﷺ</span>}
        title={tr.dialogTitle}
        text={tr.dialogText}
        playUrl={PLAY_URL}
      />
    </section>
  );
};

export default SalawatSection;
