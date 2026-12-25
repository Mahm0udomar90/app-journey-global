import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Lang, t } from '@/lib/i18n';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import screenshot1 from '@/assets/screenshots/screenshot-1.webp';
import screenshot2 from '@/assets/screenshots/screenshot-2.webp';
import screenshot3 from '@/assets/screenshots/screenshot-3.webp';
import screenshot4 from '@/assets/screenshots/screenshot-4.webp';
import screenshot5 from '@/assets/screenshots/screenshot-5.webp';
import screenshot6 from '@/assets/screenshots/screenshot-6.webp';
import screenshot7 from '@/assets/screenshots/screenshot-7.webp';
import screenshot8 from '@/assets/screenshots/screenshot-8.webp';
import screenshot9 from '@/assets/screenshots/screenshot-9.webp';
import screenshot10 from '@/assets/screenshots/screenshot-10.webp';
import screenshot11 from '@/assets/screenshots/screenshot-11.webp';
import screenshot12 from '@/assets/screenshots/screenshot-12.webp';
import screenshot13 from '@/assets/screenshots/screenshot-13.webp';
import screenshot14 from '@/assets/screenshots/screenshot-14.webp';

interface ScreenshotsSectionProps {
  lang: Lang;
}

const screenshots = [
  { src: screenshot1, alt: { ar: 'الشاشة الرئيسية ومواقيت الصلاة', en: 'Home & Prayer Times' } },
  { src: screenshot2, alt: { ar: 'رحلة رمضان', en: 'Ramadan Journey' } },
  { src: screenshot3, alt: { ar: 'القراء', en: 'Quran Reciters' } },
  { src: screenshot4, alt: { ar: 'خيارات الآية في المصحف', en: 'Verse Options in the Mushaf' } },
  { src: screenshot5, alt: { ar: 'تصميم الآية', en: 'Verse Design' } },
  { src: screenshot6, alt: { ar: 'ختمة القرآن', en: 'Quran Khatma Plan' } },
  { src: screenshot7, alt: { ar: 'تحدي المليون صلاة على النبي', en: 'Million Salawat Challenge' } },
  { src: screenshot8, alt: { ar: 'تحديات سكون والختمة', en: 'Sukun Challenges & Khatma' } },
  { src: screenshot9, alt: { ar: 'تحديات سكون', en: 'Sukun Challenges' } },
  { src: screenshot10, alt: { ar: 'المزيد من تحديات سكون', en: 'More Sukun Challenges' } },
  { src: screenshot11, alt: { ar: 'اسأل سكون والمكتبة الإسلامية', en: 'Ask Sukun & Islamic Library' } },
  { src: screenshot12, alt: { ar: 'كتب الحديث', en: 'Hadith Books' } },
  { src: screenshot13, alt: { ar: 'أدوات التطبيق', en: 'App Tools' } },
  { src: screenshot14, alt: { ar: 'وجه سكون لساعات Wear OS', en: 'Sukun Watch Face for Wear OS' } },
];

// Scroll distance (in % of the screen height) needed to move from one screenshot to the next
const SCROLL_PER_SHOT = 28;

