import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import CredibilitySection from './sections/CredibilitySection';
import OutcomesSection from './sections/OutcomesSection';
import PartnershipSection from './sections/PartnershipSection';
import ProcessIntroSection from './sections/ProcessIntroSection';
import ProcessDetailSection from './sections/ProcessDetailSection';
import SupportSection from './sections/SupportSection';
import ClosingSection from './sections/ClosingSection';
import PricingSection from './sections/PricingSection';
import FAQSection from './sections/FAQSection';
import ContactSection from './sections/ContactSection';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Wait for all sections to mount and create their ScrollTriggers
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;
            
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: "power2.out"
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-zenoll-bg">
      {/* Global overlays */}
      <div className="grain-overlay" />
      <div className="vignette" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main content */}
      <main className="relative">
        {/* Section 1: Hero - pin: true */}
        <HeroSection className="z-10" />
        
        {/* Section 2: Services - pin: true */}
        <ServicesSection className="z-20" />
        
        {/* Section 3: Credibility - pin: true */}
        <CredibilitySection className="z-30" />
        
        {/* Section 4: Outcomes - pin: true */}
        <OutcomesSection className="z-40" />
        
        {/* Section 5: Partnership - pin: true */}
        <PartnershipSection className="z-50" />
        
        {/* Section 6: Process Intro - pin: true */}
        <ProcessIntroSection className="z-[60]" />
        
        {/* Section 7: Process Detail - pin: false (flowing) */}
        <ProcessDetailSection />
        
        {/* Section 8: Support - pin: true */}
        <SupportSection className="z-[70]" />
        
        {/* Section 9: Closing - pin: true */}
        <ClosingSection className="z-[80]" />
        
        {/* Section 10: Pricing - pin: false (flowing) */}
        <PricingSection />
        
        {/* Section 11: FAQ - pin: false (flowing) */}
        <FAQSection />
        
        {/* Section 12: Contact - pin: false (flowing) */}
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
