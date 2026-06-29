"use client"

import React from 'react';

const stats = [
  { label: 'Deployed Projects', value: '50+' },
  { label: 'Success Rate', value: '100%' },
  { label: 'Happy Clients', value: '12+' },
];

export function Stats() {
  return (
    <section className="py-20 bg-white border-t-4 border-black relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-10 border-2 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex flex-col items-center text-center group hover:bg-primary duration-500"
            >
              <div className="text-5xl md:text-7xl font-headline font-bold text-primary group-hover:text-white transition-colors leading-none">
                {stat.value}
              </div>
              <div className="text-[10px] font-black uppercase tracking-[0.4em] mt-6 text-black group-hover:text-white transition-colors">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
