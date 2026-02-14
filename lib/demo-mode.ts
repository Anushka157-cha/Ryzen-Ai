// Demo Mode - Static examples for testing without API calls

import { AgentResult } from '@/types/agent';

const DEMO_EXAMPLES = [
  {
    keywords: ['dashboard', 'stats', 'card'],
    result: {
      plan: {
        layout: 'A dashboard layout with sidebar navigation and statistics cards',
        components: ['Sidebar', 'Card', 'Button'],
        reasoning: 'Dashboard requires navigation (Sidebar) and data display (Cards)',
      },
      code: {
        code: `import { Sidebar, Card, Button } from '@/components/ui';

const GeneratedUI = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        header={
          <div>
            <h2 className="text-xl font-bold">Dashboard</h2>
            <p className="text-sm text-gray-400">Analytics</p>
          </div>
        }
        items={[
          { label: 'Home', active: true },
          { label: 'Analytics', active: false },
          { label: 'Settings', active: false }
        ]}
      />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
        <div className="grid grid-cols-3 gap-6">
          <Card title="Total Users" variant="elevated">
            <p className="text-4xl font-bold text-blue-600">1,234</p>
            <p className="text-gray-600 mt-2">Active users</p>
          </Card>
          <Card title="Revenue" variant="elevated">
            <p className="text-4xl font-bold text-green-600">$45,678</p>
            <p className="text-gray-600 mt-2">This month</p>
          </Card>
          <Card title="Growth Rate" variant="elevated">
            <p className="text-4xl font-bold text-purple-600">23%</p>
            <p className="text-gray-600 mt-2">Year over year</p>
          </Card>
        </div>
      </div>
    </div>
  );
};`,
      },
      explanation: {
        overview: 'Created a dashboard with sidebar navigation and statistics cards',
        decisions: [
          { component: 'Sidebar', reason: 'Provides easy navigation between dashboard sections' },
          { component: 'Card', reason: 'Elevated variant displays key metrics prominently' },
        ],
        layoutChoice: 'Flexbox layout with sidebar on left and main content area for cards',
      },
      timestamp: Date.now(),
    },
  },
  {
    keywords: ['login', 'form', 'auth', 'signin'],
    result: {
      plan: {
        layout: 'Centered login form with inputs and submit button',
        components: ['Card', 'Input', 'Button'],
        reasoning: 'Login form needs inputs for credentials and a submit button',
      },
      code: {
        code: `import { Card, Input, Button } from '@/components/ui';

const GeneratedUI = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <Card title="Welcome Back" variant="elevated" className="w-full max-w-md">
        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
          />
          <Button variant="primary" size="lg" className="w-full">
            Sign In
          </Button>
          <p className="text-center text-sm text-gray-600 mt-4">
            Don't have an account? <a href="#" className="text-blue-600">Sign up</a>
          </p>
        </div>
      </Card>
    </div>
  );
};`,
      },
      explanation: {
        overview: 'Created a centered login form with email and password inputs',
        decisions: [
          { component: 'Card', reason: 'Elevated card provides visual focus for the form' },
          { component: 'Input', reason: 'Required for email and password entry' },
          { component: 'Button', reason: 'Primary variant for main action (submit)' },
        ],
        layoutChoice: 'Centered layout with gradient background for modern aesthetic',
      },
      timestamp: Date.now(),
    },
  },
  {
    keywords: ['table', 'list', 'data'],
    result: {
      plan: {
        layout: 'Data table with navigation bar',
        components: ['Navbar', 'Table', 'Button'],
        reasoning: 'Data display requires navbar for context and table for structured data',
      },
      code: {
        code: `import { Navbar, Table, Button } from '@/components/ui';

const GeneratedUI = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        logo={<span className="text-xl font-bold">Admin Panel</span>}
        items={[
          { label: 'Dashboard' },
          { label: 'Users' },
          { label: 'Reports' }
        ]}
        actions={<Button variant="primary" size="sm">Add User</Button>}
      />
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6">User Management</h1>
        <Table
          columns={['Name', 'Email', 'Role', 'Status']}
          data={[
            ['John Doe', 'john@example.com', 'Admin', 'Active'],
            ['Jane Smith', 'jane@example.com', 'User', 'Active'],
            ['Bob Johnson', 'bob@example.com', 'User', 'Inactive'],
          ]}
          striped
          hoverable
        />
      </div>
    </div>
  );
};`,
      },
      explanation: {
        overview: 'Created a user management interface with data table',
        decisions: [
          { component: 'Navbar', reason: 'Provides navigation and context for admin panel' },
          { component: 'Table', reason: 'Best for displaying structured user data' },
          { component: 'Button', reason: 'Action button for adding new users' },
        ],
        layoutChoice: 'Standard admin layout with navbar and content area',
      },
      timestamp: Date.now(),
    },
  },
];

export function getDemoResult(userIntent: string): AgentResult {
  const lowercaseIntent = userIntent.toLowerCase();
  
  // Find matching demo based on keywords
  for (const example of DEMO_EXAMPLES) {
    if (example.keywords.some(keyword => lowercaseIntent.includes(keyword))) {
      return example.result as AgentResult;
    }
  }
  
  // Default to dashboard if no match
  return DEMO_EXAMPLES[0].result as AgentResult;
}

export function isDemoMode(): boolean {
  const hasGroqKey = process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'demo';
  const hasOpenAIKey = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'demo';
  
  // Demo mode is ON only if DEMO_MODE=true OR no valid API keys exist
  return process.env.DEMO_MODE === 'true' || (!hasGroqKey && !hasOpenAIKey);
}
