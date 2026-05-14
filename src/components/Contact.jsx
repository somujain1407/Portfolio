import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiBriefcase, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-dark-card/20">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold inline-block relative mb-4">
            Let's Connect
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-transparent"></span>
          </h2>
          <p className="text-gray-400 text-lg">Have a project in mind? I'd love to hear from you.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="glass-card rounded-2xl p-8 flex flex-col gap-6 h-full">
              
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 text-gray-300 hover:text-white group">
                <div className="w-12 h-12 rounded-full bg-dark/50 border border-dark-border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                  <FiMail size={20} />
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-1">Email</h4>
                  <span className="font-medium">{personalInfo.email}</span>
                </div>
              </a>

              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 rounded-full bg-dark/50 border border-dark-border flex items-center justify-center">
                  <FiMapPin size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-1">Location</h4>
                  <span className="font-medium">{personalInfo.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 rounded-full bg-dark/50 border border-dark-border flex items-center justify-center">
                  <FiBriefcase size={20} className="text-green-400" />
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-1">Status</h4>
                  <span className="font-medium flex items-center gap-2">
                    Open to Opportunities
                    <span className="relative flex h-2.5 w-2.5 inline-flex">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-dark-border">
                <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-4">Social Profiles</h4>
                <div className="flex gap-4">
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-dark/50 border border-dark-border flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all">
                    <FiGithub size={18} />
                  </a>
                  <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-dark/50 border border-dark-border flex items-center justify-center text-gray-400 hover:text-[#0A66C2] hover:border-[#0A66C2] transition-all">
                    <FiLinkedin size={18} />
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm text-gray-400 ml-1">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-dark/50 border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm text-gray-400 ml-1">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-dark/50 border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm text-gray-400 ml-1">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="bg-dark/50 border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="Project Inquiry"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm text-gray-400 ml-1">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="bg-dark/50 border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Hello Somya, I would like to talk about..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="group w-full md:w-auto self-end bg-gradient-to-r from-primary to-secondary text-white font-medium px-8 py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <FiSend className={`group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform ${isSubmitting ? 'hidden' : ''}`} />
              </button>

              {submitStatus === 'success' && (
                <p className="text-green-400 text-sm text-center mt-2">Message sent successfully! I'll get back to you soon.</p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
