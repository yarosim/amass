'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithGoogle, signInWithMicrosoft, signInWithGithub, getIdToken } from '@/lib/firebase/auth';
import { track, Events } from '@/lib/analytics';

interface OAuthButtonsProps {
  onError: (msg: string) => void;
  mode: 'signin' | 'signup';
}

export function OAuthButtons({ onError, mode }: OAuthButtonsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleOAuth(provider: 'google' | 'microsoft' | 'github') {
    setLoading(provider);
    onError('');

    try {
      const signInFn = { google: signInWithGoogle, microsoft: signInWithMicrosoft, github: signInWithGithub }[provider];
      const result = await signInFn();
      const isNew = (result as { _tokenResponse?: { isNewUser?: boolean } })._tokenResponse?.isNewUser;

      track(isNew ? Events.SIGNUP_STARTED : Events.WEEKLY_ACTIVE_USER, { provider });

      // Create session cookie
      const token = await getIdToken();
      if (token) {
        await fetch('/api/auth/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken: token }),
        });
      }

      if (isNew || mode === 'signup') {
        // Provision tenant for new users
        if (token) {
          await fetch('/api/auth/provision', {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
          });
        }
        track(Events.SIGNUP_COMPLETED, { provider });
        router.push('/subscribe');
      } else {
        router.push('/app/dashboard');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed';
      if (!msg.includes('popup-closed')) onError(msg);
    } finally {
      setLoading(null);
    }
  }

  const buttons = [
    {
      id: 'google',
      label: 'Continue with Google',
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      ),
    },
    {
      id: 'microsoft',
      label: 'Continue with Microsoft',
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24">
          <path fill="#F25022" d="M1 1h10v10H1z"/>
          <path fill="#00A4EF" d="M13 1h10v10H13z"/>
          <path fill="#7FBA00" d="M1 13h10v10H1z"/>
          <path fill="#FFB900" d="M13 13h10v10H13z"/>
        </svg>
      ),
    },
    {
      id: 'github',
      label: 'Continue with GitHub',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {buttons.map((btn) => (
        <button
          key={btn.id}
          onClick={() => handleOAuth(btn.id as 'google' | 'microsoft' | 'github')}
          disabled={loading !== null}
          className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 text-gray-700 font-medium px-4 py-3 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading === btn.id ? (
            <div className="animate-spin h-5 w-5 border-2 border-gray-400 border-t-transparent rounded-full" />
          ) : (
            btn.icon
          )}
          {btn.label}
        </button>
      ))}
    </div>
  );
}
