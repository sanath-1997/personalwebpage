
"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    id: 'portfolio-1',
    title: 'Football Poster Designs',
    desc: 'Dynamic sports graphics for local clubs and events.'
  },
  {
    id: 'portfolio-2',
    title: 'YouTube Thumbnail Suite',
    desc: 'Attention-grabbing thumbnails for tech and lifestyle creators.'
  },
  {
    id: 'portfolio-3',
    title: 'Social Media Strategy',
    desc: 'Complete visual identity for a growing Instagram brand.'
  },
  {
    id: 'portfolio-4',
    title: 'Canva Design Mastery',
    desc: 'Premium templates and posters crafted entirely in Canva.'
  },
  {
    id: 'portfolio-5',
    title: 'Landing Page Showcase',
    desc: 'Minimalist and high-performance landing pages.'
  },
  {
    id: 'portfolio-6',
    title: 'Before & After Edits',
    desc: 'Professional photo manipulation and color grading.'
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
          <div className="flex space-x-2">
            {['All', 'Canva', 'Web', 'Social'].map(cat => (
              <button key={cat} className="px-4 py-2 rounded-full border border-border text-sm hover:bg-primary hover:text-primary-foreground transition-all">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => {
            const img = PlaceHolderImages.find(i => i.id === p.id);
            return (
              <div key={p.id} className="group relative rounded-2xl overflow-hidden glass-card hover-spring">
                <div className="relative aspect-[4/5] overflow-hidden">
                  {/* Replace this with your portfolio image */}
                  <Image 
                    src={img?.imageUrl || ''} 
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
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
