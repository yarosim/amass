'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Play, Clock, Shield } from 'lucide-react';
import { signInWithToken } from '@/lib/firebase/auth';
import { track, Events } from '@/lib/analytics';

export default function DemoPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startDemo(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/demo/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error('Failed to create demo session');
      const { customToken, expiresAt } = await res.json();

      await signInWithToken(customToken);

      sessionStorage.setItem('demoExpiresAt', expiresAt);
      track(Events.DEMO_STARTED, { email });

      router.push('/app/dashboard');
    } catch {
      setError('Unable to start demo. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Clock className="h-4 w-4" />
            25-minute full access demo
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Try ProposalAI Free</h1>
          <p className="text-gray-600 mt-2">No account required. Experience the full product.</p>
        </div>

        <form onSubmit={startDemo} className="space-y-4">
          <div>
            <label className="label">Your email (optional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="input"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                <Play className="h-5 w-5" />
                Start Demo
              </>
            )}
          </button>
        </form>

        <div className="flex items-center gap-2 mt-6 text-sm text-gray-500">
          <Shield className="h-4 w-4" />
          Demo data is isolated — your session is private and temporary.
        </div>
      </div>
    </div>
  );
}
