import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { heroData, personalInfo } from '../data/portfolioData';

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, isDeleting ? 50 : 150);

    return () => clearInterval(ticker);
  }, [displayText, isDeleting, roleIndex]);

  const tick = () => {
    let i = roleIndex % heroData.roles.length;
    let fullText = heroData.roles[i];

    if (isDeleting) {
      setDisplayText(fullText.substring(0, displayText.length - 1));
      if (displayText === '') {
        setIsDeleting(false);
        setRoleIndex(roleIndex + 1);
      }
    } else {
      setDisplayText(fullText.substring(0, displayText.length + 1));
      if (displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl text-gray-400 font-medium">Hi, I'm</h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-gradient uppercase tracking-tight">
              {personalInfo.name}
            </h1>
          </div>
          
          <div className="h-8 md:h-10 text-xl md:text-2xl font-mono text-secondary-light">
            {displayText}<span className="animate-pulse">|</span>
          </div>

          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed border-l-4 border-primary pl-4 py-1 italic">
            "{heroData.bio}"
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#projects" className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium hover:scale-105 transition-transform shadow-[0_0_20px_rgba(124,58,237,0.3)]">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full border border-dark-border text-white font-medium hover:border-primary hover:text-primary transition-all glass-card">
              Get In Touch
            </a>
          </div>

          <div className="flex items-center gap-6 mt-8">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all">
              <FiGithub size={28} />
            </a>
            <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(10,102,194,0.5)] transition-all">
              <FiLinkedin size={28} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-[#EA4335] hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(234,67,53,0.5)] transition-all">
              <FiMail size={28} />
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-dark-border">
            {heroData.stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
              >
                <div className="text-3xl font-heading font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 hidden lg:flex justify-center items-center relative"
        >
          {/* Decorative glowing rings */}
          <div className="absolute inset-0 border-2 border-primary/20 rounded-full w-[400px] h-[400px] m-auto animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute inset-0 border border-secondary/20 rounded-full w-[300px] h-[300px] m-auto animate-[spin_15s_linear_infinite_reverse]"></div>
          
          {/* Abstract floating element simulating 3D code block */}
          <div className="relative w-64 h-64 glass-card rounded-2xl animate-[blob_6s_ease-in-out_infinite] flex items-center justify-center border-primary/30 p-8 shadow-[0_0_40px_rgba(124,58,237,0.2)]">
            <div className="text-center font-mono text-primary-light">
              <span className="text-accent">&lt;</span>Developer<span className="text-accent">/&gt;</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
