import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold inline-block relative mb-4">
            Education
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-transparent"></span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-card rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group"
            >
              {/* Decorative gradient blur in background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500"></div>

              <div className="flex flex-col h-full relative z-10">
                <div className="text-4xl mb-6">{edu.icon}</div>
                <h3 className="text-2xl font-heading font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {edu.degree}
                </h3>
                <h4 className="text-lg text-gray-300 mb-4 font-medium">
                  {edu.institution}
                </h4>
                <div className="mt-auto">
                  <span className="inline-block px-4 py-2 rounded-lg bg-dark/50 border border-dark-border text-sm font-mono text-secondary-light">
                    {edu.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
