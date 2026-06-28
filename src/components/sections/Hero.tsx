"use client"

import React, { useEffect, useState } from 'react';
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
      {/* Background Layer: Excel Grid */}
      <div className="absolute inset-0 bg-excel-grid opacity-80 z-0" />
      
      {/* Dynamic Background Shapes - 30% Opacity & Moving Downwards - Layered at the Back */}
      {/* Solid Red Square */}
      <div 
        className="geometric-shape w-32 h-32 top-20 right-10 bg-red-600/30 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.4}px) rotate(${scrollPos * 0.05}deg)` }} 
      />
      {/* Solid Green Square */}
      <div 
        className="geometric-shape w-48 h-48 top-[30%] -left-10 bg-green-600/30 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.3}px) rotate(${scrollPos * -0.03}deg)` }} 
      />
      {/* Solid Blue Circle */}
      <div 
        className="geometric-shape w-24 h-24 top-[60%] right-1/4 rounded-full bg-blue-600/30 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.5}px)` }} 
      />
      
      {/* Solid Blue Triangle */}
      <div 
        className="absolute top-40 left-[15%] pointer-events-none z-0"
        style={{ transform: `translateY(${scrollPos * 0.6}px) rotate(${scrollPos * 0.1}deg)` }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="#2563eb" fillOpacity="0.3">
          <path d="M50 10L90 90H10L50 10Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <div className="space-y-8 mb-16 max-w-5xl">
          <div className="inline-flex items-center space-x-3 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-black uppercase tracking-[0.3em] animate-in fade-in slide-in-from-top-4 duration-700">
            <Sparkles className="w-3 h-3" />
            <span>Architecting Digital Dominance</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold leading-tight text-black tracking-tighter animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100 px-4">
            Hi, I Am <span className="text-primary">Sanath K S</span>, I Craft <span className="text-hollow">Design</span> ❤️
          </h1>
        </div>

        {/* IMAGE - STRICTLY STATIC */}
        <div className="relative w-full max-w-2xl mb-12">
          {/* Curved Arrow Pointing to Image */}
          <div className="absolute -left-16 top-1/2 -translate-y-full hidden md:block animate-in fade-in slide-in-from-left-4 duration-1000 delay-700">
            <div className="relative">
              <span className="absolute -top-10 left-0 font-headline font-bold text-primary text-2xl rotate-[-15deg] uppercase tracking-tighter">
                Me
              </span>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="text-primary">
                <path d="M10 10 C 25 10, 45 25, 45 50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5" />
                <path d="M38 42 L 45 50 L 53 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="relative z-10 w-full flex justify-center bg-white shadow-[20px_20px_0px_0px_rgba(239,68,68,1)] border-[12px] border-white overflow-hidden">
            <img 
              src={profileImg?.imageUrl || 'https://i.postimg.cc/nzzrfhT9/Chat-GPT-Image-Jun-28-2026-04-22-10-PM.png'} 
              alt="Sanath K S Profile"
              className="max-w-full h-auto object-contain block"
            />
          </div>
          
          <div className="absolute -bottom-6 -left-6 w-24 h-24 border-l-4 border-b-4 border-primary z-20" />
          <div className="absolute -top-6 -right-6 w-24 h-24 border-t-4 border-r-4 border-black z-20" />
        </div>

        <div className="max-w-3xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <p className="text-xl md:text-2xl text-black font-bold leading-relaxed tracking-tight border-l-8 border-primary pl-8 text-left">
            I Enjoy Building Modern Websites, Designing High-Quality Posters, And Creating Simple Technical Solutions Like Data Extraction, Mini CRM Systems, And Custom Business Tools.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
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
    </section>
  );
}
