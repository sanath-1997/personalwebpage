"use client"

import React from 'react';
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
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 space-y-4 text-center lg:text-left animate-fade-up">
          <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">03 // OUTPUT</div>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-foreground tracking-tighter">
            SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent italic">WORKS</span>.
          </h2>
        </div>

        <div className="columns-1 md:columns-2 gap-8 space-y-8 max-w-6xl mx-auto">
          {projects.map((p, idx) => {
            const img = PlaceHolderImages.find(i => i.id === p.id);
            return (
              <div 
                key={p.id} 
                className="group glass-card p-4 rounded-[2rem] relative break-inside-avoid hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
              >
                <div className="absolute top-6 right-6 bg-gradient-to-r from-primary to-accent text-white px-4 py-1 text-[10px] font-bold tracking-widest uppercase z-10 rounded-full shadow-lg">
                  REF_{idx + 1}
                </div>
                
                <div className="relative w-full overflow-hidden rounded-[1.5rem] border border-black/5 bg-muted/5">
                  <img 
                    src={img?.imageUrl || ''} 
                    alt={p.title}
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <div className="mt-6 px-2 space-y-1">
                  <h3 className="text-xl font-headline font-bold text-foreground group-hover:text-primary transition-colors tracking-tighter duration-300">{p.title}</h3>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}