"use client"

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function AboutMe() {
  const aboutImg = PlaceHolderImages.find(img => img.id === 'about');
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="py-40 relative overflow-hidden bg-white border-y-4 border-black/5">
      {/* Background Excel Grid */}
      <div className="absolute inset-0 bg-excel-grid opacity-60 pointer-events-none" />

      {/* 3D Animated Background Geometric Elements - 30% Opacity */}
      {/* Isometric Block (Green) */}
      <div 
        className="geometric-shape top-1/4 left-10 z-0"
        style={{ transform: `translateY(${scrollPos * 0.35}px) rotateX(${scrollPos * 0.02}deg)` }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100" opacity="0.3">
          <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" fill="#22c55e" />
          <path d="M50 10 L50 50 L90 30 M50 50 L50 90 M50 50 L10 30" stroke="white" strokeWidth="2" />
        </svg>
      </div>

      {/* Wireframe Cylinder (Blue) */}
      <div 
        className="geometric-shape bottom-1/4 right-20 z-0"
        style={{ transform: `translateY(${scrollPos * 0.45}px) rotateY(${scrollPos * 0.01}deg)` }}
      >
        <svg width="120" height="150" viewBox="0 0 100 120" opacity="0.3">
          <ellipse cx="50" cy="20" rx="40" ry="15" stroke="#3b82f6" strokeWidth="2" fill="none" />
          <ellipse cx="50" cy="100" rx="40" ry="15" stroke="#3b82f6" strokeWidth="2" fill="none" />
          <line x1="10" y1="20" x2="10" y2="100" stroke="#3b82f6" strokeWidth="2" />
          <line x1="90" y1="20" x2="90" y2="100" stroke="#3b82f6" strokeWidth="2" />
          <line x1="50" y1="35" x2="50" y2="115" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4" />
        </svg>
      </div>

      {/* Floating Prism (Red) */}
      <div 
        className="geometric-shape top-1/2 right-1/3 z-0"
        style={{ transform: `translateX(${scrollPos * 0.05}px) translateY(${scrollPos * 0.55}px)` }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80" opacity="0.3">
          <path d="M40 5 L75 70 L5 70 Z" fill="#ef4444" />
          <line x1="40" y1="5" x2="40" y2="70" stroke="white" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Intersecting Lines Graphics */}
      <div 
        className="absolute top-0 right-1/4 w-px h-full bg-primary/40 z-0" 
        style={{ transform: `translateY(${scrollPos * 0.2}px)` }}
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        <div className="relative group">
          <div className="relative z-10 border-[15px] border-white shadow-2xl aspect-[4/5] bg-white overflow-hidden">
            <Image 
              src={aboutImg?.imageUrl || ''} 
              alt="Sanath K S Working"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute bottom-0 left-0 p-8 bg-black text-white text-xs font-black uppercase tracking-[0.4em]">
              ORIGIN: KERALA_IND
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 border-t-8 border-r-8 border-primary z-0 transition-transform duration-500 group-hover:translate-x-4 group-hover:-translate-y-4" />
        </div>
        
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="text-primary font-black text-sm uppercase tracking-[0.5em] flex items-center gap-4">
              <span className="w-12 h-1 bg-primary"></span> 01 // ORIGIN_STORY
            </div>
            <h2 className="text-6xl md:text-8xl font-headline font-bold text-black tracking-tighter leading-[0.85] uppercase">
              KERALA TO <span className="text-primary italic">GLOBAL</span> DESIGN.
            </h2>
          </div>
          
          <div className="space-y-8 text-black/70 text-xl font-medium leading-relaxed tracking-tight max-w-xl">
            <p className="border-l-4 border-black/10 pl-6">
              I Am A Multi-Disciplinary Creative Operating At The Intersection Of Design, Technology, And Strategic Marketing.
            </p>
            <p className="border-l-4 border-primary pl-6">
              My Philosophy: Every Digital Entity Requires A Premium Footprint. I Bridge The Gap Between Creative Vision And Technical Execution.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div className="p-12 bg-white border-2 border-black group hover:bg-primary transition-all duration-500 hover:-translate-y-2">
              <div className="text-primary font-black text-6xl tracking-tighter group-hover:text-white transition-colors">50+</div>
              <div className="text-xs text-black font-black uppercase tracking-[0.3em] mt-4 group-hover:text-white/80 transition-colors">DEPLOYED_PROJ</div>
            </div>
            <div className="p-12 bg-white border-2 border-black group hover:bg-black transition-all duration-500 hover:-translate-y-2">
              <div className="text-black font-black text-6xl tracking-tighter group-hover:text-primary transition-colors">100%</div>
              <div className="text-xs text-black font-black uppercase tracking-[0.3em] mt-4 group-hover:text-white/80 transition-colors">SUCCESS_RATE</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
