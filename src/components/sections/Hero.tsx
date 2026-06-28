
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
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative pt-48 pb-32 overflow-hidden bg-white">
      {/* Background Layer: Excel Grid - High Visibility */}
      <div className="absolute inset-0 bg-excel-grid opacity-80" />
      
      {/* Scroll-Driven Geometric Background Elements - More Visible */}
      <div 
        className="geometric-shape w-96 h-96 -top-20 -right-20 rotate-12 border-primary/40" 
        style={{ transform: `translateY(${scrollPos * 0.15}px) rotate(${12 + scrollPos * 0.05}deg)` }} 
      />
      <div 
        className="geometric-shape w-48 h-48 bottom-40 left-10 -rotate-12 border-primary/50" 
        style={{ transform: `translateY(${scrollPos * -0.1}px) rotate(${-12 + scrollPos * -0.02}deg)` }} 
      />
      
      {/* Floating Triangle (SVG) - More Visible */}
      <div 
        className="absolute top-1/2 left-[10%] opacity-40 pointer-events-none"
        style={{ transform: `translateY(${scrollPos * 0.2}px) rotate(${scrollPos * 0.1}deg)` }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-primary" strokeWidth="2">
          <path d="M50 10L90 90H10L50 10Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <div className="space-y-8 mb-16 max-w-4xl">
          <div className="inline-flex items-center space-x-3 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-black uppercase tracking-[0.3em] animate-in fade-in slide-in-from-top-4 duration-700">
            <Sparkles className="w-3 h-3" />
            <span>Architecting Digital Dominance</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-headline font-bold leading-[1.1] text-black tracking-tighter uppercase animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
            Hi, I am <span className="text-primary italic">Sanath K S</span>,<br />
            I craft <span className="text-transparent" style={{ WebkitTextStroke: '2px #ef4444' }}>design ❤️</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-black/70 max-w-2xl mx-auto font-medium leading-relaxed tracking-tight border-b-4 border-primary pb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Bridging industrial precision with vibrant energy. Delivering high-conversion digital systems globally.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 pt-6 justify-center animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <Button 
              asChild
              size="lg"
              className="rounded-none bg-primary hover:bg-black text-white h-16 px-10 transition-all duration-500 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
            >
              <a href="#portfolio" className="flex items-center gap-3 font-black uppercase tracking-[0.2em] text-sm">
                VIEW DEPLOYMENTS <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="rounded-none border-4 border-black hover:bg-black hover:text-white h-16 px-10 transition-all duration-500 font-black uppercase tracking-[0.2em] text-sm"
            >
              <a href="#contact">
                SYSTEM_INIT
              </a>
            </Button>
          </div>
        </div>

        <div className="relative w-full max-w-4xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
          {/* Background elements that animate */}
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-[120px] animate-pulse" />
          
          {/* Static background frame */}
          <div className="absolute -inset-4 border-2 border-primary/20" />
          
          {/* THE MAIN PROFILE IMAGE - STRICTLY STATIC */}
          <div className="relative z-10 w-full aspect-[16/9] border-[12px] border-white bg-white shadow-[20px_20px_0px_0px_rgba(239,68,68,0.1)] overflow-hidden">
            <Image 
              src={profileImg?.imageUrl || ''} 
              alt="Sanath K S Profile"
              fill
              className="object-cover"
              priority
            />
          </div>
          
          {/* Engineering markers - Static */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 border-l-4 border-b-4 border-primary z-20" />
          <div className="absolute -top-6 -right-6 w-24 h-24 border-t-4 border-r-4 border-black z-20" />
        </div>
      </div>
    </section>
  );
}
