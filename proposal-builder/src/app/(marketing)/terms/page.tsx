import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service — ProposalAI',
  description: 'ProposalAI Terms of Service.',
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
      <div className="prose prose-gray max-w-none">
        <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <h2>1. Acceptance of Terms</h2>
        <p>By using ProposalAI, you agree to these Terms of Service. If you do not agree, do not use our service.</p>

        <h2>2. Service Description</h2>
        <p>ProposalAI provides AI-powered tools for creating business proposals and promotional materials. The service is provided &quot;as is&quot; and is intended for business use only.</p>

        <h2>3. Subscription & Billing</h2>
        <ul>
          <li>Subscriptions are billed monthly or annually as selected</li>
          <li>5-day free trial with full access; no credit card required for trial</li>
          <li>Subscriptions auto-renew unless canceled</li>
          <li>Cancel anytime from your billing settings</li>
          <li>No refunds for partial billing periods</li>
        </ul>

        <h2>4. Acceptable Use</h2>
        <p>You may not use ProposalAI to generate fraudulent, misleading, or illegal content. You are responsible for all content created with your account.</p>

        <h2>5. Intellectual Property</h2>
        <p>Content you create using ProposalAI belongs to you. We retain rights to the underlying platform, AI models, and templates.</p>

        <h2>6. Data & Privacy</h2>
        <p>Use of ProposalAI is subject to our Privacy Policy. We implement strong security measures but cannot guarantee absolute security.</p>

        <h2>7. Limitation of Liability</h2>
        <p>ProposalAI shall not be liable for indirect, incidental, or consequential damages. Our liability is limited to the amount paid in the 12 months preceding any claim.</p>

        <h2>8. AI-Generated Content Disclaimer</h2>
        <p>AI-generated proposals and content are starting points. Review all AI output before sending to clients. ProposalAI is not responsible for the accuracy or appropriateness of AI-generated content.</p>

        <h2>9. Governing Law</h2>
        <p>These Terms are governed by the laws of the State of North Carolina.</p>

        <h2>10. Contact</h2>
        <p>PNS Global LLC | Durham, NC 27712 | pnsgloballlc@gmail.com | 919-701-9684</p>
      </div>
    </div>
  );
}
