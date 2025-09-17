import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
 
const ScrollSections = () => {
  const steps = [
    {
      number: "1.",
      title: "Choose Credit Vault",
      description:
        "Each market is uniquely structured based on borrower profiles, supported assets, blockchain networks, and loan terms.",
    },
    {
      number: "2.",
      title: "Complete KYC",
      description:
        "Access eligibility is verified through zk-proofed KYC, ensuring institutional compliance and privacy.",
    },
    {
      number: "3.",
      title: "Execute Loan Agreement",
      description:
        "Formalize credit terms by signing a legally binding agreement that outlines borrower obligations and lender rights.",
    },
    {
      number: "4.",
      title: "Deploy Assets",
      description:
        "Allocate assets to credit vaults, receive interest-bearing credit tokens in return, and use them across DeFi.",
    },
  ];
  const browserSteps = [
    {
      number: "1.",
      title: "Get Onboarded",
      description:
        "Prospective borrowers undergo a due diligence process before gaining access to a credit vault.",
    },
    {
      number: "2.",
      title: "Configure Vault",
      description:
        "Borrowers set key parameters like loan duration, interest rate model, early exit terms, tranche structure, preferred KYC processes, and utilize an available legal framework.",
    },
    {
      number: "3.",
      title: "Receive Funds",
      description:
        "Once a loan cycle commences, borrowers receive funds directly into their designated wallet.",
    },
    {
      number: "4.",
      title: "Distribute Interest",
      description:
        "Credit Vaults automate accounting. Borrowers must pay interest at the end of each cycle; unclaimed interest returns to the lending pool.",
    },
  ];
 
  const curateSteps = [
    {
      number: "1.",
      title: "Get Onboarded",
      description: "Curators undergo a comprehensive due diligence process before being authorized to manage a Credit Vault."
    },
    {
      number: "2.",
      title: "Configure Vault",
      description: "Curators can set vault fees and earn from their curatorship."
    },
    {
      number: "3.",
      title: "Access Curator App",
      description: "Curators have access to a dedicated application that provides real-time visibility into fund inflows and outflows."
    },
    {
      number: "4.",
      title: "Oversee Vault Performance",
      description: "Curators oversee the generation and distribution of reports on vault performance and risk exposures."
    }
  ];
 
  const [activeSection, setActiveSection] = useState("lend");
  const [isDesktop, setIsDesktop] = useState(false);

  // ✅ Shared size & layout for all left cards - responsive
  const leftCardBase =
    "rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 w-full max-w-[560px] h-auto sm:h-[480px] lg:h-[560px] flex flex-col";

  // Check if screen is desktop size (lg and above)
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024); // lg breakpoint
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
 
  useEffect(() => {
    // Only enable intersection observer on desktop screens
    if (!isDesktop) {
      return;
    }

    const sections = ["lend", "borrow", "curate"];
    const observers: IntersectionObserver[] = [];
    let currentIndex = -1;
 
    sections.forEach((id, index) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              currentIndex = index;
              setActiveSection(id);
            } else if (entry.isIntersecting === false) {
              setActiveSection(sections[Math.max(0, currentIndex - 1)]);
              currentIndex = index - 1;
            }
          },
          { rootMargin: "0px 0px -50% 0px", threshold: 0 }
        );
 
        observer.observe(el);
        observers.push(observer);
      }
    });
 
    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [isDesktop]);
 
  return (
    <div className={isDesktop ? "sticky" : ""} style={{ backgroundColor: '#DDE5DB' }}>
      {/* === Lend Section === */}
      <div id="lend" className={isDesktop ? "h-screen sticky top-0" : "py-24"}>
        <section className={isDesktop ? "h-full flex items-center px-2 sm:px-4" : "px-2 sm:px-4"}>
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 items-center">
            {/* Left Card (uniform size) */}
            <div className={`${leftCardBase} bg-[#d7e4ea] border border-[#c4d4d8]`}>
              <h3 className="text-2xl sm:text-3xl md:text-4xl pareto-serif text-[#254839] mb-4 sm:mb-6">
                Lend
              </h3>
              <p className="text-[#254839] pareto-sans mb-6 sm:mb-8 leading-relaxed text-xs sm:text-sm">
                Expand your fixed-income portfolio with structured yield strategies tailored to diverse risk profiles. Self-onboard seamlessly via privacy-preserving, compliant KYC, so you can focus on optimizing returns.
              </p>
 
              <div className="flex justify-center mb-8">
                <img
                  src="https://pareto.credit/assets/lend-DDO0RjU-.svg"
                  alt="Lend"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48"
                />
              </div>
 
              {/* Push actions to bottom for consistent layout */}
              <div className="mt-auto flex gap-2 sm:gap-4">
                <button className="bg-transparent border border-[#254839] text-[#254839] px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 rounded-lg pareto-sans hover:bg-[#254839]/10 transition-colors text-xs sm:text-sm">
                  ENTER APP
                </button>
                <button className="bg-transparent border border-[#254839] text-[#254839] px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 rounded-lg pareto-sans hover:bg-[#254839]/10 transition-colors text-xs sm:text-sm">
                  CONTACT US
                </button>
              </div>
            </div>
 
            {/* Right Content - Responsive */}
            <div className="relative">
              {isDesktop ? (
                <AnimatePresence mode="wait">
                  {activeSection === "lend" && (
                    <motion.div
                      key="lend-steps"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
                    >
                      {steps.map((step, index) => (
                        <div key={index} className="space-y-2">
                          <h4 className="text-base sm:text-lg pareto-serif text-[#254839]">
                            {step.number} {step.title}
                          </h4>
                          <p className="text-gray-600 pareto-sans text-[10px] sm:text-xs leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  {steps.map((step, index) => (
                    <div key={index} className="space-y-2">
                      <h4 className="text-lg pareto-serif text-[#254839]">
                        {step.number} {step.title}
                      </h4>
                      <p className="text-gray-600 pareto-sans text-xs leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
 
      {/* === Borrow Section === */}
      <div id="borrow" className={isDesktop ? "sticky top-0 h-screen" : "py-24"}>
        <section className={isDesktop ? "h-full flex items-center px-2 sm:px-4" : "px-2 sm:px-4"}>
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 items-center">
            {/* Left Card (uniform size) */}
            <div className={`${leftCardBase} bg-[#dcdfe7] border border-[#c4d4d8]`}>
              <h3 className="text-2xl sm:text-3xl md:text-4xl pareto-serif text-[#254839] mb-4 sm:mb-6">
                Borrow
              </h3>
              <p className="text-[#254839] pareto-sans mb-6 sm:mb-8 leading-relaxed text-xs sm:text-sm">
                Streamline the creation and securitization of your credit – interest rates, lockup periods, withdrawal cycles, reserve ratios, risk-adjusted tranches: construct the credit line that works best for you.
              </p>

              <div className="flex justify-center mb-8">
                <img
                  src="https://pareto.credit/assets/borrow-DDWUC14N.svg"
                  alt="Borrow"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48"
                />
              </div>

              <div className="mt-auto flex justify-center">
                <button className="bg-transparent border border-[#254839] text-[#254839] px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 rounded-lg pareto-sans hover:bg-[#254839]/10 transition-colors text-xs sm:text-sm">
                  CONTACT US
                </button>
              </div>
            </div>
 
            {/* Right Content - Responsive */}
            <div className="relative">
              {isDesktop ? (
                <AnimatePresence mode="wait">
                  {activeSection === "borrow" && (
                    <motion.div
                      key="borrow-steps"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
                    >
                      {browserSteps.map((step, index) => (
                        <div key={index} className="space-y-2">
                          <h4 className="text-base sm:text-lg pareto-serif text-[#254839]">
                            {step.number} {step.title}
                          </h4>
                          <p className="text-gray-600 pareto-sans text-[10px] sm:text-xs leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  {browserSteps.map((step, index) => (
                    <div key={index} className="space-y-2">
                      <h4 className="text-lg pareto-serif text-[#254839]">
                        {step.number} {step.title}
                      </h4>
                      <p className="text-gray-600 pareto-sans text-xs leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
 
      {/* === Curate Section === */}
      <div id="curate" className={isDesktop ? "sticky top-0 h-screen" : "py-24"}>
        <section className={isDesktop ? "h-full flex items-center px-2 sm:px-4" : "px-2 sm:px-4"}>
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12 items-center">
            {/* Left Card (uniform size) */}
            <div className={`${leftCardBase} bg-[#d0ded4] border border-[#c4d4d8]`}>
              <h3 className="text-2xl sm:text-3xl md:text-4xl pareto-serif text-[#254839] mb-4 sm:mb-6">
                Curate
              </h3>
              <p className="text-[#254839] pareto-sans mb-6 sm:mb-8 leading-relaxed text-xs sm:text-sm">
                Leverage your underwriting expertise on-chain to enhance capital efficiency, mitigate counterparty risk, and elevate market transparency with institutional-grade credit structuring.
              </p>

              <div className="flex justify-center mb-8">
                <img
                  src="https://pareto.credit/assets/curate-s9fOdv1L.svg"
                  alt="Curate"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48"
                />
              </div>

              <div className="mt-auto flex justify-center">
                <button className="bg-transparent border border-[#254839] text-[#254839] px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 rounded-lg pareto-sans hover:bg-[#254839]/10 transition-colors text-xs sm:text-sm">
                  CONTACT US
                </button>
              </div>
            </div>
 
            {/* Right Content - Responsive */}
            <div className="relative">
              {isDesktop ? (
                <AnimatePresence mode="wait">
                  {activeSection === "curate" && (
                    <motion.div
                      key="curate-steps"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
                    >
                      {curateSteps.map((step, index) => (
                        <div key={index} className="space-y-2">
                          <h4 className="text-base sm:text-lg pareto-serif text-[#254839]">
                            {step.number} {step.title}
                          </h4>
                          <p className="text-gray-600 pareto-sans text-[10px] sm:text-xs leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  {curateSteps.map((step, index) => (
                    <div key={index} className="space-y-2">
                      <h4 className="text-lg pareto-serif text-[#254839]">
                        {step.number} {step.title}
                      </h4>
                      <p className="text-gray-600 pareto-sans text-xs leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
 
export default ScrollSections;