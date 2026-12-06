/**
 * Send a prompt to Gemini and parse the returned JSON.
 * Provider and parsing errors are allowed to reach the calling controller.
 */
import { ai } from '../services/geminiSDK.js';
import { parseGeminiResponse } from './responseParser.utils.js';

const TEMPERATURE = 0.2;
const MAX_OUTPUT_TOKENS = 1000;

export async function getGeminiResponse(userPrompt) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-lite',
    contents: userPrompt,
    config: {
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      temperature: TEMPERATURE,
      responseMimeType: 'application/json',
    },
  });

  return parseGeminiResponse(response);
}
