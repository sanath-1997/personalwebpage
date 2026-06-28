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
    <section id="contact" className="py-24 bg-white relative overflow-hidden border-t border-primary/10">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4 animate-fade-up">
          <div className="text-primary font-bold text-xs uppercase tracking-[0.3em]">05 // CONNECT</div>
          <h2 className="text-5xl md:text-8xl font-headline font-bold text-foreground tracking-tighter uppercase leading-[0.85]">
            INITIATE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">CONTACT</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Mail, label: 'EMAIL', value: 'sanathselvakumaran@gmail.com', href: 'mailto:sanathselvakumaran@gmail.com', color: 'from-blue-500 to-indigo-500' },
            { icon: MessageCircle, label: 'COMM_LINE', value: '+91 9995 564 019', href: 'https://wa.me/919995564019', color: 'from-green-500 to-emerald-500' },
            { icon: Instagram, label: 'SOCIAL_ID', value: '@pixelcreator_07', href: 'https://instagram.com/pixelcreator_07', color: 'from-purple-500 to-pink-500' },
            { icon: MapPin, label: 'HQ_LOC', value: 'KERALA, INDIA', color: 'from-primary to-accent' },
          ].map((item, idx) => (
            <a 
              key={idx}
              href={item.href} 
              target={item.href?.startsWith('http') ? "_blank" : undefined}
              className={cn(
                "glass-card p-10 rounded-[2rem] group hover:scale-[1.05] relative overflow-hidden",
                !item.href && "pointer-events-none"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-8 bg-gradient-to-br transition-all duration-300 transform group-hover:rotate-12 group-hover:scale-110 shadow-lg",
                item.color
              )}>
                <item.icon className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <div className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground">{item.label}</div>
                <div className="font-bold text-sm text-foreground break-all leading-tight transition-colors duration-300 group-hover:text-primary">{item.value}</div>
                {item.href && <ArrowUpRight className="w-5 h-5 text-primary mt-4 transition-all transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0" />}
              </div>
            </a>
          ))}
        </div>
      </div>
      
      <footer className="mt-32 pt-12 border-t border-primary/10 text-center pb-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs font-bold text-foreground/60 uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            &copy; 2025 SANATH_KS // CREATIVE_ENGINE
          </div>
          <div className="flex gap-8">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">BUILD_V2.0.1</span>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">PREMIUM_CORE</span>
          </div>
        </div>
      </footer>
    </section>
  );
}