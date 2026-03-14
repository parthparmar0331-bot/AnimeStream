"use client";

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimeCard } from '../anime/AnimeCard';
import { Anime } from '@/lib/mock-data';
import { useRef } from 'react';

interface AnimeCarouselProps {
  title: string;
  items: Anime[];
}

export function AnimeCarousel({ title, items }: AnimeCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 800;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="space-y-4 py-8">
      <div className="flex items-center justify-between px-6 md:px-12">
        <h2 className="text-2xl font-bold font-headline text-white">{title}</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-secondary hover:bg-primary transition-colors border"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-secondary hover:bg-primary transition-colors border"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-6 md:px-12 pb-4 snap-x"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((anime) => (
          <div key={anime.id} className="min-w-[180px] md:min-w-[240px] snap-start">
            <AnimeCard anime={anime} />
          </div>
        ))}
      </div>
    </section>
  );
}