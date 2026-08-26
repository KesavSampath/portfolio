import React from 'react';
import Hero from '../components/sections/Hero';
import CredibilityStrip from '../components/sections/CredibilityStrip';
import About from '../components/sections/About';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Achievements from '../components/sections/Achievements';
import Skills from '../components/sections/Skills';
import Certifications from '../components/sections/Certifications';
import Education from '../components/sections/Education';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Certifications />
      <Achievements />
      <Education />
      <Contact />
    </>
  );
}
