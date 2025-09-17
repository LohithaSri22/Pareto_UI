const SUSPFeatureCards = () => {
  const features = [
    {
      icon: "https://pareto.credit/assets/yield-generating-B5uAxOnh.svg",
      title: "Yield generating",
      description: "sUSP allows users to earn yield from Credit Vaults and participate in Pareto's long-term growth – designed for stable, risk-adjusted returns."
    },
    {
      icon: "https://pareto.credit/assets/liquid-Bvj40Bfu.svg",
      title: "Liquid",
      description: "sUSP is fully liquid and non-custodial – holders can exit at any time by simply unstaking, without lockups or withdrawal restrictions."
    },
    {
      icon: "https://pareto.credit/assets/diversified-B7btrTjQ.svg",
      title: "Diversified",
      description: "sUSP provides exposure to a broad set of credit lines – reducing single-counterparty risk through structured diversification."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2 max-w-4xl mx-auto">
      {features.map((feature, index) => (
        <div key={index} className="bg-[#d7e4ea] rounded-2xl p-6 border border-[#c4d4d8]">
          <div className="flex flex-col items-start text-left">
            {/* Icon */}
            <div className="mb-4">
              <img 
                src={feature.icon} 
                alt={feature.title}
                className="w-20 h-20"
              />
            </div>
            
            {/* Title */}
            <h4 className="text-lg pareto-serif text-[#254839] mb-3 text-left">
              {feature.title}
            </h4>
            
            {/* Description */}
            <p className="text-[#254839] text-xs pareto-sans leading-relaxed text-left">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SUSPFeatureCards;
