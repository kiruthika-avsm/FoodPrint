const API_URL = "https://api.anthropic.com/v1/messages";

export async function analyzeFood(food) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `You are FoodPrint AI, a friendly environmental food advisor.
Analyze the environmental impact of "${food.name}" concisely.

Structure your response exactly like this (use these headers):

**Impact Summary**
2-3 sentences on CO₂, water, and land use impact.

**Eco-Friendly Alternatives**
- Alternative 1 with brief reason
- Alternative 2 with brief reason
- Alternative 3 with brief reason

**Tips to Reduce Footprint**
- Tip 1
- Tip 2

Keep it encouraging, factual, and under 200 words. Use emojis sparingly.`,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text ?? "Analysis unavailable.";
}

// Fallback when API is unavailable
export function getFallbackAnalysis(food) {
  const level =
    food.co2 < 1 ? "low" : food.co2 < 2.5 ? "moderate" : "high";
  return `**Impact Summary**\n${food.name} has a ${level} environmental footprint of ${food.co2} kg CO₂ per serving.\n\n**Tip**\n${food.tip}`;
}