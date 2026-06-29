"use client"

import React, { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/sections/Hero';
import { MyWork } from '@/components/sections/MyWork';
import { Stats } from '@/components/sections/Stats';
import { ToolsIUse } from '@/components/sections/ToolsIUse';
import { Journey } from '@/components/sections/Journey';
import { WhyWorkWithMe } from '@/components/sections/WhyWorkWithMe';
import { Contact } from '@/components/sections/Contact';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const [scrollPos, setScrollPos] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative min-h-screen bg-background bg-excel-grid overflow-x-hidden">
      {/* 3D Dynamic Background Shapes Layer - 30% Opacity */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Shape 1: 3D Isometric Cube (Blue) */}
        <div 
          className="absolute top-[10%] left-[5%] transition-transform duration-75 ease-out opacity-30"
          style={{ transform: `translateY(${scrollPos * 0.4}px) rotateY(${scrollPos * 0.05}deg)` }}
        >
          <svg width="150" height="150" viewBox="0 0 100 100">
             <rect x="20" y="20" width="50" height="50" stroke="#3b82f6" strokeWidth="2" fill="none" />
             <rect x="40" y="40" width="50" height="50" stroke="#3b82f6" strokeWidth="2" fill="none" />
             <line x1="20" y1="20" x2="40" y2="40" stroke="#3b82f6" strokeWidth="2" />
             <line x1="70" y1="20" x2="90" y2="40" stroke="#3b82f6" strokeWidth="2" />
             <line x1="20" y1="70" x2="40" y2="90" stroke="#3b82f6" strokeWidth="2" />
             <line x1="70" y1="70" x2="90" y2="90" stroke="#3b82f6" strokeWidth="2" />
          </svg>
        </div>

        {/* Shape 2: 3D Pyramid (Red) */}
        <div 
          className="absolute top-[40%] right-[8%] transition-transform duration-75 ease-out opacity-30"
          style={{ transform: `translateY(${scrollPos * 0.6}px) rotateX(${scrollPos * 0.1}deg)` }}
        >
          <svg width="120" height="120" viewBox="0 0 100 100">
            <path d="M50 10 L90 90 L10 90 Z" fill="#ef4444" />
            <path d="M50 10 L50 90" stroke="white" strokeWidth="2" />
          </svg>
        </div>

        {/* Shape 3: 3D Helix (Green) */}
        <div 
          className="absolute top-[70%] left-[12%] transition-transform duration-75 ease-out opacity-30"
          style={{ transform: `translateY(${scrollPos * 0.3}px) rotateZ(${scrollPos * 0.03}deg)` }}
        >
          <svg width="120" height="180" viewBox="0 0 50 100">
             <path d="M10 10 Q 40 25, 10 40 T 10 70 T 10 100" fill="none" stroke="#22c55e" strokeWidth="4" />
          </svg>
        </div>

        {/* Extra Bottom Shapes for dynamic feel on long page */}
        <div 
          className="absolute top-[120%] right-[15%] transition-transform duration-75 ease-out opacity-30"
          style={{ transform: `translateY(${scrollPos * 0.5}px) rotateY(${scrollPos * 0.1}deg)` }}
        >
          <svg width="200" height="200" viewBox="0 0 100 100">
             <rect x="25" y="25" width="50" height="50" stroke="#3b82f6" strokeWidth="4" fill="none" />
             <circle cx="50" cy="50" r="30" stroke="#ef4444" strokeWidth="4" fill="none" />
          </svg>
        </div>
      </div>

      <div className="relative z-10">
        <Navigation />
        <Hero />
        <MyWork />
        <Stats />
        <ToolsIUse />
        <Journey />
        <WhyWorkWithMe />
        <Contact />
        <Toaster />
      </div>
    </main>
  );
}
