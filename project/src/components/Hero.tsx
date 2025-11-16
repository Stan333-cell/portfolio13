import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" ref={sectionRef} className="min-h-screen relative overflow-hidden flex items-center justify-center">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay absolute inset-0"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Most Websites Fail.<br />
          <span className="gradient-text">Yours Won't.</span>
        </h1>

        <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          We craft websites that don't just exist, they capture attention, leads, and revenue.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => handleNavClick('#contact')}
            className="btn-gradient text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all active:scale-95 flex items-center gap-2 whitespace-nowrap"
          >
            Book a Free Consultation
            <ArrowRight size={20} />
          </button>

          <button
            onClick={() => handleNavClick('#work')}
            className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all active:scale-95 whitespace-nowrap"
          >
            Check Our Work
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;