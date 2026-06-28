"use client"

import React from 'react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

const projects = [
  {
    id: 'portfolio-1',
    title: 'Minimalist Web Deployment',
    desc: 'High-conversion architectural layout.'
  },
  {
    id: 'portfolio-2',
    title: 'Retro Industrial Poster',
    desc: 'Aesthetic study in technical retro-futurism.'
  },
  {
    id: 'portfolio-3',
    title: 'Engineered Thumbnail',
    desc: 'High-engagement data-driven visual asset.'
  },
  {
    id: 'portfolio-4',
    title: 'Graphic Poster // Series 02',
    desc: 'Precision layout with Swiss influence.'
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white border-t border-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 space-y-4">
          <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">03 // OUTPUT_LOG</div>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-black tracking-tighter">
            SELECTED <span className="text-primary italic underline decoration-1">PORTFOLIO</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {projects.map((p, idx) => {
            const img = PlaceHolderImages.find(i => i.id === p.id);
            return (
              <div 
                key={p.id} 
                className="group border border-black bg-white p-4 relative"
              >
                {/* ID Tag */}
                <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 text-[8px] font-bold tracking-widest uppercase">
                  PROJECT_REF_{idx + 1}
                </div>
                
                <div className="relative aspect-video overflow-hidden border border-black/10 grayscale hover:grayscale-0 transition-all duration-500">
                  <img 
                    src={img?.imageUrl || ''} 
                    alt={p.title}
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="mt-6 space-y-2 border-t border-black/5 pt-4">
                  <h3 className="text-lg font-headline font-bold text-black group-hover:text-primary transition-colors tracking-tighter">{p.title}</h3>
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