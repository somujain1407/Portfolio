import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { projectsData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold inline-block relative mb-4">
            Projects
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-transparent"></span>
          </h2>
          <p className="text-gray-400 text-lg">Things I've built</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 hover:border-primary/50 transition-all duration-300 flex flex-col h-full"
            >
              {/* Project Image Mockup area */}
              <div className="h-48 relative overflow-hidden bg-gradient-to-br from-dark-border to-dark border-b border-dark-border">
                {/* Browser dots */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-black/40 flex items-center px-4 gap-1.5 z-10 backdrop-blur-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                </div>
                
                {/* Abstract tech background instead of real image */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-110 group-hover:opacity-50 transition-all duration-500">
                  <div className="w-32 h-32 rounded-full bg-primary/20 blur-3xl absolute"></div>
                  <div className="text-4xl font-heading font-bold text-white/50 z-0 select-none">
                    {project.title.substring(0, 2).toUpperCase()}
                  </div>
                </div>

                {/* Overlay with button */}
                <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
                  {(project.live || project.github) && (
                    <a 
                      href={project.live || project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:bg-primary-light transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                    >
                      View Project
                    </a>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-heading font-bold text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded border border-yellow-500/30 flex items-center gap-1">
                      ⭐ Featured
                    </span>
                  )}
                </div>
                
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-mono text-secondary-light bg-secondary/10 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-dark-border">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="GitHub Repository">
                      <FiGithub size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Live Demo">
                      <FiExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
