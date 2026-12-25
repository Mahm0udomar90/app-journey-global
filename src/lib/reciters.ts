import type { Lang } from '@/lib/i18n';

type Riwaya = 'hafs' | 'warsh' | 'qalun' | 'shuba' | 'duri';

export interface Reciter {
  id: string;
  name: Record<Lang, string>;
  riwaya: Riwaya;
  surahs: number;
  mujawwad: boolean;
  photo?: string;
}

const photos = import.meta.glob<string>('../assets/reciters/*.webp', { eager: true, import: 'default' });
const localPhoto = (id: string): string | undefined => photos[`../assets/reciters/${id}.webp`];

const builtIn = (id: string, ar: string, en: string, mujawwad = false): Reciter => ({
  id,
  name: { ar, en },
  riwaya: 'hafs',
  surahs: 114,
  mujawwad,
  photo: localPhoto(id),
});

// The reciters built into the app, in the app's order. The admin panel's changes and additions arrive with fetchReciters.
export const RECITERS: Reciter[] = [
  builtIn('minshaawi', 'محمد صديق المنشاوي', 'Al-Minshawi', true),
  builtIn('husary', 'محمود خليل الحصري', 'Al-Husary', true),
  builtIn('abdulbasit', 'عبد الباسط عبد الصمد', 'Abdul Basit', true),
  builtIn('alafasy', 'مشاري راشد العفاسي', 'Al-Afasy'),
  builtIn('sudais', 'عبد الرحمن السديس', 'Al-Sudais'),
  builtIn('shuraim', 'سعود الشريم', 'Al-Shuraim'),
  builtIn('tablawi', 'محمد محمود الطبلاوي', 'Al-Tablawi'),
  builtIn('maher', 'ماهر المعيقلي', 'Maher Al-Muaiqly', true),
  builtIn('shaatree', 'أبو بكر الشاطري', 'Abu Bakr Al-Shaatree'),
  builtIn('ajamy', 'أحمد العجمي', 'Ahmed Al-Ajamy'),
  builtIn('jibreel', 'محمد جبريل', 'Muhammad Jibreel'),
  builtIn('ayyoub', 'محمد أيوب', 'Muhammad Ayyoub'),
  builtIn('basfar', 'عبد الله بصفر', 'Abdullah Basfar'),
  builtIn('hudhaify', 'علي الحذيفي', 'Ali Al-Hudhaify'),
  builtIn('ghamdi', 'سعد الغامدي', 'Saad Al-Ghamdi'),
  builtIn('abbad', 'فارس عباد', 'Fares Abbad'),
  builtIn('dosari', 'ياسر الدوسري', 'Yasser Al-Dosari'),
  builtIn('trabulsi', 'أحمد الطرابلسي', 'Ahmad Al-Trabulsi'),
];

const QUERY_URL = 'https://firestore.googleapis.com/v1/projects/sukun-172d0/databases/(default)/documents:runQuery';

interface Value {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  arrayValue?: { values?: Value[] };
}

export interface ReciterRow {
  document?: { name: string; fields?: Record<string, Value> };
}

