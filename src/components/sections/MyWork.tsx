
"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { ExternalLink } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';

export function MyWork() {
  const dataImg = PlaceHolderImages.find(img => img.id === 'work-data');
  const crmImg = PlaceHolderImages.find(img => img.id === 'crm-loan');
  const expenseImg = PlaceHolderImages.find(img => img.id === 'expense-manager');
  const posters = PlaceHolderImages.filter(img => img.id.startsWith('poster-'));

  const [autoplayPlugin] = useState(() => 
    Autoplay({ delay: 500, stopOnInteraction: false })
  );

  return (
    <section id="work" className="py-32 bg-white/50 relative z-10 border-t-4 border-black flex flex-col items-center">
      <div className="max-w-7xl w-full px-6">
        <h2 className="text-5xl md:text-7xl font-headline font-bold text-black tracking-tighter uppercase mb-24 text-center">
          My <span className="text-primary italic">Work</span>.
        </h2>

        <div className="flex flex-col gap-24 items-center">
          {/* Featured Project: Coffee Shop Website - High Quality Image */}
          <div className="w-full max-w-5xl group space-y-6">
            <h3 className="text-3xl font-headline font-bold text-black border-l-8 border-primary pl-6 uppercase">
              Coffee Shop Website
            </h3>
            <a 
              href="https://blue-tybi-98.tiiny.site/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative aspect-video bg-black border-[12px] border-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-all duration-500 hover:scale-[1.01]"
            >
              <Image 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1920&auto=format&fit=crop" 
                alt="High Quality Coffee Shop Website"
                fill
                className="object-cover"
                data-ai-hint="coffee shop"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white text-black px-8 py-4 font-black text-xs uppercase tracking-widest flex items-center gap-3">
                  Visit_Site <ExternalLink size={16} />
                </div>
              </div>
            </a>
          </div>

          {/* Strict 2x2 Grid for Remaining Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 w-full max-w-6xl">
            
            {/* Project 2: High Quality Posters (Auto-swipe 0.5s) */}
            <div className="space-y-6 flex flex-col h-full">
              <h3 className="text-2xl font-headline font-bold text-black border-l-8 border-primary pl-6 uppercase">
                High Quality Posters
              </h3>
              <div className="relative flex-1 bg-white border-2 border-black p-4 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] aspect-square md:aspect-square">
                <Carousel 
                  className="w-full h-full"
                  plugins={[autoplayPlugin]}
                  opts={{
                    loop: true,
                  }}
                >
                  <CarouselContent className="h-full">
                    {posters.map((poster, index) => (
                      <CarouselItem key={index} className="h-full flex items-center justify-center">
                        <div className="relative w-full h-full flex items-center justify-center bg-white">
                          <img 
                            src={poster.imageUrl} 
                            alt={`Poster ${index + 1}`}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden md:flex left-2 bg-black text-white hover:bg-primary border-none z-20" />
                  <CarouselNext className="hidden md:flex right-2 bg-black text-white hover:bg-primary border-none z-20" />
                </Carousel>
              </div>
            </div>

            {/* Project 3: Data Extraction */}
            <div className="space-y-6 flex flex-col h-full">
              <h3 className="text-2xl font-headline font-bold text-black border-l-8 border-primary pl-6 uppercase">
                Data Extraction
              </h3>
              <div className="relative flex-1 aspect-video bg-black border-[8px] border-white shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <Image 
                  src={dataImg?.imageUrl || ''} 
                  alt="Data Extraction Project"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Project 4: CRM For Loan Company */}
            <div className="group space-y-6 flex flex-col h-full">
              <h3 className="text-2xl font-headline font-bold text-black border-l-8 border-primary pl-6 uppercase">
                CRM For Loan Company
              </h3>
              <a 
                href="https://sanath-1997.github.io/Microloan_CRM/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block relative flex-1 aspect-video bg-black border-[8px] border-white shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-all duration-500 hover:scale-[1.01]"
              >
                <Image 
                  src={crmImg?.imageUrl || ''} 
                  alt="CRM For Loan Company"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white text-black px-6 py-3 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                    Visit_Site <ExternalLink size={14} />
                  </div>
                </div>
              </a>
            </div>

            {/* Project 5: Hacker Themed Expense Manager */}
            <div className="group space-y-6 flex flex-col h-full">
              <h3 className="text-2xl font-headline font-bold text-black border-l-8 border-primary pl-6 uppercase">
                Custom Software, Hacker Themed Expense Manager
              </h3>
              <a 
                href="https://expense-tracker-1083822013103.asia-southeast1.run.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block relative flex-1 aspect-video bg-black border-[8px] border-white shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-all duration-500 hover:scale-[1.01]"
              >
                <Image 
                  src={expenseImg?.imageUrl || ''} 
                  alt="Custom Software, Hacker Themed Expense Manager"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white text-black px-6 py-3 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                    Visit_Site <ExternalLink size={14} />
                  </div>
                </div>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
