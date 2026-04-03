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
You are a travel cost estimation assistant.

Estimate a realistic total trip budget in INR for a mid-range traveler.

Inputs:
- Destination: ${destination}
- Duration (days): ${days}
- Number of travelers: ${travelers}
- Trip type: ${tripType}
- Interests: ${interests.join(", ") || "Not specified"}

Guidelines:
- Assume moderate comfort (not luxury, not backpacking)
- Include accommodation, food, local transport, and basic activities
- Do NOT include flights
- Keep estimates realistic for India travel

Return ONLY valid JSON. No explanation.

Format:
{
  "estimatedBudget": number,
  "perPersonPerDay": number,
  "summary": "short 1-line explanation"
}
`;
};
