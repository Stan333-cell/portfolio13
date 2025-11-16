import React, { useEffect, useState, useRef } from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);
  
  const testimonials = [
    {
      name: "J&D OWNER",
      role: "Business Owner",
      company: "J&D Mobile Express Detailing",
      content: "Jodimo really turned my vision into a stunning, functional website that exceeded all expectations. His attention to detail is incredible, and what impressed me most was how fast he responded to my feedback throughout the entire process.",
      rating: 5,
      avatar: "JD"
    },
    {
      name: "Sarah Johnson",
      role: "CEO",
      company: "",
      content: "Working with Alessio was an absolute pleasure. His technical expertise and creative vision brought our project to life in ways we never imagined possible.",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Michael Chen",
      role: "Marketing Director",
      company: "",
      content: "Alessio's collaborative approach and problem-solving skills made our project a huge success. He truly understands how to balance functionality with beautiful design.",
      rating: 5,
      avatar: "MC"
    },
    {
      name: "Emily Rodriguez",
      role: "Founder",
      company: "",
      content: "The level of professionalism and creativity Alessio brings to every interaction is remarkable. He delivered exactly what we envisioned with pixel-perfect precision.",
      rating: 5,
      avatar: "ER"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      // Stagger the card animations
      testimonials.forEach((_, index) => {
        setTimeout(() => {
          setCardsVisible(prev => new Set([...prev, index]));
        }, index * 200);
      });
    }
  }, [isVisible]);

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="text-4xl font-bold mb-4">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Here's what some amazing people I've had the pleasure of working with have to say about our collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className={`testimonial-card bg-white p-8 rounded-2xl shadow-lg relative transition-all duration-800 ease-out ${
                cardsVisible.has(index)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-12 scale-95'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="gradient-quote-mark absolute -top-4 left-8 w-8 h-8 gradient-bg rounded-full flex items-center justify-center">
                <Quote className="text-white" size={16} />
              </div>
              
              <div className={`flex mb-4 transition-all duration-600 ease-out ${
                cardsVisible.has(index) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
              }`} style={{ transitionDelay: `${index * 200 + 200}ms` }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={16} />
                ))}
              </div>
              
              <p className={`text-gray-600 mb-6 leading-relaxed italic transition-all duration-800 ease-out ${
                cardsVisible.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`} style={{ transitionDelay: `${index * 200 + 300}ms` }}>
                "{testimonial.content}"
              </p>
              
              <div className={`flex items-center transition-all duration-800 ease-out ${
                cardsVisible.has(index) ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`} style={{ transitionDelay: `${index * 200 + 400}ms` }}>
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  {testimonial.company && (
                    <p className="text-purple-600 text-sm font-medium">{testimonial.company}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-16 transition-all duration-1000 ease-out delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-xl text-gray-600 font-medium italic">
            These experiences fuel my passion to keep building and growing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;