
"use client"

import React from 'react';
import { 
  Mail, 
  Instagram, 
  MapPin, 
  ArrowUpRight,
  MessageCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white border-t-2 border-black relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-excel-grid opacity-30 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4 animate-fade-up">
          <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">05 // FINAL_ACCESS</div>
          <h2 className="text-5xl md:text-8xl font-headline font-bold text-black tracking-tighter uppercase leading-[0.85]">
            INITIATE <span className="text-primary">CONTACT</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black">
          {[
            { icon: Mail, label: 'EMAIL', value: 'sanathselvakumaran@gmail.com', href: 'mailto:sanathselvakumaran@gmail.com' },
            { icon: MessageCircle, label: 'COMM_LINE', value: '+91 9995 564 019', href: 'https://wa.me/919995564019' },
            { icon: Instagram, label: 'SOCIAL_ID', value: '@pixelcreator_07', href: 'https://instagram.com/pixelcreator_07' },
            { icon: MapPin, label: 'HQ_LOC', value: 'KERALA, INDIA' },
          ].map((item, idx) => (
            <a 
              key={idx}
              href={item.href} 
              target={item.href?.startsWith('http') ? "_blank" : undefined}
              className={cn(
                "p-10 border-r border-b border-black group transition-all duration-500 hover:bg-black",
                !item.href && "pointer-events-none"
              )}
            >
              <div className="w-10 h-10 border border-black flex items-center justify-center text-black group-hover:bg-primary group-hover:border-primary group-hover:text-white mb-8 transition-all duration-300 transform group-hover:scale-110">
                <item.icon className="w-4 h-4" />
              </div>
              <div className="space-y-2">
                <div className="text-[9px] uppercase font-bold tracking-[0.3em] text-black/40 group-hover:text-white/40">{item.label}</div>
                <div className="font-bold text-xs text-black group-hover:text-white uppercase tracking-wider break-all leading-tight transition-colors duration-300">{item.value}</div>
                {item.href && <ArrowUpRight className="w-4 h-4 text-primary mt-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0" />}
              </div>
            </a>
          ))}
        </div>
      </div>
      
      <footer className="mt-32 pt-12 border-t border-black text-center pb-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] font-bold text-black uppercase tracking-[0.4em] hover:text-primary transition-colors duration-300 cursor-default">&copy; 2025 SANATH_KS // ALL_SYSTEMS_GO</div>
          <div className="flex gap-8">
            <span className="text-[8px] font-bold text-black/30 uppercase tracking-widest">BUILD_V1.0.4</span>
            <span className="text-[8px] font-bold text-black/30 uppercase tracking-widest">PRO_PORTFOLIO_ENGINE</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
