"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function AboutMe() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about');

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-black/5" />
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-black/5" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="relative">
          <div className="relative z-10 border border-black aspect-[4/3] bg-white grayscale">
            <Image 
              src={aboutImg?.imageUrl || ''} 
              alt="Sanath K S Working"
              fill
              className="object-cover"
              data-ai-hint="man using laptop creative workspace"
            />
            <div className="absolute bottom-0 left-0 p-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest">
              LOC: KERALA_IND
            </div>
          </div>
          {/* Engineering Marker */}
          <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-2 border-r-2 border-primary" />
        </div>
        
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">01 // ORIGIN_STORY</div>
            <h2 className="text-4xl md:text-6xl font-headline font-bold text-black tracking-tighter leading-[0.9]">
              KERALA TO <span className="text-primary italic">GLOBAL</span> DESIGN.
            </h2>
          </div>
          
          <div className="space-y-6 text-black/70 text-sm uppercase font-medium leading-relaxed tracking-wider">
            <p>
              I am a multi-disciplinary creative operating at the intersection of design, technology, and strategic marketing.
            </p>
            <p>
              My philosophy: every digital entity requires a premium footprint. I bridge the gap between creative vision and technical execution.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-px bg-black border border-black">
            <div className="p-8 bg-white">
              <div className="text-primary font-bold text-4xl tracking-tighter">50+</div>
              <div className="text-[10px] text-black font-bold uppercase tracking-[0.2em] mt-2">DEPLOYED_PROJECTS</div>
            </div>
            <div className="p-8 bg-white">
              <div className="text-black font-bold text-4xl tracking-tighter">100%</div>
              <div className="text-[10px] text-black font-bold uppercase tracking-[0.2em] mt-2">CLIENT_SATISFACTION</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}