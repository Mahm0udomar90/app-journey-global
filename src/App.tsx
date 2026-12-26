import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes, useLocation, useParams } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import FloatingShare from "@/components/FloatingShare";
import PageMeta from "@/components/PageMeta";
import RamadanDecor from "@/components/RamadanDecor";
import ScrollToHash from "@/components/ScrollToHash";
import type { Lang } from "@/lib/i18n";
import { CITIES, ramadanPage } from "@/lib/ramadan";
import { useSeason } from "@/lib/season";
import Index from "./pages/Index.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";
import Quran from "./pages/Quran.tsx";
import Ramadan from "./pages/Ramadan.tsx";
import Recitations from "./pages/Recitations.tsx";

const queryClient = new QueryClient();

const RamadanRoute = ({ lang }: { lang: Lang }) => {
  const { city: slug = "cairo" } = useParams();
  const city = CITIES.find(c => c.slug === slug);
  if (!city) return <NotFound />;
  return (
    <>
      <PageMeta page={ramadanPage(city.slug)} lang={lang} />
      <Ramadan lang={lang} city={city} />
    </>
  );
};

// The router is added by main.tsx in the browser and by entry-server.tsx at build time
const App = () => {
  const { pathname } = useLocation();
  // The language comes from the address, so each language has pages search engines can find
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? "en" : "ar";

  // During Ramadan the whole site changes its colours (index.css) and puts up lights
  const isRamadan = useSeason()?.kind === "ramadan";
  useEffect(() => {
    document.documentElement.classList.toggle("ramadan", isRamadan);
  }, [isRamadan]);

  const home = (
    <>
      <PageMeta page="home" lang={lang} />
      <Index lang={lang} />
    </>
  );
  const contact = (
    <>
      <PageMeta page="contact" lang={lang} />
      <Contact lang={lang} />
    </>
  );

  const recitations = (
    <>
      <PageMeta page="recitations" lang={lang} />
      <Recitations lang={lang} />
    </>
  );

  const quran = (
    <>
      <PageMeta page="quran" lang={lang} />
      <Quran lang={lang} />
    </>
  );
  // The mushaf fills the screen by itself
  const isQuran = /\/quran\/?$/.test(pathname);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ScrollToHash />
        {isRamadan && !isQuran && <RamadanDecor />}
        <Routes>
          <Route path="/" element={home} />
          <Route path="/en" element={home} />
          <Route path="/contact" element={contact} />
          <Route path="/en/contact" element={contact} />
          <Route path="/ramadan/:city?" element={<RamadanRoute lang={lang} />} />
          <Route path="/en/ramadan/:city?" element={<RamadanRoute lang={lang} />} />
          <Route path="/recitations" element={recitations} />
          <Route path="/en/recitations" element={recitations} />
          <Route path="/quran" element={quran} />
          <Route path="/en/quran" element={quran} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        {!isQuran && <FloatingShare lang={lang} desktopOnly={pathname.includes("/ramadan")} />}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
