// Main API endpoint for UI generation
// This handles the POST request from the frontend and runs the agent

import { NextApiRequest, NextApiResponse } from 'next';
import { runAgent } from '@/lib/agent';
import { getDemoResult, isDemoMode } from '@/lib/demo-mode';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { userIntent, previousCode } = req.body;

    // Basic validation
    if (!userIntent || typeof userIntent !== 'string') {
      return res.status(400).json({ error: 'Invalid user intent' });
    }

    // Check demo mode first
    if (isDemoMode()) {
      console.log('Demo mode active - returning static example');
      await new Promise(resolve => setTimeout(resolve, 1500));
      const demoResult = getDemoResult(userIntent);
      return res.status(200).json(demoResult);
    }

    // Try Groq first, then fallback to OpenAI
    const groqKey = process.env.GROQ_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;
    
    if (!groqKey && !openaiKey) {
      return res.status(500).json({ 
        error: 'No API key configured. Add GROQ_API_KEY or OPENAI_API_KEY to .env' 
      });
    }

    const apiKey = groqKey || openaiKey;
    const provider = groqKey ? 'groq' : 'openai';
    
    console.log(`Using ${provider} API for generation`);

    // Run the agent pipeline
    const result = await runAgent(userIntent, previousCode, apiKey, provider as 'openai' | 'groq');

    res.status(200).json(result);
  } catch (error: any) {
    console.error('Generate API error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to generate UI',
      details: error.toString()
    });
  }
}
