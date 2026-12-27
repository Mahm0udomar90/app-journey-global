import { Link } from 'react-router-dom';
import ArticleCards from '@/components/ArticleCards';
import { ARTICLES } from '@/lib/articles';
import { pagePath } from '@/lib/seo';

const ArticlesSection = () => (
  <section id="articles" className="relative py-24" dir="rtl">
    <div className="container mx-auto px-6">
      <h2 className="mb-10 text-center text-4xl font-bold leading-[1.5] text-gradient-gold md:text-5xl md:leading-[1.5]">مقالات تنفعك في يومك</h2>
      <ArticleCards articles={ARTICLES} />
      <p className="mt-8 text-center">
        <Link to={pagePath('articles', 'ar')} className="inline-flex min-h-12 items-center rounded-full border border-primary/40 px-7 text-lg font-bold text-primary transition-colors hover:bg-primary/10">
          كل المقالات
        </Link>
      </p>
    </div>
  </section>
);

export default ArticlesSection;