const ScreenshotsSection = ({ lang }: ScreenshotsSectionProps) => {
  const tr = t(lang);
  const isRtl = lang === 'ar';
  const [activeIndex, setActiveIndex] = useState(0);
  const [spread, setSpread] = useState(200);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<number | null>(null);
  const targetTimer = useRef<number>();

  // The stage stays pinned while the section scrolls past; scroll progress picks the active screenshot.
  useEffect(() => {
    let preloaded = false;

    const update = () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;
      setSpread(window.innerWidth < 768 ? 100 : 200);

      const { top } = section.getBoundingClientRect();
      const distance = section.offsetHeight - stage.offsetHeight;
      const progress = Math.min(1, Math.max(0, -top / distance));
      setActiveIndex(Math.round(progress * (screenshots.length - 1)));

      // Load every screenshot shortly before the gallery appears so fast scrolling shows no blanks
      if (!preloaded && top < window.innerHeight * 2) {
        preloaded = true;
        screenshots.forEach(shot => {
          new Image().src = shot.src;
        });
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.clearTimeout(targetTimer.current);
    };
  }, []);

  // Arrows, dots and clicks move the page scroll, so they always agree with the scroll position
  const goTo = (index: number) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const last = screenshots.length - 1;
    const next = (index + screenshots.length) % screenshots.length;
    const start = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - stage.offsetHeight;
    const isNear = Math.abs(next - activeIndex) <= 2;

    targetRef.current = next;
    window.clearTimeout(targetTimer.current);
    targetTimer.current = window.setTimeout(() => {
      targetRef.current = null;
    }, 600);

    window.scrollTo({ top: start + (next / last) * distance, behavior: isNear ? 'smooth' : 'auto' });
  };

  const step = (delta: number) => goTo((targetRef.current ?? activeIndex) + delta);

  return (
    <section
      id="screenshots"
      ref={sectionRef}
      className="relative"
      style={{ height: `calc(100svh + ${(screenshots.length - 1) * SCROLL_PER_SHOT}vh)` }}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center pt-20 pb-4">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/[0.04] blur-[150px]" />

      <div className="container relative mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-6"
        >
          <div className="ornament-line mb-3 mx-auto max-w-xs [@media(max-height:700px)]:hidden">
            <span className="text-primary/60 text-lg">✦</span>
          </div>
          <h2 className="text-3xl md:text-5xl leading-[1.4] md:leading-[1.4] font-bold text-gradient-gold mb-2 [@media(max-height:480px)]:hidden">
            {tr.screenshots.title}
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto [@media(max-height:700px)]:hidden">
            {tr.screenshots.subtitle}
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center">
          {/* Nav buttons */}
          <button
            onClick={() => step(-1)}
            className="absolute z-20 left-0 md:left-8 w-12 h-12 rounded-full bg-glass-premium flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary/30 transition-all duration-300"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => step(1)}
            className="absolute z-20 right-0 md:right-8 w-12 h-12 rounded-full bg-glass-premium flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary/30 transition-all duration-300"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Screenshots display */}
          <div className="relative w-full flex items-center justify-center h-[min(395px,calc(100svh-310px))] md:h-[min(526px,calc(100svh-310px))] [@media(max-height:700px)]:h-[calc(100svh-235px)] [@media(max-height:480px)]:h-[calc(100svh-150px)]">
            {screenshots.map((shot, i) => {
              const offset = i - activeIndex;
              const wrappedOffset =
                ((offset + screenshots.length + Math.floor(screenshots.length / 2)) % screenshots.length) -
                Math.floor(screenshots.length / 2);
              const isActive = wrappedOffset === 0;
              const absOffset = Math.abs(wrappedOffset);

              if (absOffset > 2) return null;

              return (
                <motion.div
                  key={i}
                  className="absolute cursor-pointer"
                  onClick={() => goTo(i)}
                  animate={{
                    x: wrappedOffset * spread,
                    scale: isActive ? 1 : 0.75 - absOffset * 0.05,
                    zIndex: 10 - absOffset,
                    opacity: isActive ? 1 : 0.5 - absOffset * 0.15,
                    rotateY: wrappedOffset * -5,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    className={`relative rounded-3xl overflow-hidden transition-shadow duration-500 ${
                      isActive
                        ? 'shadow-[0_0_80px_hsl(43_75%_55%/0.2)]'
                        : 'shadow-lg'
                    }`}
                  >
                    {/* Gold border for active */}
                    {isActive && (
                      <div className="absolute inset-0 rounded-3xl border-2 border-primary/30 z-10 pointer-events-none" />
                    )}
                    <img
                      src={shot.src}
                      alt={shot.alt[lang]}
                      width={576}
                      height={1185}
                      className="h-[min(395px,calc(100svh-310px))] md:h-[min(526px,calc(100svh-310px))] [@media(max-height:700px)]:h-[calc(100svh-235px)] [@media(max-height:480px)]:h-[calc(100svh-150px)] w-auto max-w-none rounded-3xl"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? 'w-8 bg-primary'
                  : 'bg-foreground/20 hover:bg-foreground/40'
              }`}
              aria-label={`Screenshot ${i + 1}`}
            />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};

export default ScreenshotsSection;
