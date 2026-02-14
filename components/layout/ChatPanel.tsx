// Chat Panel - left side of the screen
// Handles user input and shows version history

import { useState } from 'react';
import { UIVersion } from '@/types/agent';
import { MessageSquare, Send, History, RotateCcw } from 'lucide-react';

interface ChatPanelProps {
  onGenerate: (userIntent: string) => void;
  isGenerating: boolean;
  error: string;
  versions: UIVersion[];
  onRollback: (version: UIVersion) => void;
}

export default function ChatPanel({
  onGenerate,
  isGenerating,
  error,
  versions,
  onRollback,
}: ChatPanelProps) {
  const [input, setInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Make sure there's actually text and we're not already generating
    if (input.trim() && !isGenerating) {
      onGenerate(input.trim());
      setInput(''); // Clear the input after submitting
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-3 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">User Intent</h2>
          </div>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900"
          >
            <History className="w-4 h-4" />
            <span>History</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {showHistory && versions.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700">Version History</h3>
            {versions.map((version, index) => (
              <div
                key={version.id}
                className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  onRollback(version);
                  setShowHistory(false);
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-medium text-blue-600">{version.id}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(version.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-2">{version.userIntent}</p>
                  </div>
                  <RotateCcw className="w-4 h-4 text-gray-400 ml-2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">Getting Started</h3>
              <p className="text-sm text-blue-700 mb-3">
                Describe the UI you want to create in plain English. The AI will generate it using our deterministic component library.
              </p>
              <div className="text-xs text-blue-600 space-y-1">
                <p>• "Create a dashboard with user statistics"</p>
                <p>• "Add a settings modal to the page"</p>
                <p>• "Make the design more minimal"</p>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-red-900 mb-1">Error</h3>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {versions.length > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-green-900 mb-1">Success!</h3>
                <p className="text-sm text-green-700">
                  UI generated successfully. You can now modify it by describing your changes.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your UI or modification..."
            disabled={isGenerating}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={4}
          />
          <button
            type="submit"
            disabled={!input.trim() || isGenerating}
            className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{versions.length > 0 ? 'Modify UI' : 'Generate UI'}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
