import { ARTICLES, articleOf, articlePage, type Article } from '@/lib/articles';
import { BUILD_DAY, ramadanOn, type Ramadan } from '@/lib/hijri';
import type { Lang } from '@/lib/i18n';
import { CITIES, ramadanPage } from '@/lib/ramadan';
import { gregorianYear } from '@/lib/ramadanText';

export const SITE_URL = 'https://sukunpray.com';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun';
const COVER = `${SITE_URL}/sukun-share.jpg`;

type StaticPage = 'home' | 'contact' | 'recitations' | 'quran' | 'hajj' | 'privacy' | 'terms';
export type PageKey = StaticPage | 'articles' | `articles/${string}` | 'ramadan' | `ramadan/${string}`;

/** Every page of the site: the build writes each one in its languages */
export const PAGES: PageKey[] = [
  'home', 'contact', 'recitations', 'quran', 'hajj', 'privacy', 'terms',
  ...CITIES.map(({ slug }) => ramadanPage(slug)),
  'articles', ...ARTICLES.map(({ slug }) => articlePage(slug)),
];

/** The articles are in Arabic only */
export const langsOf = (page: PageKey): Lang[] => (page.startsWith('articles') ? ['ar'] : ['ar', 'en']);

export const pagePath = (page: PageKey, lang: Lang) =>
  `${lang === 'en' ? '/en' : ''}${page === 'home' ? '' : `/${page}`}/`;

