import type { Lang } from '@/lib/i18n';

export type Scene = 'haram' | 'arafah' | 'muzdalifah' | 'mina' | 'mina-day' | 'miqat';
export type Counter = 'tawaf' | 'sai' | 'jamarat';
export type Journey = 'umrah' | 'tamattu' | 'qiran' | 'ifrad';
type Words = Record<Lang, string>;

export interface Stop {
  /** What stands in the path: the step's number, or the day of Dhul-Hijjah */
  mark: string;
  when: Words;
  title: Words;
  text: Words;
  scene: Scene;
  counter?: Counter;
}

const w = (ar: string, en: string): Words => ({ ar, en });
const day = (n: number) => w(`${n} ذو الحجة`, `${n} Dhul-Hijjah`);

// Titles and lines are the app's own. Rulings and their sources are in the app only.
const UMRAH: Stop[] = [
  { mark: '1', when: w('قبل السفر', 'Before travel'), title: w('الاستعداد', 'Get ready'), text: w('في بيتك أو فندقك، قبل الإحرام.', 'At home or at your hotel, before ihram.'), scene: 'miqat' },
  { mark: '2', when: w('عند الميقات', 'At the miqat'), title: w('الإحرام من الميقات', 'Ihram at the miqat'), text: w('الإحرام هو نية الدخول في العمرة، وليس الملابس وحدها.', 'Ihram is the intention to begin umrah, not only the clothes.'), scene: 'miqat' },
  { mark: '3', when: w('في المسجد الحرام', 'In the Sacred Mosque'), title: w('الطواف', 'Tawaf'), text: w('سبعة أشواط حول الكعبة. كل شوط يبدأ من الحجر الأسود وينتهي عنده.', 'Seven rounds around the Kaaba. Each starts and ends at the Black Stone.'), scene: 'haram', counter: 'tawaf' },
  { mark: '4', when: w('بعد الشوط السابع', 'After the seventh round'), title: w('ركعتا الطواف وزمزم', "Two rak'ahs and Zamzam"), text: w('ركعتان بعد الطواف، ثم الشرب من ماء زمزم.', "Two rak'ahs after tawaf, then a drink of Zamzam."), scene: 'haram' },
  { mark: '5', when: w('بين الصفا والمروة', 'Between Safa and Marwah'), title: w('السعي', "Sa'i"), text: w('سبعة أشواط، تبدأ من الصفا وتنتهي عند المروة.', 'Seven laps, from Safa, ending at Marwah.'), scene: 'haram', counter: 'sai' },
  { mark: '6', when: w('بعد السعي', "After sa'i"), title: w('الحلق أو التقصير', 'Shave or trim'), text: w('آخر خطوة في العمرة، وبها تخرج من الإحرام.', 'The last step of umrah. With it you leave ihram.'), scene: 'haram' },
];

const IHRAM: Stop = { mark: '✦', when: w('عند الميقات', 'At the miqat'), title: w('الإحرام', 'Ihram'), text: w('نية الدخول في النسك، ومعها التلبية.', 'The intention to begin, together with the talbiyah.'), scene: 'miqat' };
const FIRST_UMRAH: Stop = { mark: '✦', when: w('عند الوصول إلى مكة', 'On reaching Makkah'), title: w('العمرة', 'Umrah'), text: w('تؤدي عمرة كاملة، ثم تخرج من الإحرام حتى يوم 8.', 'You perform a complete umrah, then leave ihram until day 8.'), scene: 'haram', counter: 'tawaf' };
const ARRIVAL: Stop = { mark: '✦', when: w('عند الوصول إلى مكة', 'On reaching Makkah'), title: w('طواف القدوم', 'The arrival tawaf'), text: w('تطوف عند وصولك، ثم تبقى على إحرامك.', 'You make tawaf on arrival, and stay in ihram.'), scene: 'haram', counter: 'tawaf' };

