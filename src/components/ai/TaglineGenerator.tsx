
"use client"

import React, { useState } from 'react';
import { generateMarketingTaglines } from '@/ai/flows/generate-marketing-taglines';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Wand2, Loader2, Copy, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export function TaglineGenerator() {
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [taglines, setTaglines] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche.trim()) return;

    setLoading(true);
    try {
      const result = await generateMarketingTaglines({ niche });
      setTaglines(result.taglines);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate taglines. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
    toast({
      description: "Tagline copied to clipboard!"
    });
  };

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="glass-card p-10 rounded-3xl border-primary/20 bg-primary/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 text-primary/10">
            <Sparkles size={100} />
          </div>
          
          <div className="relative z-10 space-y-6">
            <div className="space-y-2">
              <h3 className="text-3xl font-headline font-bold flex items-center gap-2">
                <Wand2 className="text-primary" /> AI Content Hook Generator
              </h3>
              <p className="text-muted-foreground">
                Give me your business niche, and I'll generate 5 high-impact marketing taglines for your next post.
              </p>
            </div>

            <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
              <Input 
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g. Fitness Coaching, Local Cafe, Tech Startup..."
                className="rounded-full bg-background/50 border-white/10 h-12 px-6 focus-visible:ring-primary"
              />
              <Button 
                type="submit" 
                disabled={loading || !niche.trim()}
                className="rounded-full h-12 px-8 glow-primary"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Generate Hooks'}
              </Button>
            </form>

            {taglines.length > 0 && (
              <div className="space-y-3 pt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h4 className="text-sm font-bold uppercase tracking-widest text-primary/80">Generated Taglines:</h4>
                <div className="space-y-2">
                  {taglines.map((tagline, idx) => (
                    <div 
                      key={idx} 
                      className="group p-4 rounded-xl bg-background/40 border border-white/5 flex items-center justify-between hover:border-primary/30 transition-all"
                    >
                      <p className="text-foreground/90 font-medium italic">{tagline}</p>
                      <button 
                        onClick={() => copyToClipboard(tagline, idx)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        {copiedIndex === idx ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
