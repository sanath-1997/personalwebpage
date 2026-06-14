'use server';
/**
 * @fileOverview A Genkit flow for generating marketing taglines based on a given niche.
 *
 * - generateMarketingTaglines - A function that handles the generation of marketing taglines.
 * - GenerateMarketingTaglinesInput - The input type for the generateMarketingTaglines function.
 * - GenerateMarketingTaglinesOutput - The return type for the generateMarketingTaglines function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingTaglinesInputSchema = z.object({
  niche: z
    .string()
    .describe(
      'The niche or industry for which to generate marketing taglines.'
    ),
});
export type GenerateMarketingTaglinesInput = z.infer<
  typeof GenerateMarketingTaglinesInputSchema
>;

const GenerateMarketingTaglinesOutputSchema = z.object({
  taglines: z.array(z.string()).describe('A list of marketing taglines.'),
});
export type GenerateMarketingTaglinesOutput = z.infer<
  typeof GenerateMarketingTaglinesOutputSchema
>;

export async function generateMarketingTaglines(
  input: GenerateMarketingTaglinesInput
): Promise<GenerateMarketingTaglinesOutput> {
  return generateMarketingTaglinesFlow(input);
}

const generateTaglinesPrompt = ai.definePrompt({
  name: 'generateTaglinesPrompt',
  input: {schema: GenerateMarketingTaglinesInputSchema},
  output: {schema: GenerateMarketingTaglinesOutputSchema},
  prompt: `You are an expert marketing copywriter. Your task is to generate compelling marketing taglines for a business operating in the following niche: {{{niche}}}.
Generate 5 distinct and creative taglines that are short, memorable, and impactful.
Output the taglines as a JSON array of strings.`, // The schema description will guide the model to output JSON.
});

const generateMarketingTaglinesFlow = ai.defineFlow(
  {
    name: 'generateMarketingTaglinesFlow',
    inputSchema: GenerateMarketingTaglinesInputSchema,
    outputSchema: GenerateMarketingTaglinesOutputSchema,
  },
  async (input) => {
    const {output} = await generateTaglinesPrompt(input);
    return output!;
  }
);
