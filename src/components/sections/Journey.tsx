
"use client"

import React from 'react';
import Image from 'next/image';
import { Calendar, Award, Rocket, Palette, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

const milestones = [
  {
    year: '2020',
    title: 'Academic Journey',
    desc: 'Finished College with absolute nonsense.',
    icon: GraduationCap,
    imageId: 'journey-2020'
  },
  {
    year: '2021',
    title: 'The Beginning',
    desc: 'Started experimenting with Canva and basic graphic design in Kerala.',
    icon: Rocket,
    imageId: 'journey-2021'
  },
  {
    year: '2022',
    title: 'First Freelance Success',
    desc: 'Delivered a series of Graphic Posters for a small Automation Company.',
    icon: Award,
    imageId: 'journey-2022'
  },
  {
    year: '2023',
    title: 'Design Expansion',
    desc: 'Learned web design and started building landing pages for small businesses.',
    icon: Palette,
    imageId: 'journey-2023'
  },
  {
    year: '2024',
    title: 'Modern Workflows',
    desc: 'Mastered premium tools to streamline creative workflows and content generation.',
    icon: Calendar,
    imageId: 'journey-2024'
  }
];

export function Journey() {
  return (
    <section id="journey" className="py-24 bg-card/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-center mb-20">My <span className="text-primary">Journey</span>.</h2>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
          
          <div className="space-y-16">
            {milestones.map((m, idx) => {
              const journeyImg = PlaceHolderImages.find(img => img.id === m.imageId);
              
              return (
                <div key={idx} className={cn(
                  "flex flex-col md:flex-row gap-8 items-center",
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                )}>
                  <div className="w-full md:w-1/2 flex justify-center md:justify-start px-4">
                    <div className={cn(
                      "glass-card p-6 rounded-2xl max-w-md w-full relative group hover:border-primary/40 transition-all",
                      idx % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                    )}>
                      {/* Image section */}
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-6 border border-white/5">
                        <Image 
                          src={journeyImg?.imageUrl || ''} 
                          alt={m.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          data-ai-hint={journeyImg?.imageHint}
                        />
                      </div>
                      
                      <div className="text-primary font-bold text-lg mb-2">{m.year}</div>
                      <h3 className="text-xl font-headline font-bold mb-3">{m.title}</h3>
                      <p className="text-muted-foreground">{m.desc}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10 w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center glow-primary shrink-0">
                    <m.icon className="w-5 h-5 text-primary" />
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
