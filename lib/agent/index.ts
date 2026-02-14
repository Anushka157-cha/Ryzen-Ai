// Main orchestrator for the 3-step agent flow
// Runs: Plan -> Generate -> Explain
// Added delays between steps to avoid rate limiting (learned the hard way!)

import { createPlan } from './planner';
import { generateCode } from './generator';
import { createExplanation } from './explainer';
import { sanitizeInput } from '@/lib/validation';
import { AgentResult } from '@/types/agent';

export async function runAgent(
  userIntent: string,
  previousCode?: string,
  apiKey?: string,
  provider: 'openai' | 'groq' = 'openai'
): Promise<AgentResult> {
  // Clean up the user input first
  const cleanIntent = sanitizeInput(userIntent);
  
  // Helper function to add delays (prevents rate limiting)
  const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  
  // Step 1: Planning phase
  console.log('Step 1: Creating plan...');
  const plan = await createPlan(cleanIntent, previousCode, apiKey, provider);
  
  // Wait a bit before next call
  await wait(2000);
  
  // Step 2: Code generation
  console.log('Step 2: Generating code...');
  const generatedCode = await generateCode(plan, cleanIntent, previousCode, apiKey, provider);
  
  // Another pause
  await wait(2000);
  
  // Step 3: Create explanation
  console.log('Step 3: Explaining decisions...');
  const explanation = await createExplanation(
    plan,
    cleanIntent,
    generatedCode.code,
    !!previousCode,
    apiKey,
    provider
  );
  
  // Package everything up
  return {
    plan,
    code: generatedCode,
    explanation,
    timestamp: Date.now(),
  };
}
