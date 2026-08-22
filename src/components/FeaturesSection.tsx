import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lang, t } from '@/lib/i18n';
import {
  Clock,
  Compass,
  MapPin,
  BellRing,
  BookOpen,
  BookMarked,
  Sparkles,
  Mic,
  GraduationCap,
  Users,
  Image as ImageIcon,
  Sun,
  HandHeart,
  Gem,
  CircleDot,
  Library,
  Headphones,
  Bot,
  Lock,
  Trophy,
  Calendar,
  Moon,
  type LucideIcon,
} from 'lucide-react';

interface FeaturesSectionProps {
  lang: Lang;
}

// Icons mapped by category key, then by item key
const iconMap: Record<string, Record<string, LucideIcon>> = {
  prayer: {
    prayerTimes: Clock,
    qibla: Compass,
    mosque: MapPin,
    reminders: BellRing,
  },
  quran: {
    mushaf: BookOpen,
    khatma: BookMarked,
    tafsir: Sparkles,
    smartRecite: Mic,
    memorizationPlan: GraduationCap,
    reciters: Users,
    verseDesign: ImageIcon,
  },
  azkar: {
    dailyAzkar: Sun,
    duas: HandHeart,
    asmaHusna: Gem,
    tasbih: CircleDot,
  },
  library: {
    hadith: Library,
    stories: Headphones,
    aiAssistant: Bot,
  },
  experience: {
    lockScreen: Lock,
    challenges: Trophy,
    hijriCalendar: Calendar,
    moonPhases: Moon,
  },
};

const FeaturesSection = ({ lang }: FeaturesSectionProps) => {
  const tr = t(lang);
  const isRtl = lang === 'ar';
  const categories = tr.features.categories;
  const [activeCat, setActiveCat] = useState(0);
  const current = categories[activeCat];

  return (
    <section id="features" className="py-28 relative" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="ornament-line mb-6 mx-auto max-w-xs">
            <span className="text-primary/60 text-lg">✦</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gradient-gold mb-4">
            {tr.features.title}
          </h2>
          {tr.features.subtitle && (
            <p className="text-muted-foreground max-w-lg mx-auto">{tr.features.subtitle}</p>
          )}
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {categories.map((cat, i) => (
            <button
              key={cat.key}
              onClick={() => setActiveCat(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 ${
                i === activeCat
                  ? 'bg-primary/15 border-primary/40 text-primary shadow-[0_0_25px_hsl(43_75%_55%/0.15)]'
                  : 'bg-glass-premium border-transparent text-muted-foreground hover:text-foreground hover:border-primary/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Feature cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {current.items.map((feature, i) => {
              const Icon = iconMap[current.key]?.[feature.key] ?? Sparkles;
              return (
                <motion.div
                  key={feature.key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                  className="group relative p-8 rounded-2xl bg-glass-premium hover:border-primary/20 transition-all duration-500"
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-primary/[0.05] to-transparent pointer-events-none" />

                  {'isNew' in feature && feature.isNew && (
                    <span className="absolute top-5 ltr:right-5 rtl:left-5 text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                      {tr.features.new}
                    </span>
                  )}

                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center mb-6 group-hover:shadow-[0_0_30px_hsl(43_75%_55%/0.15)] transition-all duration-500">
                      <Icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FeaturesSection;
