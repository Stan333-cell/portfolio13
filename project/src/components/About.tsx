import React, { useEffect, useState, useRef } from 'react';
import { Target, Lightbulb, Rocket, User } from 'lucide-react';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setStatsVisible(true), 600);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To create digital experiences that don\'t just exist but drive real results, transforming businesses through purposeful design and cutting-edge development.'
    },
    {
      icon: Lightbulb,
      title: 'Our Vision',
      description: 'A digital landscape where every business has a website that truly represents their brand, captivates their audience, and converts visitors into loyal customers.'
    },
    {
      icon: Rocket,
      title: 'What We Stand For',
      description: 'Quality over quantity. Innovation over templates. Results over promises. We believe in building long-term partnerships, not just one-off projects.'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-[#0e0e0e] text-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">The Studio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're not your typical agency. We're a creative studio obsessed with building digital products that matter.
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className={`bg-[#1a1a1a] border border-gray-800 rounded-3xl p-8 md:p-12 transition-all duration-1000 ease-out delay-200 ${
            isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
          }`}>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 gradient-text">Why We Exist</h3>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                Most websites are forgettable. They blend into the background, collect digital dust, and fail to deliver any real value. We saw this problem everywhere and decided to do something about it.
              </p>
              <p>
                JodimoDesign was born from a simple belief: your website should be your most powerful business asset, not just another expense. We combine strategic thinking with bold design and flawless execution to create digital experiences that people remember and businesses rely on.
              </p>
              <p>
                Every project we take on is a partnership. We don't just build what you ask for—we challenge assumptions, push boundaries, and deliver solutions that exceed expectations. Because when you win, we win.
              </p>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => (
            <div
              key={index}
              className={`bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 transition-all duration-800 ease-out hover:border-gray-600 hover:transform hover:scale-105 ${
                statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center mb-6">
                <value.icon className="text-white" size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4">{value.title}</h4>
              <p className="text-gray-400 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className={`transition-all duration-1000 ease-out delay-600 ${
          statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h3 className="text-3xl font-bold mb-12 text-center">
            Meet The <span className="gradient-text">Team</span>
          </h3>

          <div className="max-w-2xl mx-auto">
            <div className="bg-[#1a1a1a] border border-gray-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
              <div className="relative group">
                <div className="w-40 h-40 rounded-2xl overflow-hidden border-2 border-gray-700 group-hover:border-gray-500 transition-all duration-300">
                  <img
                    src="/images/image1.jpg"
                    alt="Alessio - Founder & Lead Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-gradient-to-br from-gray-800 to-gray-900 px-4 py-2 rounded-full shadow-lg">
                  <User size={16} className="text-white" />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h4 className="text-2xl font-bold mb-2">Alessio</h4>
                <p className="text-gray-400 mb-4 font-medium">Founder & Lead Developer</p>
                <p className="text-gray-300 leading-relaxed">
                  A creative problem-solver who bridges the gap between design and development. When not crafting pixel-perfect interfaces, Alessio is exploring new places and chasing fresh challenges that fuel innovation.
                </p>
              </div>
            </div>
          </div>

          {/* Future Growth Indicator */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm italic">
              We're growing. Talented designers and developers who share our vision—let's talk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
