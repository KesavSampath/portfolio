import React from 'react';
import { profile } from '../../data/profile';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-primary mb-12 flex items-center">
          <span className="text-accent mr-3">06.</span> Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white/[0.02] border border-white/5 rounded-xl p-5 hover:border-accent/30 transition-colors flex items-start gap-4 group"
            >
              <Award className="w-5 h-5 text-accent/70 mt-0.5 group-hover:text-accent transition-colors flex-shrink-0" />
              <span className="text-sm text-secondary group-hover:text-primary transition-colors">
                {cert}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
