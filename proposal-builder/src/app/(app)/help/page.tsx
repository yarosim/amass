'use client';

import { useState } from 'react';
import { useOnboarding } from '@/hooks/useOnboarding';
import { OnboardingTutorial } from '@/components/app/OnboardingTutorial';
import { Search, Book, MessageCircle, Play, ChevronDown, ChevronRight } from 'lucide-react';

const FAQ_ITEMS = [
  { q: 'How do I create my first proposal?', a: 'Go to the AI Assistant tab, select "Generate Proposal", fill in the client details, and click Generate. ProposalAI will create a complete proposal in under 2 minutes.' },
  { q: 'Can I edit AI-generated proposals?', a: 'Yes! All AI-generated content is fully editable. Think of it as a high-quality first draft that you can customize to match your exact needs.' },
  { q: 'How many proposals can I create per day?', a: 'Starter: 10/day, Professional: 100/day, Enterprise: 1000/day. Trial users get 15/day.' },
  { q: 'Can I export proposals to PDF?', a: 'Yes. From any proposal, click the Export button and select PDF. Your branded proposal will be downloaded instantly.' },
  { q: 'How do I add my own branding?', a: 'Go to Settings → Branding to upload your logo, set brand colors, and add your company information.' },
  { q: 'What file types can I analyze with AI?', a: 'ProposalAI can analyze plain text, PDF text content, Word documents (as text), and other text-based documents.' },
  { q: 'How do I cancel my subscription?', a: 'Go to Billing → Manage Subscription → Cancel. Your access continues until the end of the billing period.' },
  { q: 'Is my data secure?', a: 'Yes. All data is encrypted at rest and in transit. We use Firebase (Google Cloud) infrastructure with multi-tenant isolation. Your data is never accessible to other organizations.' },
];

export default function HelpPage() {
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { showTutorial, startTutorial, completeTutorial, dismissTutorial, step, nextStep, prevStep } = useOnboarding();

  const filtered = FAQ_ITEMS.filter(
    item => item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {showTutorial && (
        <OnboardingTutorial
          onComplete={completeTutorial}
          onDismiss={dismissTutorial}
          step={step}
          onNext={nextStep}
          onPrev={prevStep}
        />
      )}

      <div className="max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Help Center</h1>
          <p className="text-gray-600 mt-1">Find answers, guides, and support.</p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search help articles..."
            className="input pl-12"
          />
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <button
            onClick={startTutorial}
            className="card p-4 text-left hover:border-blue-300 transition-colors"
          >
            <Play className="h-6 w-6 text-blue-600 mb-2" />
            <p className="font-medium text-gray-900">Re-run Tutorial</p>
            <p className="text-sm text-gray-500">Interactive product walkthrough</p>
          </button>

          <a href="/app/ai-assistant" className="card p-4 hover:border-blue-300 transition-colors">
            <Book className="h-6 w-6 text-purple-600 mb-2" />
            <p className="font-medium text-gray-900">AI Assistant</p>
            <p className="text-sm text-gray-500">Generate proposals & emails</p>
          </a>

          <a href="mailto:support@yarosecurity.com" className="card p-4 hover:border-blue-300 transition-colors">
            <MessageCircle className="h-6 w-6 text-green-600 mb-2" />
            <p className="font-medium text-gray-900">Contact Support</p>
            <p className="text-sm text-gray-500">support@yarosecurity.com</p>
          </a>
        </div>

        {/* FAQ */}
        <div className="card overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filtered.map((item, i) => (
              <div key={i} className="p-6">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="font-medium text-gray-900">{item.q}</span>
                  {openFaq === i
                    ? <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    : <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  }
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-gray-600 text-sm leading-relaxed">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 card p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Still need help?</h3>
          <p className="text-gray-600 text-sm mb-1">
            📧 <a href="mailto:support@yarosecurity.com" className="text-blue-600 hover:underline">support@yarosecurity.com</a>
          </p>
          <p className="text-gray-600 text-sm mb-1">
            📞 <a href="tel:+19197019684" className="text-blue-600 hover:underline">919-701-9684</a>
          </p>
          <p className="text-gray-500 text-xs mt-2">Mon–Fri: 9AM–6PM · Sat: 10AM–4PM · Sun: Closed (EST)</p>
        </div>
      </div>
    </>
  );
}
