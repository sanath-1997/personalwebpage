
"use client"

import React from 'react';
import { Target, Smartphone, Clock, UserCheck } from 'lucide-react';

const reasons = [
  {
    title: 'High CTR Designs',
    desc: 'I Design Posters That Are Scientifically Proven To Grab Attention.',
    icon: Target
  },
  {
    title: 'Mobile-First Layouts',
    desc: 'Every Website And Design Is Optimized For The Devices Your Customers Use Most.',
    icon: Smartphone
  },
  {
    title: 'Fast Turnaround',
    desc: 'Professional Quality Delivered Within Your Deadlines To Keep Your Business Moving.',
    icon: Clock
  },
  {
    title: 'Creator-Centric',
    desc: 'As A Creator Myself, I Understand The Specific Needs Of Your Brand.',
    icon: UserCheck
  }
];

export function WhyWorkWithMe() {
  return (
    <section id="why-me" className="py-32 bg-black text-white relative z-10 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -mr-64 -mt-64" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-24">
          <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter uppercase leading-[0.85] mb-8">
            Why Work <span className="text-primary italic">With Me?</span>
          </h2>
          <p className="text-xl md:text-2xl font-medium tracking-tight text-white/70 border-l-4 border-primary pl-8 uppercase">
            I Don't Just Design; I Build Solutions That Solve Real Problems For Your Online Presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r, idx) => (
            <div 
              key={idx} 
              className="p-10 border-2 border-white/20 bg-white/5 backdrop-blur-sm hover:border-primary transition-all duration-500 group"
            >
              <div className="w-14 h-14 bg-primary text-white flex items-center justify-center mb-8 rotate-3 group-hover:rotate-12 transition-transform">
                <r.icon size={28} />
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4 uppercase tracking-tighter">
                {r.title}
              </h3>
              <p className="text-xs text-white/60 font-black uppercase tracking-widest leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
