// Runs after the build: writes one complete HTML file per page and language, plus sitemap.xml and 404.html
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const { headTags, langsOf, pagePath, PAGES, render, sitemap } = await import('../dist-ssr/entry-server.js');
const base = process.env.BASE_PATH || '/';
const template = readFileSync('dist/index.html', 'utf8');

const write = (file, path, page, lang) => {
  const html = template
    .replace('<html lang="ar">', () => `<html lang="${lang}">`)
    .replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => headTags(page, lang))
    .replace('<div id="root"></div>', () => `<div id="root"${page === 'notFound' ? ' data-fresh' : ''}>${render(path, base)}</div>`);
  if (!html.includes('<h1')) throw new Error(`${file} was written without its content`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

for (const page of PAGES) {
  for (const lang of langsOf(page)) {
    const path = pagePath(page, lang);
    write(`dist${path}index.html`, path, page, lang);
  }
}
write('dist/404.html', '/not-found', 'notFound', 'ar');
writeFileSync('dist/sitemap.xml', sitemap());
rmSync('dist-ssr', { recursive: true });
