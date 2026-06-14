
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
import { TaglineGenerator } from '@/components/ai/TaglineGenerator';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navigation />
      <Hero />
      <AboutMe />
      <Services />
      <TaglineGenerator /> {/* Integrated AI Hook Generator */}
      <Portfolio />
      <Skills />
      <Journey />
      <WhyWorkWithMe />
      <Testimonials />
      <Contact />
      <Toaster />
    </main>
  );
}
