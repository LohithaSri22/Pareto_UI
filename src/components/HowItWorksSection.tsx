const HowItWorksSection = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4" style={{ backgroundColor: '#C4D1C4' }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs pareto-sans mb-4 tracking-wide uppercase" style={{ color: '#3BAC87' }}>
            HOW IT WORKS
          </p>
          <h2 className="text-2xl md:text-3xl pareto-serif text-[#254839] leading-tight">
            Where Roles Create Value
          </h2>
        </div>

        {/* Diagram Container */}
        <div className="flex justify-center items-center">
          <img 
            src="https://pareto.credit/assets/visual-BZrNsdXW.svg" 
            alt="Where Roles Create Value - Credit Vault Diagram"
            className="max-w-full h-auto w-full sm:w-auto"
            style={{ maxWidth: '900px' }}
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
