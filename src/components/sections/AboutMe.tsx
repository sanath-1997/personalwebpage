"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function AboutMe() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about');

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="relative z-10 rounded-md overflow-hidden aspect-[4/3] border border-black/5 shadow-xl bg-white">
            <Image 
              src={aboutImg?.imageUrl || ''} 
              alt="Sanath K S Working"
              fill
              className="object-cover"
              data-ai-hint="man using laptop creative workspace"
            />
          </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">The journey from <span className="text-black underline decoration-primary">Kerala</span> to global design.</h2>
          <div className="space-y-4 text-black text-lg leading-relaxed">
            <p>
              Hey there! I'm Sanath, a multi-disciplinary creative based in India. My passion lies at the intersection of design, technology, and marketing.
            </p>
            <p>
              I believe that every creator deserves a premium online presence. Whether it's a high-converting landing page or a professional social media strategy, I help bridge the gap between vision and audience.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-6 rounded-md bg-white border border-border shadow-sm">
              <div className="text-primary font-bold text-3xl">50+</div>
              <div className="text-sm text-black font-medium uppercase tracking-wider">Projects Completed</div>
            </div>
            <div className="p-6 rounded-md bg-white border border-border shadow-sm">
              <div className="text-black font-bold text-3xl">100%</div>
              <div className="text-sm text-black font-medium uppercase tracking-wider">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}