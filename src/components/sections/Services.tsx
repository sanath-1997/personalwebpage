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
  { id: '01', title: 'Web Architecture', desc: 'Technical, responsive layouts optimized for performance.', icon: Globe },
  { id: '02', title: 'Visual Systems', desc: 'Precision-crafted posters and branding assets.', icon: Palette },
  { id: '03', title: 'CTR Optimization', desc: 'High-conversion thumbnails engineered for engagement.', icon: Youtube },
  { id: '04', title: 'Social Strategy', desc: 'Consistent visual language across digital platforms.', icon: Share2 },
  { id: '05', title: 'Motion Graphics', desc: 'Clean, industrial-grade video editing for modern media.', icon: Video },
  { id: '06', title: 'Brand Identity', desc: 'Technical identity systems for scalable growth.', icon: ImageIcon }
];

export function Services() {
  return (
    <section id="services" className="py-32 relative bg-background overflow-hidden">
      {/* Background Dots - More Visible */}
      <div className="absolute inset-0 bg-dots-red opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 space-y-4">
          <div className="text-primary font-black text-xs uppercase tracking-[0.4em]">02 // CAPABILITIES</div>
          <h2 className="text-5xl md:text-8xl font-headline font-bold text-black tracking-tighter uppercase leading-[0.85]">
            PREMIUM <span className="text-primary italic underline decoration-8 underline-offset-8">SOLUTIONS</span>.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="group relative bg-white border-2 border-black p-12 transition-all duration-500 hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(239,68,68,1)]"
            >
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mb-8 transition-all duration-500 group-hover:bg-primary group-hover:rotate-6">
                <s.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-3xl font-headline font-bold mb-4 text-black uppercase">{s.title}</h3>
              <p className="text-black/60 text-sm font-bold uppercase tracking-wider leading-relaxed mb-8">
                {s.desc}
              </p>
              
              <div className="flex items-center text-primary text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-300 opacity-60 group-hover:opacity-100 group-hover:translate-x-2">
                DISCUSS PROJECT <ChevronRight className="w-4 h-4 ml-1" />
              </div>

              {/* Decorative ID */}
              <div className="absolute top-4 right-8 text-primary/10 font-black text-4xl select-none group-hover:text-primary/20 transition-colors">
                {s.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
