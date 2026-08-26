import React from 'react';
import { profile } from '../../data/profile';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="section-container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <h2 className="text-3xl font-bold text-primary mb-8 flex items-center">
          <span className="text-accent mr-3">01.</span> About
        </h2>
        <div className="prose prose-invert prose-lg text-secondary">
          {Array.isArray(profile.about) ? profile.about.map((paragraph, i) => (
            <p key={i} className="leading-relaxed mb-4 last:mb-0">
              {paragraph}
            </p>
          )) : (
            <p className="leading-relaxed">
              {profile.about}
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
