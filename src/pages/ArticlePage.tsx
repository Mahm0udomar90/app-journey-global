import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import ArticleCards from '@/components/ArticleCards';
import { KhatmaTool, NightTool } from '@/components/ArticleTools';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { ARTICLES, articleDate, type Article, type Block } from '@/lib/articles';
import { pagePath } from '@/lib/seo';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun';

/** **bold**, and [2] as a link to the second source */
const Text = ({ children }: { children: string }) => (
  <>
    {children.replace(/ (\[\d\])([.:،])/g, '$2$1').split(/(\*\*[^*]+\*\*|\[\d\])/).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i} className="font-bold text-primary">{part.slice(2, -2)}</strong>;
      if (/^\[\d\]$/.test(part)) {
        const n = part[1];
        return <a key={i} href={`#source-${n}`} aria-label={`المصدر ${n}`} className="inline-block px-1 align-super font-sans text-xs text-secondary hover:text-primary">{n}</a>;
      }
      return <Fragment key={i}>{part}</Fragment>;
    })}
  </>
);

const BlockView = ({ block }: { block: Block }) => {
  if ('h' in block) return <h2 className="mb-3 mt-12 text-3xl font-bold leading-[1.6] text-foreground">{block.h}</h2>;
  if ('p' in block) return <p className="my-4"><Text>{block.p}</Text></p>;
  if ('note' in block) return <p className="my-6 rounded-2xl bg-secondary/10 p-5"><Text>{block.note}</Text></p>;
  if ('tool' in block) return block.tool === 'night' ? <NightTool /> : <KhatmaTool />;
  if ('link' in block) {
    return (
      <p className="my-6">
        <Link to={block.link.to} className="flex min-h-14 items-center justify-center rounded-2xl border border-primary/40 px-5 py-3 text-center font-bold leading-[1.6] text-primary transition-colors hover:bg-primary/10">
          {block.link.text}
        </Link>
      </p>
    );
  }
  if ('list' in block) {
    const List = block.numbered ? 'ol' : 'ul';
    return (
      <List className={`my-4 space-y-3 ps-7 marker:text-primary ${block.numbered ? 'list-decimal marker:font-sans marker:text-base' : 'list-disc'}`}>
        {block.list.map(item => <li key={item} className="ps-1"><Text>{item}</Text></li>)}
      </List>
    );
  }
  const { head, rows } = block.table;
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-primary/25" tabIndex={0} role="region" aria-label={head.join('، ')}>
      <table className="w-full text-start text-lg leading-[1.7]">
        <thead>
          <tr className="bg-primary text-primary-foreground">{head.map(cell => <th key={cell} scope="col" className="px-3 py-2.5 text-start font-bold sm:px-4">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first} className="odd:bg-foreground/[0.04]">
              <th scope="row" className="px-3 py-2.5 text-start font-bold text-primary sm:px-4">{first}</th>
              {rest.map((cell, i) => <td key={i} className="px-3 py-2.5 sm:px-4">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ArticlePage = ({ article }: { article: Article }) => {
  const at = ARTICLES.indexOf(article);
  // Articles on the same subject first, then the ones after this
  const others = [...ARTICLES.slice(at + 1), ...ARTICLES.slice(0, at)]
    .sort((a, b) => Number(b.topic === article.topic) - Number(a.topic === article.topic))
    .slice(0, 3);

  return (
    <div className="relative min-h-screen bg-background grain" dir="rtl">
      <Navbar lang="ar" />
      <main className="px-5 pb-20 pt-28 lg:px-20 xl:px-6">
        <article className="mx-auto max-w-[43rem] text-xl leading-[2] text-foreground/90">
          <nav aria-label="مكانك في الموقع" className="text-base text-foreground/70">
            <Link to={pagePath('home', 'ar')} className="inline-block py-2 hover:text-primary">سُكُون</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link to={pagePath('articles', 'ar')} className="inline-block py-2 hover:text-primary">المقالات</Link>
          </nav>
          <h1 className="mt-1 pt-3 text-4xl font-bold leading-[1.5] text-gradient-gold md:text-5xl md:leading-[1.5]">{article.title}</h1>
          <p className="mt-2 text-base text-foreground/70">
            فريق سُكُون، <time dateTime={article.published}>{articleDate(article)}</time>
          </p>
          <p className="mt-6 rounded-2xl border border-primary/35 bg-primary/[0.07] p-5 text-xl leading-[1.9] text-foreground sm:p-6">{article.answer}</p>

          {article.body.map((block, i) => <BlockView key={i} block={block} />)}

          <section className="mt-12 border-t border-primary/20 pt-6">
            <h2 className="text-2xl font-bold">المصادر</h2>
            <ol className="mt-3 list-decimal space-y-2 ps-7 text-lg leading-[1.8] marker:font-sans marker:text-sm marker:text-primary">
              {article.sources.map(({ name, url }, i) => (
                <li key={url} id={`source-${i + 1}`} className="scroll-mt-28 ps-1">
                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-foreground/80 underline decoration-primary/40 underline-offset-8 hover:text-primary">{name}</a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-base leading-[1.8] text-foreground/70">وجدت خطأ في المقال؟ <Link to={pagePath('contact', 'ar')} className="text-primary underline underline-offset-4">أخبرنا لنصححه</Link>.</p>
          </section>

          <aside className="mt-10 rounded-3xl border border-primary/30 bg-card p-6 text-center sm:p-8">
            <p className="leading-[1.9]">{article.app}</p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-14 items-center rounded-2xl bg-primary px-6 py-2 text-xl leading-[1.6] font-bold text-primary-foreground transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              حمّل سُكُون مجانًا من Google Play
            </a>
          </aside>
        </article>

        <section className="mx-auto mt-16 max-w-6xl">
          <h2 className="mb-6 text-center text-3xl font-bold">اقرأ أيضًا</h2>
          <ArticleCards articles={others} />
        </section>
      </main>
      <Footer lang="ar" />
    </div>
  );
};

export default ArticlePage;
