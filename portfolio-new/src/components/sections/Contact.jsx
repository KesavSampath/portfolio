import React from 'react';
import { profile } from '../../data/profile';
import { motion } from 'framer-motion';
import { Mail, FileText } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';

export default function Contact() {
  return (
    <section id="contact" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center"
      >
        <span className="font-mono text-sm text-accent tracking-wider uppercase mb-4 block">07. What's Next?</span>
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Let's build something useful.</h2>
        
        <p className="text-lg text-secondary mb-10 leading-relaxed">
          I'm currently looking for software development internships, placement opportunities, technical collaborations, and projects where I can contribute and continue developing my engineering skills.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a href={`mailto:${profile.email}`} className="btn-primary w-full sm:w-auto">
            <Mail className="w-4 h-4 mr-2" />
            Email Me
          </a>
          
          <div className="flex gap-4 w-full sm:w-auto">
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary flex-1 sm:flex-none p-3">
              <Github className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary flex-1 sm:flex-none p-3">
              <Linkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-secondary flex-1 sm:flex-none p-3 text-accent border-accent/20 hover:bg-accent/10">
              <FileText className="w-5 h-5" />
              <span className="sr-only">Resume</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
