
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
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 space-y-4 animate-fade-up">
          <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">02 // CORE_CAPABILITIES</div>
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-black tracking-tighter">
            TECHNICAL <span className="text-primary underline decoration-2 underline-offset-8">SERVICES</span>.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="p-10 border-r border-b border-black group hover:bg-black transition-all duration-300 relative hover:-translate-y-1 hover:shadow-2xl"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="absolute top-4 right-4 text-[10px] font-bold text-black/20 group-hover:text-white/20 uppercase tracking-widest">
                ID_{s.id}
              </div>
              <div className="w-12 h-12 border border-black flex items-center justify-center mb-8 group-hover:border-primary group-hover:bg-primary transition-colors duration-300">
                <s.icon className="w-5 h-5 text-black group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-4 text-black group-hover:text-white transition-colors duration-300">{s.title}</h3>
              <p className="text-black/60 group-hover:text-white/60 text-[11px] uppercase font-bold leading-relaxed tracking-wider mb-6 transition-colors duration-300">
                {s.desc}
              </p>
              <div className="flex items-center text-primary text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                INITIATE_TASK <ChevronRight className="w-3 h-3 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
