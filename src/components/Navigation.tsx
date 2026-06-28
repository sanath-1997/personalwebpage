
"use client"

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'My Work', href: '#work' },
  { name: 'Tools I Use', href: '#tools' },
  { name: 'My Timeline', href: '#timeline' },
  { name: 'Why Work With Me?', href: '#why-me' },
  { name: 'Contact Me', href: '#contact' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-4 left-0 right-0 z-50 transition-all duration-300 px-6 flex justify-center",
    )}>
      <div className={cn(
        "w-full max-w-7xl flex items-center justify-between px-8 py-4 rounded-full transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-lg shadow-xl border border-black/5" : "bg-transparent"
      )}>
        <a href="#home" className="text-2xl font-headline font-bold text-primary tracking-tighter flex items-center gap-2">
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="text-black uppercase">Sanath<span className="text-primary">_</span>Ks</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] font-black uppercase tracking-widest text-black/70 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Button 
            asChild
            className="rounded-full bg-black text-white hover:bg-primary font-bold text-[10px] uppercase tracking-widest transition-all px-6 h-9"
          >
            <a href="mailto:sanathselvakumaran@gmail.com">Hire Me</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-black p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-6 right-6 mt-4 bg-white/95 backdrop-blur-md rounded-[2rem] p-8 flex flex-col space-y-6 shadow-2xl animate-in fade-in slide-in-from-top-4 border border-black/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-black hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <Button 
            asChild
            className="w-full rounded-full bg-primary text-white"
          >
            <a href="mailto:sanathselvakumaran@gmail.com">Contact Me</a>
          </Button>
        </div>
      )}
    </nav>
  );
}
