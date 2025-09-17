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
  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#DDE5DB' }}>
      {/* Header */}
      <Header />

      {/* Hero Section with Wave Background */}
      <section className="relative h-[120vh] flex flex-col items-center justify-center px-8 pt-16">
        {/* Animated Wave Background - Limited to hero section */}
        <div className="absolute inset-0 z-0">
          <WaveAnimation />
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Hero Title */}
          <h1 className="mb-4 pareto-title-pine max-w-4xl mx-auto">
            Radically transforming credit, on-chain
          </h1>

          {/* Subtitle */}
          <p className="pareto-desc max-w-2xl mx-auto mb-12">
            Building a private credit marketplace that connects institutional<br />
            lenders and borrowers, offering scalable yield opportunities
          </p>

          {/* Credit Cards Carousel */}
          <div className="mt-12">
            <CreditCarousel />
          </div>

          {/* TVL and Credit Extended Cards */}
          <div className="flex justify-center space-x-6 mt-16">
            <div className="bg-card border rounded-2xl px-6 py-3 text-center shadow-lg max-w-112" style={{ borderColor: '#3BAC87' }}>
              <p className="text-sm mb-1" style={{ color: '#3BAC87' }}>TVL</p>
              <p className="text-2xl font-bold text-foreground">$97,622,646</p>
            </div>
            <div className="bg-card border rounded-2xl px-6 py-3 text-center shadow-lg max-w-112" style={{ borderColor: '#3BAC87' }}>
              <p className="text-sm mb-1" style={{ color: '#3BAC87' }}>CREDIT EXTENDED</p>
              <p className="text-2xl font-bold text-foreground">$654,129,404</p>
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
