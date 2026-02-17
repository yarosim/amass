import { Metadata } from 'next';
import { PricingTable } from '@/components/marketing/PricingTable';
import { FAQ } from '@/components/marketing/FAQ';

export const metadata: Metadata = {
  title: 'Pricing — ProposalAI',
  description: 'Simple, transparent pricing. Start with a 5-day free trial. No credit card required.',
};

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <div className="py-20 text-center bg-gradient-to-b from-blue-50 to-white">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-gray-600">Start free for 5 days. No credit card required.</p>
      </div>
      <PricingTable />
      <FAQ />
    </div>
  );
}
