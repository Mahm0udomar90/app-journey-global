import type { Lang } from '@/lib/i18n';

export interface SalawatChallenge {
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  goal: number;
  total: number;
  participants: number;
}

// Shown until the live numbers arrive, or if they can't be reached (numbers from 25 Dec 2026)
export const FALLBACK_CHALLENGE: SalawatChallenge = {
  title: { ar: 'تحدي المليون صلاة على النبي', en: 'One Million Salawat Challenge' },
  desc: {
    ar: 'اللهم صلِّ وسلِّم على نبينا محمد — شاركنا لنبلغ المليون',
    en: 'Join us to reach one million blessings upon the Prophet ﷺ',
  },
  goal: 1_000_000,
  total: 224,
  participants: 224,
};

const QUERY_URL = 'https://firestore.googleapis.com/v1/projects/sukun-172d0/databases/(default)/documents:runQuery';

interface FirestoreRow {
  document?: { fields: Record<string, { stringValue?: string; integerValue?: string; timestampValue?: string }> };
}

/** Reads the challenge the app is showing now. Read-only. Returns null when none is visible, as in the app. */
export const fetchChallenge = async (signal: AbortSignal): Promise<SalawatChallenge | null> => {
  const response = await fetch(QUERY_URL, {
    method: 'POST',
    signal,
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'salawat_challenges' }],
        where: { fieldFilter: { field: { fieldPath: 'isVisible' }, op: 'EQUAL', value: { booleanValue: true } } },
      },
    }),
  });
  if (!response.ok) throw new Error(`Challenge request failed: ${response.status}`);

  const rows: FirestoreRow[] = await response.json();
  const latest = rows
    .flatMap(row => (row.document ? [row.document.fields] : []))
    .sort((a, b) => (b.createdAt?.timestampValue ?? '').localeCompare(a.createdAt?.timestampValue ?? ''))[0];
  if (!latest) return null;

  const text = (key: string) => latest[key]?.stringValue ?? '';
  const count = (key: string) => Number(latest[key]?.integerValue ?? 0);
  return {
    title: { ar: text('titleAr'), en: text('titleEn') },
    desc: { ar: text('descAr'), en: text('descEn') },
    goal: Math.max(1, count('goal') || 1_000_000),
    total: count('total'),
    participants: count('participants'),
  };
};

// The same texts and sources as the card in the app
export const HADITHS: Record<Lang, { text: string; source: string }>[] = [
  {
    ar: { text: 'مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا', source: 'رواه مسلم' },
    en: { text: 'Whoever sends one blessing upon me, Allah will send ten blessings upon him.', source: 'Narrated by Muslim' },
  },
  {
    ar: { text: 'مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرَ صَلَوَاتٍ، وَحُطَّتْ عَنْهُ عَشْرُ خَطِيئَاتٍ، وَرُفِعَتْ لَهُ عَشْرُ دَرَجَاتٍ', source: 'رواه النسائي' },
    en: { text: 'Whoever sends one blessing upon me, Allah will send ten blessings upon him, ten sins will be removed from him, and he will be raised ten degrees.', source: "Narrated by An-Nasa'i" },
  },
  {
    ar: { text: 'إِنَّ لِلَّهِ مَلَائِكَةً سَيَّاحِينَ فِي الْأَرْضِ يُبَلِّغُونِي مِنْ أُمَّتِي السَّلَامَ', source: 'رواه النسائي' },
    en: { text: 'Allah has angels roaming the earth who convey to me the greetings of my ummah.', source: "Narrated by An-Nasa'i" },
  },
  {
    ar: { text: 'لَا تَجْعَلُوا بُيُوتَكُمْ قُبُورًا، وَلَا تَجْعَلُوا قَبْرِي عِيدًا، وَصَلُّوا عَلَيَّ، فَإِنَّ صَلَاتَكُمْ تَبْلُغُنِي حَيْثُ كُنْتُمْ', source: 'رواه أبو داود' },
    en: { text: 'Do not turn your houses into graves, and do not make my grave a place of festivity. Send blessings upon me, for your blessings reach me wherever you are.', source: 'Narrated by Abu Dawud' },
  },
  {
    ar: { text: 'الْبَخِيلُ الَّذِي مَنْ ذُكِرْتُ عِنْدَهُ فَلَمْ يُصَلِّ عَلَيَّ', source: 'رواه الترمذي' },
    en: { text: 'The miser is the one in whose presence I am mentioned and who does not send blessings upon me.', source: 'Narrated by At-Tirmidhi' },
  },
];
