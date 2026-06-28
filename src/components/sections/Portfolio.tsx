
"use client"

import React from 'react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

const projects = [
  {
    id: 'portfolio-1',
    title: 'A Clean minimalist Landing Page',
    desc: 'A landinge page that gives a high quality feel'
  },
  {
    id: 'portfolio-2',
    title: 'Retro style Graphic Poster',
    desc: 'I have thing for Retro Style Posters'
  },
  {
    id: 'portfolio-3',
    title: 'A Clean Thumbnail',
    desc: 'Its good to see clean youtube thumbnails with minimal detail'
  },
  {
    id: 'portfolio-4',
    title: 'Retro Graphic Poster',
    desc: 'Another Retro looking feel good poster'
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white border-t border-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 space-y-4 animate-fade-up">
          <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">03 // OUTPUT_LOG</div>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-black tracking-tighter">
            SELECTED <span className="text-primary italic underline decoration-1">PORTFOLIO</span>.
          </h2>
        </div>

        <div className="columns-1 md:columns-2 gap-12 space-y-12 max-w-6xl mx-auto">
          {projects.map((p, idx) => {
            const img = PlaceHolderImages.find(i => i.id === p.id);
            return (
              <div 
                key={p.id} 
                className="group border border-black bg-white p-4 relative break-inside-avoid hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
              >
                {/* ID Tag */}
                <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 text-[8px] font-bold tracking-widest uppercase z-10">
                  PROJECT_REF_{idx + 1}
                </div>
                
                <div className="relative w-full overflow-hidden border border-black/10 bg-muted/5">
                  <img 
                    src={img?.imageUrl || ''} 
                    alt={p.title}
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                
                <div className="mt-6 space-y-2 border-t border-black/5 pt-4 transition-colors duration-300">
                  <h3 className="text-lg font-headline font-bold text-black group-hover:text-primary transition-colors tracking-tighter duration-300">{p.title}</h3>
                  <p className="text-[10px] text-black/50 font-bold uppercase tracking-[0.2em]">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
