"use client"

import React from 'react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

const projects = [
  {
    id: 'portfolio-1',
    title: 'A Clean minimalist Landing Page',
    desc: 'A landing page that gives a high quality feel'
  },
  {
    id: 'portfolio-2',
    title: 'Retro style Graphic Poster',
    desc: 'I have thing for Retro Style Posters'
  },
  {
    id: 'portfolio-3',
    title: 'A Clean Thumbnail',
    desc: 'Minimal detail for maximum click-through'
  },
  {
    id: 'portfolio-4',
    title: 'Retro Graphic Poster',
    desc: 'Another Retro looking feel good poster'
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Selected <span className="text-black">Portfolio</span>.</h2>
            <p className="text-black text-lg max-w-xl">
              A curated collection of my best work across design disciplines.
            </p>
          </div>
        </div>

        <div className="columns-1 md:columns-2 gap-8 max-w-5xl mx-auto space-y-8">
          {projects.map((p) => {
            const img = PlaceHolderImages.find(i => i.id === p.id);
            return (
              <div 
                key={p.id} 
                className="break-inside-avoid group relative rounded-md overflow-hidden bg-secondary/20 border border-border mb-8 shadow-sm hover:border-primary transition-colors"
              >
                <div className="relative overflow-hidden p-2">
                  <img 
                    src={img?.imageUrl || ''} 
                    alt={p.title}
                    className="w-full h-auto rounded-sm object-contain bg-white"
                  />
                  
                  <div className="p-6 bg-white border-t border-border">
                    <h3 className="text-lg font-headline font-bold text-black group-hover:text-primary transition-colors mb-1">{p.title}</h3>
                    <p className="text-xs text-black/60 font-medium uppercase tracking-wider">{p.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}