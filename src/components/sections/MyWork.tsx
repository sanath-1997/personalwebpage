
"use client"

import React from 'react';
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

export function MyWork() {
  const coffeeImg = PlaceHolderImages.find(img => img.id === 'work-coffee');
  const dataImg = PlaceHolderImages.find(img => img.id === 'work-data');
  const crmImg = PlaceHolderImages.find(img => img.id === 'crm-loan');
  const expenseImg = PlaceHolderImages.find(img => img.id === 'expense-manager');
  const posters = PlaceHolderImages.filter(img => img.id.startsWith('poster-'));

  return (
    <section id="work" className="py-32 bg-white relative z-10 border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-7xl font-headline font-bold text-black tracking-tighter uppercase mb-20 text-center">
          My <span className="text-primary italic">Work</span>.
        </h2>

        <div className="space-y-32">
          {/* Coffee Shop Website */}
          <div className="group space-y-8">
            <h3 className="text-3xl font-headline font-bold text-black border-l-8 border-primary pl-6">
              Coffee Shop Website
            </h3>
            <a 
              href="https://blue-tybi-98.tiiny.site/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative aspect-video bg-black border-[12px] border-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-transform duration-500 hover:scale-[1.01]"
            >
              <Image 
                src={coffeeImg?.imageUrl || ''} 
                alt="Coffee Shop Website"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white text-black px-8 py-4 font-black text-xs uppercase tracking-widest flex items-center gap-3">
                  Visit_Site <ExternalLink size={16} />
                </div>
              </div>
            </a>
          </div>

          {/* High Quality Posters Carousel */}
          <div className="space-y-8">
            <h3 className="text-3xl font-headline font-bold text-black border-l-8 border-primary pl-6">
              High Quality Posters
            </h3>
            <div className="relative px-12">
              <Carousel className="w-full">
                <CarouselContent>
                  {posters.map((poster, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="relative aspect-[3/4] bg-white border-2 border-black p-2 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all">
                        <Image 
                          src={poster.imageUrl} 
                          alt={`Poster ${index + 1}`}
                          fill
                          className="object-cover p-2"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0 bg-black text-white hover:bg-primary border-none" />
                <CarouselNext className="right-0 bg-black text-white hover:bg-primary border-none" />
              </Carousel>
            </div>
          </div>

          {/* Data Extraction */}
          <div className="group space-y-8">
            <h3 className="text-3xl font-headline font-bold text-black border-l-8 border-primary pl-6">
              Data Extraction
            </h3>
            <div className="relative aspect-video bg-black border-[12px] border-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <Image 
                src={dataImg?.imageUrl || ''} 
                alt="Data Extraction Project"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* CRM For Loan Company */}
          <div className="group space-y-8">
            <h3 className="text-3xl font-headline font-bold text-black border-l-8 border-primary pl-6">
              CRM For Loan Company
            </h3>
            <a 
              href="https://sanath-1997.github.io/Microloan_CRM/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative aspect-video bg-black border-[12px] border-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-transform duration-500 hover:scale-[1.01]"
            >
              <Image 
                src={crmImg?.imageUrl || ''} 
                alt="CRM For Loan Company"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white text-black px-8 py-4 font-black text-xs uppercase tracking-widest flex items-center gap-3">
                  Visit_Site <ExternalLink size={16} />
                </div>
              </div>
            </a>
          </div>

          {/* Hacker Themed Expense Manager */}
          <div className="group space-y-8 pb-20">
            <h3 className="text-3xl font-headline font-bold text-black border-l-8 border-primary pl-6">
              Custom Software, Hacker Themed Expense Manager
            </h3>
            <a 
              href="https://expense-tracker-1083822013103.asia-southeast1.run.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block relative aspect-video bg-black border-[12px] border-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-transform duration-500 hover:scale-[1.01]"
            >
              <Image 
                src={expenseImg?.imageUrl || ''} 
                alt="Custom Software, Hacker Themed Expense Manager"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-white text-black px-8 py-4 font-black text-xs uppercase tracking-widest flex items-center gap-3">
                  Visit_Site <ExternalLink size={16} />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
