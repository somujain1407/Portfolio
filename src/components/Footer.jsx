import React from 'react';
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-dark-border py-8 bg-dark relative">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Logo */}
          <div className="text-2xl font-heading font-bold text-gradient">
            {personalInfo.name}
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <FiGithub size={20} />
            </a>
            <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors">
              <FiLinkedin size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-dark-border/50 text-sm text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p>Designed & Built with ❤️ by {personalInfo.name}</p>
        </div>

      </div>

      {/* Back to top button */}
      <button 
        onClick={scrollToTop}
        className="absolute -top-6 right-6 md:right-12 w-12 h-12 bg-dark-card border border-dark-border rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-lg group"
        aria-label="Back to top"
      >
        <FiArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
      </button>
    </footer>
  );
};

export default Footer;
