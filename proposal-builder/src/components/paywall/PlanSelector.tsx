'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { PLANS } from '@/lib/stripe/plans';
import { Check, Zap, ExternalLink } from 'lucide-react';

export function PlanSelector() {
  const { user } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  async function selectPlan(planId: string) {
    if (!user) return;
    const plan = PLANS[planId as keyof typeof PLANS];
    if (!plan) return;

    // Use payment link (simplest integration)
    const params = new URLSearchParams({
      prefilled_email: user.email || '',
      client_reference_id: user.uid,
    });

    setLoading(planId);
    window.location.href = `${plan.paymentLink}?${params}`;
  }

  const plans = Object.values(PLANS);

  return (
    <div>
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <button
          onClick={() => setBilling('monthly')}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${billing === 'monthly' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBilling('annual')}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${billing === 'annual' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Annual <span className="ml-1 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">Save 17%</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const isPopular = 'badge' in plan && plan.badge;
          const price = billing === 'annual' ? plan.monthlyPrice * 10 / 12 : plan.monthlyPrice;
          const priceLabel = billing === 'annual' ? plan.annualLabel : plan.monthlyLabel;

          return (
            <div
              key={plan.id}
              className={`card p-8 relative ${isPopular ? 'border-2 border-blue-600 shadow-xl' : ''}`}
            >
              {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-extrabold text-gray-900">
                    ${(price / 100).toFixed(2)}
                  </span>
                  <span className="text-gray-500">/mo</span>
                </div>
                <p className="text-sm text-green-600 mt-1">{priceLabel}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => selectPlan(plan.id)}
                disabled={loading !== null}
                className={`w-full flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-xl transition-all ${
                  isPopular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'border-2 border-gray-300 hover:border-blue-600 text-gray-900 hover:text-blue-600'
                } disabled:opacity-50`}
              >
                {loading === plan.id ? (
                  <div className="animate-spin h-5 w-5 border-2 border-current border-t-transparent rounded-full" />
                ) : (
                  <>
                    Get Started
                    <ExternalLink className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
