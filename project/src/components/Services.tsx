import React, { useEffect, useState, useRef } from 'react';
import { Code, Search, Palette, ShoppingCart, Wrench, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  const services = [
    {
      icon: Code,
      title: 'Web Design & Development',
      description: 'Custom-coded websites that blend stunning visuals with flawless functionality. No templates, no shortcuts—just pure craftsmanship tailored to your brand.',
      features: ['React & Next.js', 'Responsive Design', 'Custom Animations', 'Performance Optimized']
    },
    {
      icon: Search,
      title: 'SEO & Performance',
      description: 'Fast-loading, search-optimized sites that rank higher and convert better. We build with speed and discoverability baked in from day one.',
      features: ['Technical SEO', 'Core Web Vitals', 'Speed Optimization', 'Analytics Setup']
    },
    {
      icon: Palette,
      title: 'Branding & Visual Identity',
      description: 'Cohesive visual systems that make your brand unforgettable. From color palettes to typography, we create identities that resonate.',
      features: ['Brand Strategy', 'Logo Design', 'Design Systems', 'Style Guides']
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce Solutions',
      description: 'Online stores built to sell. Seamless checkout experiences, secure payments, and inventory systems that scale with your business.',
      features: ['Stripe Integration', 'Product Management', 'Shopping Cart', 'Order Tracking']
    },
    {
      icon: Wrench,
      title: 'Maintenance & Support',
      description: 'Your website is never truly finished. We provide ongoing updates, security patches, and feature enhancements to keep you ahead.',
      features: ['24/7 Monitoring', 'Security Updates', 'Content Changes', 'Technical Support']
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      services.forEach((_, index) => {
        setTimeout(() => {
          setCardsVisible(prev => new Set([...prev, index]));
        }, index * 150);
      });
    }
  }, [isVisible]);

  const handleContactClick = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-[#0e0e0e] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What We <span className="gradient-text">Craft</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Full-spectrum digital services designed to elevate your business. We don't just build websites—we create digital ecosystems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 transition-all duration-800 ease-out hover:border-gray-600 hover:transform hover:scale-105 hover:shadow-2xl ${
                cardsVisible.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="text-white" size={28} />
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all duration-300">
                {service.title}
              </h3>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-16 transition-all duration-1000 ease-out delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div className="bg-[#1a1a1a] border border-gray-800 rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Not Sure What You Need?
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Every business is different. Let's talk about your goals, challenges, and vision. We'll craft a custom solution that fits your needs perfectly.
            </p>
            <button
              onClick={handleContactClick}
              className="btn-gradient text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all active:scale-95 inline-flex items-center gap-2"
            >
              Let's Build Something Amazing
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
