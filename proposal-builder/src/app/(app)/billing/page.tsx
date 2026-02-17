'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useSubscription } from '@/hooks/useSubscription';
import { CreditCard, ExternalLink, AlertCircle } from 'lucide-react';
import { PLANS } from '@/lib/stripe/plans';
import { formatDate } from '@/lib/utils';

export default function BillingPage() {
  const { user } = useAuth();
  const { status, plan, trialEndsAt, daysLeft } = useSubscription();
  const [loading, setLoading] = useState(false);

  async function openPortal() {
    if (!user) return;
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/stripe/portal', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch {
      alert('Unable to open billing portal. Please contact support.');
    } finally {
      setLoading(false);
    }
  }

  const planInfo = PLANS[plan as keyof typeof PLANS];

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Billing & Subscription</h1>
        <p className="text-gray-600 mt-1">Manage your subscription and payment methods.</p>
      </div>

      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <CreditCard className="h-6 w-6 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Current Plan</h2>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {planInfo?.name ?? plan.charAt(0).toUpperCase() + plan.slice(1)}
            </p>
            <p className="text-gray-500 capitalize">
              {status === 'active' ? 'Active' :
               status === 'trialing_full' ? `Trial — ${daysLeft} days left (full access)` :
               status === 'trialing_standard' ? `Trial — ${daysLeft} days left` :
               status}
            </p>
          </div>
          {planInfo && (
            <p className="text-2xl font-bold text-blue-600">{planInfo.monthlyLabel}</p>
          )}
        </div>

        {trialEndsAt && (
          <p className="text-sm text-gray-500 mb-4">
            Trial ends: {formatDate(trialEndsAt)}
          </p>
        )}

        {status === 'active' ? (
          <button
            onClick={openPortal}
            disabled={loading}
            className="btn-secondary flex items-center gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            {loading ? 'Opening...' : 'Manage Subscription'}
          </button>
        ) : (
          <a href="/subscribe" className="btn-primary inline-block">
            Upgrade to Paid Plan
          </a>
        )}
      </div>

      {(status === 'trialing_full' || status === 'trialing_standard') && (
        <div className="card p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-blue-900">You&apos;re on a free trial</p>
              <p className="text-sm text-blue-700 mt-1">
                Add a payment method to continue after your trial ends.
                Your proposals and data will be preserved.
              </p>
              <a href="/subscribe" className="btn-primary inline-block mt-3 text-sm py-2 px-4">
                Upgrade Now
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="card p-6 mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h2>
        <p className="text-gray-600 text-sm">
          For billing questions, contact us at{' '}
          <a href="mailto:support@yarosecurity.com" className="text-blue-600 hover:underline">
            support@yarosecurity.com
          </a>{' '}
          or call{' '}
          <a href="tel:+19197019684" className="text-blue-600 hover:underline">
            919-701-9684
          </a>.
        </p>
        <p className="text-gray-500 text-xs mt-2">
          Mon–Fri: 9AM–6PM EST · Sat: 10AM–4PM EST
        </p>
      </div>
    </div>
  );
}
