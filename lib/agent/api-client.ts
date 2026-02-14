// API Client with support for OpenAI and Groq

interface APIRequest {
  model: string;
  messages: Array<{ role: string; content: string }>;
  temperature: number;
  response_format?: { type: string };
}

type APIProvider = 'openai' | 'groq';

export async function callLLM(
  request: APIRequest,
  apiKey: string,
  provider: APIProvider = 'openai',
  maxRetries = 5
): Promise<any> {
  const endpoints = {
    openai: 'https://api.openai.com/v1/chat/completions',
    groq: 'https://api.groq.com/openai/v1/chat/completions'
  };

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(endpoints[provider], {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify(request),
      });

      if (response.ok) {
        return await response.json();
      }

      // Handle rate limiting (429)
      if (response.status === 429) {
        if (attempt < maxRetries) {
          const waitTime = Math.min(Math.pow(2, attempt) * 2000, 30000);
          console.log(`Rate limited. Retrying in ${waitTime / 1000}s... (attempt ${attempt + 1}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, waitTime));
          continue;
        }
        throw new Error(`Rate limit exceeded on ${provider}. Please wait and try again.`);
      }

      // Handle other errors
      const errorText = await response.text();
      throw new Error(`${provider.toUpperCase()} API error: ${response.statusText} - ${errorText}`);

    } catch (error: any) {
      lastError = error;
      
      if (!error.message?.includes('Rate limit') && attempt < maxRetries) {
        const waitTime = Math.pow(2, attempt) * 1000;
        console.log(`Request failed. Retrying in ${waitTime / 1000}s... (attempt ${attempt + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
        continue;
      }
      
      if (attempt === maxRetries) {
        throw lastError;
      }
    }
  }

  throw lastError || new Error('Request failed after retries');
}

// Backward compatibility
export async function callOpenAI(
  request: APIRequest,
  apiKey: string,
  maxRetries = 5
): Promise<any> {
  return callLLM(request, apiKey, 'openai', maxRetries);
}
