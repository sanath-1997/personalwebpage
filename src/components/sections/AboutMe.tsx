
"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutMe() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about');

  return (
    <section id="about" className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/3] border border-border shadow-2xl">
            {/* Replace this with your about me photo (working or casual) */}
            <Image 
              src={aboutImg?.imageUrl || ''} 
              alt="Sanath K S Working"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              data-ai-hint="man using laptop creative workspace"
            />
          </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-headline font-bold">The journey from <span className="text-primary">Kerala</span> to global design.</h2>
          <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
            <p>
              Hey there! I'm Sanath, a multi-disciplinary creative based in the beautiful state of Kerala, India. My passion lies at the intersection of design, technology, and marketing.
            </p>
            <p>
              I believe that every creator and small business deserves a premium online presence without the complexity. Whether it's a high-converting landing page, an eye-catching YouTube thumbnail, or a professional social media strategy, I help you bridge the gap between your vision and your audience.
            </p>
            <p>
              When I'm not designing, you'll find me exploring the latest AI tools, refining my Canva posters, or experimenting with basic video editing to keep my creative edge sharp.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-4 rounded-xl bg-background border border-border">
              <div className="text-primary font-bold text-2xl">50+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </div>
            <div className="p-4 rounded-xl bg-background border border-border">
              <div className="text-accent font-bold text-2xl">100%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
