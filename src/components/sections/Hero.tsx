"use client"

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function Hero() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollPos(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative pt-40 pb-20 overflow-hidden bg-white">
      {/* Excel Grid Layer */}
      <div className="absolute inset-0 bg-excel-grid opacity-50" />
      
      {/* Scroll-Animated Geometric Shapes */}
      <div 
        className="geometric-shape w-64 h-64 top-20 right-[-5%] rotate-12 transition-transform duration-300" 
        style={{ transform: `translateY(${scrollPos * 0.1}px) rotate(${12 + scrollPos * 0.05}deg)` }} 
      />
      <div 
        className="geometric-shape w-32 h-32 bottom-20 left-[5%] rotate-[-15deg] transition-transform duration-300 border-primary/20" 
        style={{ transform: `translateY(${scrollPos * -0.1}px) rotate(${-15 + scrollPos * -0.02}deg)` }} 
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-10">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-black uppercase tracking-[0.2em]">
            <Sparkles className="w-3 h-3" />
            <span>Digital Architect // Creative Engineer</span>
          </div>
          
          <h1 className="text-6xl md:text-[9rem] font-headline font-bold leading-[0.8] text-black tracking-tighter uppercase">
            I AM <span className="text-primary italic">SANATH KS</span>.<br />
            CRAFTING <span className="text-transparent" style={{ WebkitTextStroke: '2px #ef4444' }}>POWER</span>.
          </h1>
          
          <p className="text-xl text-black/60 max-w-lg font-medium leading-relaxed tracking-tight border-l-4 border-primary pl-6">
            Bridging technical precision with vibrant creative energy. Delivering high-impact digital systems globally.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <Button 
              asChild
              size="lg"
              className="rounded-full bg-primary hover:bg-black text-white h-16 px-10 transition-all duration-500 shadow-xl shadow-primary/20"
            >
              <a href="#portfolio" className="flex items-center gap-2 font-black uppercase tracking-[0.1em] text-sm">
                VIEW PROJECTS <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-black hover:bg-black hover:text-white h-16 px-10 transition-all duration-500"
            >
              <a href="#contact" className="font-black uppercase tracking-[0.1em] text-sm">
                GET IN TOUCH
              </a>
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 md:w-[500px] md:h-[500px]">
            {/* Background elements move, image is STATIC */}
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl" />
            
            {/* These border frames can drift slightly on scroll, but the image is inside a static container */}
            <div 
              className="absolute -inset-6 border border-primary/20 rounded-[2.5rem] transition-transform duration-300"
              style={{ transform: `translate(${scrollPos * 0.02}px, ${scrollPos * -0.02}px)` }}
            />
            
            {/* STATIC IMAGE CONTAINER - NO ANIMATIONS OR HOVERS */}
            <div className="relative z-10 w-full h-full rounded-[1.5rem] border-[12px] border-white bg-white shadow-2xl overflow-hidden ring-1 ring-black/10">
              <Image 
                src={profileImg?.imageUrl || ''} 
                alt="Sanath K S Profile"
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Engineering marker overlay */}
            <div className="absolute -bottom-8 -left-8 w-24 h-24 border-l-2 border-b-2 border-primary z-20 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
