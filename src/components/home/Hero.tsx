"use client";

import { Play, Plus, Info, Volume2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://picsum.photos/seed/anime1/1920/1080"
          alt="Featured Anime"
          fill
          className="object-cover"
          priority
          data-ai-hint="anime landscape"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full animate-fade-in">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">#1 Trending</span>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold">4.9 Rating</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-headline leading-tight drop-shadow-lg text-white">
            Neon Odyssey: <br />
            <span className="text-primary italic">The Last Guardian</span>
          </h1>
          
          <p className="text-lg text-white/80 leading-relaxed drop-shadow-md">
            Dive into the neon-drenched streets of Tokyo 2099. Kaito must master the ancient spirit arts before the mechanical swarm consumes the city's last light.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg shadow-xl shadow-primary/30">
              <Play className="w-5 h-5 fill-current mr-2" /> Start Watching
            </Button>
            <Button size="lg" variant="outline" className="bg-background/20 backdrop-blur-md border-white/20 text-white font-bold h-14 px-8 text-lg hover:bg-white/10">
              <Info className="w-5 h-5 mr-2" /> More Info
            </Button>
            <Button size="lg" variant="ghost" className="rounded-full w-14 h-14 p-0 bg-background/20 backdrop-blur-md border border-white/10">
              <Volume2 className="w-6 h-6 text-white" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}