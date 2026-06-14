
"use client"

import React from 'react';
import Image from 'next/image';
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
    <section id="portfolio" className="py-24 bg-card/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Selected <span className="text-primary">Portfolio</span>.</h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              A curated collection of my best work across various design disciplines.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((p) => {
            const img = PlaceHolderImages.find(i => i.id === p.id);
            return (
              <div key={p.id} className="group relative rounded-2xl overflow-hidden glass-card bg-background/40">
                <div className="relative aspect-[4/5] overflow-hidden flex items-center justify-center p-4">
                  <Image 
                    src={img?.imageUrl || ''} 
                    alt={p.title}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 pointer-events-none">
                    <h3 className="text-xl font-headline font-bold text-white mb-2">{p.title}</h3>
                    <p className="text-sm text-gray-300">{p.desc}</p>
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
