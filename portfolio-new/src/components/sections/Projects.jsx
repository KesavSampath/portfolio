import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Github } from '../ui/Icons';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-primary mb-12 flex items-center">
          <span className="text-accent mr-3">02.</span> Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {profile.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between bg-white/[0.02] border border-white/10 rounded-2xl p-8 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                    <span className="font-mono font-bold text-xl">{project.title.charAt(0)}</span>
                  </div>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-secondary hover:text-primary transition-colors p-2"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
                
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-secondary mb-6 line-clamp-3">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span 
                      key={tech} 
                      className="px-3 py-1 text-xs font-mono text-accent bg-accent/10 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-3 py-1 text-xs font-mono text-secondary bg-white/5 rounded-full">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <Link 
                to={`/project/${project.id}`}
                className="inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors mt-auto"
              >
                View Details
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
