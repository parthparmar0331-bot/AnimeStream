"use client";

import { useState, useEffect } from 'react';
import { Sparkles, Loader2, PlayCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { animeRecommendation, AnimeRecommendationOutput } from '@/ai/flows/anime-recommendation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function RecommendationSection() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<AnimeRecommendationOutput['recommendations']>([]);

  const getRecommendations = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await animeRecommendation({
        watchHistory: ['Neon Odyssey', 'Silent Echoes', 'Starlight Voyage'],
        preferences: 'I love sci-fi and action with deep psychological themes. Prefer 1080p quality.'
      });
      setRecommendations(result.recommendations);
    } catch (error: any) {
      console.error("Failed to get recommendations", error);
      setError("AI recommendations are currently at capacity. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecommendations();
  }, []);

  return (
    <div className="space-y-6 bg-secondary/20 p-8 rounded-2xl border border-primary/20 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-headline flex items-center gap-2 text-white">
            <Sparkles className="w-6 h-6 text-primary fill-primary/20" />
            AI-Powered Discoveries
          </h2>
          <p className="text-muted-foreground text-sm">
            Based on your watch history and deep neural analysis of your tastes.
          </p>
        </div>
        <Button 
          onClick={getRecommendations} 
          disabled={loading}
          variant="outline"
          className="border-primary/50 text-primary hover:bg-primary/10"
        >
          {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
          Refresh Recommendations
        </Button>
      </div>

      {error ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-4 border border-dashed border-white/10 rounded-xl bg-background/20">
          <AlertCircle className="w-10 h-10 text-muted-foreground" />
          <p className="text-muted-foreground text-sm text-center max-w-xs">{error}</p>
          <Button onClick={getRecommendations} variant="link" className="text-primary font-bold">
            Try Again
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-48 rounded-xl bg-secondary animate-pulse border border-white/5" />
            ))
          ) : (
            recommendations.map((rec, idx) => (
              <Card key={idx} className="bg-background/40 border-white/5 group hover:border-primary/30 transition-all overflow-hidden">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <Badge className="bg-primary/20 text-primary border-primary/30">AI Choice</Badge>
                    <PlayCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold font-headline text-white group-hover:text-primary transition-colors">{rec.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {rec.description}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-accent hover:text-accent/80 text-xs font-bold">
                    VIEW DETAILS
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
