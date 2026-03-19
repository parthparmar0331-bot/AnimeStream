import { Hero } from '@/components/home/Hero';
import { AnimeCarousel } from '@/components/home/AnimeCarousel';
import { ANIME_DATA } from '@/lib/mock-data';
import { RecommendationSection } from '@/components/ai/RecommendationSection';

export default function Home() {
  const trending = ANIME_DATA;
  const popular = [...ANIME_DATA].sort((a, b) => b.views - a.views);
  const movies = ANIME_DATA.filter(a => a.type === 'Movie');
  const series = ANIME_DATA.filter(a => a.type === 'Series');

  return (
    <div className="flex flex-col gap-0">
      <Hero />
      
      <div className="relative -mt-24 z-20 flex flex-col gap-8 pb-12">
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
