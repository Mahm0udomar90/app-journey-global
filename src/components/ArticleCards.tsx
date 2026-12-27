import { Link } from 'react-router-dom';
import { articlePage, type Article } from '@/lib/articles';
import { pagePath } from '@/lib/seo';

/** One card per article: its subject, title and what is in it */
const ArticleCards = ({ articles, heading: Heading = 'h3' }: { articles: Article[]; heading?: 'h2' | 'h3' }) => (
  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {articles.map(article => (
      <li key={article.slug} className="flex">
        <Link
          to={pagePath(articlePage(article.slug), 'ar')}
          className="group flex w-full flex-col rounded-2xl border border-primary/15 bg-card p-6 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="text-base text-secondary">{article.topic}</span>
          <Heading className="mt-1 text-2xl font-bold leading-[1.6] text-foreground transition-colors group-hover:text-primary">{article.title}</Heading>
          <p className="mt-2 flex-1 text-lg leading-[1.8] text-foreground/75">{article.description}</p>
          <span className="mt-4 text-lg font-bold text-primary">اقرأ المقال</span>
        </Link>
      </li>
    ))}
  </ul>
);

export default ArticleCards;
