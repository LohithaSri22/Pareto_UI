import { useState } from 'react';

interface USPCardProps {
  onTabChange: (tab: 'USP' | 'sUSP') => void;
  activeTab: 'USP' | 'sUSP';
}

const USPCard = ({ onTabChange, activeTab }: USPCardProps) => {
  const uspData = {
    title: "USP, the credit-based<br />synthetic dollar",
    description: "USP is a synthetic dollar protocol backed by<br />real-world institutional-grade private credit.",
    price: "$1.00",
    tvl: "$5.4M",
    collateralization: "100%"
  };

  const suspData = {
    title: "sUSP, the credit<br />savings rate",
    description: "sUSP is the staking version of USP, acting like a savings account for RWA credit lines.",
    price: "$1.04",
    tvl: "$4.8M",
    apy: "11.19%"
  };

  const currentData = activeTab === 'USP' ? uspData : suspData;

  return (
    <div className="bg-[#d7e4ea] rounded-2xl pt-12 pb-4 px-8 mx-auto border border-[#c4d4d8]" style={{ maxWidth: '56rem' }}>
      {/* Title and Tab Selector on same line */}
      <div className="flex justify-between items-start mb-6 -mt-4">
        <h3 
          className="text-3xl pareto-serif text-[#254839] flex-1"
          dangerouslySetInnerHTML={{ __html: currentData.title }}
        />
        <div className="flex bg-[#d0ded4] rounded-lg p-1 ml-4">
          <button
            onClick={() => onTabChange('USP')}
            className={`px-8 py-1 rounded-sm text-sm pareto-sans transition-all ${
              activeTab === 'USP'
                ? 'bg-[#254839] text-white'
                : 'text-[#254839] hover:bg-[#F5F7F4]/20'
            }`}
          >
            $ USP
          </button>
          <button
            onClick={() => onTabChange('sUSP')}
            className={`px-8 py-1 rounded-sm text-sm pareto-sans transition-all ${
              activeTab === 'sUSP'
                ? 'bg-[#254839] text-white'
                : 'text-[#254839] hover:bg-[#F5F7F4]/20'
            }`}
          >
            $ sUSP
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Description */}
        <div className="flex flex-col justify-between">
          <p 
            className="text-xs text-gray-600 pareto-sans mb-6 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: currentData.description }}
          />
          
          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="border border-[#254839] text-[#254839] px-6 py-1.5 rounded-2xl text-sm pareto-sans hover:bg-[#F5F7F4]/20 transition-colors">
              OPEN IN APP
            </button>
            <button className="border border-[#254839] text-[#254839] px-6 py-1.5 rounded-2xl text-sm pareto-sans hover:bg-[#F5F7F4]/20 transition-colors">
              DOCUMENTS
            </button>
          </div>
        </div>

        {/* Right Side - Metrics */}
        <div className="flex flex-col justify-center">
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#F5F7F4]/50 rounded-lg p-8 text-center">
              <p className="text-xs text-gray-600 mb-1 pareto-sans">Price</p>
              <p className="text-lg pareto-sans-bold text-[#254839]">{currentData.price}</p>
            </div>
            <div className="bg-[#F5F7F4]/50 rounded-lg p-8 text-center">
              <p className="text-xs text-gray-600 mb-1 pareto-sans">TVL</p>
              <p className="text-lg pareto-sans-bold text-[#254839]">{currentData.tvl}</p>
            </div>
            <div className="bg-[#F5F7F4]/50 rounded-lg py-8 px-2 text-center">
              <p className="text-xs text-gray-600 mb-1 pareto-sans">
                {activeTab === 'USP' ? 'Collateralization' : 'APY'}
              </p>
              <p className="text-lg pareto-sans-bold text-[#254839]">
                {activeTab === 'USP' ? (currentData as typeof uspData).collateralization : (currentData as typeof suspData).apy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default USPCard;
