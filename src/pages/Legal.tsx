import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { type Lang, t } from '@/lib/i18n';
import legal from '@/lib/legal.json';

export type LegalPage = 'privacy' | 'terms';

/** The privacy policy or the terms of use, in the language of the site. The texts are our own HTML, in legal.json */
const Legal = ({ page, lang }: { page: LegalPage; lang: Lang }) => (
  <div className="relative min-h-screen bg-background" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <Navbar lang={lang} />
    <main className="mx-auto max-w-3xl px-5 pb-16 pt-28">
      <h1 className="pb-4 text-3xl font-bold leading-[1.5] text-gradient-gold md:text-4xl md:leading-[1.5]">
        {t(lang).footer[page === 'privacy' ? 'privacyTitle' : 'termsTitle']}
      </h1>
      <div
        className="legal"
        dangerouslySetInnerHTML={{ __html: legal[page][lang] }}
      />
    </main>
    <Footer lang={lang} />
  </div>
);

export default Legal;
