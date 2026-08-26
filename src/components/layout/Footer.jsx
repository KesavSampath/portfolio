import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';
import { profile } from '../../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-primary font-medium">{profile.name}</span>
          <span className="text-secondary text-sm">{profile.title}</span>
          <span className="text-secondary text-sm opacity-75">Information Technology Student</span>
        </div>

        <div className="flex items-center space-x-6">
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary transition-colors">
            <Github className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary transition-colors">
            <Linkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href={`mailto:${profile.email}`} className="text-secondary hover:text-primary transition-colors">
            <Mail className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>

        <div className="text-secondary text-sm">
          &copy; {currentYear} {profile.name}
        </div>
      </div>
    </footer>
  );
}
