'use server';
/**
 * @fileOverview A Genkit flow for generating concise AI-powered summaries for anime titles.
 *
 * - generateAnimePlotSummary - A function that handles the generation of an anime plot summary.
 * - AnimePlotSummaryGenerationInput - The input type for the generateAnimePlotSummary function.
 * - AnimePlotSummaryGenerationOutput - The return type for the generateAnimePlotSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnimePlotSummaryGenerationInputSchema = z.object({
  title: z.string().describe('The title of the anime.'),
  description: z
    .string()
    .optional()
    .describe('An existing, possibly longer, description of the anime.'),
  genres: z
    .array(z.string())
    .optional()
    .describe('A list of genres associated with the anime.'),
});
export type AnimePlotSummaryGenerationInput = z.infer<
  typeof AnimePlotSummaryGenerationInputSchema
>;

const AnimePlotSummaryGenerationOutputSchema = z.object({
  summary: z.string().describe('A concise, AI-generated summary of the anime plot.'),
});
export type AnimePlotSummaryGenerationOutput = z.infer<
  typeof AnimePlotSummaryGenerationOutputSchema
>;

export async function generateAnimePlotSummary(
  input: AnimePlotSummaryGenerationInput
): Promise<AnimePlotSummaryGenerationOutput> {
  return animePlotSummaryGenerationFlow(input);
}

const animePlotSummaryPrompt = ai.definePrompt({
  name: 'animePlotSummaryPrompt',
  input: {schema: AnimePlotSummaryGenerationInputSchema},
  output: {schema: AnimePlotSummaryGenerationOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing anime plots.

Generate a concise summary (2-3 sentences) for the following anime title.
Focus on the main premise and core conflict without revealing major spoilers.

Anime Title: {{{title}}}

{{#if description}}
Additional Description: {{{description}}}
{{/if}}

{{#if genres}}
Genres: {{#each genres}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}

Concise Summary:`,
});

const animePlotSummaryGenerationFlow = ai.defineFlow(
  {
    name: 'animePlotSummaryGenerationFlow',
    inputSchema: AnimePlotSummaryGenerationInputSchema,
    outputSchema: AnimePlotSummaryGenerationOutputSchema,
  },
  async input => {
    const {output} = await animePlotSummaryPrompt(input);
    return output!;
  }
);