/** The same page in the other language */
export const otherLanguagePath = (pathname: string) => {
  const path = pathname.replace(/\/*$/, '/');
  if (path.startsWith('/articles/')) return '/en/';
  return /^\/en\//.test(path) ? path.slice(3) : `/en${path}`;
};

// When the iPhone version is live: update the descriptions here, operatingSystem below, and the "coming soon" buttons
const meta: Record<StaticPage, Record<Lang, { title: string; description: string }>> = {
  home: {
    ar: {
      title: 'سكون: مواقيت الصلاة والقبلة والأذان | تطبيق للأندرويد والآيفون',
      description:
        'تطبيق سُكُون على Google Play، وقريبًا على App Store. مواقيت صلاة دقيقة، القبلة، الأذان، القرآن الكريم والأذكار في تطبيق واحد مجاني.',
    },
    en: {
      title: 'Sukun: Prayer Times, Qibla & Athan App | Android & iPhone',
      description:
        'Sukun is on Google Play and coming soon to the App Store. Accurate prayer times, Qibla, Athan, the Holy Quran and Azkar in one free app.',
    },
  },
  contact: {
    ar: {
      title: 'تواصل معنا وحذف البيانات | تطبيق سكون',
      description: 'تواصل مع فريق تطبيق سُكُون لأي سؤال أو اقتراح، أو اطلب حذف حسابك وبياناتك من التطبيق.',
    },
    en: {
      title: 'Contact Us & Data Deletion | Sukun App',
      description: 'Contact the Sukun app team with a question or suggestion, or ask to have your account and data deleted.',
    },
  },
  quran: {
    ar: {
      title: 'قراءة القرآن الكريم مكتوبًا | المصحف الشريف مع التفسير | سكون',
      description: 'اقرأ المصحف الشريف كاملًا أونلاين مجانًا: 604 صفحات من مصحف المدينة، وفهرس السور الـ 114، وتفسير ابن كثير لكل آية.',
    },
    en: {
      title: 'Read the Quran Online | Madinah Mushaf with Tafsir | Sukun',
      description: 'Read the whole Quran online for free: the 604 pages of the Madinah Mushaf, an index of all 114 surahs and Tafsir Ibn Kathir in Arabic.',
    },
  },
  hajj: {
    ar: {
      title: 'مناسك العمرة والحج خطوة بخطوة | التمتع والقران والإفراد | سكون',
      description: 'خطوات العمرة بالترتيب، وأيام الحج من 8 إلى 13 ذي الحجة للمتمتع والقارن والمفرد، في مسار مرسوم. والشرح والأدعية والعدّادات في التطبيق.',
    },
    en: {
      title: "Umrah and Hajj Step by Step | Tamattu', Qiran, Ifrad | Sukun",
      description: 'The steps of umrah in order and the days of hajj from 8 to 13 Dhul-Hijjah, for each type of hajj. Full guidance and counters are in the app.',
    },
  },
  privacy: {
    ar: {
      title: 'سياسة الخصوصية | تطبيق سكون',
      description: 'البيانات التي يستخدمها تطبيق سُكون، وما يخرج من جهازك ومن يستلمه، ومدة الاحتفاظ به، وكيف تحذف حسابك وبياناتك.',
    },
    en: {
      title: 'Privacy Policy | Sukun App',
      description: 'What data the Sukun app uses, what leaves your device and who receives it, how long it is kept, and how to delete it.',
    },
  },
  terms: {
    ar: {
      title: 'شروط الاستخدام | تطبيق سكون',
      description: 'شروط استخدام تطبيق سُكون: المواقيت والقبلة، والمساعد الإسلامي، واشتراك سُكون PRO والإلغاء والاسترداد، والختمة الجماعية.',
    },
    en: {
      title: 'Terms of Use | Sukun App',
      description: 'Terms of use for the Sukun app: prayer times and Qibla, the Islamic assistant, Sukun PRO, cancelling and refunds, and group khatmahs.',
    },
  },
  recitations: {
    ar: {
      title: 'تلاوات القرآن الكريم بصوت أشهر القراء | تطبيق سكون',
      description:
        'تلاوات عطرة بصوت المنشاوي والحصري وعبد الباسط والعفاسي والسديس وغيرهم، مرتلة ومجوّدة. حمّل تطبيق سُكُون واستمع لقارئك المفضل.',
    },
    en: {
      title: 'Quran Recitations by Famous Reciters | Sukun App',
      description:
        'Quran recitations by Al-Minshawi, Al-Husary, Abdul Basit, Al-Afasy, Al-Sudais and more, in Murattal and Mujawwad. Listen in the Sukun app.',
    },
  },
};

const structuredData = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'SukunTeam',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
      email: 'salam@sukunpray.com',
      sameAs: [
        'https://www.facebook.com/profile.php?id=61582430369631',
        'https://www.instagram.com/sukun.prayertimes',
        'https://www.linkedin.com/company/sukun-prayer-times/',
        'https://www.tiktok.com/@sukun.prayertimes',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'سكون',
      alternateName: ['Sukun', 'سُكُون', 'sukunpray.com'],
      url: `${SITE_URL}/`,
      inLanguage: ['ar', 'en'],
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'MobileApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'Sukun – Prayer Times & Qibla',
      alternateName: 'سُكُون | القبلة والأذان',
      description: meta.home[lang].description,
      operatingSystem: 'Android',
      applicationCategory: 'LifestyleApplication',
      url: `${SITE_URL}${pagePath('home', lang)}`,
      downloadUrl: PLAY_STORE_URL,
      sameAs: PLAY_STORE_URL,
      image: COVER,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
});

const ramadanMeta = (page: PageKey, lang: Lang, ramadan: Ramadan) => {
  const city = CITIES.find(({ slug }) => ramadanPage(slug) === page) ?? CITIES[0];
  const name = city.name[lang];
  const year = gregorianYear(ramadan);
  const hijri = ramadan.hijriYear;
  if (lang === 'en') {
    return {
      title: `Ramadan ${year} Timetable ${name} | Suhoor & Iftar Times ${hijri}`,
      description: `Ramadan ${year} (${hijri} AH) imsakiya for ${name}, Egypt: Imsak, Fajr, Maghrib and all prayer times for 30 days. Share it or download it as an image.`,
    };
  }
  return {
    title:
      city.slug === 'cairo'
        ? `إمساكية رمضان ${year} – ${hijri} في مصر والدول العربية والعالم | سكون`
        : `إمساكية رمضان ${year} – ${hijri} في ${name} | مواعيد السحور والإفطار`,
    description: `إمساكية شهر رمضان ${year} – ${hijri} هـ في ${name}: مواعيد الإمساك والفجر والإفطار وكل الصلوات لمدة 30 يومًا. شاركها أو حمّلها صورة مجانًا.`,
  };
};

const articlesMeta = {
  title: 'مقالات إسلامية: الصلاة والقبلة والقرآن ورمضان | سكون',
  description: 'مقالات قصيرة بمصادرها: حساب مواقيت الصلاة، واتجاه القبلة بالهاتف، والثلث الأخير من الليل، وختم القرآن، والاستعداد لرمضان.',
};

const pageMeta = (page: PageKey, lang: Lang, day: number) => {
  if (page in meta) return meta[page as StaticPage][lang];
  if (page === 'articles') return articlesMeta;
  const article = articleOf(page);
  if (article) return { title: article.seoTitle, description: article.description };
  return ramadanMeta(page, lang, ramadanOn(day));
};

/** The Ramadan pages name the coming year: the build day's in the written file, today's in the browser */
export const getMeta = (page: PageKey, lang: Lang, day = BUILD_DAY) => ({
  ...pageMeta(page, lang, day),
  canonical: `${SITE_URL}${pagePath(page, lang)}`,
});

const articleData = (article: Article) => {
  const url = `${SITE_URL}${pagePath(articlePage(article.slug), 'ar')}`;
  const crumb = (position: number, name: string, item: string) => ({ '@type': 'ListItem', position, name, item });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        inLanguage: 'ar',
        datePublished: article.published,
        mainEntityOfPage: url,
        image: COVER,
        author: { '@type': 'Organization', name: 'فريق سكون', url: `${SITE_URL}/` },
        publisher: { '@type': 'Organization', name: 'سكون', logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` } },
        citation: article.sources.map(source => source.url),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          crumb(1, 'سكون', `${SITE_URL}/`),
          crumb(2, 'المقالات', `${SITE_URL}${pagePath('articles', 'ar')}`),
          crumb(3, article.title, url),
        ],
      },
    ],
  };
};

const jsonLd = (data: object) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** The <head> tags for one page, written into its HTML file at build time */
export const headTags = (page: PageKey | 'notFound', lang: Lang) => {
  if (page === 'notFound') {
    return '<title>الصفحة غير موجودة | سكون</title>\n    <meta name="robots" content="noindex" />';
  }

  const { title, description, canonical } = getMeta(page, lang);
  const article = articleOf(page);
  const both = langsOf(page).length > 1;
  const abs = (l: Lang) => `${SITE_URL}${pagePath(page, l)}`;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${canonical}" />`,
    ...(both
      ? [
          `<link rel="alternate" hreflang="ar" href="${abs('ar')}" />`,
          `<link rel="alternate" hreflang="en" href="${abs('en')}" />`,
          `<link rel="alternate" hreflang="x-default" href="${abs('ar')}" />`,
        ]
      : []),
    `<meta property="og:type" content="${article ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${lang === 'ar' ? 'سكون' : 'Sukun'}" />`,
    `<meta property="og:locale" content="${lang === 'ar' ? 'ar_AR' : 'en_US'}" />`,
    ...(both ? [`<meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_AR'}" />`] : []),
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${COVER}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${COVER}" />`,
  ];
  if (page === 'home') tags.push(jsonLd(structuredData(lang)));
  if (article) tags.push(jsonLd(articleData(article)));
  return tags.join('\n    ');
};

export const sitemap = () => {
  const urls = PAGES.flatMap(page => {
    const langs = langsOf(page);
    return langs.map(lang => {
      const loc = `    <loc>${SITE_URL}${pagePath(page, lang)}</loc>`;
      if (langs.length < 2) return `  <url>\n${loc}\n  </url>`;
      const alt = [...langs.map(l => [l, l] as const), ['x-default', 'ar'] as const]
        .map(([code, l]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}${pagePath(page, l)}"/>`)
        .join('\n');
      return `  <url>\n${loc}\n${alt}\n  </url>`;
    });
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
};
