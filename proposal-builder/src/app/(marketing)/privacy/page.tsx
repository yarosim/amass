import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — ProposalAI',
  description: 'ProposalAI Privacy Policy — how we collect, use, and protect your data.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      <div className="prose prose-gray max-w-none">
        <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <h2>1. Introduction</h2>
        <p>PNS Global LLC (&quot;ProposalAI,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the ProposalAI service. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.</p>
        <p>Contact: pnsgloballlc@gmail.com | 919-701-9684 | Durham, NC 27712</p>

        <h2>2. Information We Collect</h2>
        <ul>
          <li><strong>Account data:</strong> Name, email address, profile photo (via OAuth providers)</li>
          <li><strong>Usage data:</strong> Feature usage, session data, device/browser info, IP address</li>
          <li><strong>Business data:</strong> Proposals, client information, documents you create or upload</li>
          <li><strong>Payment data:</strong> Processed securely by Stripe; we do not store card details</li>
          <li><strong>AI interaction data:</strong> Prompts and outputs used to improve service quality</li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>Provide and improve the ProposalAI service</li>
          <li>Process payments and manage subscriptions</li>
          <li>Send transactional and service-related emails</li>
          <li>Analyze usage to improve AI models and features</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2>4. Data Storage & Security</h2>
        <p>Data is stored on Google Firebase (Firestore, Storage) and Google Cloud infrastructure. All data is encrypted at rest and in transit using TLS. We implement multi-tenant isolation — your data is never accessible to other organizations.</p>

        <h2>5. Third-Party Services</h2>
        <ul>
          <li><strong>Stripe:</strong> Payment processing (PCI-DSS compliant)</li>
          <li><strong>Google Firebase:</strong> Authentication, database, file storage</li>
          <li><strong>Google AI Studio (Gemini):</strong> AI content generation</li>
          <li><strong>PostHog:</strong> Product analytics</li>
          <li><strong>Sentry:</strong> Error monitoring</li>
        </ul>

        <h2>6. Your Rights (GDPR/CCPA)</h2>
        <ul>
          <li><strong>Access:</strong> Request a copy of your personal data</li>
          <li><strong>Deletion:</strong> Request deletion of your account and data</li>
          <li><strong>Portability:</strong> Export your data in JSON format</li>
          <li><strong>Correction:</strong> Update inaccurate data via account settings</li>
          <li><strong>Opt-out:</strong> Unsubscribe from marketing emails at any time</li>
        </ul>
        <p>To exercise any rights, contact: pnsgloballlc@gmail.com</p>

        <h2>7. AI Data Processing</h2>
        <p>When you use AI features, your inputs are sent to Google AI Studio (Gemini) for processing. We do not use your business data to train AI models without explicit consent. Gemini API data handling is governed by Google&apos;s AI data policies.</p>

        <h2>8. Children&apos;s Privacy</h2>
        <p>ProposalAI is not designed for or directed at children under 18. We do not knowingly collect data from minors.</p>

        <h2>9. Data Retention</h2>
        <p>We retain your data as long as your account is active. Upon account deletion, we purge personal data within 30 days, except where required by law.</p>

        <h2>10. Breach Notification</h2>
        <p>In the event of a data breach, we will notify affected users and relevant authorities within 72 hours as required by GDPR.</p>

        <h2>11. Changes to This Policy</h2>
        <p>We may update this policy and will notify you via email or in-app notification for material changes.</p>

        <h2>12. Contact</h2>
        <p>PNS Global LLC<br />Durham, NC 27712<br />Email: pnsgloballlc@gmail.com<br />Phone: 919-701-9684</p>
      </div>
    </div>
  );
}
