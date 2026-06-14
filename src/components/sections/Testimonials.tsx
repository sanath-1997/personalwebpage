
"use client"

import React from 'react';
import { MessageSquareQuote } from 'lucide-react';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-card/10">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-center mb-16">What My <span className="text-primary">Clients</span> Say.</h2>
        
        <div className="glass-card max-w-2xl mx-auto p-12 rounded-3xl text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <MessageSquareQuote size={120} />
          </div>
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
             <MessageSquareQuote size={32} />
          </div>
          <div className="space-y-4">
            <p className="text-xl md:text-2xl text-foreground/90 italic leading-relaxed">
              "Client feedback coming soon. I'm currently working with some amazing creators and can't wait to share their experiences!"
            </p>
            <div className="pt-4">
              <div className="font-headline font-bold text-lg">Future Happy Client</div>
              <div className="text-muted-foreground text-sm uppercase tracking-widest">Small Business Owner</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
