"use client"

import React from 'react';

const skills = [
  { name: 'Canva Design', level: 95 },
  { name: 'Web Design', level: 85 },
  { name: 'UI/UX Design', level: 82 },
  { name: 'Poster Creation', level: 92 },
  { name: 'Personal Webpages', level: 80 },
  { name: 'Social Media Design', level: 88 },
  { name: 'Video Editing', level: 75 }
];

export function Skills() {
  return (
    <section className="py-24 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl font-headline font-bold text-primary">My Creative <span className="text-black">Toolkit</span>.</h2>
          <p className="text-black text-lg">
            A specialized set of skills built around efficiency, aesthetics, and modern digital trends.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {['Canva Pro', 'Firebase Studio', 'Google AI Studio', 'Next.js', 'Adobe Express', 'Filmora'].map(tool => (
              <div key={tool} className="flex items-center space-x-2 text-black font-medium">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-8 bg-white p-8 rounded-md border border-border shadow-md">
          {skills.map((skill, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-black">
                <span>{skill.name}</span>
                <span className="text-primary">{skill.level}%</span>
              </div>
              <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}