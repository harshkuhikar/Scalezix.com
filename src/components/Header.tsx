import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainNavLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' }
  ];

  const servicesDropdown = [
    { name: 'All Services', href: '/services' },
    { name: 'Pricing Plans', href: '/pricing' }
  ];

  const companyDropdown = [
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/98 backdrop-blur-md shadow-xl border-b border-blue-100/20' : 'bg-white/95 backdrop-blur-sm shadow-lg'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent">
              ScaleziX
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {mainNavLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-all duration-200 hover:text-[#2563EB] relative group ${
                  location.pathname === link.href 
                    ? 'text-[#2563EB]' 
                    : 'text-gray-700'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] transition-all duration-200 group-hover:w-full ${
                  location.pathname === link.href ? 'w-full' : ''
                }`}></span>
              </Link>
            ))}
            
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center text-sm font-medium text-gray-700 hover:text-[#2563EB] transition-all duration-200 relative group"
              >
                Services
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] transition-all duration-200 group-hover:w-full"></span>
              </button>
              
              {activeDropdown === 'services' && (
                <div 
                  className="absolute top-full left-0 mt-2 w-48 bg-white/98 backdrop-blur-md rounded-xl shadow-xl border border-blue-100/50 py-3 transform opacity-100 scale-100 transition-all duration-200"
                  onMouseEnter={() => setActiveDropdown('services')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {servicesDropdown.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-[#2563EB] transition-all duration-200 rounded-lg mx-2"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('company')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center text-sm font-medium text-gray-700 hover:text-[#2563EB] transition-all duration-200 relative group"
              >
                Company
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === 'company' ? 'rotate-180' : ''}`} />
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] transition-all duration-200 group-hover:w-full"></span>
              </button>
              
              {activeDropdown === 'company' && (
                <div 
                  className="absolute top-full left-0 mt-2 w-48 bg-white/98 backdrop-blur-md rounded-xl shadow-xl border border-blue-100/50 py-3 transform opacity-100 scale-100 transition-all duration-200"
                  onMouseEnter={() => setActiveDropdown('company')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {companyDropdown.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-[#2563EB] transition-all duration-200 rounded-lg mx-2"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+918200010241"
              className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              <span>+91 8200010241</span>
            </a>
            <Link
              to="/contact"
              className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-2 space-y-1">
            {mainNavLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 text-base font-medium rounded-lg transition-all duration-200 ${
                  location.pathname === link.href
                    ? 'text-[#2563EB] bg-gradient-to-r from-blue-50 to-indigo-50'
                    : 'text-gray-700 hover:text-[#2563EB] hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="px-3 py-2">
              <div className="text-sm font-medium text-gray-500 mb-2">Services</div>
              {servicesDropdown.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-1 text-sm text-gray-600 hover:text-[#2563EB] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="px-3 py-2">
              <div className="text-sm font-medium text-gray-500 mb-2">Company</div>
              {companyDropdown.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-1 text-sm text-gray-600 hover:text-[#2563EB] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-200 space-y-2">
              <a
                href="tel:+918200010241"
                className="flex items-center space-x-2 px-3 py-2 text-base font-medium text-gray-700 hover:text-[#2563EB] rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+91 8200010241</span>
              </a>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-4 py-3 rounded-xl text-base font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;