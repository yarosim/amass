'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { Navbar } from '@/components/app/Navbar';
import { DemoTimer } from '@/components/auth/DemoTimer';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const { status, loading: subLoading } = useSubscription();
  const router = useRouter();

  useEffect(() => {
    if (authLoading || subLoading) return;
    if (!user) { router.replace('/login'); return; }

    const allowed = ['active', 'trialing_full', 'trialing_standard'];
    if (!allowed.includes(status)) {
      router.replace('/subscribe');
    }
  }, [user, status, authLoading, subLoading, router]);

  if (authLoading || subLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  const isDemo = user?.email?.includes('@demo.internal');

  return (
    <div className="min-h-screen bg-gray-50">
      {isDemo && <DemoTimer />}
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
