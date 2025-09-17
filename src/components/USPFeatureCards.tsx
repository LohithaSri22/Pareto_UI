const USPFeatureCards = () => {
  const features = [
    {
      icon: "https://pareto.credit/assets/composable-ChixkgSO.svg",
      title: "Composable",
      description: "USP is a transferable, permissionless asset that integrates across DeFi and CeFi – streamlining capital deployment, risk management, and settlements."
    },
    {
      icon: "https://pareto.credit/assets/overcollateralized-DPhqxRI-.svg",
      title: "Capital Efficient",
      description: "Minted 1:1 against major stablecoins, USP is deployed into a diversified portfolio of liquid, short- and long-term credit – balancing liquidity and yield."
    },
    {
      icon: "https://pareto.credit/assets/safe-CwMKMzci.svg",
      title: "Protected",
      description: "USP holds senior priority in the capital stack and is shielded by a stability reserve – providing an added buffer against defaults and market stress."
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

export default USPFeatureCards;
