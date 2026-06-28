
"use client"

import React from 'react';
import { CheckCircle2, Zap, LayoutGrid, Clock } from 'lucide-react';

const reasons = [
  {
    title: 'High CTR Designs',
    desc: 'I create thumbnails and posters that are scientifically proven to grab attention.',
    icon: Zap
  },
  {
    title: 'Mobile-First Layouts',
    desc: 'Every website and design is optimized for the devices your customers use most.',
    icon: LayoutGrid
  },
  {
    title: 'Fast Turnaround',
    desc: 'Professional quality delivered within your deadlines to keep your business moving.',
    icon: Clock
  },
  {
    title: 'Creator-Centric',
    desc: 'As a creator myself, I understand the specific needs of your brand.',
    icon: CheckCircle2
  }
];

export function WhyWorkWithMe() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6 text-black">Why <span className="text-primary">Work</span> With Me?</h2>
          <p className="text-black/60 text-sm uppercase font-bold tracking-widest">
            I don't just design; I build solutions that solve real problems for your online presence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r, idx) => (
            <div 
              key={idx} 
              className="p-8 border border-black bg-white flex flex-col items-center text-center space-y-4 hover:border-primary transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group"
            >
              <div className="w-16 h-16 border border-black flex items-center justify-center text-black group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300">
                <r.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-headline font-bold text-black group-hover:text-primary transition-colors duration-300">{r.title}</h3>
              <p className="text-black/60 text-[10px] font-bold uppercase tracking-wider leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
