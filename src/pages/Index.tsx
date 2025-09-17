import { useState, useEffect } from "react";
import Header from "@/components/Header";
import WaveAnimation from "@/components/WaveAnimation";
import CreditCarousel from "@/components/CreditCarousel";
import StatsSection from "@/components/StatsSection";
import BuildingBlocksSection from "@/components/BuildingBlocksSection";
import ModularSolutionsSection from "@/components/ModularSolutionsSection";
import ScrollSections from "@/components/ScrollSections";
import HowItWorksSection from "@/components/HowItWorksSection";
import OurAdvantageSection from "@/components/OurAdvantageSection";
import SUSPSection from "@/components/SUSPSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  const [isWideScreen, setIsWideScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsWideScreen(window.innerWidth >= 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#DDE5DB' }}>
      {/* Header */}
      <Header />

      {/* Hero Section with Wave Background */}
      <section className="relative min-h-[100vh] sm:h-[120vh] flex flex-col items-center justify-center px-2 sm:px-4 md:px-6 lg:px-8 pt-12 sm:pt-16 pb-4 sm:pb-8">
        {/* Animated Wave Background - Limited to hero section */}
        <div className="absolute inset-0 z-0">
          <WaveAnimation />
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center w-full">
          {/* Hero Title */}
          <h1 className="mb-3 sm:mb-4 pareto-title-pine max-w-4xl mx-auto px-1 sm:px-2 md:px-4 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
            Radically transforming credit, on-chain
          </h1>

          {/* Subtitle */}
          <p className="pareto-desc max-w-2xl mx-auto mb-4 sm:mb-6 md:mb-8 lg:mb-12 px-1 sm:px-2 md:px-4 text-[10px] sm:text-xs md:text-sm" style={{ lineHeight: '1.5' }}>
            Building a private credit marketplace that connects institutional<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>lenders and borrowers, offering scalable yield opportunities
          </p>

          {/* Credit Cards Carousel */}
                 <div className="mt-4 sm:mt-6 md:mt-8 lg:mt-12">
            <CreditCarousel />
          </div>

          {/* TVL and Credit Extended Cards */}
          <div 
                   className="flex justify-center items-center gap-1 sm:gap-2 md:gap-4 lg:gap-6 mt-6 sm:mt-8 md:mt-12 lg:mt-16 px-1 sm:px-2 md:px-4"
            style={{ 
              flexDirection: 'row',
              flexWrap: 'nowrap',
              minWidth: '280px' 
            }}
          >
            <div 
              className="border rounded px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 md:py-3 text-center shadow-lg" 
              style={{ 
                borderColor: '#3BAC87',
                backgroundColor: '#F5F7F4',
                minWidth: '140px',
                maxWidth: '200px',
                flex: '1 1 auto'
              }}
            >
                     <p className="text-[9px] sm:text-[10px] md:text-xs mb-1" style={{ color: '#3BAC87' }}>TVL</p>
                     <p className="text-sm sm:text-base md:text-xl lg:text-2xl text-foreground" style={{ fontFamily: 'GT-America-Mono-Regular' }}>$97,622,646</p>
            </div>
            <div 
              className="border rounded px-2 sm:px-3 md:px-4 lg:px-6 py-1.5 sm:py-2 md:py-3 text-center shadow-lg" 
              style={{ 
                borderColor: '#3BAC87',
                backgroundColor: '#F5F7F4',
                minWidth: '140px',
                maxWidth: '200px',
                flex: '1 1 auto'
              }}
            >
                     <p className="text-[9px] sm:text-[10px] md:text-xs mb-1" style={{ color: '#3BAC87' }}>CREDIT EXTENDED</p>
                     <p className="text-sm sm:text-base md:text-xl lg:text-2xl text-foreground" style={{ fontFamily: 'GT-America-Mono-Regular' }}>$654,129,404</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rest of Content */}
      <main className="relative z-10" style={{ backgroundColor: '#DDE5DB' }}>
        {/* Stats Section */}
        <StatsSection />
        
        {/* Building Blocks Section */}
        <BuildingBlocksSection />
        
        {/* Modular Solutions Section */}
        <ModularSolutionsSection />
      </main>

      {/* Scroll Sections (Lend, Borrow, Curate) - Outside main for proper sticky behavior */}
      <ScrollSections />

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* Our Advantage Section */}
      <OurAdvantageSection />

      {/* Continue with remaining content */}
      <main className="relative z-10" style={{ backgroundColor: '#DDE5DB' }}>
        {/* sUSP Section */}
        <SUSPSection />
      </main>

      {/* Footer */}
      <FooterSection />

      {/* SEO Meta Tags */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FinancialProduct",
          "name": "Pareto Credit",
          "description": "Building a private credit marketplace that connects institutional lenders and borrowers, offering scalable yield opportunities",
          "provider": {
            "@type": "Organization",
            "name": "Pareto"
          }
        })}
      </script>
    </div>
  );
};

export default Index;
