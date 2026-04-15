/**
 * Controller for handling AI set budget button.
 */
import { getCachedGeminiResponse } from '../utils/getCachedGeminiResponse.utils.js';
import { buildBudgetPrompt } from '../prompts.js';

export const setBudget = async (req, res) => {
    const cacheKey = 'set-budget';
    const { destination, days, travelers, tripType, interests } = req.body;
    
    const budgetPrompt = buildBudgetPrompt({ destination, days, travelers, tripType, interests });

    try {
        const response = await getCachedGeminiResponse(cacheKey, budgetPrompt, 604800); // Cache for 7 days (in seconds)
        console.log('budget', response);
        if (!response) {
            return res.status(500).json({ error: 'Failed to fetch budget details.' });
        }
        return res.status(200).json({ 
            estimatedBudget: response.data.estimatedBudget
         });
    } catch (error) {
        console.error('Error fetching total budget:', error);
        return res.status(500).json({ error: 'An error occurred while fetching total budget.'});
    }
}