"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Play, Plus, Info, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Anime } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface AnimeCardProps {
  anime: Anime;
  className?: string;
}

export function AnimeCard({ anime, className }: AnimeCardProps) {
  return (
    <div className={cn("group relative rounded-xl overflow-hidden bg-card border transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/20", className)}>
      <div className="aspect-[2/3] relative overflow-hidden">
        <Image 
          src={anime.coverImage} 
          alt={anime.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint="anime cover"
        />
        <div className="absolute inset-0 anime-card-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {anime.isPremium && (
          <div className="absolute top-2 right-2 z-10">
            <Badge className="bg-yellow-500 hover:bg-yellow-500 text-black font-bold flex gap-1">
              <Crown className="w-3 h-3" />
              PREMIUM
            </Badge>
          </div>
        )}
        
        {anime.isFreeForLimitedTime && !anime.isPremium && (
          <div className="absolute top-2 right-2 z-10">
            <Badge className="bg-primary hover:bg-primary text-white font-bold">
              FREE TIER
            </Badge>
          </div>
        )}

        <div className="absolute top-2 left-2 z-10">
          <Badge variant="outline" className="bg-background/60 backdrop-blur-md border-white/20 text-white font-medium">
            {anime.type}
          </Badge>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-20">
          <h3 className="text-sm font-bold font-headline mb-2 text-white drop-shadow-md">{anime.title}</h3>
          <div className="flex gap-2 mb-3">
            <Link href={`/watch/${anime.id}`} className="flex-1">
              <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-8">
                <Play className="w-3 h-3 fill-current mr-1" /> Watch
              </Button>
            </Link>
            <Button size="sm" variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-white/20 h-8 px-2">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center justify-between text-[10px] text-white/80">
            <span>{anime.releaseYear}</span>
            <span>{anime.rating}</span>
            <span className="text-accent">{anime.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}