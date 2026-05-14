import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold inline-block relative">
            Experience
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-transparent"></span>
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Center Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-dark-border -translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-24">
            {experienceData.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
              >
                
                {/* Connector Dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-dark border-4 border-primary z-10 items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)]">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                </div>

                {/* Card */}
                <div className={`w-full md:w-[45%] glass-card rounded-2xl p-8 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)] transition-all relative ${idx % 2 === 0 ? 'text-left' : 'text-left'}`}>
                  
                  {/* Decorative Arrow for Desktop */}
                  <div className={`hidden md:block absolute top-10 w-4 h-4 bg-dark-card border-t border-l border-dark-border transform rotate-45 ${idx % 2 === 0 ? '-right-2 border-r-0 border-b-0' : '-left-2 border-l border-b border-t-0 border-r-0'}`}></div>

                  <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary-light text-sm font-mono mb-4 border border-primary/20">
                    {exp.duration}
                  </span>
                  
                  <h3 className="text-2xl font-heading font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-lg font-medium text-gray-400 mb-6">{exp.company}</h4>
                  
                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <span className="text-primary mt-1">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
