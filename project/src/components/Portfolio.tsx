import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Github, Palette, Briefcase } from 'lucide-react';

interface PersonalProject {
  title: string;
  description: string;
  image: string;
  tags: string[];
  type: string;
  liveUrl: string;
}

interface BusinessProject {
  title: string;
  description: string;
  image: string;
  tags: string[];
  client: string;
  liveUrl: string;
}

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sketches' | 'business'>('business');
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const [headerVisible, setHeaderVisible] = useState(false);
  const [tabsVisible, setTabsVisible] = useState(false);
  const [descriptionVisible, setDescriptionVisible] = useState(false);
  
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const personalSketches: PersonalProject[] = [
    {
      title: "Futuristic BarberShop",
      description: "A modern take on the traditional barbershop experience. Features online booking and real-time availability.",
      image: "/images/image2.jpg",
      tags: ["UI Design", "Figma", "Data Viz"],
      type: "Design Study",
      liveUrl: "https://futurebarber.netlify.app/"
    },
    {
      title: "Taco Restaurant",
      description: "Authentic Mexican taco restaurant website with online ordering and delivery integration.",
      image: "/images/image3.jpg",
      tags: ["Mobile Design", "React Native", "Animation"],
      type: "Concept",
      liveUrl: "https://mockuptaco.netlify.app/"
    },
    {
      title: "Modern Restaurant",
      description: "Contemporary dining experience website with online reservations and digital menu.",
      image: "/images/image4.jpg",
      tags: ["Typography", "CSS", "Design"],
      type: "Study",
      liveUrl: "https://mockupfood.netlify.app/"
    },
    {
      title: "Urban Bar&Lounge",
      description: "Sophisticated bar website with drink menu, events calendar, and reservation system.",
      image: "/images/image5.jpg",
      tags: ["JavaScript", "Color Theory", "Tool"],
      type: "Personal Tool",
      liveUrl: "https://craftheaven.netlify.app/"
    }
  ];

  const businessProjects: BusinessProject[] = [
    {
      title: "J&D Mobile Detailing",
      description: "Complete website redesign and development for a car detaling company in Birmingham Alabama",
      image: "/images/jdmobile.png",
      tags: ["React", "Node.js", "TypeScript"],
      client: "J&D Mobile Express Detailing",
      liveUrl: "https://jdmobiledetailing.com",
    }
  ];

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target === headerRef.current) {
            setTimeout(() => setHeaderVisible(true), 100);
          } else if (entry.target === tabsRef.current) {
            setTimeout(() => setTabsVisible(true), 300);
          } else if (entry.target === descriptionRef.current) {
            setTimeout(() => setDescriptionVisible(true), 500);
          }
        }
      });
    }, observerOptions);

    // Observe header elements
    if (headerRef.current) observer.observe(headerRef.current);
    if (tabsRef.current) observer.observe(tabsRef.current);
    if (descriptionRef.current) observer.observe(descriptionRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cardIndex = parseInt(entry.target.getAttribute('data-card-index') || '0');
          setVisibleCards(prev => new Set([...prev, cardIndex]));
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    });

    // Observe all project cards
    const cards = document.querySelectorAll('.project-card-animated');
    cards.forEach(card => cardObserver.observe(card));

    return () => cardObserver.disconnect();
  }, [activeTab]);

  // Reset animations when tab changes
  useEffect(() => {
    setVisibleCards(new Set());
    setDescriptionVisible(false);
    
    // Re-trigger description animation
    setTimeout(() => setDescriptionVisible(true), 200);
  }, [activeTab]);

  const handleLiveUrlClick = (url: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('Button clicked, opening URL:', url);
    if (url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="work" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-800 ease-out ${
            headerVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl font-bold mb-4">
            My <span className="gradient-text">Work</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore my journey through personal skill development and professional client projects.
          </p>
        </div>

        {/* Tab Navigation */}
        <div 
          ref={tabsRef}
          className={`flex justify-center mb-12 transition-all duration-800 ease-out delay-200 ${
            tabsVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-gray-100 p-1 rounded-xl inline-flex">
            <button
              onClick={() => setActiveTab('business')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'business'
                  ? 'bg-white text-purple-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Briefcase size={20} />
              <span>Real Business Projects</span>
            </button>
            <button
              onClick={() => setActiveTab('sketches')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'sketches'
                  ? 'bg-white text-purple-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Palette size={20} />
              <span>Personal Sketches</span>
            </button>
          </div>
        </div>

        {/* Section Description */}
        <div 
          ref={descriptionRef}
          className={`text-center mb-12 transition-all duration-800 ease-out delay-300 ${
            descriptionVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          {activeTab === 'sketches' ? (
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Personal Development & Exploration</h3>
              <p className="text-gray-600 leading-relaxed">
                These are personal projects and design explorations I've created to push my creative boundaries, 
                experiment with new technologies, and continuously develop my skills. Each piece represents 
                a learning journey and creative expression.
              </p>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Professional Client Work</h3>
              <p className="text-gray-600 leading-relaxed">
                Real projects delivered for actual businesses and clients. These showcase my ability to 
                translate business requirements into functional, beautiful digital solutions that drive 
                results and exceed expectations.
              </p>
            </div>
          )}
        </div>
        
        {/* Projects Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {activeTab === 'business' && businessProjects.map((project, index) => (
            <div 
              key={`business-${index}`} 
              data-card-index={index}
              className={`project-card project-card-animated bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-800 ease-out ${
                visibleCards.has(index)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-12 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 200}ms`
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                    Client Work
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <div className="text-right">
                    <p className="text-sm text-purple-600 font-medium">Client:</p>
                    <p className="text-sm text-gray-600">{project.client}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <button 
                    type="button"
                    onClick={(e) => handleLiveUrlClick(project.liveUrl, e)}
                    className="relative z-10 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 hover:transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                  >
                    <ExternalLink size={16} />
                    <span>Check it out</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {activeTab === 'sketches' && personalSketches.map((project, index) => (
            <div 
              key={`sketch-${index}`} 
              data-card-index={index}
              className={`project-card project-card-animated bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-800 ease-out ${
                visibleCards.has(index)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-12 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 200}ms`
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                    {project.type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <button 
                    type="button"
                    onClick={(e) => handleLiveUrlClick(project.liveUrl, e)}
                    className="relative z-10 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 hover:transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                  >
                    <ExternalLink size={16} />
                    <span>Check it out</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;