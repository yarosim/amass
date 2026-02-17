'use client';

import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { onAuthChange } from '@/lib/firebase/auth';
import { identify } from '@/lib/analytics';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      setState({ user, loading: false, error: null });
      if (user) {
        identify(user.uid, {
          email: user.email,
          name: user.displayName,
          photo: user.photoURL,
        });
      }
    });
    return unsubscribe;
  }, []);

  return state;
}
