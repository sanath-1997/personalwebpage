
"use client"

import React from 'react';
import { Rocket, Award, Palette, GraduationCap, BrainCircuit, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const milestones = [
  {
    year: '2020',
    title: 'Academic Journey',
    desc: 'Finished College And Began Exploring Digital Arts.',
    icon: GraduationCap,
  },
  {
    year: '2021',
    title: 'The Beginning',
    desc: 'Started Experimenting With Canva And Basic Graphic Design.',
    icon: Rocket,
  },
  {
    year: '2022',
    title: 'Freelance Success',
    desc: 'Delivered Professional Posters For Local Businesses.',
    icon: Award,
  },
  {
    year: '2023',
    title: 'Web Expansion',
    desc: 'Mastered Landing Page Design And Web Development Basics.',
    icon: Palette,
  },
  {
    year: '2024',
    title: 'Design Evolution',
    desc: 'Studying More On Design And Userflow To Enhance Creative Strategy.',
    icon: BrainCircuit,
  },
  {
    year: '2025',
    title: 'Userflow Mastery',
    desc: 'Implementing Advanced Design Systems And Optimized Strategic Userflows.',
    icon: Sparkles,
  }
];

export function Journey() {
  return (
    <section id="timeline" className="py-32 bg-white relative z-10 border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <div className="text-primary font-black text-xs tracking-[0.4em] uppercase">Career_Flow</div>
          <h2 className="text-5xl md:text-7xl font-headline font-bold text-black tracking-tighter uppercase">
            My <span className="text-primary italic">Timeline</span>.
          </h2>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-black/10 hidden md:block" />
          
          <div className="space-y-24">
            {milestones.map((m, idx) => (
              <div key={idx} className={cn(
                "flex flex-col md:flex-row items-center gap-12",
                idx % 2 === 0 ? "md:flex-row-reverse" : ""
              )}>
                {/* Content Side */}
                <div className="w-full md:w-1/2">
                  <div className={cn(
                    "p-10 border-2 border-black bg-white shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all",
                    idx % 2 === 0 ? "md:text-right" : "md:text-left"
                  )}>
                    <div className="text-primary font-black text-sm tracking-[0.3em] mb-4">{m.year}</div>
                    <h3 className="text-2xl font-headline font-bold text-black uppercase mb-4">{m.title}</h3>
                    <p className="text-black/70 text-sm font-bold uppercase tracking-tight leading-relaxed">{m.desc}</p>
                  </div>
                </div>
                
                {/* Icon Circle */}
                <div className="relative z-10 shrink-0 w-16 h-16 bg-black text-white flex items-center justify-center border-4 border-white shadow-[0_0_0_2px_black] group hover:bg-primary transition-colors duration-500">
                  <m.icon className="w-6 h-6" />
                </div>
                
                {/* Empty Side for alignment */}
                <div className="hidden md:block w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
