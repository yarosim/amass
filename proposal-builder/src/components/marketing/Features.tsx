import { Zap, FileText, Mail, Search, Clock, TrendingUp, Shield, Download } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'AI Proposal Generation',
    description: 'Describe your project and client in plain English. Gemini AI generates a complete, professional proposal with pricing, timeline, and deliverables in under 2 minutes.',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  {
    icon: Mail,
    title: 'Promotional Email Campaigns',
    description: 'Create high-converting email campaigns for any promotion. Get subject lines, body copy, A/B testing variations, and optimal send time recommendations.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Search,
    title: 'Document Analysis',
    description: 'Upload RFPs, client briefs, or competitor proposals. AI extracts key information, identifies opportunities, and flags risks automatically.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: FileText,
    title: 'Smart Templates',
    description: 'Start with 100+ industry-specific templates or build your own. Every template is optimized for conversion based on real proposal data.',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Clock,
    title: 'Instant PDF Export',
    description: 'Export beautiful, branded proposals to PDF in one click. Your logo, colors, and formatting — always professional, always on-brand.',
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
  {
    icon: TrendingUp,
    title: 'Analytics Dashboard',
    description: 'Track proposal open rates, win rates, and average deal values. Know exactly which proposals convert and why.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Shield,
    title: 'Multi-Tenant Security',
    description: 'Enterprise-grade security with complete data isolation. Your proposals, clients, and data are never accessible to other organizations.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
  {
    icon: Download,
    title: 'Works Everywhere',
    description: 'Use ProposalAI on any device — desktop, tablet, or mobile. Install as a PWA for offline access to your drafts and templates.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Everything You Need to Win More Deals</h2>
          <p className="section-subtitle">
            ProposalAI combines AI-powered generation with professional tools to help you close more business, faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="card p-6 hover:shadow-md transition-shadow">
              <div className={`inline-flex p-3 rounded-xl ${f.bg} mb-4`}>
                <f.icon className={`h-6 w-6 ${f.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
