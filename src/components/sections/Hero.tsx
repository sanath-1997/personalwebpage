"use client"

import React, { useEffect, useState } from 'react';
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
      
      {/* 3D Background Elements - 30% Opacity */}
      <div 
        className="geometric-shape top-20 right-10 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.4}px) rotateX(${scrollPos * 0.1}deg) rotateY(${scrollPos * 0.05}deg)`, opacity: 0.3 }} 
      >
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <path d="M60 20 L100 40 L100 80 L60 100 L20 80 L20 40 Z" fill="#ef4444" />
          <path d="M60 20 L60 60 L100 40 M60 60 L60 100 M60 60 L20 40" stroke="white" strokeWidth="2" />
        </svg>
      </div>

      <div 
        className="geometric-shape top-[40%] -left-10 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.3}px) rotateZ(${scrollPos * 0.03}deg)`, opacity: 0.3 }} 
      >
        <svg width="150" height="150" viewBox="0 0 100 100" fill="none">
          <path d="M50 10 L90 80 L10 80 Z" stroke="#22c55e" strokeWidth="2" />
          <path d="M50 10 L50 80 M50 10 L30 80 M50 10 L70 80" stroke="#22c55e" strokeWidth="1" />
        </svg>
      </div>

      <div 
        className="geometric-shape top-[70%] right-[15%] z-0" 
        style={{ transform: `translateY(${scrollPos * 0.5}px)`, opacity: 0.3 }} 
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <defs>
            <radialGradient id="sphereGrad" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="40" fill="url(#sphereGrad)" />
          <ellipse cx="50" cy="50" rx="40" ry="15" stroke="white" strokeWidth="0.5" fill="none" transform="rotate(30, 50, 50)" />
          <ellipse cx="50" cy="50" rx="40" ry="15" stroke="white" strokeWidth="0.5" fill="none" transform="rotate(120, 50, 50)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <div className="space-y-8 mb-16 max-w-5xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold leading-tight text-black tracking-tighter animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100 px-4">
            Hi, I Am <span className="text-primary font-bold">Sanath K S</span>, I Craft <span className="text-hollow">Design</span> ❤️
          </h1>
        </div>

        {/* IMAGE AREA - Strictly Static */}
        <div className="relative w-full max-w-2xl mb-12">
          <div className="relative z-10 w-full flex justify-center bg-white shadow-[20px_20px_0px_0px_rgba(239,68,68,1)] border-[12px] border-white overflow-hidden">
            <img 
              src={profileImg?.imageUrl || 'https://i.postimg.cc/nzzrfhT9/Chat-GPT-Image-Jun-28-2026-04-22-10-PM.png'} 
              alt="Sanath K S Profile"
              className="max-w-full h-auto object-contain block"
            />
          </div>
        </div>

        {/* ABOUT ME HEADING BELOW IMAGE */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
          <h2 className="text-primary font-headline font-bold text-3xl md:text-4xl tracking-tighter">
            About Me
          </h2>
        </div>

        <div className="max-w-3xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <p className="text-xl md:text-2xl text-black font-bold leading-relaxed tracking-tight border-l-8 border-primary pl-8 text-left">
            I Enjoy Building Modern Websites, Designing High-Quality Posters, And Creating Simple Technical Solutions Like Data Extraction, Mini CRM Systems, And Custom Business Tools.
          </p>
        </div>
      </div>
    </section>
  );
}
