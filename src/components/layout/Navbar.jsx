import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
import { Github, Linkedin } from '../ui/Icons';
import { profile } from '../../data/profile';

const navLinks = [
  { name: 'Home', href: '/#home' },
  { name: 'About', href: '/#about' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Certifications', href: '/#certifications' },
  { name: 'Achievements', href: '/#achievements' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    if (location.pathname !== '/' && href.startsWith('/#')) {
      // If we're on a project page, the Link will handle the route change to /
      // The hash jump might need a slight delay to allow rendering, but browser usually handles it
    } else if (href.startsWith('/#')) {
      // Smooth scroll if on the same page
      const id = href.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-lg shadow-black/20' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" onClick={() => window.scrollTo(0, 0)} className="text-xl font-bold tracking-tight hover:text-accent transition-colors">
          Kesav<span className="text-accent">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6 text-sm font-medium text-secondary">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.href} 
                  onClick={() => handleNavClick(link.href)}
                  className="hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center space-x-4">
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a 
              href={profile.resume} 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-2 text-sm font-medium border border-accent text-accent rounded-md hover:bg-accent/10 transition-colors flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Resume
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-primary p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-neutral-900 border-b border-white/10 shadow-xl px-6 py-4 flex flex-col space-y-4">
          <ul className="flex flex-col space-y-4 text-base font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.href} 
                  onClick={() => handleNavClick(link.href)}
                  className="block text-secondary hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="h-px bg-white/10 w-full my-2"></div>
          <div className="flex items-center space-x-6">
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary">
              <Github className="w-6 h-6" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:text-primary">
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href={profile.resume} 
              target="_blank" 
              rel="noreferrer"
              className="text-accent flex items-center gap-2 font-medium"
            >
              <FileText className="w-5 h-5" />
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
