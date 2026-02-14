// Code Panel - middle section
// Shows the generated code and AI explanation in tabs

import { useState } from 'react';
import { Code, FileText, Copy, Check } from 'lucide-react';

interface CodePanelProps {
  code: string;
  explanation: string;
  onCodeChange: (newCode: string) => void;
}

export default function CodePanel({ code, explanation, onCodeChange }: CodePanelProps) {
  const [activeTab, setActiveTab] = useState<'code' | 'explanation'>('code');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    // Reset the copied state after 2 seconds
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header with Tabs */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'code'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Code className="w-4 h-4" />
              <span>Code</span>
            </button>
            <button
              onClick={() => setActiveTab('explanation')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'explanation'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Explanation</span>
            </button>
          </div>
          {activeTab === 'code' && code && (
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  <span className="text-green-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'code' ? (
          code ? (
            <textarea
              value={code}
              onChange={(e) => onCodeChange(e.target.value)}
              className="w-full h-full p-4 font-mono text-xs bg-gray-900 text-gray-100 focus:outline-none resize-none"
              spellCheck={false}
            />
          ) : (
            <div className="h-full flex items-center justify-center p-8">
              <div className="text-center">
                <Code className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No code generated yet</p>
                <p className="text-sm text-gray-500 mt-1">
                  Describe your UI in the chat panel to get started
                </p>
              </div>
            </div>
          )
        ) : (
          explanation ? (
            <div className="h-full overflow-y-auto p-4 bg-white">
              <pre className="text-xs text-gray-700 whitespace-pre-wrap font-mono">
                {explanation}
              </pre>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center p-8">
              <div className="text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No explanation available</p>
                <p className="text-sm text-gray-500 mt-1">
                  Generate a UI to see the AI's reasoning
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
