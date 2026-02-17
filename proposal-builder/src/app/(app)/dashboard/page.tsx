'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { MetricsCards } from '@/components/app/MetricsCards';
import { RecentProposals } from '@/components/app/RecentProposals';
import { QuickActions } from '@/components/app/QuickActions';
import { OnboardingTutorial } from '@/components/app/OnboardingTutorial';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import { track, Events } from '@/lib/analytics';
import { CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const { status, plan, daysLeft } = useSubscription();
  const searchParams = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (searchParams.get('checkout') === 'success') {
      setShowSuccess(true);
      track(Events.SUBSCRIPTION_ACTIVATED, { plan });
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [searchParams, plan]);

  useEffect(() => {
    if (!user) return;
    getDoc(doc(db, 'users', user.uid)).then(snap => {
      if (snap.exists() && !snap.data().onboardingCompleted) {
        setShowOnboarding(true);
      }
    });
  }, [user]);

  useEffect(() => {
    track(Events.WEEKLY_ACTIVE_USER, { device: 'web', status, plan });
  }, [status, plan]);

  return (
    <>
      {showOnboarding && (
        <OnboardingTutorial onComplete={() => setShowOnboarding(false)} />
      )}

      {showSuccess && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
          <div>
            <p className="font-medium text-green-900">Subscription activated!</p>
            <p className="text-sm text-green-700">Welcome to ProposalAI. Start creating your first proposal.</p>
          </div>
        </div>
      )}

      {(status === 'trialing_full' || status === 'trialing_standard') && daysLeft !== null && daysLeft <= 3 && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-amber-900 font-medium">
            Your trial ends in {daysLeft} day{daysLeft !== 1 ? 's' : ''}.{' '}
            <a href="/subscribe" className="underline font-semibold">Upgrade now</a> to keep access.
          </p>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back{user?.displayName ? `, ${user.displayName.split(' ')[0]}` : ''}!
        </h1>
        <p className="text-gray-600 mt-1">Here&apos;s what&apos;s happening with your proposals.</p>
      </div>

      <MetricsCards />
      <QuickActions />
      <RecentProposals />
    </>
  );
}
