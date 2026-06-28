"use client"

import React from 'react';

const skills = [
  { name: 'Systematic Design', level: 95, color: 'from-blue-500 to-indigo-500' },
  { name: 'Web Architecture', level: 85, color: 'from-purple-500 to-pink-500' },
  { name: 'Technical UI/UX', level: 82, color: 'from-cyan-500 to-blue-500' },
  { name: 'Visual Engineering', level: 92, color: 'from-indigo-500 to-purple-500' },
  { name: 'Frontend Dev', level: 80, color: 'from-blue-400 to-cyan-400' },
  { name: 'Asset Management', level: 88, color: 'from-fuchsia-500 to-purple-500' }
];

export function Skills() {
  return (
    <section className="py-24 bg-dots">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">04 // TECH_STACK</div>
            <h2 className="text-4xl md:text-6xl font-headline font-bold text-foreground tracking-tighter">CREATIVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">TOOLKIT</span>.</h2>
          </div>
          <p className="text-muted-foreground text-base font-medium leading-relaxed max-w-md">
            A specialized stack optimized for industrial efficiency, vibrant aesthetics, and modern technical standards.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {['Canva Pro', 'Next.js 15', 'Google AI', 'Tailwind', 'Figma', 'Node.js'].map(tool => (
              <div key={tool} className="flex items-center space-x-3 p-4 glass-card rounded-xl hover:bg-primary/5 transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs text-foreground font-bold uppercase tracking-widest">{tool}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-primary/5">
            <h4 className="text-6xl font-black">SKILLS</h4>
          </div>
          <div className="space-y-8 relative z-10">
            {skills.map((skill, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-foreground">
                  <span>{skill.name}</span>
                  <span className="text-primary">{skill.level}%</span>
                </div>
                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden p-[2px]">
                  <div 
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out glow-primary`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}