
"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail, 
  Instagram, 
  MapPin, 
  Phone, 
  Send,
  ArrowUpRight
} from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">Let's <span className="text-primary">Collaborate</span>.</h2>
              <p className="text-muted-foreground text-lg">
                Have a project in mind or just want to say hi? Feel free to reach out through any of these platforms.
              </p>
            </div>

            <div className="space-y-6">
              <a href="mailto:hello@sanath.com" className="flex items-center space-x-4 group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email Me</div>
                  <div className="font-medium text-lg">hello@sanath.com <ArrowUpRight className="inline w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                </div>
              </a>

              <a href="https://wa.me/910000000000" className="flex items-center space-x-4 group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">WhatsApp</div>
                  <div className="font-medium text-lg">+91 0000 000 000 <ArrowUpRight className="inline w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                </div>
              </a>

              <a href="https://instagram.com/sanath_ks" className="flex items-center space-x-4 group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Instagram</div>
                  <div className="font-medium text-lg">@sanath_ks <ArrowUpRight className="inline w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="font-medium text-lg">Kerala, India</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 rounded-3xl border-border">
            <h3 className="text-2xl font-headline font-bold mb-8">Send a Quick Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                  <Input placeholder="John Doe" className="bg-background/50 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                  <Input placeholder="john@example.com" className="bg-background/50 border-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Subject</label>
                <Input placeholder="Project Inquiry" className="bg-background/50 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Message</label>
                <Textarea placeholder="How can I help you?" className="min-h-[150px] bg-background/50 border-white/10" />
              </div>
              <Button className="w-full h-12 rounded-full glow-primary hover-spring">
                Send Message <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
      
      <footer className="mt-24 pt-12 border-t border-white/5 text-center text-muted-foreground text-sm">
        <div className="max-w-7xl mx-auto px-6 pb-12">
          <p>&copy; {new Date().getFullYear()} Sanath K S. All rights reserved.</p>
          <p className="mt-2 text-primary/60 font-medium">Kerala, India - Global Creative Solutions</p>
        </div>
      </footer>
    </section>
  );
}
