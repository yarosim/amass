'use client';

import { AIAssistant } from '@/components/app/AIAssistant';

export default function AIAssistantPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">AI Assistant</h1>
        <p className="text-gray-600 mt-1">
          Generate proposals, email campaigns, and analyze documents with Google Gemini AI.
        </p>
      </div>
      <AIAssistant />
    </div>
  );
}
