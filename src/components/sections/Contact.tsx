"use client"

import React from 'react';
import { 
  Mail, 
  Instagram, 
  MapPin, 
  ArrowUpRight,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden border-t-4 border-black">
      {/* Background Layers - More Pronounced Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
          <div className="text-primary font-black text-xs uppercase tracking-[0.4em]">05 // CONNECT</div>
          <h2 className="text-6xl md:text-[10rem] font-headline font-bold text-black tracking-tighter uppercase leading-[0.8] mb-12">
            INITIATE <span className="text-primary italic">CONTACT</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
                "group relative bg-white border-2 border-black p-12 transition-all duration-500 hover:bg-black hover:text-white hover:-translate-y-4",
                !item.href && "pointer-events-none"
              )}
            >
              <div className="w-16 h-16 bg-primary text-white flex items-center justify-center mb-10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                <item.icon className="w-7 h-7" />
              </div>
              <div className="space-y-3">
                <div className="text-[10px] uppercase font-black tracking-[0.4em] text-primary group-hover:text-primary-foreground">{item.label}</div>
                <div className="font-bold text-sm break-all leading-tight uppercase tracking-widest">{item.value}</div>
                {item.href && <ArrowUpRight className="w-6 h-6 text-primary mt-6 transition-all transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0" />}
              </div>
            </a>
          ))}
        </div>
      </div>
      
      <footer className="mt-40 pt-16 border-t-2 border-black/5 text-center pb-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-[10px] font-black text-black uppercase tracking-[0.4em] flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            &copy; 2025 SANATH_KS // CREATIVE_ENGINE
          </div>
          <div className="flex gap-12">
            <span className="text-[10px] font-black text-black/30 uppercase tracking-[0.3em]">BUILD_V2.5.0</span>
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">PREMIUM_CORE</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
