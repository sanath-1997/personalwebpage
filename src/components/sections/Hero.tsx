"use client"

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function Hero() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
            <Star className="w-3 h-3 fill-primary" />
            <span>Creative Designer & Web Developer</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight text-black">
            I'm <span className="text-primary">Sanath K S</span>, and I will help you stand out online.
          </h1>
          <p className="text-lg text-black max-w-lg">
            From Kerala to the world. Specializing in high-impact Canva design, landing pages, and professional creative solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-md px-8 bg-primary hover:bg-black text-white transition-colors" asChild>
              <a href="#portfolio">View My Work <ArrowRight className="ml-2 w-4 h-4" /></a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-md px-8 border-black text-black hover:bg-black hover:text-white transition-all" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
            {/* Minimalist Graphic Element */}
            <div className="absolute -top-6 -right-6 w-24 h-24 border-t-4 border-r-4 border-primary opacity-20" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-4 border-l-4 border-primary opacity-20" />
            
            <div className="relative z-10 w-full h-full rounded-md overflow-hidden border-2 border-black/5 shadow-2xl bg-white">
              <Image 
                src={profileImg?.imageUrl || ''} 
                alt="Sanath K S Profile"
                fill
                className="object-cover"
                priority
                data-ai-hint="professional portrait"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}