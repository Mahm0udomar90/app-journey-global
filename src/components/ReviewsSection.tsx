import { useState } from 'react';
import { Pause, Play, Star } from 'lucide-react';
import { Lang, t } from '@/lib/i18n';

interface ReviewsSectionProps {
  lang: Lang;
}

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun';

// From the app's Google Play page (25 Dec 2026). Update when the rating there changes
const PLAY_RATING = '4.8';

// Real Google Play reviews, copied as written; "…" marks a shortened one.
// All of these are 5-star reviews, and every card shows 5 stars, so add only 5-star ones here.
// English versions of Arabic reviews are Google Play's own translations.
const reviews: Record<Lang, { name: string; text: string }[]> = {
  ar: [
    { name: 'Alaa B.', text: 'ماشاء الله من أجمل واسهل برامج الآذان والقرآن والذكر' },
    { name: 'النجم النابض', text: 'التطبيق الصراحه فوق الممتاز و يستاهل اكتر من مليون نجمه تحفه بمعنى كلمه و مفهوش ولا غلطه انصح الجميع بتحميله ❤️ …' },
    { name: 'كريم ا.', text: 'جميل جدا ورائع جزاكم الله خيرا ونفع بكم' },
    { name: 'Khaled A.', text: 'افضل برنامج للصلاة' },
    { name: 'صلاح ح.', text: 'بسم الله ماشاء الله رائع' },
    { name: 'هبه ر.', text: 'تجربه رائعه' },
    { name: 'خالد ا.', text: 'افضل تطبيق' },
    { name: 'Elhassan A.', text: 'perfect' },
  ],
  en: [
    { name: 'Adel F.', text: "Masha'Allah (God has willed it). A very good application. It is a companion for every Muslim in everything they need. May God place it on the scale of your good deeds." },
    { name: 'lion memo', text: 'Comprehensive in every way, may God grant you continued success, engineers! Thank you for your hard work and great effort, and may God reward you abundantly. ❤️' },
    { name: 'Elhassan A.', text: 'perfect' },
    { name: 'النجم النابض', text: "Honestly, this app is beyond excellent and deserves more than a million stars. It's a masterpiece in every sense of the word, flawless. I recommend everyone download it. ❤️ …" },
    { name: 'Alaa B.', text: "Masha'Allah, one of the most beautiful and easiest programs for the call to prayer, Quran, and remembrance of God." },
    { name: 'Khaled A.', text: 'Best prayer program' },
    { name: 'كريم ا.', text: 'Very beautiful and wonderful, may God reward you and benefit others through you.' },
    { name: 'هبه ر.', text: 'A wonderful experience' },
  ],
};

const ReviewsSection = ({ lang }: ReviewsSectionProps) => {
  const tr = t(lang).reviews;
  const isRtl = lang === 'ar';
  const [paused, setPaused] = useState(false);

  return (
    <section id="reviews" className="py-24 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container relative mx-auto px-6 text-center mb-10">
        <h2 className="text-3xl md:text-5xl leading-[1.4] md:leading-[1.4] font-bold text-gradient-gold mb-2">{tr.title}</h2>
        <p className="inline-flex items-center gap-2 text-foreground/70">
          <Star className="w-5 h-5 fill-current text-primary" aria-hidden="true" />
          <span className="font-bold text-primary">{PLAY_RATING}</span>
          {tr.source}
        </p>
      </div>

      {/* The list is shown twice so the loop has no visible seam; the copy is hidden from screen readers */}
      <div className="reviews-viewport lg:mx-16" dir="ltr">
        <div className="reviews-track" style={paused ? { animationPlayState: 'paused' } : undefined}>
          {[false, true].map(isCopy => (
            <ul key={String(isCopy)} aria-hidden={isCopy} className={`flex gap-4 pr-4 ${isCopy ? 'reviews-copy' : ''}`}>
              {reviews[lang].map(({ name, text }) => (
                <li
                  key={name}
                  dir={isRtl ? 'rtl' : 'ltr'}
                  className="w-72 md:w-80 shrink-0 rounded-2xl bg-glass-premium p-6 flex flex-col gap-4 text-start"
                >
                  <div role="img" aria-label={tr.fiveStars} className="flex gap-1 text-primary">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p dir="auto" className="flex-1 text-base leading-relaxed text-foreground/85">{text}</p>
                  <p className="text-sm font-semibold text-primary"><bdi>{name}</bdi></p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container relative mx-auto px-6 mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? tr.play : tr.pause}
          title={paused ? tr.play : tr.pause}
          className="reviews-toggle w-11 h-11 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors"
        >
          {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5 rounded-full border border-primary/30 text-primary font-semibold hover:bg-primary/10 transition-colors"
        >
          {tr.all}
        </a>
      </div>
      {tr.note && <p className="mt-4 text-center text-xs text-foreground/50">{tr.note}</p>}
    </section>
  );
};

export default ReviewsSection;
