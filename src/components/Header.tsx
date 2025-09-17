import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-1 left-0 right-0 z-50 bg-transparent px-2 sm:px-4 md:px-6 lg:px-8 py-1 sm:py-2">
      <div className="pareto-header">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 flex items-center justify-center mr-1">
              <svg width="16" height="15" viewBox="0 0 28 27" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-5 sm:h-5 md:w-6 md:h-6">
                <rect width="28" height="27" rx="9" fill="#081912"></rect>
                <path d="M13.175 15.4925C13.9773 17.5806 14.9601 20.0606 13.5259 21.7773C13.0896 22.2995 12.5101 22.7192 11.8173 22.9725C9.73175 23.7349 7.4084 22.7013 6.62794 20.6639C5.84748 18.6265 6.90546 16.3567 8.991 15.5942C9.02853 15.5805 9.06613 15.5674 9.1038 15.5548L10.2185 18.3967C10.1719 18.4061 10.1255 18.4191 10.0795 18.4359C9.60042 18.611 9.35738 19.1325 9.53667 19.6005C9.71596 20.0685 10.2497 20.306 10.7288 20.1308C11.2079 19.9557 11.4509 19.4343 11.2716 18.9662C11.2669 18.9539 11.2619 18.9417 11.2567 18.9296L9.40429 14.2049L9.39344 14.2102L9.23576 13.7864C7.8419 10.1225 9.74643 6.04581 13.4957 4.67511C17.2501 3.30251 21.4327 5.16319 22.8377 8.83106L22.9105 9.02095C24.2659 12.5595 22.5337 16.5138 18.9776 17.999C17.8092 18.4869 16.5486 18.722 15.2821 18.6904L14.0497 15.5619L15.0448 15.6407C15.9713 15.7142 16.9021 15.566 17.7568 15.2091C19.7867 14.3614 20.7754 12.1042 20.0017 10.0844L19.929 9.89447C19.1252 7.796 16.7322 6.73146 14.5842 7.51676C12.4362 8.30205 11.3465 10.6398 12.1503 12.7383L12.5258 13.7476L12.5234 13.7462L12.5901 13.9204L13.175 15.4925Z" fill="#DDE5DB"></path>
              </svg>
            </div>
            <span className="text-foreground font-bold text-sm sm:text-base md:text-lg tracking-wide">
              Pareto
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden sm:flex items-center space-x-3 md:space-x-6 lg:space-x-8">
            <a 
              href="#" 
              className="pareto-nav text-foreground hover:text-pareto-teal transition-colors"
            >
              SOLUTIONS
            </a>
            <a 
              href="#" 
              className="pareto-nav text-foreground hover:text-pareto-teal transition-colors"
            >
              FEATURES
            </a>
            <a 
              href="#" 
              className="pareto-nav text-foreground hover:text-pareto-teal transition-colors"
            >
              CONTACTS
            </a>
          </div>

          {/* CTA Button */}
          <Button className="pareto-button-pill hidden sm:inline-flex text-xs sm:text-sm">
            ENTER APP
          </Button>

          {/* Mobile Menu Button */}
          <button className="sm:hidden p-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;