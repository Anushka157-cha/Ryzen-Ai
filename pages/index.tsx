// Main page - where everything comes together
// This handles the 3-panel layout and coordinates between components

import { useState, useEffect } from 'react';
import Head from 'next/head';
import ChatPanel from '@/components/layout/ChatPanel';
import CodePanel from '@/components/layout/CodePanel';
import PreviewPanel from '@/components/layout/PreviewPanel';
import { AgentResult, UIVersion } from '@/types/agent';

export default function Home() {
  // State management for the app
  const [currentCode, setCurrentCode] = useState<string>('');
  const [currentExplanation, setCurrentExplanation] = useState<string>('');
  const [versions, setVersions] = useState<UIVersion[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string>('');

  const handleGenerate = async (userIntent: string) => {
    setIsGenerating(true);
    setError('');

    try {
      // Call the backend API
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userIntent,
          previousCode: currentCode || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate UI');
      }

      const result: AgentResult = await response.json();

      // Create a new version entry
      const newVersion: UIVersion = {
        id: `v${versions.length + 1}`,
        code: result.code.code,
        userIntent,
        explanation: result.explanation,
        timestamp: result.timestamp,
      };

      // Update state with new version
      setVersions([...versions, newVersion]);
      setCurrentCode(result.code.code);
      setCurrentExplanation(JSON.stringify(result.explanation, null, 2));
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle rolling back to a previous version
  const handleRollback = (version: UIVersion) => {
    setCurrentCode(version.code);
    setCurrentExplanation(JSON.stringify(version.explanation, null, 2));
  };

  // Handle manual code edits
  const handleCodeEdit = (newCode: string) => {
    setCurrentCode(newCode);
  };

  return (
    <>
      <Head>
        <title>AI UI Generator - Deterministic Components</title>
        <meta name="description" content="AI-powered UI generator with deterministic components" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="h-screen flex flex-col bg-gray-100">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI UI Generator</h1>
              <p className="text-sm text-gray-600">Deterministic Component System</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {versions.length} version{versions.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </header>

        {/* Main Content - Three Panels */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel - Chat */}
          <div className="w-1/3 border-r border-gray-200 bg-white flex flex-col">
            <ChatPanel
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              error={error}
              versions={versions}
              onRollback={handleRollback}
            />
          </div>

          {/* Middle Panel - Code Editor */}
          <div className="w-1/3 border-r border-gray-200 bg-white flex flex-col">
            <CodePanel
              code={currentCode}
              explanation={currentExplanation}
              onCodeChange={handleCodeEdit}
            />
          </div>

          {/* Right Panel - Live Preview */}
          <div className="w-1/3 bg-gray-50 flex flex-col">
            <PreviewPanel code={currentCode} />
          </div>
        </div>
      </main>
    </>
  );
}
