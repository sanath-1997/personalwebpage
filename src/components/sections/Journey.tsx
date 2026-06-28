"use client"

import React from 'react';
import Image from 'next/image';
import { Rocket, Award, Palette, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

const milestones = [
  {
    year: '2020',
    title: 'Academic Journey',
    desc: 'Finished College and began exploring digital arts.',
    icon: GraduationCap,
    imageId: 'journey-2020'
  },
  {
    year: '2021',
    title: 'The Beginning',
    desc: 'Started experimenting with Canva and basic graphic design.',
    icon: Rocket,
    imageId: 'journey-2021'
  },
  {
    year: '2022',
    title: 'Freelance Success',
    desc: 'Delivered professional posters for local businesses.',
    icon: Award,
    imageId: 'journey-2022'
  },
  {
    year: '2023',
    title: 'Web Expansion',
    desc: 'Mastered landing page design and web development basics.',
    icon: Palette,
    imageId: 'journey-2023'
  }
];

export function Journey() {
  return (
    <section id="journey" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-center mb-20 text-primary uppercase tracking-tighter">My <span className="text-black italic">Journey</span>.</h2>
        
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-black/10 hidden md:block" />
          
          <div className="space-y-16">
            {milestones.map((m, idx) => {
              const journeyImg = PlaceHolderImages.find(img => img.id === m.imageId);
              
              return (
                <div key={idx} className={cn(
                  "flex flex-col md:flex-row gap-8 items-center",
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                )}>
                  <div className="w-full md:w-1/2 flex justify-center md:justify-start">
                    <div className={cn(
                      "p-6 rounded-none bg-white border-2 border-black shadow-none max-w-md w-full hover:border-primary transition-colors",
                      idx % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                    )}>
                      <div className="relative w-full aspect-video rounded-none overflow-hidden mb-6 border border-black/5 bg-background">
                        <Image 
                          src={journeyImg?.imageUrl || ''} 
                          alt={m.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-2">{m.year}</div>
                      <h3 className="text-xl font-headline font-bold mb-3 text-black uppercase">{m.title}</h3>
                      <p className="text-black/70 text-sm font-medium leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10 w-12 h-12 rounded-none bg-white border-2 border-black flex items-center justify-center shrink-0 hover:bg-primary hover:border-primary group transition-all duration-300">
                    <m.icon className="w-5 h-5 text-black group-hover:text-white" />
                  </div>
                  
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
