/**
 * Send a prompt to Gemini and parse the returned JSON.
 * Provider and parsing errors are allowed to reach the calling controller.
 */
import { ai } from '../services/geminiSDK.js';
import { parseGeminiResponse } from './responseParser.utils.js';

const DEFAULT_MAX_OUTPUT_TOKENS = 1000;
const TEMPERATURE = 0.2;

export async function getGeminiResponse(
  userPrompt,
  { maxOutputTokens = DEFAULT_MAX_OUTPUT_TOKENS } = {}
) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-lite',
    contents: userPrompt,
    config: {
      maxOutputTokens,
      temperature: TEMPERATURE,
      responseMimeType: 'application/json',
    },
  });

  return parseGeminiResponse(response);
}
