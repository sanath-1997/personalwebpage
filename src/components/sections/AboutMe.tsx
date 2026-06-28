"use client"

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function AboutMe() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about');
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="py-40 relative overflow-hidden bg-background border-y-4 border-black/5">
      {/* Background Excel Grid - High Visibility */}
      <div className="absolute inset-0 bg-excel-grid opacity-60 pointer-events-none" />

      {/* Animated Background Geometric Elements - More Visible */}
      <div 
        className="geometric-shape w-64 h-64 top-1/4 left-10 rotate-45 border-primary/60"
        style={{ transform: `translateY(${scrollPos * 0.1}px) rotate(${45 + scrollPos * 0.03}deg)` }}
      />
      <div 
        className="geometric-shape w-40 h-40 bottom-1/4 right-20 -rotate-12 border-black/30"
        style={{ transform: `translateY(${scrollPos * -0.05}px) rotate(${-12 + scrollPos * -0.02}deg)` }}
      />
      
      {/* Intersecting Lines Graphics - More Visible */}
      <div 
        className="absolute top-0 right-1/4 w-px h-full bg-primary/20" 
        style={{ transform: `translateX(${scrollPos * 0.02}px)` }}
      />
      <div 
        className="absolute left-0 bottom-1/3 w-full h-px bg-primary/20" 
        style={{ transform: `translateY(${scrollPos * -0.02}px)` }}
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        <div className="relative group">
          <div className="relative z-10 border-[15px] border-white shadow-2xl aspect-[4/5] bg-white overflow-hidden">
            <Image 
              src={aboutImg?.imageUrl || ''} 
              alt="Sanath K S Working"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute bottom-0 left-0 p-8 bg-black text-white text-xs font-black uppercase tracking-[0.4em]">
              ORIGIN: KERALA_IND
            </div>
          </div>
          {/* Decorative Sharp Corner */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border-t-8 border-r-8 border-primary z-0 transition-transform duration-500 group-hover:translate-x-4 group-hover:-translate-y-4" />
        </div>
        
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="text-primary font-black text-sm uppercase tracking-[0.5em] flex items-center gap-4">
              <span className="w-12 h-1 bg-primary"></span> 01 // ORIGIN_STORY
            </div>
            <h2 className="text-6xl md:text-8xl font-headline font-bold text-black tracking-tighter leading-[0.85] uppercase">
              KERALA TO <span className="text-primary italic">GLOBAL</span> DESIGN.
            </h2>
          </div>
          
          <div className="space-y-8 text-black/70 text-xl font-medium leading-relaxed tracking-tight max-w-xl">
            <p className="border-l-4 border-black/10 pl-6">
              I am a multi-disciplinary creative operating at the intersection of design, technology, and strategic marketing.
            </p>
            <p className="border-l-4 border-primary pl-6">
              My philosophy: every digital entity requires a premium footprint. I bridge the gap between creative vision and technical execution.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div className="p-12 bg-white border-2 border-black group hover:bg-primary transition-all duration-500 hover:-translate-y-2">
              <div className="text-primary font-black text-6xl tracking-tighter group-hover:text-white transition-colors">50+</div>
              <div className="text-xs text-black font-black uppercase tracking-[0.3em] mt-4 group-hover:text-white/80 transition-colors">DEPLOYED_PROJ</div>
            </div>
            <div className="p-12 bg-white border-2 border-black group hover:bg-black transition-all duration-500 hover:-translate-y-2">
              <div className="text-black font-black text-6xl tracking-tighter group-hover:text-primary transition-colors">100%</div>
              <div className="text-xs text-black font-black uppercase tracking-[0.3em] mt-4 group-hover:text-white/80 transition-colors">SUCCESS_RATE</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
