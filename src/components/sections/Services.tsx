"use client"

import React from 'react';
import { 
  Globe, 
  Palette, 
  Youtube, 
  Share2, 
  Video, 
  Image as ImageIcon,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  { id: '01', title: 'Web Architecture', desc: 'Technical, responsive layouts optimized for performance.', icon: Globe, color: 'from-blue-500 to-cyan-400' },
  { id: '02', title: 'Visual Systems', desc: 'Precision-crafted posters and branding assets.', icon: Palette, color: 'from-purple-500 to-pink-400' },
  { id: '03', title: 'CTR Optimization', desc: 'High-conversion thumbnails engineered for engagement.', icon: Youtube, color: 'from-red-500 to-orange-400' },
  { id: '04', title: 'Social Strategy', desc: 'Consistent visual language across digital platforms.', icon: Share2, color: 'from-indigo-500 to-blue-400' },
  { id: '05', title: 'Motion Graphics', desc: 'Clean, industrial-grade video editing for modern media.', icon: Video, color: 'from-fuchsia-500 to-purple-400' },
  { id: '06', title: 'Brand Identity', desc: 'Technical identity systems for scalable growth.', icon: ImageIcon, color: 'from-cyan-500 to-teal-400' }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 space-y-4 text-center lg:text-left animate-fade-up">
          <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">02 // CAPABILITIES</div>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-foreground tracking-tighter">
            PREMIUM <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent underline decoration-primary underline-offset-8">SOLUTIONS</span>.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="glass-card p-10 rounded-[2rem] group hover:scale-[1.02] relative overflow-hidden"
            >
              <div className={cn(
                "absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500",
                s.color
              )} />
              
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:rotate-12",
                s.color
              )}>
                <s.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-headline font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">{s.title}</h3>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-6">
                {s.desc}
              </p>
              
              <div className="flex items-center text-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                DISCUSS PROJECT <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}