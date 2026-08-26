import React from 'react';
import { profile } from '../../data/profile';
import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="section-container pb-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold text-primary mb-8">Education</h2>
        
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-primary mb-2">{profile.education.institution}</h3>
          <p className="text-lg text-accent mb-4">{profile.education.degree}</p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-secondary font-mono text-sm">
            <span>{profile.education.duration}</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>CGPA: {profile.education.cgpa}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
