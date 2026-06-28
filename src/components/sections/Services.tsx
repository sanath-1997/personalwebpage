"use client"

import React from 'react';
import { 
  Globe, 
  Palette, 
  Youtube, 
  Share2, 
  Video, 
  Image as ImageIcon
} from 'lucide-react';

const services = [
  {
    title: 'Personal Webpage',
    desc: 'Modern, responsive webpage tailored to your unique identity.',
    icon: Globe,
  },
  {
    title: 'Canva Posters',
    desc: 'Professional posters for events, businesses, and more.',
    icon: Palette,
  },
  {
    title: 'YouTube Thumbnails',
    desc: 'High-CTR thumbnails that grab attention and boost views.',
    icon: Youtube,
  },
  {
    title: 'Social Media Designs',
    desc: 'Consistent and engaging graphics for your social platforms.',
    icon: Share2,
  },
  {
    title: 'Video Editing',
    desc: 'Clean edits for Reels, Shorts, and professional presentations.',
    icon: Video,
  },
  {
    title: 'Brand Identity',
    desc: 'Crafting unique visual identities that make your brand memorable.',
    icon: ImageIcon,
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Premium <span className="text-black">Services</span>.</h2>
          <p className="text-black text-lg">
            I offer a wide range of creative solutions designed to elevate your brand.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="p-8 rounded-md bg-white border border-border hover:border-primary group transition-all duration-300 shadow-sm"
            >
              <div className="w-12 h-12 rounded-md bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <s.icon className="w-6 h-6 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3 text-black group-hover:text-primary transition-colors">{s.title}</h3>
              <p className="text-black/70 text-sm leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}