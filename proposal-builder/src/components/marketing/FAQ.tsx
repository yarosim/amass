'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  { q: 'How does the 5-day trial work?', a: 'You get full access to all features for 5 days — no credit card required. After 5 days, you\'ll have standard access for the remainder of your 14-day trial period. After 14 days, a paid subscription is required to continue.' },
  { q: 'How good is the AI? Can I trust it for real client proposals?', a: 'ProposalAI uses Google Gemini 1.5 Pro — one of the most capable AI models available. The output is professional and specific to your inputs. We recommend reviewing and personalizing the AI output before sending to clients, but most users find it needs minimal editing.' },
  { q: 'Is my client data secure?', a: 'Absolutely. All data is encrypted at rest and in transit. We use Firebase (Google Cloud) with strict multi-tenant isolation — your data is never mixed with other organizations\' data. We are GDPR-compliant.' },
  { q: 'Can I import my existing proposal templates?', a: 'Yes! You can paste your existing templates into our template system and use them as a starting point for AI generation.' },
  { q: 'Do I need technical skills to use ProposalAI?', a: 'Not at all. ProposalAI is designed for non-technical users. If you can describe your project in plain English, you can generate a professional proposal.' },
  { q: 'What happens to my data if I cancel?', a: 'You retain access until the end of your billing period. After cancellation, your data is preserved for 30 days so you can export it. We then securely delete all personal data.' },
  { q: 'Can I use ProposalAI for any industry?', a: 'Yes! ProposalAI works for software development, marketing, consulting, design, construction, and any other service business. The AI adapts to your industry automatically.' },
  { q: 'Do you offer refunds?', a: 'We offer a 30-day money-back guarantee on paid subscriptions. Contact support@yarosecurity.com within 30 days of payment for a full refund.' },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
