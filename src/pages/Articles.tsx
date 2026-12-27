import ArticleCards from '@/components/ArticleCards';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { ARTICLES } from '@/lib/articles';

const Articles = () => (
  <div className="relative min-h-screen bg-background grain" dir="rtl">
    <Navbar lang="ar" />
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-32 lg:px-20 xl:px-6">
      <header className="mb-10 text-center">
        <h1 className="pt-5 text-4xl font-bold leading-[1.5] text-gradient-gold md:text-6xl md:leading-[1.4]">مقالات سُكُون</h1>
        <p className="mx-auto mt-3 max-w-xl text-xl leading-[1.8] text-foreground/75">إجابات قصيرة عن الصلاة والقبلة والقرآن ورمضان، ومع كل حكم مصدره.</p>
      </header>
      <ArticleCards articles={ARTICLES} heading="h2" />
    </main>
    <Footer lang="ar" />
  </div>
);

export default Articles;
