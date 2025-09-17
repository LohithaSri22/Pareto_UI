import { useState } from 'react';

const OurAdvantageSection = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(2); // Start with "Built for DeFi" expanded

  const advantageCards = [
    {
      id: 0,
      title: "Lower cost of capital",
      icon: "https://pareto.credit/assets/lower-cost-unn5pDt4.svg",
      description: "A decentralized infrastructure that compresses the costs of traditional off-chain securitization and uses open-source services to reduce the intermediary costs and complexity of TradFi.",
      bgColor: "green",
      lightColor: "#E8F0E5",
      darkColor: "#D4E0D1"
    },
    {
      id: 1,
      title: "End-to-end transparency",
      icon: "https://pareto.credit/assets/end-to-end-D6WoEXNT.svg",
      description: "End-to-end transparency as the entire capital structure, securitization, and servicing of debt facilities is brought onchain — multi-tranching, NAV, credit tokenization, securitization, reporting, and more.",
      bgColor: "blue",
      lightColor: "#E5F0F0",
      darkColor: "#D1E0E0"
    },
    {
      id: 2,
      title: "Built for DeFi",
      icon: "https://pareto.credit/assets/built-KuwfbLN1.svg",
      description: "Designed from the ground-up by a DeFi-native team to work seamlessly with DeFi protocols in a compliant way. Tokens can be used as collateral, in settlement transactions, or for on-chain finance.",
      bgColor: "green",
      lightColor: "#E8F0E5",
      darkColor: "#D4E0D1"
    },
    {
      id: 3,
      title: "Flexible ownership",
      icon: "https://pareto.credit/assets/flexible-DjQGQ5xC.svg",
      description: "Credit Vaults integrate easily with the existing workflows and custody solutions, whether you manage a crypto native fund, a DAO, or a traditional fund.",
      bgColor: "blue",
      lightColor: "#E5F0F0",
      darkColor: "#D1E0E0"
    },
    {
      id: 4,
      title: "Clear regulatory structure",
      icon: "https://pareto.credit/assets/clear-CYVOKmit.svg",
      description: "Credit Vaults operate within a simple regulatory framework so you can focus on utility and yield. Assets are segregated by established providers and available to Qualified Investors in supported jurisdictions.",
      bgColor: "green",
      lightColor: "#E8F0E5",
      darkColor: "#D4E0D1"
    }
  ];

  const toggleCard = (cardId: number) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4" style={{ backgroundColor: '#DDE5DB' }}>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Side - Header */}
          <div>
            <p className="text-xs pareto-sans mb-4 tracking-wide uppercase" style={{ color: '#3BAC87' }}>
              OUR ADVANTAGE
            </p>
            <h2 className="text-2xl md:text-3xl pareto-serif text-[#254839] leading-tight mb-6">
              Purpose-Built for<br />Institutions
            </h2>
            <p className="text-gray-500 text-sm pareto-sans leading-relaxed">
              Experience institutional-grade on-chain<br />credit with Pareto.
            </p>
          </div>

          {/* Right Side - Accordion Cards */}
          <div className="space-y-2">
            {advantageCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-lg border border-[#254839] cursor-pointer transition-all duration-300 hover:shadow-lg"
                  style={{
                    background: `
                      repeating-linear-gradient(
                        0deg,
                        ${card.lightColor} 0px,
                        ${card.lightColor} 1px,
                        ${card.darkColor} 1px,
                        ${card.darkColor} 2px,
                        ${card.lightColor} 2px,
                        ${card.lightColor} 3px,
                        ${card.darkColor} 3px,
                        ${card.darkColor} 4px
                      ),
                      radial-gradient(ellipse 100% 50% at 50% 0%, transparent 0%, transparent 1px, ${card.darkColor}40 1px, ${card.darkColor}40 2px, transparent 2px),
                      radial-gradient(ellipse 100% 50% at 50% 100%, transparent 0%, transparent 1px, ${card.darkColor}40 1px, ${card.darkColor}40 2px, transparent 2px)
                    `,
                    backgroundSize: '100% 4px, 30px 15px, 30px 15px',
                    backgroundPosition: '0 0, 0 0, 0 0'
                  }}
                  onClick={() => toggleCard(card.id)}
                >
                <div className="px-6 py-3">
                  {expandedCard === card.id ? (
                    // Expanded state - larger icon with title below
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-16 h-16 flex items-center justify-center">
                          <img 
                            src={card.icon} 
                            alt={card.title}
                            className="w-12 h-12"
                          />
                        </div>
                        <div className="text-[#254839]">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        </div>
                      </div>
                      <h3 className="text-lg text-[#254839] pareto-serif mb-4">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 pareto-sans leading-relaxed text-xs">
                        {card.description}
                      </p>
                    </div>
                  ) : (
                    // Collapsed state - smaller icon with title beside
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 flex items-center justify-center">
                          <img 
                            src={card.icon} 
                            alt={card.title}
                            className="w-8 h-8"
                          />
                        </div>
                        <h3 className="text-lg text-[#254839] pareto-serif">
                          {card.title}
                        </h3>
                      </div>
                      <div className="text-[#254839]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurAdvantageSection;
