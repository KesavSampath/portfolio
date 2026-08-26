import React from 'react';
import { profile } from '../../data/profile';

export default function CredibilityStrip() {
  return (
    <section className="border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/10 text-center">
          {profile.stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center space-y-1">
              <span className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
                {stat.value}
              </span>
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
          {/* Add a fourth one for the internship mentioned in the design requirements */}
          <div className="flex flex-col items-center justify-center space-y-1">
            <span className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
              2025
            </span>
            <span className="text-sm font-medium text-secondary uppercase tracking-wider">
              Web Dev Intern
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
