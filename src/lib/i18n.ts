export type Lang = 'ar' | 'en';

export const translations = {
  ar: {
    nav: {
      home: 'الرئيسية',
      features: 'المميزات',
      download: 'تحميل',
      contact: 'تواصل معنا',
      language: 'English',
    },
    hero: {
      title: 'سُكُونْ',
      subtitle: 'القبلة والأذان',
      description: 'تجربة روحانية هادئة — مواقيت الصلاة، اتجاه القبلة، ختمة القرآن، تصحيح التلاوة بالذكاء الاصطناعي، وأكثر من 20 مميزة إسلامية في مكان واحد.',
      downloadNow: 'حمّل الآن',
      comingSoon: 'قريباً',
      joinUsers: 'انضم إلى آلاف المستخدمين',
      ratingSource: 'على Google Play',
    },
    features: {
      title: 'كل ما تحتاجه في تطبيق واحد',
      subtitle: 'أكثر من 20 مميزة روحانية في تطبيق سُكُون، اختر فئة لاستكشافها',
      new: 'جديد',
      categories: [
        {
          key: 'prayer',
          label: 'الصلاة والقبلة',
          items: [
            {
              key: 'prayerTimes',
              title: 'مواقيت الصلاة الدقيقة',
              desc: 'أوقات صلاة دقيقة حسب موقعك مع عدّ تنازلي للصلاة القادمة.',
            },
            {
              key: 'qibla',
              title: 'بوصلة القبلة',
              desc: 'اتجاه قبلة دقيق وموثوق بعرض البوصلة أو الخريطة في أي مكان في العالم.',
            },
            {
              key: 'mosque',
              title: 'أقرب مسجد',
              desc: 'اعثر على أقرب مسجد إليك فوراً مع المسافة والاتجاه.',
            },
            {
              key: 'reminders',
              title: 'تنبيهات وإعدادات مخصصة',
              desc: 'تذكير قبل الصلاة، إقامة تلقائية بعد الأذان، وعدم إزعاج أثناء الصلاة مع مدة صمت قابلة للتخصيص.',
            },
          ],
        },
        {
          key: 'quran',
          label: 'القرآن الكريم',
          items: [
            {
              key: 'mushaf',
              title: 'المصحف الشريف',
              desc: 'القرآن الكريم كاملاً برواياته، مع تتبع آخر ما قرأت والمتابعة من حيث توقفت.',
            },
            {
              key: 'khatma',
              title: 'ختمة القرآن الكريم',
              desc: 'خطط لختمة قرآنية جديدة، حدّد مدتها وورد كل يوم، وتابع تقدمك صفحة بصفحة حتى ختم المصحف كاملاً.',
              isNew: true,
            },
            {
              key: 'tafsir',
              title: 'تفسير القرآن',
              desc: 'أربعة تفاسير موثوقة (الميسر، الجلالين، ابن كثير، الوسيط) لكل آية.',
            },
            {
              key: 'smartRecite',
              title: 'ورتلناه ترتيلاً — تصحيح تلاوة بالذكاء الاصطناعي',
              desc: 'سجّل تلاوتك واحصل على تحليل ذكي فوري لتصحيح أخطاء التجويد والنطق.',
            },
            {
              key: 'memorizationPlan',
              title: 'مخطط حفظ القرآن',
              desc: 'خطة حفظ مخصصة حسب فئتك العمرية ومستواك الحالي في الحفظ.',
            },
            {
              key: 'reciters',
              title: 'اختيار القارئ المفضل',
              desc: 'استمع بصوت قارئك المفضل من نخبة القراء مثل المنشاوي والحصري وعبد الباسط والعفاسي والسديس والشريم.',
            },
            {
              key: 'verseDesign',
              title: 'تصميم ومشاركة الآيات',
              desc: 'حوّل أي آية إلى تصميم جميل بخلفيات وخطوط متعددة وشاركها مباشرة.',
            },
          ],
        },
        {
          key: 'azkar',
          label: 'الأذكار والأدعية',
          items: [
            {
              key: 'dailyAzkar',
              title: 'الأذكار اليومية',
              desc: 'أذكار الصباح والمساء وبعد الصلاة والنوم والاستيقاظ واللباس وغيرها.',
            },
            {
              key: 'duas',
              title: 'أدعية مأثورة',
              desc: 'مجموعة واسعة من الأدعية لكل مناسبة: المطر والريح والرعد والكرب والهم والحزن والدَّين وغيرها.',
            },
            {
              key: 'asmaHusna',
              title: 'أسماء الله الحسنى',
              desc: 'الأسماء الحسنى التسعة والتسعون مع شرح مفصّل لمعنى كل اسم.',
            },
            {
              key: 'tasbih',
              title: 'السبحة الإلكترونية',
              desc: 'مسبحة رقمية أنيقة لعدّ الأذكار مع حفظ عدد الجلسات والأدوار.',
            },
          ],
        },
        {
          key: 'library',
          label: 'المكتبة الإسلامية',
          items: [
            {
              key: 'hadith',
              title: 'كتب الحديث الستة',
              desc: 'صحيح البخاري، صحيح مسلم، سنن أبي داود، جامع الترمذي، سنن النسائي، وسنن ابن ماجه.',
            },
            {
              key: 'stories',
              title: 'حكايات سكون',
              desc: 'سلسلة حلقات صوتية وقصص وتأملات روحانية هادئة.',
            },
            {
              key: 'aiAssistant',
              title: 'المساعد الإسلامي الذكي',
              desc: 'اسأل عن الفقه والتفسير والحديث والسيرة والمسائل المعاصرة واحصل على إجابة موثوقة فوراً.',
            },
          ],
        },
        {
          key: 'experience',
          label: 'تجربتك الروحانية',
          items: [
            {
              key: 'lockScreen',
              title: 'آية قرآنية على شاشة القفل',
              desc: 'أضف آية مختارة على شاشة قفل هاتفك مع خطوط وتصاميم متعددة، إلهام كل مرة تفتح فيها هاتفك.',
            },
            {
              key: 'challenges',
              title: 'تحديات سكون',
              desc: 'تحديات روحانية جماعية مثل تسبيح 100 مرة، تكبير 1000 مرة، وصلاة الفجر 7 أيام متتالية.',
            },
            {
              key: 'hijriCalendar',
              title: 'التقويم الهجري',
              desc: 'تقويم هجري متكامل مع تتبع المناسبات والأعياد الإسلامية.',
            },
            {
              key: 'moonPhases',
              title: 'مراحل القمر',
              desc: 'تتبع واستكشاف أطوار القمر وبياناته التفصيلية.',
            },
          ],
        },
      ],
    },
    screenshots: {
      title: 'استكشف التطبيق',
      subtitle: 'تجربة روحانية متكاملة بتصميم أنيق',
    },
    reviews: {
      title: 'ماذا يقول مستخدمو سُكُون',
      source: 'على Google Play',
      all: 'شاهد كل التقييمات على Google Play',
      fiveStars: '5 نجوم من 5',
      pause: 'إيقاف حركة التقييمات',
      play: 'تشغيل حركة التقييمات',
      note: '',
    },
    assistant: {
      badge: 'مدعوم بالذكاء الاصطناعي',
      title: 'المساعد الإسلامي',
      subtitle: 'اسأل أي سؤال إسلامي واحصل على إجابة موثوقة',
      proLabel: 'PRO',
      chatHeaderTitle: 'المساعد الإسلامي',
      chatHeaderSubtitle: 'اسأل عن الفقه، الأذكار، القرآن وأكثر',
      greeting: 'السلام عليكم ورحمة الله وبركاته 🌙\nأنا مساعدك الإسلامي في تطبيق سُكُون. اسألني عن أي موضوع إسلامي — الفقه والعقيدة والتفسير والأذكار وقصص الأنبياء وغيرها.\n\nكيف يمكنني مساعدتك اليوم؟',
      placeholder: 'اكتب سؤالك هنا...',
      typing: 'المساعد يكتب...',
      redirectMessage: 'سؤال رائع! ✨ الإجابة الكاملة مع الأدلة والمصادر تنتظرك الآن داخل تطبيق سُكُون. جاري تحويلك لتحميل التطبيق...',
      openAppButton: 'فتح التطبيق على Google Play',
    },
    share: {
      label: 'شارك التطبيق مع أحبابك',
      short: 'شارك',
      title: 'تطبيق سُكُون',
      text: 'تطبيق سُكُون: مواقيت الصلاة والقبلة والقرآن والأذكار في مكان واحد. حمّله من هنا:',
      on: 'شارك على',
      whatsapp: 'واتساب',
      facebook: 'فيسبوك',
      telegram: 'تيليجرام',
      x: 'إكس (تويتر)',
      copy: 'نسخ رابط التطبيق',
      copied: 'تم نسخ رابط التطبيق',
      more: 'المزيد من طرق المشاركة',
    },
    download: {
      title: 'ابدأ رحلتك الروحانية',
      subtitle: 'حمّل سُكُون الآن واستمتع بتجربة إيمانية متكاملة',
      googlePlay: 'Google Play',
      appStore: 'App Store',
      availableOn: 'متوفر على',
      comingSoonOn: 'قريباً على',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة',
    },
    contact: {
      title: 'تواصل معنا',
      subtitle: 'نحن هنا لمساعدتك. يمكنك طلب حذف بياناتك في أي وقت.',
      name: 'الاسم',
      namePlaceholder: 'اسمك الكريم',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'your@email.com',
      subject: 'الموضوع',
      subjectPlaceholder: 'موضوع الرسالة',
      message: 'الرسالة',
      messagePlaceholder: 'اكتب رسالتك هنا...',
      deleteData: 'أرغب في حذف بياناتي من التطبيق',
      send: 'إرسال الرسالة',
      sending: 'جاري الإرسال...',
      success: 'تم إرسال رسالتك بنجاح!',
      error: 'حدث خطأ، حاول مرة أخرى',
      connectionError: 'حدث خطأ في الاتصال',
      mailOpened: 'فتحنا لك تطبيق البريد والرسالة جاهزة، اضغط إرسال هناك لتصلنا. لو لم يفتح، راسلنا على البريد الموجود أسفل النموذج.',
      directContact: 'أو تواصل معنا مباشرة:',
    },
  },
  en: {
    nav: {
      home: 'Home',
      features: 'Features',
      download: 'Download',
      contact: 'Contact',
      language: 'العربية',
    },
    hero: {
      title: 'SUKUN',
      subtitle: 'Qibla & Athan',
      description: 'A calm spiritual experience — prayer times, Qibla direction, Quran Khatma tracking, AI recitation correction, and 20+ Islamic features all in one place.',
      downloadNow: 'Download Now',
      comingSoon: 'Coming Soon',
      joinUsers: 'Join thousands of users',
      ratingSource: 'on Google Play',
    },
    features: {
      title: 'Everything You Need in One App',
      subtitle: '20+ spiritual features in Sukun, pick a category to explore',
      new: 'New',
      categories: [
        {
          key: 'prayer',
          label: 'Prayer & Qibla',
          items: [
            {
              key: 'prayerTimes',
              title: 'Precise Prayer Times',
              desc: 'Accurate prayer times based on your location with a live countdown to the next prayer.',
            },
            {
              key: 'qibla',
              title: 'Qibla Compass',
              desc: 'Reliable, accurate Qibla direction anywhere in the world, shown as a compass or on a map.',
            },
            {
              key: 'mosque',
              title: 'Nearby Mosques',
              desc: 'Instantly find the closest mosque with distance and direction.',
            },
            {
              key: 'reminders',
              title: 'Custom Reminders & Settings',
              desc: 'Pre-prayer reminders, automatic Iqama after Athan, and Do Not Disturb during prayer with adjustable silence duration.',
            },
          ],
        },
        {
          key: 'quran',
          label: 'The Holy Quran',
          items: [
            {
              key: 'mushaf',
              title: 'The Holy Mushaf',
              desc: 'The complete Quran with multiple readings, tracking your last read page so you can continue anytime.',
            },
            {
              key: 'khatma',
              title: 'Quran Khatma Tracker',
              desc: 'Plan a new Khatma, set its duration and daily portion, and track your progress page by page until you complete the whole Quran.',
              isNew: true,
            },
            {
              key: 'tafsir',
              title: 'Quran Tafsir',
              desc: 'Four trusted interpretations (Al-Muyassar, Jalalayn, Ibn Kathir, Al-Wasit) for every verse.',
            },
            {
              key: 'smartRecite',
              title: 'AI Recitation Correction',
              desc: 'Record your recitation and get instant AI analysis to correct Tajweed and pronunciation mistakes.',
            },
            {
              key: 'memorizationPlan',
              title: 'Quran Memorization Plan',
              desc: 'A personalized memorization plan based on your age group and current level.',
            },
            {
              key: 'reciters',
              title: 'Choose Your Favorite Reciter',
              desc: 'Listen in the voice of top reciters like Al-Minshawi, Al-Husary, Abdul Basit, Al-Afasy, Al-Sudais, and Al-Shuraim.',
            },
            {
              key: 'verseDesign',
              title: 'Verse Design & Sharing',
              desc: 'Turn any verse into a beautiful design with multiple backgrounds and fonts, and share it instantly.',
            },
          ],
        },
        {
          key: 'azkar',
          label: 'Azkar & Dua',
          items: [
            {
              key: 'dailyAzkar',
              title: 'Daily Azkar',
              desc: 'Morning and evening Azkar, after prayer, before sleep, upon waking, when dressing, and more.',
            },
            {
              key: 'duas',
              title: 'Authentic Duas',
              desc: 'A wide collection of duas for every occasion: rain, wind, thunder, distress, sadness, debt, and more.',
            },
            {
              key: 'asmaHusna',
              title: 'The 99 Names of Allah',
              desc: 'All 99 Beautiful Names of Allah with a detailed explanation of each name\u2019s meaning.',
            },
            {
              key: 'tasbih',
              title: 'Digital Tasbih',
              desc: 'An elegant digital counter for Dhikr that saves your session and round counts.',
            },
          ],
        },
        {
          key: 'library',
          label: 'Islamic Library',
          items: [
            {
              key: 'hadith',
              title: 'The Six Hadith Books',
              desc: 'Sahih Bukhari, Sahih Muslim, Sunan Abu Dawud, Sunan Tirmidhi, Sunan Nasai, and Sunan Ibn Majah.',
            },
            {
              key: 'stories',
              title: 'Hikayat Sukun',
              desc: 'A series of calm audio episodes, stories, and spiritual reflections.',
            },
            {
              key: 'aiAssistant',
              title: 'Smart Islamic Assistant',
              desc: 'Ask about Fiqh, Tafsir, Hadith, Seerah, and contemporary issues, and get a reliable answer instantly.',
            },
          ],
        },
        {
          key: 'experience',
          label: 'Your Spiritual Experience',
          items: [
            {
              key: 'lockScreen',
              title: 'Quranic Verse on Lock Screen',
              desc: 'Add a chosen verse to your phone\u2019s lock screen with multiple fonts and designs \u2014 inspiration every time you unlock.',
            },
            {
              key: 'challenges',
              title: 'Sukun Challenges',
              desc: 'Community spiritual challenges like 100x Tasbih, 1000x Takbir, and 7 consecutive days of Fajr on time.',
            },
            {
              key: 'hijriCalendar',
              title: 'Hijri Calendar',
              desc: 'Complete Hijri calendar with Islamic events and Eid tracker.',
            },
            {
              key: 'moonPhases',
              title: 'Moon Phases',
              desc: 'Track and explore detailed lunar phase data and features.',
            },
          ],
        },
      ],
    },
    screenshots: {
      title: 'Explore the App',
      subtitle: 'A complete spiritual experience with elegant design',
    },
    reviews: {
      title: 'What Sukun users say',
      source: 'on Google Play',
      all: 'See all reviews on Google Play',
      fiveStars: '5 out of 5 stars',
      pause: 'Pause reviews',
      play: 'Play reviews',
      note: 'Most reviews were translated from Arabic by Google Play.',
    },
    assistant: {
      badge: 'AI Powered',
      title: 'Islamic Assistant',
      subtitle: 'Ask any Islamic question and get a trusted answer',
      proLabel: 'PRO',
      chatHeaderTitle: 'Islamic Assistant',
      chatHeaderSubtitle: 'Ask about Fiqh, Azkar, Quran and more',
      greeting: 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh 🌙\nI am your Islamic assistant from the Sukun app. Ask me about any Islamic topic — jurisprudence, theology, Tafsir, Azkar, stories of the prophets, and more.\n\nHow can I help you today?',
      placeholder: 'Type your question...',
      typing: 'Assistant is typing...',
      redirectMessage: "Great question! ✨ The full answer with evidence and sources is waiting for you in the Sukun app. Redirecting you to download it now...",
      openAppButton: 'Open app on Google Play',
    },
    share: {
      label: 'Share the app with your loved ones',
      short: 'Share',
      title: 'Sukun App',
      text: 'Sukun app: prayer times, Qibla, Quran and Azkar in one place. Download it here:',
      on: 'Share on',
      whatsapp: 'WhatsApp',
      facebook: 'Facebook',
      telegram: 'Telegram',
      x: 'X (Twitter)',
      copy: 'Copy app link',
      copied: 'App link copied',
      more: 'More ways to share',
    },
    download: {
      title: 'Start Your Spiritual Journey',
      subtitle: 'Download Sukun now and enjoy a complete spiritual experience',
      googlePlay: 'Google Play',
      appStore: 'App Store',
      availableOn: 'Available on',
      comingSoonOn: 'Coming soon on',
    },
    footer: {
      rights: 'All rights reserved',
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'We are here to help. You can request data deletion at any time.',
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'your@email.com',
      subject: 'Subject',
      subjectPlaceholder: 'Message subject',
      message: 'Message',
      messagePlaceholder: 'Write your message here...',
      deleteData: 'I want to delete my data from the app',
      send: 'Send Message',
      sending: 'Sending...',
      success: 'Your message has been sent successfully!',
      error: 'An error occurred, please try again',
      connectionError: 'Connection error occurred',
      mailOpened: 'Your email app should open with the message ready. Press send there to reach us. If it did not open, write to the address below the form.',
      directContact: 'Or contact us directly:',
    },
  },
} as const;

export function t(lang: Lang) {
  return translations[lang];
}