import { Metadata } from 'next';
import { Hero } from '@/components/marketing/Hero';
import { PainPoints } from '@/components/marketing/PainPoints';
import { Features } from '@/components/marketing/Features';
import { PricingTable } from '@/components/marketing/PricingTable';
import { SocialProof } from '@/components/marketing/SocialProof';
import { FAQ } from '@/components/marketing/FAQ';
import { FinalCTA } from '@/components/marketing/FinalCTA';

export const metadata: Metadata = {
  title: 'ProposalAI — AI-Powered Proposals & Promotions That Win Clients',
  description: 'Generate professional business proposals and promotional campaigns in under 2 minutes. Powered by Google Gemini AI. 5-day free trial, no credit card required.',
};

export default function LandingPage() {
  return (
    <>
      <Hero />
      <PainPoints />
      <Features />
      <SocialProof />
      <PricingTable />
      <FAQ />
      <FinalCTA />
    </>
  );
}
