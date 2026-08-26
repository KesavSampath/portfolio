import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { motion } from 'framer-motion';
import { ArrowLeft, Layers, Code, AlertTriangle, Lightbulb } from 'lucide-react';
import { Github } from '../components/ui/Icons';

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const foundProject = profile.projects.find(p => p.id === id);
    setProject(foundProject);
  }, [id]);

  if (!project) return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-secondary">Loading...</div>
    </div>
  );

  return (
    <article className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <Link 
          to="/#projects" 
          className="inline-flex items-center text-sm font-medium text-secondary hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
              {project.title}
            </h1>
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer"
              className="btn-secondary whitespace-nowrap shrink-0"
            >
              <Github className="w-5 h-5 mr-2" />
              View Source
            </a>
          </div>

          <p className="text-xl text-secondary leading-relaxed mb-12">
            {project.shortDescription}
          </p>

          {/* Tech Stack */}
          <div className="mb-16">
            <h2 className="text-sm font-mono font-bold text-accent tracking-widest uppercase mb-4 flex items-center gap-2">
              <Code className="w-4 h-4" />
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <span key={tech} className="px-4 py-2 border border-white/10 bg-white/5 rounded-md text-primary text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Features */}
            <div>
              <h2 className="text-sm font-mono font-bold text-accent tracking-widest uppercase mb-4 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Key Features
              </h2>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-secondary">
                    <span className="text-accent mr-2 mt-1.5 leading-none text-xs">▹</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Flow */}
            <div>
              <h2 className="text-sm font-mono font-bold text-accent tracking-widest uppercase mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Architecture Flow
              </h2>
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 font-mono text-sm">
                {project.architecture.map((step, i) => (
                  <div key={i} className="flex flex-col">
                    <div className="text-primary px-3 py-2 bg-white/5 border border-white/10 rounded text-center">
                      {step}
                    </div>
                    {i < project.architecture.length - 1 && (
                      <div className="flex justify-center py-2 text-accent">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Results if any */}
          {project.results && (
            <div className="mb-12">
              <h2 className="text-xl font-bold text-primary mb-4">Reported Results</h2>
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6">
                <ul className="space-y-2">
                  {project.results.map((result, i) => (
                    <li key={i} className="font-mono text-primary flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Limitations */}
          {project.limitations && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 mb-12">
              <h3 className="text-red-400 font-bold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Important Note / Limitations
              </h3>
              <p className="text-red-200/70 text-sm leading-relaxed">
                {project.limitations}
              </p>
            </div>
          )}

        </motion.div>
      </div>
    </article>
  );
}