const DAYS: Stop[] = [
  { mark: '8', when: day(8), title: w('منى، يوم التروية', 'Mina, the day of Tarwiyah'), text: w('تذهب إلى منى ضحى وتبيت بها.', 'You go to Mina in the forenoon and spend the night there.'), scene: 'mina-day' },
  { mark: '9', when: day(9), title: w('الوقوف بعرفة', 'Standing at Arafat'), text: w('أعظم أركان الحج، ومن فاته فاته الحج.', 'The greatest pillar of hajj. Whoever misses it has missed hajj.'), scene: 'arafah' },
  { mark: '☾', when: w('ليلة 10 ذي الحجة', 'The night of 10 Dhul-Hijjah'), title: w('مزدلفة', 'Muzdalifah'), text: w('بعد غروب شمس عرفة، تصلي فيها المغرب والعشاء.', 'After sunset at Arafat. You pray Maghrib and Isha there.'), scene: 'muzdalifah' },
  { mark: '10', when: day(10), title: w('يوم النحر', 'The day of sacrifice'), text: w('رمي جمرة العقبة، والهدي لمن عليه هدي، والحلق أو التقصير، وطواف الإفاضة.', 'Throwing at Jamrat al-Aqabah, the hady for whoever owes one, shaving or trimming, and tawaf al-ifadah.'), scene: 'mina', counter: 'jamarat' },
  { mark: '11', when: w('11 و12 ذو الحجة', '11 and 12 Dhul-Hijjah'), title: w('رمي الجمرات الثلاث', 'The three jamarat'), text: w('ترمي كل يوم 21 حصاة: سبعًا لكل جمرة.', 'You throw 21 pebbles each day: seven at each jamrah.'), scene: 'mina-day', counter: 'jamarat' },
  { mark: '13', when: day(13), title: w('للمتأخر فقط', 'Only if you stay'), text: w('من اختار البقاء في منى يرمي الجمرات الثلاث هذا اليوم أيضًا.', 'Whoever chose to stay in Mina throws at the three jamarat on this day too.'), scene: 'mina-day', counter: 'jamarat' },
  { mark: '✦', when: w('قبل السفر', 'Before you leave'), title: w('طواف الوداع', 'The farewell tawaf'), text: w('آخر ما تفعله قبل الخروج من مكة.', 'The last thing you do before leaving Makkah.'), scene: 'haram', counter: 'tawaf' },
];

export const STOPS: Record<Journey, Stop[]> = {
  umrah: UMRAH,
  tamattu: [IHRAM, FIRST_UMRAH, ...DAYS],
  qiran: [IHRAM, ARRIVAL, ...DAYS],
  ifrad: [IHRAM, ARRIVAL, ...DAYS],
};

export const KINDS: { id: Exclude<Journey, 'umrah'>; name: Words; text: Words }[] = [
  { id: 'tamattu', name: w('التمتع', "Tamattu'"), text: w('عمرة أولًا، ثم تخرج من الإحرام، ثم تُحرم بالحج يوم 8.', 'Umrah first, then you leave ihram, then ihram for hajj on day 8.') },
  { id: 'qiran', name: w('القران', 'Qiran'), text: w('عمرة وحج بإحرام واحد، تبقى عليه حتى يوم 10.', 'Umrah and hajj in one ihram, which you keep until day 10.') },
  { id: 'ifrad', name: w('الإفراد', 'Ifrad'), text: w('حج وحده، بإحرام تبقى عليه حتى يوم 10.', 'Hajj only, in an ihram you keep until day 10.') },
];

export const hajjText = {
  ar: {
    title: 'رحلة العمرة والحج خطوة بخطوة',
    intro: 'اختر رحلتك، واضغط على أي خطوة لترى أين تكون ومتى.',
    umrah: 'العمرة',
    hajj: 'الحج',
    kind: 'نوع الحج',
    path: 'خطوات الرحلة',
    inApp: 'هذه الخطوة في التطبيق',
    guide: 'ماذا أفعل بالتفصيل',
    duas: 'أدعية الخطوة بمصادرها',
    counters: { tawaf: 'عدّاد أشواط الطواف', sai: 'عدّاد أشواط السعي', jamarat: 'عدّاد الحصى' },
    next: 'الخطوة التالية',
    again: 'من البداية',
    note: 'هذا مسار مختصر للتعريف بالرحلة. في الحج والعمرة اتبع مرشد حملتك، واسأل أهل الفتوى عما يعرض لك.',
    dialogTitle: 'رفيقك في الحج والعمرة',
    dialogText: 'الشرح الكامل لكل خطوة، والأدعية بمصادرها، وعدّادات الطواف والسعي والجمرات، في تطبيق سُكُون. مجانًا، ويعمل من غير إنترنت.',
  },
  en: {
    title: 'Umrah and hajj, step by step',
    intro: 'Choose your journey, then tap a step to see where you will be and when.',
    umrah: 'Umrah',
    hajj: 'Hajj',
    kind: 'Type of hajj',
    path: 'The steps',
    inApp: 'This step in the app',
    guide: 'What to do, in detail',
    duas: "The step's du'as, with sources",
    counters: { tawaf: 'Tawaf round counter', sai: "Sa'i lap counter", jamarat: 'Pebble counter' },
    next: 'Next step',
    again: 'Start again',
    note: 'This is a short outline. During hajj and umrah, follow your group guide and ask a scholar about your own case.',
    dialogTitle: 'Your companion for hajj and umrah',
    dialogText: "Every step explained, du'as with their sources, and counters for tawaf, sa'i and the jamarat are in the Sukun app. It is free and works offline.",
  },
};
