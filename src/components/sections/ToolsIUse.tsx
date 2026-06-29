
"use client"

import React from 'react';
import { 
  Palette, 
  BrainCircuit, 
  Zap, 
  Video, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const tools = [
  { 
    name: 'Canva Pro', 
    icon: Palette, 
    color: 'text-[#00C4CC]',
    hoverBg: 'hover:bg-[#00C4CC]'
  },
  { 
    name: 'Google AI Studio', 
    icon: BrainCircuit, 
    color: 'text-blue-500',
    hoverBg: 'hover:bg-blue-500'
  },
  { 
    name: 'Adobe Express', 
    icon: Zap, 
    color: 'text-red-500',
    hoverBg: 'hover:bg-red-500'
  },
  { 
    name: 'Filmora', 
    icon: Video, 
    color: 'text-green-500',
    hoverBg: 'hover:bg-green-500'
  },
  { 
    name: 'ChatGPT Plus', 
    icon: MessageSquare, 
    color: 'text-[#74AA9C]',
    hoverBg: 'hover:bg-[#74AA9C]'
  }
];

export function ToolsIUse() {
  return (
    <section id="tools" className="py-32 relative z-10 border-t-4 border-black bg-white/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20 space-y-4">
          <div className="flex items-center gap-2 text-primary font-black text-xs tracking-[0.4em] uppercase">
            <Sparkles size={14} className="animate-pulse" /> Tech Stack
          </div>
          <h2 className="text-5xl md:text-7xl font-headline font-bold text-black tracking-tighter">
            Tools I <span className="text-primary italic">Use</span>.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {tools.map((tool, idx) => (
            <div 
              key={idx} 
              className={cn(
                "group p-8 border-2 border-black bg-white transition-all duration-500 flex flex-col items-center text-center space-y-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 hover:text-white",
                tool.hoverBg
              )}
            >
              <div className="w-16 h-16 flex items-center justify-center border border-black/10 rounded-none group-hover:border-white/20 transition-colors">
                <tool.icon className={cn("w-10 h-10 transition-colors", tool.color, "group-hover:text-white")} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em]">
                {tool.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
