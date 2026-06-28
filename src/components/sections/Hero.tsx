
"use client"

import React from 'react';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function Hero() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  return (
    <section id="home" className="relative pt-48 pb-32 overflow-hidden flex flex-col items-center">
      <div className="max-w-7xl w-full px-6 relative z-10 flex flex-col items-center text-center">
        <div className="space-y-8 mb-16 max-w-5xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold leading-tight text-black tracking-tighter uppercase">
            Hi, I Am <span className="text-primary">Sanath K S</span>, I Craft <span className="text-hollow">Design</span> ❤️
          </h1>
        </div>

        {/* Static Profile Image */}
        <div className="relative w-full max-w-2xl mb-12">
          <div className="relative z-10 w-full flex justify-center bg-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] border-[12px] border-white overflow-hidden">
            <img 
              src={profileImg?.imageUrl || 'https://i.postimg.cc/nzzrfhT9/Chat-GPT-Image-Jun-28-2026-04-22-10-PM.png'} 
              alt="Sanath K S Profile"
              className="max-w-full h-auto object-contain block"
            />
          </div>
        </div>

        {/* About Me Section Below Image */}
        <div className="w-full max-w-3xl mx-auto space-y-8">
          <h2 className="text-primary font-headline font-bold text-4xl md:text-5xl tracking-tighter uppercase">
            About Me
          </h2>
          <p className="text-xl md:text-2xl text-black font-bold leading-relaxed tracking-tight border-l-8 border-primary pl-8 text-left uppercase">
            I Enjoy Building Modern Websites, Designing High Quality Posters, And Creating Simple Technical Solutions Like Data Extraction, Mini CRM Systems, And Custom Business Tools.
          </p>
        </div>
      </div>
    </section>
  );
}
