'use client';

import Link from 'next/link';
import { Check, Zap } from 'lucide-react';
import { PLANS } from '@/lib/stripe/plans';

export function PricingTable() {
  const plans = Object.values(PLANS);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle">
            5-day free trial on all plans. No credit card required. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const isPopular = 'badge' in plan && plan.badge;
            return (
              <div
                key={plan.id}
                className={`card p-8 relative ${isPopular ? 'border-2 border-blue-600 shadow-xl scale-105' : ''}`}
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
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-gray-900">
                      ${(plan.monthlyPrice / 100).toFixed(2)}
                    </span>
                    <span className="text-gray-500">/mo</span>
                  </div>
                  <p className="text-sm text-green-600 mt-1">{plan.annualLabel}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`block text-center font-semibold py-3 px-6 rounded-xl transition-colors ${
                    isPopular
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'border-2 border-gray-300 hover:border-blue-600 text-gray-900 hover:text-blue-600'
                  }`}
                >
                  Start Free Trial
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10 space-y-2">
          <p className="text-gray-500 text-sm">
            ✓ 30-day money-back guarantee &nbsp;·&nbsp; ✓ Secure payment by Stripe &nbsp;·&nbsp; ✓ Cancel anytime
          </p>
          <p className="text-gray-400 text-xs">
            Need a custom plan?{' '}
            <a href="mailto:contact@yarosecurity.com" className="text-blue-600 hover:underline">Contact us</a>
          </p>
        </div>
      </div>
    </section>
  );
}
