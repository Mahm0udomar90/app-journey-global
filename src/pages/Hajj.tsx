import Footer from '@/components/Footer';
import HajjJourney from '@/components/HajjJourney';
import Navbar from '@/components/Navbar';
import { hajjText } from '@/lib/hajj';
import type { Lang } from '@/lib/i18n';

const Hajj = ({ lang }: { lang: Lang }) => (
  <div className="relative min-h-screen bg-background grain" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <Navbar lang={lang} />
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 lg:px-20 xl:px-6">
      <header className="mb-8 text-center">
        <h1 className="pb-2 pt-3 text-4xl font-bold leading-[1.5] text-gradient-gold md:text-6xl md:leading-[1.4]">{hajjText[lang].title}</h1>
        <p className="mt-2 text-xl leading-[1.8] text-foreground/80">{hajjText[lang].intro}</p>
      </header>
      <HajjJourney lang={lang} />
    </main>
    <Footer lang={lang} />
  </div>
);

export default Hajj;
