'use client';

import { WifiOff, RefreshCw } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md px-4">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gray-100 rounded-full">
            <WifiOff className="h-12 w-12 text-gray-500" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">You&apos;re Offline</h2>
        <p className="text-gray-600 mb-8">
          No internet connection detected. Some features may be unavailable. Your work is saved locally.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="btn-primary inline-flex items-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      </div>
    </div>
  );
}
