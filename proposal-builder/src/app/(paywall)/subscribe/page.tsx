'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { PlanSelector } from '@/components/paywall/PlanSelector';
import { TrialBanner } from '@/components/paywall/TrialBanner';
import { Zap } from 'lucide-react';

export default function SubscribePage() {
  const { user, loading: authLoading } = useAuth();
  const { status, daysLeft, loading: subLoading } = useSubscription();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (authLoading || subLoading) return;
    if (!user) { router.replace('/login'); return; }
    if (status === 'active') { router.replace('/app/dashboard'); return; }
  }, [user, status, authLoading, subLoading, router]);

  if (authLoading || subLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-xl">
              <Zap className="h-8 w-8 text-white" />
            </div>
          </div>

          {(status === 'trialing_full' || status === 'trialing_standard') && daysLeft !== null ? (
            <TrialBanner daysLeft={daysLeft} status={status} />
          ) : (
            <>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h1>
              <p className="text-xl text-gray-600">
                Unlock full access to AI-powered proposals and promotions
              </p>
            </>
          )}
        </div>

        <PlanSelector />

        <p className="text-center text-sm text-gray-500 mt-8">
          30-day money-back guarantee · Cancel anytime · Secure payment by Stripe
        </p>
      </div>
    </div>
  );
}
