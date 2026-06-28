
"use client"

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function Hero() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-transparent">
      {/* Geometric Accents */}
      <div className="geometric-wireframe w-64 h-64 top-20 -left-32 rotate-45 border-black/10" />
      <div className="geometric-wireframe w-32 h-32 bottom-20 right-10 -rotate-12 border-primary/20" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-fade-up">
          <div className="inline-flex items-center space-x-2 px-3 py-1 border border-black text-black text-[10px] font-bold uppercase tracking-[0.2em]">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <span>Designer // Developer</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-headline font-bold leading-[0.9] text-black tracking-tighter">
            I AM <span className="text-primary">SANATH KS</span>.<br />
            DESIGNING <span className="italic">IMPACT</span>.
          </h1>
          
          <p className="text-sm text-black/60 max-w-lg uppercase font-medium leading-relaxed tracking-wider">
            From Kerala to the world. Specialized in high-impact Canva design, technical landing pages, and professional creative systems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="#portfolio" 
              className="btn-sharp bg-black text-white hover:bg-primary hover:border-primary flex items-center justify-center gap-2 transition-all duration-300"
            >
              VIEW PROJECTS <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              className="btn-sharp bg-transparent text-black hover:bg-black hover:text-white flex items-center justify-center transition-all duration-300"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-[500px] md:h-[500px]">
            {/* Grid Frame for Photo */}
            <div className="absolute inset-0 border border-black/20 -m-4 pointer-events-none" />
            <div className="absolute inset-0 border border-black/10 -m-8 pointer-events-none" />
            
            {/* 
              STRICTLY STATIC: No hover transitions or scaling 
            */}
            <div className="relative z-10 w-full h-full border border-black bg-white overflow-hidden grayscale">
              <Image 
                src={profileImg?.imageUrl || ''} 
                alt="Sanath K S Profile"
                fill
                className="object-cover"
                priority
                data-ai-hint="professional portrait"
              />
            </div>
            
            {/* Engineering lines */}
            <div className="absolute -top-10 -right-10 w-20 h-[1px] bg-primary/40" />
            <div className="absolute -top-10 -right-10 w-[1px] h-20 bg-primary/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
