
"use client"

import React from 'react';
import { 
  Globe, 
  Palette, 
  Youtube, 
  Share2, 
  Video, 
  Layout,
  Image as ImageIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  {
    title: 'Website Design',
    desc: 'Modern, responsive websites tailored to your brand identity.',
    icon: Globe,
    color: 'text-blue-400'
  },
  {
    title: 'Canva Posters',
    desc: 'Professional posters for events, businesses, and more.',
    icon: Palette,
    color: 'text-purple-400'
  },
  {
    title: 'YouTube Thumbnails',
    desc: 'High-CTR thumbnails that grab attention and boost views.',
    icon: Youtube,
    color: 'text-red-400'
  },
  {
    title: 'Social Media Designs',
    desc: 'Consistent and engaging graphics for your social platforms.',
    icon: Share2,
    color: 'text-pink-400'
  },
  {
    title: 'Video Editing',
    desc: 'Clean edits for Reels, Shorts, and professional presentations.',
    icon: Video,
    color: 'text-emerald-400'
  },
  {
    title: 'Brand Identity',
    desc: 'Crafting unique visual identities that make your brand memorable.',
    icon: ImageIcon,
    color: 'text-yellow-400'
  },
  {
    title: 'Landing Pages',
    desc: 'High-converting single-page sites built for conversion.',
    icon: Layout,
    color: 'text-sky-400'
  }
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Premium <span className="text-primary">Services</span> for Creators.</h2>
          <p className="text-muted-foreground text-lg">
            I offer a wide range of creative solutions designed to elevate your brand and help you connect with your audience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="glass-card p-8 rounded-2xl group hover:bg-primary/5 transition-all duration-300"
            >
              <div className={cn("w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", s.color)}>
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
