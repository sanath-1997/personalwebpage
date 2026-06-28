import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/sections/Hero';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background bg-excel-grid">
      <Navigation />
      <Hero />
      <Toaster />
    </main>
  );
}
