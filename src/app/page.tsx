import { Hero } from '@/components/home/Hero';
import { AnimeCarousel } from '@/components/home/AnimeCarousel';
import { ANIME_DATA } from '@/lib/mock-data';
import { RecommendationSection } from '@/components/ai/RecommendationSection';
import { Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const trending = ANIME_DATA;
  const popular = [...ANIME_DATA].sort((a, b) => b.views - a.views);
  const airingNow = ANIME_DATA.filter(a => a.status === 'Airing');
  const movies = ANIME_DATA.filter(a => a.type === 'Movie');
  const series = ANIME_DATA.filter(a => a.type === 'Series');

  return (
    <div className="flex flex-col gap-0">
      <Hero />
      
      <div className="relative -mt-24 z-20 flex flex-col gap-8 pb-12">
        {/* Currently Airing Sidebar/Row Style */}
        <section className="px-6 md:px-12 space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-accent animate-pulse" />
            <h2 className="text-2xl font-bold font-headline text-white">Currently Airing</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {airingNow.slice(0, 4).map((anime) => (
              <div key={anime.id} className="bg-card/40 border border-white/5 rounded-2xl p-4 flex gap-4 hover:border-primary/30 transition-all group cursor-pointer">
                <div className="w-20 h-28 relative rounded-lg overflow-hidden flex-shrink-0">
                  <img src={anime.coverImage} alt={anime.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex flex-col justify-between py-1">
                  <div>
                    <h3 className="font-bold text-white group-hover:text-primary transition-colors line-clamp-1">{anime.title}</h3>
                    <p className="text-xs text-muted-foreground">{anime.airingDay}s • {anime.airingTime}</p>
                  </div>
                  <Badge variant="outline" className="w-fit text-[10px] bg-accent/10 border-accent/20 text-accent">NEW EPISODE</Badge>
                </div>
              </div>
            ))}
          </div>
        </section>

        <AnimeCarousel title="Most Watched" items={popular} />
        
        <div className="px-6 md:px-12">
          <RecommendationSection />
        </div>

        <AnimeCarousel title="Trending Now" items={trending} />
        <AnimeCarousel title="New Seasons" items={series} />
        <AnimeCarousel title="Popular Movies" items={movies} />
        <AnimeCarousel title="Watch for Free" items={ANIME_DATA.filter(a => !a.isPremium)} />
      </div>

      <section className="bg-secondary/30 py-16 px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-white">Unlock Unlimited Anime with Premium</h2>
          <p className="text-muted-foreground text-lg">
            Ad-free experience, same-day simulcasts from Japan, and access to all movies and series in 1080p 60fps.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <button className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-primary/20 transition-all">
              Go Premium Now
            </button>
            <button className="bg-secondary hover:bg-secondary/80 text-white font-bold py-3 px-8 rounded-lg border transition-all">
              View All Plans
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
