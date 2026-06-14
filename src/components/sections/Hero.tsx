
"use client"

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Creative Designer & AI Enthusiast</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
            I'm <span className="text-primary">Sanath K S</span>, helping businesses stand out online.
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg">
            From Kerala to the world. Specializing in Canva design, landing pages, and AI-powered creative solutions for modern creators and small businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-full px-8 glow-primary hover-spring" asChild>
              <a href="#portfolio">View My Work <ArrowRight className="ml-2 w-4 h-4" /></a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-border hover:bg-white/5" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
            {/* Background blobs for depth */}
            <div className="absolute -top-10 -right-10 w-full h-full bg-primary/20 blur-[100px] rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-full h-full bg-accent/20 blur-[100px] rounded-full" />
            
            <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden border-4 border-white/10 glow-primary rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Replace this with your main profile photo */}
              <Image 
                src={profileImg?.imageUrl || ''} 
                alt="Sanath K S Profile"
                fill
                className="object-cover"
                data-ai-hint="professional portrait"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
