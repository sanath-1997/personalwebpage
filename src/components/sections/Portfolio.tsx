"use client"

import React, { useEffect, useState } from 'react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

const projects = [
  {
    id: 'portfolio-1',
    title: 'A Clean minimalist Landing Page',
    desc: 'High-conversion interface design'
  },
  {
    id: 'portfolio-2',
    title: 'Retro style Graphic Poster',
    desc: 'Vintage aesthetics, modern execution'
  },
  {
    id: 'portfolio-3',
    title: 'A Clean Thumbnail',
    desc: 'Visual hooks for modern creators'
  },
  {
    id: 'portfolio-4',
    title: 'Retro Graphic Poster',
    desc: 'Striking visual storytelling'
  }
];

export function Portfolio() {
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="portfolio" className="py-32 bg-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-excel-grid opacity-40" />
      
      {/* Dynamic Background Shapes - 30% Opacity */}
      <div 
        className="geometric-shape w-40 h-40 top-1/3 -right-10 bg-blue-600/30 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.5}px) rotate(${scrollPos * 0.04}deg)` }} 
      />
      <div 
        className="geometric-shape w-32 h-32 bottom-20 left-10 bg-red-600/30 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.4}px) rotate(${scrollPos * -0.02}deg)` }} 
      />
      <div 
        className="geometric-shape w-24 h-24 top-[20%] left-[20%] bg-green-600/30 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.6}px)` }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 space-y-4 text-center">
          <div className="text-primary font-black text-xs uppercase tracking-[0.4em]">03 // OUTPUT</div>
          <h2 className="text-5xl md:text-8xl font-headline font-bold text-black tracking-tighter uppercase leading-[0.85]">
            SELECTED <span className="text-primary italic">WORKS</span>.
          </h2>
        </div>

        <div className="columns-1 md:columns-2 gap-10 space-y-10 max-w-6xl mx-auto">
          {projects.map((p, idx) => {
            const img = PlaceHolderImages.find(i => i.id === p.id);
            return (
              <div 
                key={p.id} 
                className="group relative bg-white border-2 border-black p-4 break-inside-avoid hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-500"
              >
                <div className="absolute top-8 right-8 bg-primary text-white px-5 py-2 text-[10px] font-black tracking-[0.2em] uppercase z-10 shadow-lg">
                  REF_{idx + 1}
                </div>
                
                <div className="relative w-full overflow-hidden border border-black/10 bg-black/5">
                  <img 
                    src={img?.imageUrl || ''} 
                    alt={p.title}
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <div className="mt-8 px-2 space-y-2 pb-4">
                  <h3 className="text-2xl font-headline font-bold text-black uppercase tracking-tighter">{p.title}</h3>
                  <div className="w-12 h-1 bg-primary group-hover:w-full transition-all duration-500" />
                  <p className="text-[10px] text-black/50 font-black uppercase tracking-[0.2em] pt-2">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
