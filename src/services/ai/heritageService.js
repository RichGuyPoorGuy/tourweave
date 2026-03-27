/**
 * heritageService.js
 * Provides AI-driven historical summaries for heritage sites, supporting Hinglish.
 */

export const getHeritageSummary = async (location, language = 'English') => {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OpenRouter API Key not found in environment.");

  const systemPrompt = `You are an expert historian of Indian heritage.
The user will provide a district or specific site name.
Provide a short, easy-to-understand historical summary (approx 3 sentences).
Preferred Language: ${language}. If Hinglish, use a mix of Hindi (in Latin script) and English.
Focus on: 
1. Date/Era of establishment.
2. Unique architectural or spiritual significance.
3. Why it matters to the local community today.`;

  const userPrompt = `Site/District: ${location}\n\nPlease provide the summary.`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.5,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
        const err = await response.text();
        console.error("AI Heritage Error:", err);
        return null;
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content?.trim() || "No detailed history available.";
  } catch (err) {
    console.error("Heritage Service Exception:", err);
    return null;
  }
};
