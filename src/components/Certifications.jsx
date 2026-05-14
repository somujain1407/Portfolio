import React from 'react';
import { motion } from 'framer-motion';
import { certificationsData } from '../data/portfolioData';

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative bg-dark-card/30">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold inline-block relative mb-4">
            Certifications
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-primary to-transparent"></span>
          </h2>
        </motion.div>

        {/* Horizontal Scroll Area or Grid */}
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-center glass-card rounded-2xl p-6 hover:border-primary/50 transition-all flex items-start gap-4"
            >
              <div className="text-4xl bg-dark/50 p-3 rounded-xl border border-dark-border">
                {cert.icon}
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-white mb-2 leading-tight">
                  {cert.title}
                </h3>
                <p className="text-gray-400 font-medium">
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
