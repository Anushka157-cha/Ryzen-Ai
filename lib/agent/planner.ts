// Planner - First step of the agent pipeline
// This takes the user's natural language and figures out what components to use
// TODO: Maybe add intent classification before planning?

import { Plan } from '@/types/agent';
import { ALLOWED_COMPONENTS } from '@/components/ui';
import { callLLM } from './api-client';

export const PLANNER_PROMPT = `You are a UI planning expert. Your job is to analyze user intent and create a structured plan for UI generation.

CRITICAL: You can ONLY use these EXACT component names (no other names allowed):
Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart

Component Descriptions:
- Button: Interactive button with variants (primary, secondary, outline, danger) and sizes (sm, md, lg)
- Card: Container with optional title and footer, variants (default, bordered, elevated)
- Input: Text input field with label, validation, and various types (text, email, password, number)
- Table: Data table with columns and rows, supports striped and hoverable styles
- Modal: Overlay dialog with title, content, and footer
- Sidebar: Navigation sidebar with items, header, and footer
- Navbar: Top navigation bar with logo, items, and actions
- Chart: Data visualization (bar, line, pie charts)

STRICT Rules:
1. ONLY use these EXACT names in your "components" array: Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart
2. DO NOT make up new component names like "Hero Section", "Form", "Container" - use the exact names above
3. If user asks for something, break it down into these 8 components
4. The "component" field in steps MUST be one of the 8 names above

Example of CORRECT component array:
"components": ["Card", "Button", "Input"]

Example of INCORRECT (DO NOT DO THIS):
"components": ["Hero Section", "Login Form", "Submit Button"] ❌

Output your plan as JSON with this structure:
{
  "layout": "description of overall layout structure",
  "components": ["Button", "Card"],
  "steps": [
    {"step": 1, "action": "what to do", "component": "Button", "reasoning": "why"},
    {"step": 2, "action": "what to do", "component": "Card", "reasoning": "why"}
  ],
  "reasoning": "overall explanation of the plan"
}`;

export async function createPlan(
  userIntent: string,
  previousCode?: string,
  apiKey?: string,
  provider: 'openai' | 'groq' = 'openai'
): Promise<Plan> {
  if (!apiKey) {
    throw new Error('API key not configured');
  }

  const isModification = !!previousCode;
  const contextPrompt = isModification
    ? `\n\nPrevious Code:\n${previousCode}\n\nThe user wants to MODIFY the existing UI. Make incremental changes, don't regenerate everything.`
    : '\n\nThis is a new UI generation from scratch.';

  // Select model based on provider
  const model = provider === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o';

  try {
    const data = await callLLM({
      model,
      messages: [
        { role: 'system', content: PLANNER_PROMPT },
        { role: 'user', content: `User Intent: ${userIntent}${contextPrompt}` },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    }, apiKey, provider);
    const plan = JSON.parse(data.choices[0].message.content);

    // Validate the plan uses only allowed components
    const invalidComponents = plan.components.filter(
      (comp: string) => !ALLOWED_COMPONENTS.includes(comp as any)
    );

    if (invalidComponents.length > 0) {
      console.error('Invalid components detected:', invalidComponents);
      console.log('Retrying with more explicit instructions...');
      
      // Retry with even more explicit prompt
      const retryData = await callLLM({
        model,
        messages: [
          { role: 'system', content: PLANNER_PROMPT },
          { 
            role: 'user', 
            content: `User Intent: ${userIntent}${contextPrompt}
            
IMPORTANT: Use ONLY these component names: Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart
DO NOT use: ${invalidComponents.join(', ')}
Replace them with valid components from the list above.`
          },
        ],
        temperature: 0.5,
        response_format: { type: 'json_object' },
      }, apiKey, provider);
      
      const retryPlan = JSON.parse(retryData.choices[0].message.content);
      
      // Check again
      const stillInvalid = retryPlan.components.filter(
        (comp: string) => !ALLOWED_COMPONENTS.includes(comp as any)
      );
      
      if (stillInvalid.length > 0) {
        throw new Error(`Cannot create plan with only allowed components. Invalid: ${stillInvalid.join(', ')}`);
      }
      
      return retryPlan;
    }

    return plan;
  } catch (error) {
    console.error('Planner error:', error);
    throw error;
  }
}
