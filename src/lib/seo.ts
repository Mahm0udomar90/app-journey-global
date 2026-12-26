import { BUILD_DAY, ramadanOn, type Ramadan } from '@/lib/hijri';
import type { Lang } from '@/lib/i18n';
import { CITIES, ramadanPage } from '@/lib/ramadan';
import { gregorianYear } from '@/lib/ramadanText';

export const SITE_URL = 'https://sukunpray.com';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.mahmoud.sukun';
const COVER = `${SITE_URL}/sukun-cover.jpg`;

type StaticPage = 'home' | 'contact' | 'recitations' | 'quran';
export type PageKey = StaticPage | 'ramadan' | `ramadan/${string}`;

/** Every page of the site: the build writes each one in both languages */
export const PAGES: PageKey[] = ['home', 'contact', 'recitations', 'quran', ...CITIES.map(({ slug }) => ramadanPage(slug))];

export const pagePath = (page: PageKey, lang: Lang) =>
  `${lang === 'en' ? '/en' : ''}${page === 'home' ? '' : `/${page}`}/`;

/** The same page in the other language */
export const otherLanguagePath = (pathname: string) => {
  const path = pathname.replace(/\/*$/, '/');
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

/** The Ramadan pages name the coming year: the build day's in the written file, today's in the browser */
export const getMeta = (page: PageKey, lang: Lang, day = BUILD_DAY) => ({
  ...(page in meta ? meta[page as StaticPage][lang] : ramadanMeta(page, lang, ramadanOn(day))),
  canonical: `${SITE_URL}${pagePath(page, lang)}`,
});

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** The <head> tags for one page, written into its HTML file at build time */
export const headTags = (page: PageKey | 'notFound', lang: Lang) => {
  if (page === 'notFound') {
    return '<title>الصفحة غير موجودة | سكون</title>\n    <meta name="robots" content="noindex" />';
  }

  const { title, description, canonical } = getMeta(page, lang);
  const abs = (l: Lang) => `${SITE_URL}${pagePath(page, l)}`;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" hreflang="ar" href="${abs('ar')}" />`,
    `<link rel="alternate" hreflang="en" href="${abs('en')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${abs('ar')}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${lang === 'ar' ? 'سكون' : 'Sukun'}" />`,
    `<meta property="og:locale" content="${lang === 'ar' ? 'ar_AR' : 'en_US'}" />`,
    `<meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_AR'}" />`,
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
  if (page === 'home') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData(lang)).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
};

export const sitemap = () => {
  const langs: Lang[] = ['ar', 'en'];
  const urls = PAGES.flatMap(page =>
    langs.map(lang => {
      const alt = [...langs.map(l => [l, l] as const), ['x-default', 'ar'] as const]
        .map(([code, l]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}${pagePath(page, l)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${SITE_URL}${pagePath(page, lang)}</loc>\n${alt}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
};
