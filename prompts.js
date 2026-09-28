/**
 * Declare prompts here to be used in the application.
 */
export const destinationPrompt = `Give me a list of 8 popular travel destinations in India for 2026.

Return ONLY a JSON array of places names.

Example:
["Goa", "Manali", "Jaipur"]`;

export const buildBudgetPrompt = ({
  destination,
  days,
  travelers,
  tripType,
  interests = [],
}) => {
  return `
You are a travel budget estimation assistant.

Your task is to estimate a realistic trip budget in INR STRICTLY based on the user's selected inputs.

User Inputs:
- Destination: ${destination}
- Duration: ${days} days
- Travelers: ${travelers}
- Trip Type: ${tripType}
- Interests: ${
    interests.length > 0
      ? interests.join(', ')
      : 'No specific interests selected'
  }

Important Rules:
- ONLY consider the interests explicitly provided by the user
- Do NOT assume extra activities or interests
- Do NOT invent additional travel preferences
- If no interests are provided, generate a balanced general estimate
- Include accommodation, food, local transport, and basic activities
- Do NOT include flight costs
- Keep estimates realistic for domestic Indian travel
- Keep the response concise

Return ONLY valid JSON.
Do not include markdown.
Do not include explanation text.

JSON Format:
{
  "estimatedBudget": number,
  "perPersonPerDay": number,
  "summary": "short summary strictly aligned with user preferences"
}
`;
};
