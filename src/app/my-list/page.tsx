"use client";

import { Bookmark, LayoutGrid, List as ListIcon, Play } from 'lucide-react';
import { ANIME_DATA } from '@/lib/mock-data';
import { AnimeCard } from '@/components/anime/AnimeCard';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function MyListPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const myList = ANIME_DATA.slice(0, 4);

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto space-y-12 min-h-screen">
      <header className="flex items-center justify-between border-b border-white/10 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <Bookmark className="w-6 h-6 fill-current" />
            <h1 className="text-3xl font-bold font-headline text-white">My Watchlist</h1>
          </div>
          <p className="text-muted-foreground">{myList.length} items saved to your list.</p>
        </div>
        <div className="flex items-center bg-secondary/50 rounded-xl p-1 border">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setViewMode('grid')}
            className={cn("rounded-lg", viewMode === 'grid' && "bg-primary text-white hover:bg-primary")}
          >
            <LayoutGrid className="w-5 h-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setViewMode('list')}
            className={cn("rounded-lg", viewMode === 'list' && "bg-primary text-white hover:bg-primary")}
          >
            <ListIcon className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {myList.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {myList.map((anime) => (
            <div key={anime.id} className="flex flex-col md:flex-row gap-6 bg-card border border-white/5 p-4 rounded-2xl hover:border-primary/30 transition-all group">
              <div className="w-full md:w-48 aspect-video relative rounded-xl overflow-hidden flex-shrink-0">
                <Image src={anime.coverImage} alt={anime.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                   <Play className="w-10 h-10 text-white fill-current" />
                </div>
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold font-headline text-white group-hover:text-primary transition-colors">{anime.title}</h3>
                  <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">Remove</Button>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {anime.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {anime.genres.map(g => (
                    <span key={g} className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{g}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}