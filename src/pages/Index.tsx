import { Lang } from '@/lib/i18n';
import { useSeason } from '@/lib/season';
import Navbar from '@/components/Navbar';
import HajjSection from '@/components/HajjSection';
import HeroSection from '@/components/HeroSection';
import SeasonSection from '@/components/SeasonSection';
import SalawatSection from '@/components/SalawatSection';
import FeaturesSection from '@/components/FeaturesSection';
import ScreenshotsSection from '@/components/ScreenshotsSection';
import ReviewsSection from '@/components/ReviewsSection';
import ArticlesSection from '@/components/ArticlesSection';
import AssistantSection from '@/components/AssistantSection';
import DownloadSection from '@/components/DownloadSection';
import Footer from '@/components/Footer';

interface IndexProps {
  lang: Lang;
}

const Index = ({ lang }: IndexProps) => {
  const season = useSeason();

  return (
    <div className="min-h-screen bg-background grain relative lg:max-[1535px]:[&_section_.container]:px-20">
      {/* Ambient background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/[0.03] blur-[120px]" />
      </div>

      <Navbar lang={lang} />
      <HeroSection lang={lang} season={season} />
      {season && (
        <>
          <div className="section-divider mx-auto max-w-4xl" />
          <SeasonSection lang={lang} season={season} />
        </>
      )}
      <div className="section-divider mx-auto max-w-4xl" />
      <HajjSection lang={lang} />
      <div className="section-divider mx-auto max-w-4xl" />
      <SalawatSection lang={lang} />
      <div className="section-divider mx-auto max-w-4xl" />
      <FeaturesSection lang={lang} />
      <div className="section-divider mx-auto max-w-4xl" />
      <ScreenshotsSection lang={lang} />
      <div className="section-divider mx-auto max-w-4xl" />
      <ReviewsSection lang={lang} />
      <div className="section-divider mx-auto max-w-4xl" />
      <AssistantSection lang={lang} />
      <div className="section-divider mx-auto max-w-4xl" />
      <DownloadSection lang={lang} />
      {lang === 'ar' && (
        <>
          <div className="section-divider mx-auto max-w-4xl" />
          <ArticlesSection />
        </>
      )}
      <Footer lang={lang} />
    </div>
  );
};

export default Index;