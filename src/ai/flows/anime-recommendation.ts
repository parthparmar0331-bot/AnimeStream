'use server';
/**
 * @fileOverview An AI agent for recommending anime based on watch history and user preferences.
 *
 * - animeRecommendation - A function that handles the anime recommendation process.
 * - AnimeRecommendationInput - The input type for the animeRecommendation function.
 * - AnimeRecommendationOutput - The return type for the animeRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnimeRecommendationInputSchema = z.object({
  watchHistory: z.array(z.string()).describe('A list of anime titles the user has previously watched.'),
  preferences: z.string().describe('User-expressed preferences for anime, such as preferred genres, themes, or moods. This can be a free-form string.'),
});
export type AnimeRecommendationInput = z.infer<typeof AnimeRecommendationInputSchema>;

const AnimeRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommended anime.'),
      description: z
        .string()
        .describe('A brief description or synopsis of the recommended anime.'),
    })
  ).describe('A list of anime recommendations tailored to the user.'),
});
export type AnimeRecommendationOutput = z.infer<typeof AnimeRecommendationOutputSchema>;

export async function animeRecommendation(input: AnimeRecommendationInput): Promise<AnimeRecommendationOutput> {
  const maxRetries = 2;
  let attempt = 0;

  while (attempt <= maxRetries) {
    try {
      return await animeRecommendationFlow(input);
    } catch (error: any) {
      const isQuotaError = error.message?.includes('429') || 
                           error.message?.includes('QUOTA_EXHAUSTED') || 
                           error.message?.includes('RESOURCE_EXHAUSTED');
      
      if (isQuotaError && attempt < maxRetries) {
        attempt++;
        // Wait 2 seconds before retrying
        await new Promise(resolve => setTimeout(resolve, 2000));
        continue;
      }
      throw error;
    }
  }
  throw new Error('Failed to generate anime recommendations after retries.');
}

const prompt = ai.definePrompt({
  name: 'animeRecommendationPrompt',
  input: {schema: AnimeRecommendationInputSchema},
  output: {schema: AnimeRecommendationOutputSchema},
  prompt: `You are an expert anime recommendation engine.
Your task is to suggest new anime shows and movies to a user based on their watch history and stated preferences.
Provide at least 3, but no more than 5, diverse recommendations that match the user's taste.
For each recommendation, include the title and a brief description.

User's Watch History:
{{#each watchHistory}}- {{{this}}}
{{/each}}

User's Preferences: {{{preferences}}}
`,
});

const animeRecommendationFlow = ai.defineFlow(
  {
    name: 'animeRecommendationFlow',
    inputSchema: AnimeRecommendationInputSchema,
    outputSchema: AnimeRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate anime recommendations.');
    }
    return output;
  }
);
