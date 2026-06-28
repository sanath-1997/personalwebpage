"use client"

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Journey', href: '#journey' },
  { name: 'Contact', href: '#contact' },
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
      "fixed top-4 left-0 right-0 z-50 transition-all duration-300 px-6",
    )}>
      <div className={cn(
        "max-w-7xl mx-auto flex items-center justify-between px-8 py-4 rounded-full transition-all duration-300",
        isScrolled ? "bg-white/80 backdrop-blur-lg shadow-xl border border-white/20" : "bg-transparent"
      )}>
        <a href="#home" className="text-2xl font-headline font-bold text-primary tracking-tighter flex items-center gap-2">
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span>SANATH<span className="text-foreground">_</span>KS</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-foreground/70 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Button 
            asChild
            className="rounded-full bg-gradient-to-r from-primary to-accent text-white font-bold text-xs uppercase tracking-widest hover:opacity-90 glow-primary transition-all px-8"
          >
            <a href="#contact">HIRE_ME</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-6 right-6 mt-4 glass-card rounded-[2rem] p-8 flex flex-col space-y-6 shadow-2xl animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <Button 
            asChild
            className="w-full rounded-full bg-gradient-to-r from-primary to-accent"
          >
            <a href="#contact">HIRE_ME</a>
          </Button>
        </div>
      )}
    </nav>
  );
}