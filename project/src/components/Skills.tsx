import React, { useEffect, useState, useRef } from 'react';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [techVisible, setTechVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  const skills = [
    { name: 'HTML/CSS', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'React/Next.js', level: 88 },
    { name: 'TypeScript', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'UI/UX Design', level: 85 },
    { name: 'Supabase', level: 82 },
    { name: 'Responsive Design', level: 90 }
  ];

  const technologies = [
    'React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind CSS', 
    'Supabase', 'PostgreSQL', 'Git', 'CSS3', 'Responsive Design'
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setSkillsVisible(true), 300);
          setTimeout(() => setTechVisible(true), 600);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="text-4xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            I'm constantly learning and improving my skills to stay current with the latest technologies and design trends.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className={`transition-all duration-1000 ease-out delay-200 ${
            skillsVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}>
            <h3 className="text-2xl font-bold mb-8">Technical Skills</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div 
                  key={index}
                  className={`transition-all duration-800 ease-out ${
                    skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-gray-700">{skill.name}</span>
                    <span className="text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="skill-progress">
                    <div 
                      className="skill-progress-bar"
                      style={{
                        width: skillsVisible ? `${skill.level}%` : '0%'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`transition-all duration-1000 ease-out delay-400 ${
            techVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <h3 className="text-2xl font-bold mb-8">Technologies & Tools</h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.map((tech, index) => (
                <div 
                  key={index}
                  className={`bg-gray-50 hover:bg-gray-100 p-4 rounded-xl text-center font-medium text-gray-700 transition-all cursor-default ${
                    techVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {tech}
                </div>
              ))}
            </div>
            
            <div className={`mt-8 p-6 gradient-bg rounded-2xl text-white transition-all duration-1000 ease-out delay-800 ${
              techVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
            }`}>
              <h4 className="text-xl font-bold mb-4">What I Bring to the Table</h4>
              <ul className="space-y-2">
                <li className={`transition-all duration-600 ease-out delay-1000 ${
                  techVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}>• Modern, responsive web design</li>
                <li className={`transition-all duration-600 ease-out delay-1100 ${
                  techVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}>• Full-stack development capabilities</li>
                <li className={`transition-all duration-600 ease-out delay-1200 ${
                  techVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}>• Strong focus on user experience</li>
                <li className={`transition-all duration-600 ease-out delay-1300 ${
                  techVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}>• Performance optimization</li>
                <li className={`transition-all duration-600 ease-out delay-1400 ${
                  techVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}>• SEO best practices</li>
                <li className={`transition-all duration-600 ease-out delay-1500 ${
                  techVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}>• Collaborative team mindset</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;