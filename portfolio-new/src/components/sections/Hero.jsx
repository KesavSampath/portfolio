import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';
import { profile } from '../../data/profile';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background glowing gradients - very subtle */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -z-10" />

      <div className="section-container w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col space-y-6"
        >
          <div className="inline-block">
            <span className="font-mono text-xs md:text-sm font-semibold tracking-wider text-accent border border-accent/20 bg-accent/5 px-3 py-1 rounded-full uppercase">
              {profile.title}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-primary leading-[1.1]">
            {profile.hero.headline}
          </h1>
          
          <p className="text-lg md:text-xl text-secondary max-w-xl leading-relaxed">
            {profile.hero.subheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View Projects
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-secondary w-full sm:w-auto">
              <FileText className="w-4 h-4 mr-2" />
              Download Resume
            </a>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary transition-colors flex items-center gap-2">
              <Github className="w-5 h-5" />
              <span className="text-sm font-medium">GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary transition-colors flex items-center gap-2">
              <Linkedin className="w-5 h-5" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden lg:flex justify-center items-center h-full relative"
        >
          {/* Abstract Technical Visual */}
          <div className="relative w-full max-w-md aspect-square">
            <div className="absolute inset-0 border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-sm p-8 flex flex-col font-mono text-sm text-secondary shadow-2xl">
              <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
                <span className="text-primary font-semibold">SOFTWARE</span>
                <span className="text-xs text-white/30">v1.0</span>
              </div>
              <div className="flex-1 flex flex-col justify-center gap-6 relative">
                
                <div className="flex justify-between items-center">
                  <div className="px-4 py-2 border border-accent/30 bg-accent/10 rounded text-accent">WEB</div>
                  <div className="h-px bg-white/10 flex-1 mx-4"></div>
                  <div className="px-4 py-2 border border-accent/30 bg-accent/10 rounded text-accent">AI/ML</div>
                </div>

                <div className="flex justify-center">
                  <div className="w-px h-12 bg-white/10"></div>
                </div>

                <div className="flex justify-center">
                  <div className="px-6 py-3 border border-white/20 bg-white/5 rounded-lg text-primary text-center tracking-widest">
                    SOLUTIONS
                  </div>
                </div>
                
                {/* Decorative nodes */}
                <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-accent animate-pulse" />
                <div className="absolute top-1/2 right-1/4 w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '1s' }} />
                
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
