import { buildItineraryPrompt } from '../prompts.js';
import { getGeminiResponse } from '../utils/getGeminiResponse.utils.js';
import {
  MAX_ITINERARY_DAYS,
  getTripDayCount,
  validateGeneratedItinerary,
} from '../validators/itinerary.validation.js';

const MAX_OUTPUT_TOKENS = 3000;

export const generateItinerary = async (trip) => {
  const dayCount = getTripDayCount(trip);
  if (dayCount < 1 || dayCount > MAX_ITINERARY_DAYS) {
    throw new RangeError(
      'Itinerary generation supports trips of 1 to 14 days.'
    );
  }

  const response = await getGeminiResponse(buildItineraryPrompt(trip), {
    maxOutputTokens: MAX_OUTPUT_TOKENS,
  });

  return validateGeneratedItinerary(response?.data, trip);
};
