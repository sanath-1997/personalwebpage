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
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl font-headline font-bold">My Creative <span className="text-primary">Toolkit</span>.</h2>
          <p className="text-muted-foreground text-lg">
            A specialized set of skills built around efficiency, aesthetics, and modern digital trends. I constantly update my workflow with the latest tools to deliver premium results.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {['Canva Pro', 'Firebase Studio', 'Google AI Studio', 'Next.js', 'Adobe Express', 'Filmora'].map(tool => (
              <div key={tool} className="flex items-center space-x-2 text-foreground/80">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="font-medium">{tool}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-8 bg-card/40 p-8 rounded-3xl border border-border">
          {skills.map((skill, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>{skill.name}</span>
                <span className="text-primary">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary glow-primary transition-all duration-1000 ease-out"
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
