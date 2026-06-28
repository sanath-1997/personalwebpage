"use client"

import React, { useEffect, useState } from 'react';

const skills = [
  { name: 'Systematic Design', level: 95 },
  { name: 'Web Architecture', level: 85 },
  { name: 'Technical UI/UX', level: 82 },
  { name: 'Visual Engineering', level: 92 },
  { name: 'Frontend Dev', level: 80 },
  { name: 'Asset Management', level: 88 }
];

export function Skills() {
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-32 bg-background relative overflow-hidden border-y-2 border-black">
      {/* Background Dots */}
      <div className="absolute inset-0 bg-dots-red opacity-40" />

      {/* 3D Dynamic Background Shapes - 30% Opacity */}
      {/* 3D Helix (Green) */}
      <div 
        className="geometric-shape top-10 right-10 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.4}px) rotateZ(${scrollPos * 0.05}deg)` }} 
      >
        <svg width="100" height="150" viewBox="0 0 50 100" opacity="0.3">
          <path d="M10 10 Q 40 25, 10 40 T 10 70 T 10 100" fill="none" stroke="#22c55e" strokeWidth="4" />
        </svg>
      </div>

      {/* 3D Wired Cube (Blue) */}
      <div 
        className="geometric-shape bottom-10 left-[10%] z-0" 
        style={{ transform: `translateY(${scrollPos * 0.3}px) rotateY(${scrollPos * 0.05}deg)` }} 
      >
        <svg width="120" height="120" viewBox="0 0 100 100" opacity="0.3">
          <rect x="10" y="10" width="60" height="60" stroke="#3b82f6" strokeWidth="1" fill="none" />
          <rect x="30" y="30" width="60" height="60" stroke="#3b82f6" strokeWidth="1" fill="none" />
          <line x1="10" y1="10" x2="30" y2="30" stroke="#3b82f6" strokeWidth="1" />
          <line x1="70" y1="10" x2="90" y2="30" stroke="#3b82f6" strokeWidth="1" />
          <line x1="10" y1="70" x2="30" y2="90" stroke="#3b82f6" strokeWidth="1" />
          <line x1="70" y1="70" x2="90" y2="90" stroke="#3b82f6" strokeWidth="1" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="text-primary font-black text-xs uppercase tracking-[0.4em]">04 // TECH_STACK</div>
            <h2 className="text-5xl md:text-7xl font-headline font-bold text-black tracking-tighter uppercase leading-[0.85]">
              CREATIVE <span className="text-primary italic">TOOLKIT</span>.
            </h2>
          </div>
          <p className="text-black/60 text-lg font-medium leading-relaxed max-w-md">
            A Specialized Engineering Stack Optimized For Industrial Efficiency, Vibrant Aesthetics, And High-Conversion Results.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {['Canva Pro', 'Next.js 15', 'Google AI', 'Tailwind', 'Figma', 'Node.js'].map(tool => (
              <div key={tool} className="flex items-center space-x-4 p-5 border-2 border-black hover:bg-primary hover:text-white transition-all duration-300 bg-white">
                <div className="w-2 h-2 rounded-full bg-primary group-hover:bg-white animate-pulse" />
                <span className="text-xs font-black uppercase tracking-widest">{tool}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-black p-12 shadow-[20px_20px_0px_0px_rgba(239,68,68,1)] relative">
          <div className="absolute -top-10 -right-4 p-8 text-white/5 pointer-events-none">
            <h4 className="text-9xl font-black">PRO</h4>
          </div>
          <div className="space-y-10 relative z-10">
            {skills.map((skill, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em] text-white">
                  <span>{skill.name}</span>
                  <span className="text-primary">{skill.level}%</span>
                </div>
                <div className="h-4 w-full bg-white/10 rounded-none overflow-hidden p-1 border border-white/20">
                  <div 
                    className="h-full bg-primary transition-all duration-1000 ease-out"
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
