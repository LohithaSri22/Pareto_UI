interface CreditCardProps {
  company: string;
  type: string;
  currency: string;
  rate: string;
  description: string;
  tvl: string;
  netApy: string;
  redemptions: string;
  logo: string;
}

const CreditCard = ({ 
  company, 
  type, 
  currency, 
  rate, 
  description, 
  tvl, 
  netApy, 
  redemptions,
  logo 
}: CreditCardProps) => {
  return (
    <div className="h-64 rounded-2xl p-4 shadow-lg mx-auto backdrop-blur-sm border border-gray-200 flex flex-col" style={{ backgroundColor: '#F5F7F4', width: '274px' }}>
      {/* Header */}
      <div className="flex items-center mb-4 pl-7 pr-2 py-2 rounded-t-2xl -m-4 mb-4" style={{ backgroundColor: '#E3E7E2' }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 overflow-hidden">
          <img 
            src={logo} 
            alt={company}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="text-left">
          <h3 className="pareto-title-pine text-base text-left" style={{ fontFamily: 'GT-America-Mono-Regular', color: 'black' }}>{company}</h3>
          <p className="text-xs text-gray-500 text-left">{type}</p>
        </div>
      </div>

      {/* Card Body with padding */}
      <div className="px-3 flex flex-col flex-grow">
        {/* Rate Info */}
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-[10px] font-medium text-black px-1.5 py-0.5 rounded-full uppercase" style={{ backgroundColor: '#E3E7E2' }}>{currency}</span>
            <span className="text-[10px] font-medium text-black px-1.5 py-0.5 rounded-full uppercase" style={{ backgroundColor: '#E3E7E2' }}>{rate}</span>
          </div>

        {/* Description */}
        <p
          className="text-[11px] text-gray-500 mb-4 flex-grow"
          style={{
            textAlign: 'left',
            lineHeight: '1.6'
          }}
        >
          {description}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mt-auto">
          <div className="text-left">
            <p className="text-xs text-gray-500 uppercase mb-0 text-left" style={{ fontFamily: "'GT-America-Mono-Regular', 'JetBrains Mono', monospace" }}>TVL</p>
            <p className="text-base text-foreground text-left" style={{ fontFamily: 'GT-America-Mono-Regular' }}>{tvl}</p>
          </div>
          <div className="text-left">
            <p className="text-xs text-gray-500 mb-0 text-left" style={{ fontFamily: "'GT-America-Mono-Regular', 'JetBrains Mono', monospace" }}>Net APY</p>
            <p className="text-base text-foreground text-left" style={{ fontFamily: 'GT-America-Mono-Regular' }}>{netApy}</p>
          </div>
          <div className="text-left">
            <p className="text-xs text-gray-500 mb-0 text-left" style={{ fontFamily: "'GT-America-Mono-Regular', 'JetBrains Mono', monospace" }}>Redemptions</p>
            <p className="text-base text-foreground text-left" style={{ fontFamily: 'GT-America-Mono-Regular' }}>{redemptions}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditCard;