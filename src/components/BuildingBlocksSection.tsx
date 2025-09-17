import { useState } from 'react';
import USPCard from './USPCard';
import USPFeatureCards from './USPFeatureCards';
import SUSPFeatureCards from './SUSPFeatureCards';

const BuildingBlocksSection = () => {
  const [activeTab, setActiveTab] = useState<'USP' | 'sUSP'>('USP');

  const handleTabChange = (tab: 'USP' | 'sUSP') => {
    setActiveTab(tab);
  };

  return (
    <section className="pt-0 pb-16 sm:pb-20 lg:pb-24 px-4" style={{ backgroundColor: '#DDE5DB' }}>
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <p className="text-xs pareto-sans mb-4 tracking-wide uppercase" style={{ color: '#3BAC87' }}>Synthetic Dollar</p>
          <h2 className="text-2xl md:text-3xl pareto-serif text-[#254839]" style={{ lineHeight: '1.1' }}>
            Building blocks<br />of the new era
          </h2>
        </div>

      {/* USP/sUSP Card */}
      <USPCard onTabChange={handleTabChange} activeTab={activeTab} />

        {/* Feature Cards */}
        {activeTab === 'USP' ? <USPFeatureCards /> : <SUSPFeatureCards />}
      </div>
    </section>
  );
};

export default BuildingBlocksSection;