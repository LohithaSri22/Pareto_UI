const FooterSection = () => {
  return (
    <footer className="bg-[#0F1B0F] text-white py-12 sm:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-8 sm:mb-12">
          {/* Left Column - Newsletter & Social */}
          <div className="flex-1">
            {/* Logo */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-start -ml-2">
                  <svg width="56" height="56" viewBox="0 0 28 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.175 15.4925C13.9773 17.5806 14.9601 20.0606 13.5259 21.7773C13.0896 22.2995 12.5101 22.7192 11.8173 22.9725C9.73175 23.7349 7.4084 22.7013 6.62794 20.6639C5.84748 18.6265 6.90546 16.3567 8.991 15.5942C9.02853 15.5805 9.06613 15.5674 9.1038 15.5548L10.2185 18.3967C10.1719 18.4061 10.1255 18.4191 10.0795 18.4359C9.60042 18.611 9.35738 19.1325 9.53667 19.6005C9.71596 20.0685 10.2497 20.306 10.7288 20.1308C11.2079 19.9557 11.4509 19.4343 11.2716 18.9662C11.2669 18.9539 11.2619 18.9417 11.2567 18.9296L9.40429 14.2049L9.39344 14.2102L9.23576 13.7864C7.8419 10.1225 9.74643 6.04581 13.4957 4.67511C17.2501 3.30251 21.4327 5.16319 22.8377 8.83106L22.9105 9.02095C24.2659 12.5595 22.5337 16.5138 18.9776 17.999C17.8092 18.4869 16.5486 18.722 15.2821 18.6904L14.0497 15.5619L15.0448 15.6407C15.9713 15.7142 16.9021 15.566 17.7568 15.2091C19.7867 14.3614 20.7754 12.1042 20.0017 10.0844L19.929 9.89447C19.1252 7.796 16.7322 6.73146 14.5842 7.51676C12.4362 8.30205 11.3465 10.6398 12.1503 12.7383L12.5258 13.7476L12.5234 13.7462L12.5901 13.9204L13.175 15.4925Z" fill="#DDE5DB"></path>
                  </svg>
                </div>
                <span className="text-xl sm:text-2xl font-bold pareto-sans text-[#DDE5DB]">Pareto</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3 pareto-sans text-white/60">Subscribe to our newsletter</h3>
              <div className="w-full">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full sm:w-80 bg-transparent border-b border-white/30 text-white/60 placeholder-white/60 focus:outline-none focus:border-[#72F4C9] py-1 px-0 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex space-x-3 mt-12 sm:mt-16">
              {/* X (Twitter) */}
              <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:border-[#72F4C9] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* Discord */}
              <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:border-[#72F4C9] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </a>

              {/* Telegram */}
              <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:border-[#72F4C9] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:border-[#72F4C9] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

              {/* Medium */}
              <a href="#" className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center hover:border-[#72F4C9] transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75S24 8.83 24 12z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Right Side - Products and Resources */}
          <div className="flex flex-col sm:flex-row gap-12 sm:gap-16 lg:gap-20 xl:gap-24">
            {/* Products */}
            <div>
              <h3 className="text-xs font-medium mb-4 pareto-sans text-white/40">Products</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-white/60 hover:text-[#72F4C9] transition-colors pareto-sans text-xs">
                    FAS_USDC
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/60 hover:text-[#72F4C9] transition-colors pareto-sans text-xs">
                    BAS_USDT
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/60 hover:text-[#72F4C9] transition-colors pareto-sans text-xs">
                    FAL_USDC
                  </a>
                </li>
              </ul>
              {/* Terms of Service below Products */}
              <div className="mt-8 sm:mt-12 pt-6 sm:pt-8">
                <a href="#" className="text-xs text-white/40 hover:text-[#72F4C9] transition-colors pareto-sans">
                  Terms of Service
                </a>
              </div>
            </div>
            
            {/* Resources */}
            <div>
              <h3 className="text-xs font-medium mb-4 pareto-sans text-white/40">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-white/60 hover:text-[#72F4C9] transition-colors pareto-sans text-xs">
                    GOVERNANCE
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/60 hover:text-[#72F4C9] transition-colors pareto-sans text-xs">
                    GITHUB
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/60 hover:text-[#72F4C9] transition-colors pareto-sans text-xs">
                    DOCUMENTATION
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/60 hover:text-[#72F4C9] transition-colors pareto-sans text-xs">
                    MEDIA KIT
                  </a>
                </li>
              </ul>
              {/* Privacy Policy below Resources */}
              <div className="mt-4 pt-6 sm:pt-8">
                <a href="#" className="text-xs text-white/40 hover:text-[#72F4C9] transition-colors pareto-sans">
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Legal Section */}
        <div className="pt-6">
          <div className="w-full">
            {/* Legal Disclaimer */}
            <div className="text-[11px] text-white/40 pareto-sans leading-relaxed">
              All content available on this Website is general in nature, not directed or tailored to any particular person, and is for informational purposes only. Neither the Website nor any of its content is offered as investment advice and should not be deemed as investment advice or a recommendation to purchase or sell any specific security. The information contained herein reflects the opinions and projections of Pareto as of the date hereof, which are subject to change without notice at any time. Pareto does not represent that any opinion or projection will be realized. Neither Pareto nor any of its advisers, officers, directors, or affiliates represents that the information presented on this Website is accurate, current, or complete, and such information is subject to change without notice. Any performance information must be considered in conjunction with applicable disclosures. Past performance is not a guarantee of future results. Neither this Website nor its contents should be construed as legal, tax, or other advice. Individuals are urged to consult with their own tax or legal advisers before entering into any advisory contract.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
