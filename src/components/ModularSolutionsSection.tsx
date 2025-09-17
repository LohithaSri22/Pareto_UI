const ModularSolutionsSection = () => {
  return (
    <section className="pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 px-4" style={{ backgroundColor: '#DDE5DB' }}>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left Side - Headlines */}
          <div className="lg:col-span-3">
            <p className="text-xs pareto-sans mb-4 tracking-wide uppercase" style={{ color: '#3BAC87' }}>
              MODULAR SOLUTIONS
            </p>
            <h2 className="text-xl md:text-2xl pareto-serif text-[#254839] leading-tight mb-6">
              Onchain Credit, Simplified.
            </h2>
          </div>

          {/* Right Side - Description */}
          <div className="lg:col-span-2">
            <p className="text-gray-500 text-xs pareto-sans leading-relaxed">
              Built for asset managers, credit funds, and institutional investors, Pareto delivers programmable, transparent, and efficient on-chain capital solutions with institutional-grade infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModularSolutionsSection;
