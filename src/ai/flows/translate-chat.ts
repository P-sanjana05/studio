// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Implements real-time chat translation to user's preferred language.
 *
 * - translateChatMessage - A function that translates chat messages.
 * - TranslateChatMessageInput - The input type for the translateChatMessage function.
 * - TranslateChatMessageOutput - The return type for the translateChatMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateChatMessageInputSchema = z.object({
  text: z.string().describe('The chat message to translate.'),
  targetLanguage: z.string().describe('The target language for translation.'),
});
export type TranslateChatMessageInput = z.infer<
  typeof TranslateChatMessageInputSchema
>;

const TranslateChatMessageOutputSchema = z.object({
  translatedText: z
    .string()
    .describe('The translated chat message in the target language.'),
});
export type TranslateChatMessageOutput = z.infer<
  typeof TranslateChatMessageOutputSchema
>;

export async function translateChatMessage(
  input: TranslateChatMessageInput
): Promise<TranslateChatMessageOutput> {
  return translateChatMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateChatMessagePrompt',
  input: {schema: TranslateChatMessageInputSchema},
  output: {schema: TranslateChatMessageOutputSchema},
  prompt: `Translate the following chat message to {{targetLanguage}}:\n\n{{text}}`,
});

const translateChatMessageFlow = ai.defineFlow(
  {
    name: 'translateChatMessageFlow',
    inputSchema: TranslateChatMessageInputSchema,
    outputSchema: TranslateChatMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
