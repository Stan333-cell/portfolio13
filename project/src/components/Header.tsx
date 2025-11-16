import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`fixed w-full top-0 z-[100] transition-all duration-300 flex items-center justify-center py-4 px-6`}>
        <nav className="transition-all duration-300 bg-[#0e0e0e] shadow-lg rounded-full px-8 py-3">
          <div className="flex items-center justify-center space-x-8">
            <div className="text-2xl font-bold">
              <span className="text-[#F5F5F5]">JODIMO</span>
              <span className="gradient-text">DESIGN</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="nav-link text-[#F5F5F5] hover:text-gray-400 font-medium transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[#F5F5F5] hover:text-gray-400 transition-colors z-[110] relative p-2 rounded-lg hover:bg-white/10 active:bg-white/20"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="relative w-6 h-6">
                <Menu
                  size={24}
                  className={`absolute inset-0 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0 rotate-180 scale-75' : 'opacity-100 rotate-0 scale-100'
                  }`}
                />
                <X
                  size={24}
                  className={`absolute inset-0 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-75'
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Overlay */}
      <div className={`fixed inset-0 z-[90] md:hidden transition-all duration-300 ease-in-out ${
        isMenuOpen 
          ? 'opacity-100 visible' 
          : 'opacity-0 invisible pointer-events-none'
      }`}>
        {/* Background overlay with blur */}
        <div 
          className={`absolute inset-0 bg-white/95 backdrop-blur-md transition-all duration-300 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
        
        {/* Menu content */}
        <div className={`relative h-full flex flex-col justify-center items-center transition-all duration-500 ease-out ${
          isMenuOpen 
            ? 'translate-y-0 opacity-100' 
            : 'translate-y-8 opacity-0'
        }`}>
          <div className="flex flex-col items-center space-y-6 px-6 w-full max-w-sm">
            {navItems.map((item, index) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`mobile-nav-item w-full text-center py-4 px-6 text-2xl font-bold text-gray-800 hover:text-purple-600 transition-all duration-300 transform rounded-xl hover:bg-purple-50 active:bg-purple-100 active:scale-95 ${
                  isMenuOpen 
                    ? 'translate-x-0 opacity-100' 
                    : 'translate-x-8 opacity-0'
                }`}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 100}ms` : '0ms'
                }}
              >
                {item.label}
              </button>
            ))}
            
            {/* Call to action in mobile menu */}
            <div className={`mt-8 w-full transition-all duration-500 transform ${
              isMenuOpen 
                ? 'translate-y-0 opacity-100' 
                : 'translate-y-8 opacity-0'
            }`} style={{ transitionDelay: isMenuOpen ? '600ms' : '0ms' }}>
              <button 
                onClick={() => handleNavClick('#contact')}
                className="btn-gradient text-white px-8 py-4 rounded-full font-semibold text-lg w-full active:scale-95 transition-transform"
              >
                Let's Work Together
              </button>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className={`absolute top-1/4 left-8 w-2 h-2 bg-purple-400 rounded-full transition-all duration-700 ${
            isMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`} style={{ transitionDelay: '800ms' }} />
          <div className={`absolute top-1/3 right-12 w-3 h-3 bg-pink-400 rounded-full transition-all duration-700 ${
            isMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`} style={{ transitionDelay: '900ms' }} />
          <div className={`absolute bottom-1/3 left-12 w-4 h-4 bg-purple-300 rounded-full transition-all duration-700 ${
            isMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`} style={{ transitionDelay: '1000ms' }} />
        </div>
      </div>
    </>
  );
};

export default Header;