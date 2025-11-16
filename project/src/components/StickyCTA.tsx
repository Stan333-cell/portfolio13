import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight } from 'lucide-react';

const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Show CTA after scrolling past hero section but before footer
      const showThreshold = windowHeight * 0.8;
      const hideThreshold = documentHeight - windowHeight * 1.5;
      
      setIsVisible(scrollPosition > showThreshold && scrollPosition < hideThreshold);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFreeSketchClick = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-[80] transition-transform duration-300 ${
      isVisible ? 'translate-y-0' : 'translate-y-full'
    }`}>
      <div className="sticky-cta gradient-bg text-white py-4 px-6 shadow-2xl">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Mail size={16} />
            </div>
            <span className="font-semibold">Have a project in mind?</span>
            <span className="hidden sm:inline text-purple-100">Let's create something amazing together!</span>
          </div>
          
          <button 
            onClick={handleFreeSketchClick}
            className="cta-button bg-white text-purple-600 px-6 py-2 rounded-full font-semibold flex items-center space-x-2 hover:bg-purple-50 transition-all active:scale-95"
          >
            <span>Free Sketch</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StickyCTA;