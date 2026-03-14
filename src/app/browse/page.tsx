"use client";

import { useState } from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { ANIME_DATA, GENRES } from '@/lib/mock-data';
import { AnimeCard } from '@/components/anime/AnimeCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from '@/components/ui/badge';

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const filteredAnime = ANIME_DATA.filter(anime => {
    const matchesSearch = anime.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = !selectedGenre || anime.genres.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto space-y-12 min-h-screen">
      <header className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h1 className="text-4xl font-bold font-headline text-white">Browse Library</h1>
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search anime, movies, series..." 
              className="pl-10 h-12 bg-secondary/50 border-white/10 focus:border-primary/50 text-white rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-white/10 bg-secondary/30 rounded-xl h-11 gap-2">
                <SlidersHorizontal className="w-4 h-4" /> 
                {selectedGenre || 'All Genres'} 
                <ChevronDown className="w-4 h-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="max-h-80 overflow-y-auto glass-panel">
              <DropdownMenuItem onClick={() => setSelectedGenre(null)}>All Genres</DropdownMenuItem>
              {GENRES.map(genre => (
                <DropdownMenuItem key={genre} onClick={() => setSelectedGenre(genre)}>
                  {genre}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" className="border-white/10 bg-secondary/30 rounded-xl h-11">Latest First</Button>
          <Button variant="outline" className="border-white/10 bg-secondary/30 rounded-xl h-11">A-Z</Button>
          <Button variant="outline" className="border-white/10 bg-secondary/30 rounded-xl h-11">Popularity</Button>

          {selectedGenre && (
            <Badge 
              className="bg-primary/20 text-primary border-primary/30 h-11 px-4 rounded-xl cursor-pointer hover:bg-primary/30"
              onClick={() => setSelectedGenre(null)}
            >
              Genre: {selectedGenre} ✕
            </Badge>
          )}
        </div>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
        {filteredAnime.length > 0 ? (
          filteredAnime.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white">No results found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search keywords.</p>
            <Button onClick={() => {setSearchQuery(""); setSelectedGenre(null)}} variant="link" className="text-primary">
              Reset all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}