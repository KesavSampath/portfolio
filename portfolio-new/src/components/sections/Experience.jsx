import React from 'react';
import { profile } from '../../data/profile';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section id="experience" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl"
      >
        <h2 className="text-3xl font-bold text-primary mb-12 flex items-center">
          <span className="text-accent mr-3">03.</span> Experience
        </h2>

        <div className="space-y-12 pl-4 md:pl-0 border-l border-white/10 md:border-none relative">
          {profile.experience.map((exp, index) => (
            <div key={index} className="relative md:grid md:grid-cols-[200px_1fr] md:gap-8 items-start">
              {/* Timeline marker for mobile */}
              <div className="md:hidden absolute -left-4 top-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-background" />
              
              <div className="mb-2 md:mb-0 text-sm font-mono text-secondary pt-1 ml-4 md:ml-0">
                {exp.duration}
              </div>
              
              <div className="ml-4 md:ml-0 relative">
                {/* Timeline marker for desktop (if we wanted a center line, but here we just align) */}
                <h3 className="text-xl font-bold text-primary mb-1">
                  {exp.role} <span className="text-accent">@ {exp.company}</span>
                </h3>
                
                <ul className="mt-4 space-y-3">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="text-secondary flex items-start">
                      <span className="text-accent mr-2 mt-1.5 leading-none text-xs">▹</span>
                      <span className="leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
