"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Settings, Maximize, Volume2, Subtitles, Layers, SkipForward, Info, PlayCircle, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ANIME_DATA } from '@/lib/mock-data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';

export default function WatchPage() {
  const { id } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const anime = useMemo(() => ANIME_DATA.find(a => a.id === id) || ANIME_DATA[0], [id]);

  const [quality, setQuality] = useState("1080p60");
  const [language, setLanguage] = useState(anime.audioLanguages[0] || "Japanese");
  const [subtitle, setSubtitle] = useState(anime.subtitleLanguages[0] || "English");
  const [selectedSeasonIdx, setSelectedSeasonIdx] = useState(0);

  const currentSeason = anime.seasons[selectedSeasonIdx] || anime.seasons[0];

  // Effect to simulate "auto-update" when language changes
  useEffect(() => {
    if (language !== anime.audioLanguages[0]) {
      toast({
        title: "Audio Track Switched",
        description: `Now watching in ${language} Audio.`,
      });
    }
  }, [language, anime.audioLanguages, toast]);

  return (
    <div className="bg-black min-h-screen flex flex-col pt-20">
      {/* Player Header */}
      <div className="p-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-white">
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <div>
            <h1 className="text-white font-bold font-headline text-lg">{anime.title}</h1>
            <p className="text-xs text-muted-foreground">{currentSeason.title} • Episode 1</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {anime.status === 'Airing' && (
            <Badge className="bg-accent text-accent-foreground font-bold hidden sm:flex">AIRING NOW</Badge>
          )}
          <Button variant="ghost" size="icon" className="text-white">
            <Info className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Video Container */}
      <div className="flex-1 relative group bg-black flex items-center justify-center overflow-hidden">
        <div className="relative w-full aspect-video max-h-[75vh]">
          <Image 
            src={anime.coverImage}
            alt="Video Preview"
            fill
            className="object-contain opacity-60"
          />
          
          {/* Custom Overlay Controls */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-20 h-20 rounded-full bg-primary/80 flex items-center justify-center cursor-pointer transform hover:scale-110 transition-transform">
               <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/40 to-transparent transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/20 rounded-full mb-4 cursor-pointer relative overflow-hidden group/bar">
              <div className="absolute top-0 left-0 h-full w-[45%] bg-primary" />
              <div className="absolute top-[-4px] left-[45%] w-3 h-3 bg-white rounded-full opacity-0 group-hover/bar:opacity-100 shadow-lg" />
            </div>

            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-6">
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-current border-b-[8px] border-b-transparent" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <SkipForward className="w-6 h-6 fill-current" />
                </Button>
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5" />
                  <div className="w-24 h-1 bg-white/20 rounded-full relative overflow-hidden">
                    <div className="absolute top-0 left-0 h-full w-[80%] bg-white" />
                  </div>
                </div>
                <span className="text-sm font-medium">14:22 / 24:00</span>
              </div>

              <div className="flex items-center gap-4">
                {/* Audio Info */}
                <Badge variant="outline" className="text-[10px] border-white/10 text-muted-foreground uppercase tracking-widest gap-1 hidden lg:flex">
                  <Languages className="w-3 h-3" /> {language} Audio
                </Badge>

                {/* Quality */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 text-xs font-bold hover:bg-white/10">
                      <Layers className="w-4 h-4" /> {quality}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="glass-panel">
                    <DropdownMenuLabel>Video Quality</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuRadioGroup value={quality} onValueChange={setQuality}>
                      <DropdownMenuRadioItem value="1080p60">1080p 60fps</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="720p">720p HD</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="480p">480p SD</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="Auto">Auto (Best)</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Audio/Subtitles */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2 text-xs font-bold hover:bg-white/10">
                      <Subtitles className="w-4 h-4" /> AUDIO/SUB
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="glass-panel">
                    <DropdownMenuLabel>Audio Language</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
                      {anime.audioLanguages.map(lang => (
                        <DropdownMenuRadioItem key={lang} value={lang}>{lang}</DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>Subtitles</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={subtitle} onValueChange={setSubtitle}>
                      {anime.subtitleLanguages.map(lang => (
                        <DropdownMenuRadioItem key={lang} value={lang}>{lang}</DropdownMenuRadioItem>
                      ))}
                      <DropdownMenuRadioItem value="None">Off</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <Settings className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <Maximize className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Episode List / Recommendations below player */}
      <div className="bg-background border-t py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
          <div className="flex-1 space-y-6">
             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
               <div className="flex items-center gap-3">
                 <h2 className="text-2xl font-bold font-headline text-white">Episode Selection</h2>
                 <Badge className="bg-secondary border-white/10 uppercase tracking-widest px-3">SEASON {currentSeason.number}</Badge>
               </div>
               
               {anime.seasons.length > 1 && (
                 <Select 
                   value={selectedSeasonIdx.toString()} 
                   onValueChange={(val) => setSelectedSeasonIdx(parseInt(val))}
                 >
                   <SelectTrigger className="w-[180px] bg-secondary border-white/10">
                     <SelectValue placeholder="Select Season" />
                   </SelectTrigger>
                   <SelectContent className="glass-panel">
                     {anime.seasons.map((season, idx) => (
                       <SelectItem key={idx} value={idx.toString()}>
                         {season.title}
                       </SelectItem>
                     ))}
                   </SelectContent>
                 </Select>
               )}
             </div>

             <div className="grid grid-cols-1 gap-3">
               {currentSeason.episodes.map((ep) => (
                 <div key={ep.number} className={cn(
                   "flex items-center gap-4 p-3 rounded-lg border cursor-pointer transition-all hover:bg-secondary/50",
                   "bg-card border-white/5"
                 )}>
                   <div className="w-24 h-14 bg-secondary rounded overflow-hidden relative flex-shrink-0">
                     <Image src={ep.thumbnail} alt={ep.title} fill className="object-cover" />
                     <div className="absolute bottom-1 right-1 bg-black/80 text-[10px] px-1 rounded">{ep.duration}</div>
                   </div>
                   <div className="flex-1">
                     <h4 className="text-sm font-bold text-white">{ep.title}</h4>
                     <p className="text-xs text-muted-foreground line-clamp-1">{ep.description}</p>
                   </div>
                   <Button variant="ghost" size="icon" className="text-primary opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="w-6 h-6" />
                   </Button>
                 </div>
               ))}
             </div>
          </div>
          
          <div className="w-full md:w-80 space-y-6">
             <h3 className="text-xl font-bold font-headline text-white">About the Show</h3>
             <p className="text-muted-foreground text-sm leading-relaxed">
               {anime.description}
             </p>
             <div className="flex flex-wrap gap-2">
               {anime.genres.map(g => (
                 <Badge key={g} variant="outline" className="border-white/10 text-muted-foreground">{g}</Badge>
               ))}
             </div>
             
             <div className="pt-4 border-t border-white/5 space-y-4">
                {anime.status === 'Airing' && (
                  <div>
                     <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Airing Schedule</p>
                     <p className="text-sm text-accent font-medium">{anime.airingDay}s @ {anime.airingTime}</p>
                  </div>
                )}
                <div>
                   <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Languages</p>
                   <p className="text-sm text-white">{anime.audioLanguages.join(", ")}</p>
                </div>
                <div>
                   <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Subtitles</p>
                   <p className="text-sm text-white">{anime.subtitleLanguages.join(", ")}</p>
                </div>
                <div>
                   <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Stats</p>
                   <p className="text-sm text-white">{(anime.views / 1000000).toFixed(1)}M Views</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
