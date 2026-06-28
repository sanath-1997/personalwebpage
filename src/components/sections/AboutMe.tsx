"use client"

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function AboutMe() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about');
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollPos(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-white border-y border-black/5">
      {/* Animated Background Geometric Elements */}
      <div 
        className="absolute top-1/4 left-10 w-40 h-40 border border-primary/5 rotate-45 transition-transform duration-300"
        style={{ transform: `translateY(${scrollPos * 0.05}px) rotate(${45 + scrollPos * 0.02}deg)` }}
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="relative">
          <div className="relative z-10 border-[10px] border-white shadow-2xl aspect-[4/5] bg-white overflow-hidden group">
            <Image 
              src={aboutImg?.imageUrl || ''} 
              alt="Sanath K S Working"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 p-6 bg-primary text-white text-[10px] font-black uppercase tracking-[0.3em]">
              ORIGIN: KERALA_IND
            </div>
          </div>
          {/* Decorative Corner */}
          <div className="absolute -top-6 -right-6 w-32 h-32 border-t-4 border-r-4 border-primary z-0" />
        </div>
        
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="text-primary font-black text-xs uppercase tracking-[0.4em]">01 // ORIGIN_STORY</div>
            <h2 className="text-5xl md:text-7xl font-headline font-bold text-black tracking-tighter leading-[0.85] uppercase">
              KERALA TO <span className="text-primary italic">GLOBAL</span> DESIGN.
            </h2>
          </div>
          
          <div className="space-y-6 text-black/60 text-lg font-medium leading-relaxed tracking-tight max-w-xl">
            <p>
              I am a multi-disciplinary creative operating at the intersection of design, technology, and strategic marketing.
            </p>
            <p>
              My philosophy: every digital entity requires a premium footprint. I bridge the gap between creative vision and technical execution with a sharp, industrial-grade aesthetic.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-px bg-black border-4 border-black shadow-xl">
            <div className="p-10 bg-white group hover:bg-primary transition-colors duration-500">
              <div className="text-primary font-black text-5xl tracking-tighter group-hover:text-white transition-colors">50+</div>
              <div className="text-[10px] text-black font-black uppercase tracking-[0.2em] mt-3 group-hover:text-white/80 transition-colors">DEPLOYED_PROJECTS</div>
            </div>
            <div className="p-10 bg-white group hover:bg-black transition-colors duration-500">
              <div className="text-black font-black text-5xl tracking-tighter group-hover:text-primary transition-colors">100%</div>
              <div className="text-[10px] text-black font-black uppercase tracking-[0.2em] mt-3 group-hover:text-white/80 transition-colors">SATISFACTION_RATE</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
