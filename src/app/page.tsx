import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/sections/Hero';
import { AboutMe } from '@/components/sections/AboutMe';
import { Services } from '@/components/sections/Services';
import { Portfolio } from '@/components/sections/Portfolio';
import { Skills } from '@/components/sections/Skills';
import { Journey } from '@/components/sections/Journey';
import { WhyWorkWithMe } from '@/components/sections/WhyWorkWithMe';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white bg-excel-grid">
      <Navigation />
      <Hero />
      <div className="relative border-y border-black/5 bg-dots">
        <AboutMe />
      </div>
      <Services />
      <Portfolio />
      <div className="border-y border-black bg-white">
        <Skills />
      </div>
      <Journey />
      <WhyWorkWithMe />
      <div className="bg-dots py-1">
        <Testimonials />
      </div>
      <Contact />
      <Toaster />
    </main>
  );
}