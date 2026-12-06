/** Parse JSON returned by Gemini, rejecting missing or malformed content. */
export function parseGeminiResponse(response) {
  const answer = response?.text?.trim();
  if (!answer) {
    throw new Error('Gemini returned an empty response.');
  }

  try {
    return {
      data: JSON.parse(answer),
      metadata: response.candidates?.[0]?.finishReason ?? null,
    };
  } catch {
    throw new Error('Gemini returned a response that was not valid JSON.');
  }
}
