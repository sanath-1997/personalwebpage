"use client"

import React from 'react';

const skills = [
  { name: 'Systematic Design', level: 95 },
  { name: 'Web Architecture', level: 85 },
  { name: 'Technical UI/UX', level: 82 },
  { name: 'Visual Engineering', level: 92 },
  { name: 'Frontend Dev', level: 80 },
  { name: 'Asset Management', level: 88 }
];

export function Skills() {
  return (
    <section className="py-24 bg-transparent border-t border-black">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">04 // TECH_STACK</div>
            <h2 className="text-4xl md:text-6xl font-headline font-bold text-black tracking-tighter">CREATIVE <span className="text-primary">TOOLKIT</span>.</h2>
          </div>
          <p className="text-black/60 text-sm uppercase font-bold tracking-wider leading-relaxed max-w-md">
            A specialized stack optimized for industrial efficiency, aesthetic precision, and modern technical standards.
          </p>
          <div className="grid grid-cols-2 gap-y-4 gap-x-8">
            {['Canva Pro', 'Next.js 15', 'Google AI', 'Tailwind', 'Figma', 'Node.js'].map(tool => (
              <div key={tool} className="flex items-center space-x-3 text-[10px] text-black font-bold uppercase tracking-widest border-l-2 border-primary pl-4">
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-8 p-10 border border-black bg-white relative">
          <div className="absolute -top-3 -left-3 bg-black text-white px-2 py-0.5 text-[8px] font-bold">SYST_ANALYSIS</div>
          {skills.map((skill, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-black">
                <span>{skill.name}</span>
                <span className="text-primary">[{skill.level}%]</span>
              </div>
              <div className="h-1 w-full bg-black/5 rounded-none overflow-hidden">
                <div 
                  className="h-full bg-black transition-all duration-1000 ease-out"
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