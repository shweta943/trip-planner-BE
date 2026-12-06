// Defines and exports the Gemini SDK client for use in other parts of the application.
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load local environment variables before checking for the Gemini key.
dotenv.config();

const apiKey = process.env.GOOGLE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error('GOOGLE_GEMINI_API_KEY is required to use Gemini features.');
}

export const ai = new GoogleGenAI({ apiKey });
