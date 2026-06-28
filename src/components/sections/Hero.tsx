"use client"

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function Hero() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-gradient-mesh">
      {/* Dynamic Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-fade-up">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            <span>Digital Architect // Creative Engineer</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-headline font-bold leading-[0.9] text-foreground tracking-tighter">
            I AM <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">SANATH KS</span>.<br />
            CRAFTING <span className="italic">ENERGY</span>.
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-lg font-medium leading-relaxed tracking-tight">
            Bridging technical precision with creative energy. Delivering high-impact digital systems from Kerala to the global stage.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              asChild
              size="lg"
              className="rounded-full bg-gradient-to-r from-primary to-accent hover:opacity-90 glow-primary transition-all duration-300 h-14 px-8"
            >
              <a href="#portfolio" className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm">
                VIEW PROJECTS <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-primary/20 hover:bg-primary/5 transition-all duration-300 h-14 px-8"
            >
              <a href="#contact" className="font-bold uppercase tracking-widest text-sm">
                GET IN TOUCH
              </a>
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-[500px] md:h-[500px]">
            {/* Vibrant Frames - Animated but image remains static */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary opacity-20 blur-2xl animate-pulse-glow" />
            <div className="absolute -inset-4 border-2 border-primary/30 rounded-[2rem] animate-float" />
            <div className="absolute -inset-8 border border-accent/20 rounded-[2.5rem] animate-float" style={{ animationDelay: '1s' }} />
            
            {/* STRICTLY STATIC IMAGE CONTAINER */}
            <div className="relative z-10 w-full h-full rounded-[1.5rem] border-4 border-white bg-white shadow-2xl overflow-hidden ring-1 ring-black/5">
              <Image 
                src={profileImg?.imageUrl || ''} 
                alt="Sanath K S Profile"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}