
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

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-white relative z-10 border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <div className="text-primary font-black text-xs uppercase tracking-[0.4em]">Get_In_Touch</div>
          <h2 className="text-5xl md:text-[8rem] font-headline font-bold text-black tracking-tighter uppercase leading-[0.8] mb-12">
            Contact <span className="text-primary italic">Me</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Mail, label: 'EMAIL', value: 'sanathselvakumaran@gmail.com', href: 'mailto:sanathselvakumaran@gmail.com' },
            { icon: MessageCircle, label: 'CALL OR WHATSAPP', value: '+91 9995 564 019', href: 'https://wa.me/919995564019' },
            { icon: Instagram, label: 'INSTAGRAM', value: '@pixelcreator_07', href: 'https://instagram.com/pixelcreator_07' },
            { icon: MapPin, label: 'LOCATION', value: 'PALAKKAD, KERALA, INDIA' },
          ].map((item, idx) => (
            <a 
              key={idx}
              href={item.href} 
              target={item.href?.startsWith('http') ? "_blank" : undefined}
              className="group bg-white border-2 border-black p-10 hover:bg-primary hover:text-white transition-all duration-500 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
            >
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-8 group-hover:bg-white group-hover:text-primary transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="text-[10px] font-black tracking-[0.3em] uppercase opacity-60 group-hover:opacity-100">{item.label}</div>
                <div className="font-bold text-sm tracking-tight uppercase leading-tight">{item.value}</div>
              </div>
            </a>
          ))}
        </div>

        <footer className="mt-40 pt-16 border-t-2 border-black/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em]">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            &copy; 2025 Sanath_Ks // Creative_Engine
          </div>
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
            <span>Premium_Core</span>
            <span>Build_V2.6.0</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
