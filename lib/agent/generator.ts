// Code Generator Agent
// Takes the plan and actually generates the React component code
// Had to add a lot of examples to the prompt to get consistent output

import { Plan, GeneratedCode } from '@/types/agent';
import { validateGeneratedCode } from '@/lib/validation';
import { callLLM } from './api-client';

export const GENERATOR_PROMPT = `You are a React code generator. Your job is to convert a UI plan into clean, working React code.

Critical Rules:
1. ONLY use components from: Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart
2. All components must be imported from '@/components/ui'
3. NO inline styles allowed
4. NO dynamic CSS generation
5. NO new component creation
6. Use only pre-defined Tailwind classes for layouts (flex, grid, space, padding, margin)
7. All code must be a valid React functional component
8. ALWAYS use React.useState for Input components and interactive elements
9. Import React and useState at the top
10. For Table, Sidebar, Navbar, Chart: ALWAYS provide data/items arrays, never leave them empty or undefined

Component Import Example:
import React, { useState } from 'react';
import { Button, Card, Input, Table, Sidebar, Chart } from '@/components/ui';

Your output should be ONLY the React component code, starting with imports.
Do NOT include any markdown formatting, code blocks, or explanations.
Do NOT include export default statement.

The component should be named 'GeneratedUI' and must be a functional component.

Example 1 - Form with Inputs:
import React, { useState } from 'react';
import { Button, Card, Input } from '@/components/ui';

const GeneratedUI = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  return (
    <div className="p-4">
      <Card title="Example Form">
        <div className="space-y-4">
          <Input 
            label="Name" 
            value={name} 
            onChange={setName} 
            placeholder="Enter your name" 
          />
          <Input 
            label="Email" 
            type="email"
            value={email} 
            onChange={setEmail} 
            placeholder="Enter your email" 
          />
          <Button variant="primary">Submit</Button>
        </div>
      </Card>
    </div>
  );
};

Example 2 - Table with Data:
import React from 'react';
import { Card, Table } from '@/components/ui';

const GeneratedUI = () => {
  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' }
  ];

  const data = [
    { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'User' }
  ];

  return (
    <div className="p-4">
      <Card title="Users">
        <Table columns={columns} data={data} striped hoverable />
      </Card>
    </div>
  );
};

Example 3 - Dashboard with Sidebar and Chart:
import React from 'react';
import { Sidebar, Card, Chart } from '@/components/ui';

const GeneratedUI = () => {
  const sidebarItems = [
    { label: 'Dashboard', active: true },
    { label: 'Analytics', active: false },
    { label: 'Settings', active: false }
  ];

  const chartData = [
    { label: 'Jan', value: 65 },
    { label: 'Feb', value: 78 },
    { label: 'Mar', value: 90 }
  ];

  return (
    <div className="flex min-h-screen">
      <div className="w-64">
        <Sidebar items={sidebarItems} header={<h2 className="text-xl font-bold">Dashboard</h2>} />
      </div>
      <div className="flex-1 p-8">
        <Card title="Monthly Stats">
          <Chart data={chartData} type="bar" />
        </Card>
      </div>
    </div>
  );
};`;

export async function generateCode(
  plan: Plan,
  userIntent: string,
  previousCode?: string,
  apiKey?: string,
  provider: 'openai' | 'groq' = 'openai'
): Promise<GeneratedCode> {
  if (!apiKey) {
    throw new Error('API key not configured');
  }

  const isModification = !!previousCode;
  const contextPrompt = isModification
    ? `\n\nPrevious Code:\n${previousCode}\n\nMODIFY the existing code according to the plan. DO NOT rewrite everything - make targeted changes only.`
    : '\n\nGenerate new code according to the plan.';

  // Select model based on provider
  const model = provider === 'groq' ? 'llama-3.3-70b-versatile' : 'gpt-4o';

  try {
    const data = await callLLM({
      model,
      messages: [
        { role: 'system', content: GENERATOR_PROMPT },
        {
          role: 'user',
          content: `User Intent: ${userIntent}\n\nPlan:\n${JSON.stringify(plan, null, 2)}${contextPrompt}`,
        },
      ],
      temperature: 0.3,
    }, apiKey, provider);
    let code = data.choices[0].message.content.trim();

    // Clean up the code
    code = code.replace(/```tsx?\n?/g, '').replace(/```\n?/g, '');
    code = code.trim();

    // Validate the generated code
    const validation = validateGeneratedCode(code);
    if (!validation.isValid) {
      throw new Error(`Code validation failed: ${validation.errors.join(', ')}`);
    }

    // Extract imports and components
    const importMatch = code.match(/import\s+{([^}]+)}\s+from\s+['"]@\/components\/ui['"]/);
    const imports = importMatch
      ? importMatch[1].split(',').map((s: string) => s.trim())
      : [];

    return {
      code,
      imports,
      components: plan.components,
    };
  } catch (error) {
    console.error('Generator error:', error);
    throw error;
  }
}
