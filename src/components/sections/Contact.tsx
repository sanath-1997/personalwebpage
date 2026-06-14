"use client"

import React from 'react';
import { 
  Mail, 
  Instagram, 
  MapPin, 
  Phone, 
  ArrowUpRight,
  MessageCircle
} from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Let's <span className="text-primary">Collaborate</span>.</h2>
          <p className="text-muted-foreground text-lg">
            Have a project in mind or just want to say hi? Feel free to reach out through any of these platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <a href="mailto:sanathselvakumaran@gmail.com" className="flex flex-col items-center space-y-4 group p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all text-center">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Email Me</div>
              <div className="font-medium text-sm break-all">sanathselvakumaran@gmail.com</div>
              <ArrowUpRight className="w-4 h-4 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>

          <a href="https://wa.me/919995564019" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center space-y-4 group p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <MessageCircle className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">WhatsApp</div>
              <div className="font-medium text-sm">+91 9995 564 019</div>
              <ArrowUpRight className="w-4 h-4 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>

          <a href="https://instagram.com/pixelcreator_07" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center space-y-4 group p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all text-center">
            <div className="w-14 h-14 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-500">
              <Instagram className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Instagram</div>
              <div className="font-medium text-sm">@pixelcreator_07</div>
              <ArrowUpRight className="w-4 h-4 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>

          <div className="flex flex-col items-center space-y-4 p-8 rounded-2xl bg-white/5 border border-white/5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Location</div>
              <div className="font-medium text-sm">Palakkad, Kerala, India</div>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="mt-24 pt-12 border-t border-white/5 text-center text-muted-foreground text-sm">
        <div className="max-w-7xl mx-auto px-6 pb-12">
          <p>&copy; {new Date().getFullYear()} Sanath K S. All rights reserved.</p>
          <p className="mt-2 text-primary/60 font-medium">Palakkad, Kerala, India - Creative Solutions</p>
        </div>
      </footer>
    </section>
  );
}
