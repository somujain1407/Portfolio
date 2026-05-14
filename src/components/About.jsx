import React from 'react';
import { motion } from 'framer-motion';
import { aboutData } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold inline-block relative">
            About Me
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-primary to-transparent"></span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Code Snippet Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full glass-card rounded-xl overflow-hidden shadow-2xl"
          >
            {/* Window bar */}
            <div className="bg-[#1e1e1e] px-4 py-3 flex items-center gap-2 border-b border-[#333]">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              <div className="ml-4 text-xs text-gray-400 font-mono">Somya.jsx</div>
            </div>
            
            {/* Code content */}
            <div className="p-6 font-mono text-sm md:text-base leading-relaxed overflow-x-auto bg-[#0d1117]">
              <pre className="text-gray-300">
<span className="text-pink-400">const</span> <span className="text-blue-400">Somya</span> = () <span className="text-pink-400">=&gt;</span> {'{'}
  <span className="text-pink-400">const</span> [state, setState] = <span className="text-blue-400">useState</span>({'{'}
    <span className="text-green-300">status</span>: <span className="text-yellow-300">'Building scalable apps'</span>,
    <span className="text-green-300">coffee</span>: <span className="text-pink-400">true</span>,
    <span className="text-green-300">sleep</span>: <span className="text-purple-400">undefined</span>
  {'}'});

  <span className="text-pink-400">return</span> (
    <span className="text-gray-500">&lt;</span><span className="text-blue-400">Developer</span>
      <span className="text-green-300">name</span>=<span className="text-yellow-300">"Somya Jain"</span>
      <span className="text-green-300">role</span>=<span className="text-yellow-300">"Full Stack Developer"</span>
      <span className="text-green-300">skills</span>={'{['}<span className="text-yellow-300">'MERN'</span>, <span className="text-yellow-300">'React'</span>, <span className="text-yellow-300">'Node'</span>{']}'}
    <span className="text-gray-500">/&gt;</span>
  );
{'}'};

<span className="text-pink-400">export default</span> Somya;
              </pre>
            </div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {aboutData.paragraphs.map((para, index) => (
              <p key={index} className="text-gray-300 text-lg leading-relaxed">
                {para}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {aboutData.infoPills.map((pill, index) => (
                <div 
                  key={index} 
                  className={`flex items-center gap-3 p-4 rounded-xl glass-card text-sm md:text-base ${pill.badge ? 'border-green-500/30' : ''}`}
                >
                  <span className="text-2xl">{pill.icon}</span>
                  <span className="text-gray-200">
                    {pill.text}
                    {pill.badge && (
                      <span className="relative flex h-3 w-3 inline-flex ml-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
