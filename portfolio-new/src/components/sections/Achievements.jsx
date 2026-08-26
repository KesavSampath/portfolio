import React from 'react';
import { profile } from '../../data/profile';
import { motion } from 'framer-motion';
import { Trophy, Code2, ExternalLink } from 'lucide-react';

export default function Achievements() {
  return (
    <section id="achievements" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-primary mb-12 flex items-center">
          <span className="text-accent mr-3">04.</span> Achievements
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Hackathon */}
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-bold text-primary">Hackathon</h3>
            </div>
            
            <div className="mb-4">
              <h4 className="text-lg font-semibold text-primary">{profile.achievements.hackathon.name}</h4>
              <p className="text-sm font-mono text-secondary mt-1">{profile.achievements.hackathon.date}</p>
            </div>
            
            <p className="text-secondary mb-2">
              <span className="text-primary font-medium">{profile.achievements.hackathon.institution}</span>
            </p>
            <p className="text-secondary mb-6 text-sm">
              {profile.achievements.hackathon.context}
            </p>
            <p className="text-secondary mb-8">
              {profile.achievements.hackathon.description}
            </p>

            <a 
              href={profile.achievements.hackathon.certificateLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center text-sm font-medium border border-white/10 bg-white/5 px-4 py-2 rounded-md hover:bg-white/10 transition-colors text-primary"
            >
              View Certificate
              <ExternalLink className="w-4 h-4 ml-2 opacity-70" />
            </a>
          </div>

          {/* Coding */}
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors">
            <div className="flex items-center gap-3 mb-8">
              <Code2 className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-bold text-primary">Coding Profiles</h3>
            </div>
            
            <div className="grid gap-6">
              {profile.achievements.coding.map((item, index) => (
                <div key={index} className="flex justify-between items-center pb-4 border-b border-white/5 last:border-0 last:pb-0">
                  <span className="text-primary font-medium">{item.platform}</span>
                  <div className="text-right">
                    <span className="block text-xl font-bold text-accent font-mono">{item.value}</span>
                    <span className="text-xs text-secondary uppercase tracking-wider">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
