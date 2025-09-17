import { useState } from 'react';
import CreditCard from './CreditCard';

const creditData = [
  {
    company: 'FalconX',
    type: 'Prime Brokerage', 
    currency: 'USDC',
    rate: 'Fixed rate',
    description: 'Lending funds to an SPV managed by a top-tier Prime Broker, providing financing to and counterparties while being secured by structural protections.',
    tvl: '$43.6M',
    netApy: 'Hidden',
    redemptions: 'Monthly',
    logo: 'https://pareto.credit/assets/img/falconx-Dv6s9rdb.png'
  },
  {
    company: 'Fasanara Digital',
    type: 'Basis Trade',
    currency: 'USDC', 
    rate: 'Variable rate',
    description: 'Variable-rate loan channeling funds into delta-neutral yield strategies outperforming the BTC funding rate.',
    tvl: '$14.9M',
    netApy: '9.89%',
    redemptions: 'Weekly',
    logo: 'https://pareto.credit/assets/img/fasanara-Cw41Wgen.png'
  },
  {
    company: 'Bastion Trading',
    type: 'Market Making',
    currency: 'USDT',
    rate: 'Fixed rate', 
    description: 'Fixed rate loan channeling funds into derivatives trading and market-making strategies.',
    tvl: '$10.5M',
    netApy: '14.37%',
    redemptions: 'Monthly',
    logo: 'https://pareto.credit/assets/img/bastion-4ogTwmjt.png'
  },
  {
    company: 'Adaptive Frontier',
    type: 'HF Trading',
    currency: 'USDT',
    rate: 'Fixed rate',
    description: 'Fixed-rate loan channeling funds into delta neutral arbitrage and market making strategies.',
    tvl: '$1.5M', 
    netApy: '12.40%',
    redemptions: 'Monthly',
    logo: 'https://pareto.credit/assets/img/adaptive-lcDahoJX.png'
  }
];

const CreditCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % creditData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + creditData.length) % creditData.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative max-w-lg mx-auto">
      {/* Card Container */}
      <div className="overflow-hidden rounded-3xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {creditData.map((card, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <CreditCard {...card} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center space-x-3 mt-8">
        {creditData.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
              index === currentIndex 
                ? 'bg-foreground' 
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </div>
  );
};

export default CreditCarousel;