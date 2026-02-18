/**
 * Controller for handling popular destinations logic in badges of stepper form.
 */
import { destinationPrompt } from '../prompts.js';
import { getCachedGeminiResponse } from '../utils/getCachedGeminiResponse.utils.js';

export const getPopularDestinations = async (req, res) => {
    const cacheKey = 'popular-destinations';
    const prompt = destinationPrompt;

    try {
        const response = await getCachedGeminiResponse(cacheKey, prompt, 604800); // Cache for 7 days (in seconds)

        if (!response) {
            return res.status(500).json({ error: 'Failed to fetch popular destinations.' });
        }
        return res.status(200).json({ 
            destinations: response.data
         });
    } catch (error) {
        console.error('Error fetching popular destinations:', error);
        return res.status(500).json({ error: 'An error occurred while fetching popular destinations.' });
    }
}