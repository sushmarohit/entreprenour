import { useEffect } from 'react';
import { ScrollDirectionProvider } from '../context/ScrollDirectionContext';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ScrollToTop } from '../components/layout/ScrollToTop';
import { StickyCta } from '../components/layout/StickyCta';
import { PaymentModal } from '../components/payment/PaymentModal';
import { Hero } from '../components/sections/Hero';
import { Problem } from '../components/sections/Problem';
import { Skills } from '../components/sections/Skills';
import { RealSkills } from '../components/sections/RealSkills';
import { Roadmap } from '../components/sections/Roadmap';
import { Pricing } from '../components/sections/Pricing';
import { MonthlyQualification } from '../components/sections/MonthlyQualification';
import { Differentiator } from '../components/sections/Differentiator';
import { Results } from '../components/sections/Results';
import { FinalCta } from '../components/sections/FinalCta';
import { useAppStore } from '../store/useAppStore';
import { useThemeSync } from '../hooks/useThemeSync';
import i18n from '../i18n/config';

export function Landing() {
  useThemeSync();
  const language = useAppStore((s) => s.language);

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language]);

  return (
    <ScrollDirectionProvider>
      <Header />
      <main id="main-content">
        <Hero />
        <Problem />
        <Skills />
        <RealSkills />
        <Roadmap />
        <Pricing />
        <MonthlyQualification />
        <Differentiator />
        <Results />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
      <ScrollToTop />
      <PaymentModal />
    </ScrollDirectionProvider>
  );
}
