// Preview Panel Component - Right panel for live UI rendering

import React, { useState, useMemo, useEffect } from 'react';
import { Eye, AlertTriangle, RefreshCw } from 'lucide-react';
import * as UI from '@/components/ui';

interface PreviewPanelProps {
  code: string;
}

// Load Babel on client side only
let Babel: any = null;
if (typeof window !== 'undefined') {
  import('@babel/standalone').then((babel: any) => {
    Babel = babel;
  });
}

export default function PreviewPanel({ code }: PreviewPanelProps) {
  const [error, setError] = useState<string>('');
  const [key, setKey] = useState(0);
  const [babelReady, setBabelReady] = useState(false);

  useEffect(() => {
    // Wait for Babel to load
    const checkBabel = setInterval(() => {
      if (Babel) {
        setBabelReady(true);
        clearInterval(checkBabel);
      }
    }, 100);

    return () => clearInterval(checkBabel);
  }, []);

  // Force refresh
  const handleRefresh = () => {
    setKey(prev => prev + 1);
  };

  // Render the generated UI
  const RenderedUI = useMemo(() => {
    if (!code || !babelReady || !Babel) return null;

    try {
      setError('');

      // Transform JSX to JavaScript using Babel
      const transformed = Babel.transform(code, {
        presets: ['react'],
        filename: 'generated.tsx',
      }).code;

      // Remove import statements from transformed code
      const cleanCode = transformed
        .replace(/import\s+{[^}]+}\s+from\s+['"][^'"]+['"];?\s*/g, '')
        .replace(/import.*from.*;?\s*/g, '')
        .trim();

      // Create the component function with all UI components in scope
      // Adding 'use strict' and wrapping in try-catch for better error handling
      const componentFunction = new Function(
        'React',
        'useState',
        'useEffect',
        ...Object.keys(UI),
        `
        'use strict';
        try {
          ${cleanCode}
          return GeneratedUI;
        } catch (error) {
          console.error('Component execution error:', error);
          throw error;
        }
        `
      );

      // Execute and get the component
      const Component = componentFunction(
        React,
        React.useState,
        React.useEffect,
        ...Object.values(UI)
      );

      return Component;
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to render UI';
      setError(errorMsg);
      console.error('Preview error:', err);
      console.error('Original code:', code);
      return null;
    }
  }, [code, key, babelReady]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-3 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Eye className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Live Preview</h2>
          </div>
          <button
            onClick={handleRefresh}
            className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900"
            title="Refresh preview"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 overflow-auto p-4 bg-gray-50">
        {error ? (
          <div className="h-full flex items-center justify-center p-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-red-900 mb-1">Rendering Error</h3>
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          </div>
        ) : !code ? (
          <div className="h-full flex items-center justify-center p-8">
            <div className="text-center">
              <Eye className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No preview available</p>
              <p className="text-sm text-gray-500 mt-1">
                Generate a UI to see it rendered here
              </p>
            </div>
          </div>
        ) : RenderedUI ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <RenderedUI />
          </div>
        ) : null}
      </div>
    </div>
  );
}
