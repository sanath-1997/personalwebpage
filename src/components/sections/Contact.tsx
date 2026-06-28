"use client"

import React from 'react';
import { 
  Mail, 
  Instagram, 
  MapPin, 
  ArrowUpRight,
  MessageCircle
} from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Let's <span className="text-black">Connect</span>.</h2>
          <p className="text-black text-lg">
            Ready to take your project to the next level? Reach out through any platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { icon: Mail, label: 'Email', value: 'sanathselvakumaran@gmail.com', href: 'mailto:sanathselvakumaran@gmail.com', color: 'bg-primary' },
            { icon: MessageCircle, label: 'WhatsApp', value: '+91 9995 564 019', href: 'https://wa.me/919995564019', color: 'bg-black' },
            { icon: Instagram, label: 'Instagram', value: '@pixelcreator_07', href: 'https://instagram.com/pixelcreator_07', color: 'bg-primary' },
            { icon: MapPin, label: 'Location', value: 'Kerala, India', color: 'bg-black' },
          ].map((item, idx) => (
            <a 
              key={idx}
              href={item.href} 
              target={item.href?.startsWith('http') ? "_blank" : undefined}
              className={cn(
                "flex flex-col items-center space-y-4 group p-8 rounded-md bg-white border border-border hover:border-primary transition-all text-center",
                !item.href && "pointer-events-none"
              )}
            >
              <div className={cn("w-12 h-12 rounded-md flex items-center justify-center text-white transition-transform group-hover:scale-110", item.color)}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-1">{item.label}</div>
                <div className="font-bold text-sm text-black break-all">{item.value}</div>
                {item.href && <ArrowUpRight className="w-3 h-3 mx-auto mt-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />}
              </div>
            </a>
          ))}
        </div>
      </div>
      
      <footer className="mt-24 pt-12 border-t border-border text-center pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-black/60 text-xs font-medium uppercase tracking-widest">&copy; {new Date().getFullYear()} Sanath K S. Crafted in Kerala.</p>
        </div>
      </footer>
    </section>
  );
}

import { cn } from '@/lib/utils';