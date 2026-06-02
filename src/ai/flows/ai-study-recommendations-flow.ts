'use server';
/**
 * @fileOverview A Genkit flow for generating personalized study recommendations based on exam performance.
 *
 * - aiStudyRecommendations - A function that generates study recommendations.
 * - AiStudyRecommendationsInput - The input type for the aiStudyRecommendations function.
 * - AiStudyRecommendationsOutput - The return type for the aiStudyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiStudyRecommendationsInputSchema = z.object({
  examResults: z.array(
    z.object({
      category: z.string().describe('The category of the question.'),
      isCorrect: z.boolean().describe('Whether the user answered the question correctly.'),
    })
  ).describe('An array of exam results, each indicating question category and correctness.'),
});
export type AiStudyRecommendationsInput = z.infer<typeof AiStudyRecommendationsInputSchema>;

const AiStudyRecommendationsOutputSchema = z.string().describe('Personalized study recommendations based on exam performance.');
export type AiStudyRecommendationsOutput = z.infer<typeof AiStudyRecommendationsOutputSchema>;

export async function aiStudyRecommendations(input: AiStudyRecommendationsInput): Promise<AiStudyRecommendationsOutput> {
  return aiStudyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiStudyRecommendationsPrompt',
  input: {schema: AiStudyRecommendationsInputSchema},
  output: {schema: AiStudyRecommendationsOutputSchema},
  prompt: `You are an AI study assistant for the HazCert Pro exam. Your goal is to analyze a user's exam performance and provide personalized, actionable study recommendations to help them improve.

Here are the user's exam results, showing the category for each question and whether they answered it correctly:
{{#each examResults}}
- Category: {{this.category}}, Correct: {{this.isCorrect}}
{{/each}}

Analyze these results to identify the user's weakest categories (where they got the most questions wrong).
Based on this analysis, provide specific and practical study recommendations. Focus on suggesting topics, resources, or study techniques for the identified weak areas.

Format your recommendations clearly, perhaps starting with an overall summary of performance and then detailing recommendations by category. Ensure the tone is encouraging and helpful.`,
});

const aiStudyRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiStudyRecommendationsFlow',
    inputSchema: AiStudyRecommendationsInputSchema,
    outputSchema: AiStudyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
