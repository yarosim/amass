'use client';

import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md px-4">
        <div className="flex justify-center mb-4">
          <AlertTriangle className="h-12 w-12 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
        <p className="text-gray-600 mb-6">
          {error.message || 'An unexpected error occurred. Our team has been notified.'}
        </p>
        <button onClick={reset} className="btn-primary">
          Try again
        </button>
        <p className="mt-4 text-sm text-gray-500">
          If this persists, contact{' '}
          <a href="mailto:support@yarosecurity.com" className="text-blue-600 hover:underline">
            support@yarosecurity.com
          </a>
        </p>
      </div>
    </div>
  );
}
