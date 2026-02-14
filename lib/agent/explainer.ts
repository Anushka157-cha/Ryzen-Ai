// Explainer - Makes the AI's decisions understandable
// This was added later because users wanted to know WHY certain choices were made

import { Plan, Explanation } from '@/types/agent';
import { callLLM } from './api-client';

export const EXPLAINER_PROMPT = `You are a UI design explainer. Your job is to explain UI generation decisions in clear, plain English.

Explain:
1. Why specific components were chosen
2. How the layout serves the user's needs
3. What changes were made (for modifications)
4. Design reasoning and tradeoffs

Be concise but thorough. Your explanation should help users understand the AI's decision-making process.

Output your explanation as JSON with this structure:
{
  "overview": "brief summary of what was built",
  "decisions": [
    {"component": "ComponentName", "reason": "why it was chosen"},
    {"component": "ComponentName", "reason": "why it was chosen"}
  ],
  "layoutChoice": "explanation of the layout structure",
  "modifications": ["change 1", "change 2"] // only for modifications
}`;

export async function createExplanation(
  plan: Plan,
  userIntent: string,
  generatedCode: string,
  isModification: boolean,
  apiKey?: string,
  provider: 'openai' | 'groq' = 'openai'
): Promise<Explanation> {
  if (!apiKey) {
    throw new Error('API key not configured');
  }

  const contextPrompt = isModification
    ? '\n\nThis was a MODIFICATION of existing UI. Focus on what changed and why.'
    : '\n\nThis was a NEW UI generation. Explain the initial design choices.';

  // Select model based on provider
  const model = provider === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o';

  try {
    const data = await callLLM({
      model,
      messages: [
        { role: 'system', content: EXPLAINER_PROMPT },
        {
          role: 'user',
          content: `User Intent: ${userIntent}\n\nPlan:\n${JSON.stringify(plan, null, 2)}${contextPrompt}`,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    }, apiKey, provider);
    const explanation = JSON.parse(data.choices[0].message.content);

    return explanation;
  } catch (error) {
    console.error('Explainer error:', error);
    throw error;
  }
}
