import HajjJourney from '@/components/HajjJourney';
import { hajjText } from '@/lib/hajj';
import type { Lang } from '@/lib/i18n';

const HajjSection = ({ lang }: { lang: Lang }) => (
  <section id="hajj" className="relative py-24" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 className="pb-2 text-center text-4xl font-bold leading-[1.5] text-gradient-gold md:text-5xl md:leading-[1.5]">{hajjText[lang].title}</h2>
      <p className="mb-8 mt-2 text-center text-xl leading-[1.8] text-foreground/80">{hajjText[lang].intro}</p>
      <HajjJourney lang={lang} />
    </div>
  </section>
);

export default HajjSection;