/** Merges the admin panel's list with the built-in one, by the same rules as the app */
export const mergeReciters = (rows: ReciterRow[]): Reciter[] => {
  const disabled = new Set<string>();
  const remote = new Map<string, Reciter>();
  const order = (row: ReciterRow) => Number(row.document?.fields?.order?.integerValue ?? row.document?.fields?.order?.doubleValue ?? 0);

  for (const { document } of [...rows].sort((a, b) => order(a) - order(b))) {
    if (!document?.fields) continue;
    const { fields } = document;
    const id = document.name.split('/').pop() ?? '';
    if (fields.isEnabled?.booleanValue === false) {
      disabled.add(id);
      continue;
    }
    const nameAr = fields.nameAr?.stringValue;
    if (!nameAr) continue;
    const local = RECITERS.find(r => r.id === id);
    const riwaya = fields.riwaya?.stringValue?.toLowerCase() ?? '';
    const photoUrl = fields.photoUrl?.stringValue ?? '';
    remote.set(id, {
      id,
      name: { ar: nameAr, en: fields.nameEn?.stringValue || nameAr },
      riwaya: riwaya in reciterText.ar.riwaya ? (riwaya as Riwaya) : 'hafs',
      surahs: fields.availableSurahs?.arrayValue?.values?.length || local?.surahs || 114,
      mujawwad: fields.hasMujawwad?.booleanValue ?? false,
      // The built-in photo is small and already on the site, so it comes first
      photo: local?.photo ?? (photoUrl.startsWith('https://') ? photoUrl : undefined),
    });
  }

  const localIds = new Set(RECITERS.map(({ id }) => id));
  return [
    ...RECITERS.filter(({ id }) => !disabled.has(id)).map(r => remote.get(r.id) ?? r),
    ...[...remote.values()].filter(({ id }) => !localIds.has(id)),
  ];
};

/** Reads the reciters the app is showing now. Read-only. */
export const fetchReciters = async (signal: AbortSignal): Promise<Reciter[]> => {
  const response = await fetch(QUERY_URL, {
    method: 'POST',
    signal,
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'quran_reciters' }] } }),
  });
  if (!response.ok) throw new Error(`Reciters request failed: ${response.status}`);
  return mergeReciters(await response.json());
};

/** Lets a search match without diacritics or spaces (عبدالباسط), and with any form of alef, yaa or taa marbuta */
export const searchable = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();

export const reciterText = {
  ar: {
    title: 'تلاوات القرآن الكريم',
    count: (n: number) => `${n} ${n <= 10 ? 'قراء' : 'قارئًا'} · اختر قارئك المفضل`,
    search: 'ابحث بالاسم: المنشاوي، Minshawi…',
    searchLabel: 'بحث عن قارئ',
    all: 'الكل',
    mujawwad: 'مجوّد',
    featured: 'تلاوة مختارة',
    surah: 'سورة البقرة',
    listen: 'استمع الآن',
    style: 'مرتل',
    list: 'كل القراء',
    results: 'النتائج',
    empty: 'لا يوجد قارئ بهذا الاسم',
    play: (name: string) => `تشغيل ${name}`,
    surahs: (n: number) => (n === 1 ? 'سورة واحدة' : n === 2 ? 'سورتان' : `${n} ${n <= 10 ? 'سور' : 'سورة'}`),
    riwaya: { hafs: 'حفص', warsh: 'ورش', qalun: 'قالون', shuba: 'شعبة', duri: 'الدوري' },
    dialogTitle: 'حمّل التطبيق واستمع لتلاوات عطرة بصوت أشهر القراء',
    dialogText: (name: string) => `تجد تلاوات ${name} وباقي القراء داخل تطبيق سُكُون.`,
  },
  en: {
    title: 'Quran Recitations',
    count: (n: number) => `${n} reciters · choose your favourite`,
    search: 'Search by name: Minshawi, المنشاوي…',
    searchLabel: 'Search reciters',
    all: 'All',
    mujawwad: 'Mujawwad',
    featured: 'Featured recitation',
    surah: 'Surah Al-Baqarah',
    listen: 'Listen now',
    style: 'Murattal',
    list: 'All reciters',
    results: 'Results',
    empty: 'No reciter matches your search',
    play: (name: string) => `Play ${name}`,
    surahs: (n: number) => `${n} ${n === 1 ? 'surah' : 'surahs'}`,
    riwaya: { hafs: 'Hafs', warsh: 'Warsh', qalun: 'Qalun', shuba: 'Shubah', duri: 'Al-Duri' },
    dialogTitle: 'Download the app and listen to beautiful recitations by the most famous reciters',
    dialogText: (name: string) => `Recitations by ${name} and the other reciters are in the Sukun app.`,
  },
} satisfies Record<Lang, unknown>;
