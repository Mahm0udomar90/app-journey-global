import { useState } from 'react';
import { Pause, Play, Star } from 'lucide-react';
import { Lang, t } from '@/lib/i18n';

interface ReviewsSectionProps {
  lang: Lang;
}

// Opens the app's Google Play page with its reviews
const REVIEWS_URL = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun&showAllReviews=true';

// From the app's Google Play page (25 Dec 2026). Update when the rating there changes
const PLAY_RATING = '4.8';

// Real Google Play reviews, copied as written; "…" marks a shortened one.
// All of these are 5-star reviews, and every card shows 5 stars, so add only 5-star ones here.
// English versions of Arabic reviews are Google Play's own translations.
const reviews: Record<Lang, { name: string; date: string; text: string }[]> = {
  ar: [
    { name: 'Ahmed O.', date: '2026-06-18', text: 'بعد التحديثات الاخيرة صار التطبيق موسوعة اسلامية متكاملة.. أفضل تطبيق في هذه الفئة.. لا يكتفي بالاذان والبوصلة انما يرسم خريطة لأقرب مسجد …' },
    { name: 'Adel F.', date: '2026-09-30', text: 'ما شاء الله. تطبيق جيد جدا. ويعتبر رفيق كل مسلم فى كل شيء يحتاجه. جعله الله في ميزان حسناتكم.' },
    { name: 'lion memo', date: '2026-04-27', text: 'شامل كل حاجة ، المزيد من التوفيق يا بشمهندسين يا رب ، شكرا لتعبكم و مجهودكم الكبير و ربنا يجعله في ميزان حسناتكم يارب العالمين ❤️' },
    { name: 'Alaa B.', date: '2026-05-30', text: 'ماشاء الله من أجمل واسهل برامج الآذان والقرآن والذكر' },
    { name: 'النجم النابض', date: '2026-07-23', text: 'التطبيق الصراحه فوق الممتاز و يستاهل اكتر من مليون نجمه تحفه بمعنى كلمه و مفهوش ولا غلطه انصح الجميع بتحميله ❤️ …' },
    { name: 'كريم ا.', date: '2026-05-05', text: 'جميل جدا ورائع جزاكم الله خيرا ونفع بكم' },
    { name: 'Khaled A.', date: '2026-05-04', text: 'افضل برنامج للصلاة' },
    { name: 'صلاح ح.', date: '2026-05-16', text: 'بسم الله ماشاء الله رائع' },
    { name: 'هبه ر.', date: '2026-07-08', text: 'تجربه رائعه' },
    { name: 'خالد ا.', date: '2026-05-13', text: 'افضل تطبيق' },
    { name: 'ibrahim k.', date: '2026-12-24', text: 'تطبيق جيد جدا' },
    { name: 'Elhassan A.', date: '2026-11-30', text: 'perfect' },
  ],
  en: [
    { name: 'Ahmed O.', date: '2026-06-18', text: "After recent updates, the app has become a comprehensive Islamic encyclopedia—the best app in its category. It doesn't just provide the call to prayer (Adhan) and a compass; it also maps the nearest mosque …" },
    { name: 'Adel F.', date: '2026-09-30', text: "Masha'Allah (God has willed it). A very good application. It is a companion for every Muslim in everything they need. May God place it on the scale of your good deeds." },
    { name: 'lion memo', date: '2026-04-27', text: 'Comprehensive in every way, may God grant you continued success, engineers! Thank you for your hard work and great effort, and may God reward you abundantly. ❤️' },
    { name: 'Elhassan A.', date: '2026-11-30', text: 'perfect' },
    { name: 'النجم النابض', date: '2026-07-23', text: "Honestly, this app is beyond excellent and deserves more than a million stars. It's a masterpiece in every sense of the word, flawless. I recommend everyone download it. ❤️ …" },
    { name: 'Alaa B.', date: '2026-05-30', text: "Masha'Allah, one of the most beautiful and easiest programs for the call to prayer, Quran, and remembrance of God." },
    { name: 'Khaled A.', date: '2026-05-04', text: 'Best prayer program' },
    { name: 'كريم ا.', date: '2026-05-05', text: 'Very beautiful and wonderful, may God reward you and benefit others through you.' },
    { name: 'هبه ر.', date: '2026-07-08', text: 'A wonderful experience' },
    { name: 'ibrahim k.', date: '2026-12-24', text: 'Very good application' },
  ],
};

const avatarColors = ['bg-teal-700', 'bg-indigo-700', 'bg-rose-700', 'bg-amber-700', 'bg-sky-700', 'bg-purple-700'];

const ReviewsSection = ({ lang }: ReviewsSectionProps) => {
  const tr = t(lang).reviews;
  const isRtl = lang === 'ar';
  const [paused, setPaused] = useState(false);
  const formatDate = (date: string) =>
    new Intl.DateTimeFormat(isRtl ? 'ar-EG-u-nu-latn' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));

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
              {reviews[lang].map(({ name, date, text }, i) => (
                <li key={name} dir={isRtl ? 'rtl' : 'ltr'} className="w-72 md:w-80 shrink-0 text-start">
                  <a
                    href={REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isCopy ? -1 : undefined}
                    className="h-full rounded-2xl bg-[#1b2226] border border-white/10 p-5 flex flex-col gap-3 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-white text-lg font-semibold ${avatarColors[i % avatarColors.length]}`}
                      >
                        {name.charAt(0).toUpperCase()}
                      </span>
                      <span className="flex-1 font-semibold text-white/90"><bdi>{name}</bdi></span>
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-white/50" role="img" aria-label="Google Play">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                      </svg>
                    </span>
                    <span className="flex items-center gap-2">
                      <span role="img" aria-label={tr.fiveStars} className="flex gap-0.5 text-primary">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className="w-4 h-4 fill-current" aria-hidden="true" />
                        ))}
                      </span>
                      <time dateTime={date} suppressHydrationWarning className="text-sm text-white/60">{formatDate(date)}</time>
                    </span>
                    <span dir="auto" className="text-base leading-relaxed text-white/85">{text}</span>
                  </a>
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
          href={REVIEWS_URL}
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
