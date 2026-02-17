'use client';

import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import type { SubStatus } from '@/types/subscription';

interface SubscriptionState {
  status: SubStatus;
  plan: string;
  trialEndsAt: Date | null;
  daysLeft: number | null;
  loading: boolean;
}

function computeStatus(sub: Record<string, unknown>): SubStatus {
  const now = new Date();

  if (sub.status === 'active') return 'active';
  if (sub.status === 'past_due') return 'past_due';
  if (sub.status === 'canceled' || sub.status === 'expired') return 'canceled';

  if (sub.status === 'trialing') {
    const trialEnd = sub.trialEndsAt instanceof Date
      ? sub.trialEndsAt
      : new Date((sub.trialEndsAt as { seconds: number }).seconds * 1000);
    const fullEnd = sub.fullAccessUntil instanceof Date
      ? sub.fullAccessUntil
      : new Date((sub.fullAccessUntil as { seconds: number }).seconds * 1000);

    if (now > trialEnd) return 'inactive';
    if (now <= fullEnd) return 'trialing_full';
    return 'trialing_standard';
  }

  return 'inactive';
}

export function useSubscription(): SubscriptionState {
  const { user, loading: authLoading } = useAuth();
  const [orgId, setOrgId] = useState<string | null>(null);
  const [state, setState] = useState<SubscriptionState>({
    status: 'inactive',
    plan: 'trial',
    trialEndsAt: null,
    daysLeft: null,
    loading: true,
  });

  // Get orgId from user document
  useEffect(() => {
    if (!user) { setOrgId(null); return; }
    const unsub = onSnapshot(doc(db, 'users', user.uid), (snap) => {
      if (snap.exists()) setOrgId(snap.data().organizationId ?? null);
    });
    return unsub;
  }, [user]);

  // Subscribe to org document
  useEffect(() => {
    if (!orgId) {
      setState(s => ({ ...s, loading: false }));
      return;
    }

    const unsub = onSnapshot(doc(db, 'organizations', orgId), (snap) => {
      if (!snap.exists()) {
        setState({ status: 'inactive', plan: 'trial', trialEndsAt: null, daysLeft: null, loading: false });
        return;
      }

      const sub = snap.data().subscription as Record<string, unknown>;
      const status = computeStatus(sub);

      let trialEndsAt: Date | null = null;
      let daysLeft: number | null = null;

      if (sub.trialEndsAt) {
        trialEndsAt = sub.trialEndsAt instanceof Date
          ? sub.trialEndsAt
          : new Date((sub.trialEndsAt as { seconds: number }).seconds * 1000);
        daysLeft = Math.max(0, Math.ceil((trialEndsAt.getTime() - Date.now()) / 86400000));
      }

      setState({
        status,
        plan: (sub.plan as string) || 'trial',
        trialEndsAt,
        daysLeft,
        loading: false,
      });
    });

    return unsub;
  }, [orgId]);

  return { ...state, loading: state.loading || authLoading };
}
