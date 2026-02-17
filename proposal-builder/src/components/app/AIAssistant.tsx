'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAI } from '@/hooks/useAI';
import { Wand2, Mail, Search, Sparkles, Copy, Download, AlertCircle } from 'lucide-react';

type Mode = 'proposal' | 'email' | 'analyze';

export function AIAssistant() {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>((searchParams.get('mode') as Mode) || 'proposal');
  const { generateProposal, generateEmail, analyzeDocument, loading, error } = useAI();
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [copied, setCopied] = useState(false);

  // Proposal form state
  const [proposalForm, setProposalForm] = useState({
    clientName: '', clientIndustry: '', projectDescription: '',
    budget: '', timeline: '', companyName: '', companyServices: '', tone: 'formal' as const,
  });

  // Email form state
  const [emailForm, setEmailForm] = useState({
    productName: '', targetAudience: '', promotionType: 'discount',
    keyBenefit: '', callToAction: '', urgency: '',
  });

  // Document analysis state
  const [docText, setDocText] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);

    try {
      if (mode === 'proposal') {
        const res = await generateProposal(proposalForm);
        setResult(res?.proposal || res);
      } else if (mode === 'email') {
        const res = await generateEmail(emailForm);
        setResult(res?.campaign || res);
      } else {
        const res = await analyzeDocument(docText);
        setResult(res?.analysis || res);
      }
    } catch {}
  }

  function copyResult() {
    if (result) {
      navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const MODES = [
    { id: 'proposal', icon: Wand2, label: 'Generate Proposal' },
    { id: 'email', icon: Mail, label: 'Email Campaign' },
    { id: 'analyze', icon: Search, label: 'Analyze Document' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Form */}
      <div>
        {/* Mode tabs */}
        <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => { setMode(m.id as Mode); setResult(null); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                mode === m.id ? 'bg-white shadow text-blue-700' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <m.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{m.label}</span>
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-red-800 text-sm">
                {error === 'SUBSCRIPTION_REQUIRED' ? 'Upgrade required' :
                 error === 'AI_LIMIT_REACHED' ? 'Daily AI limit reached' : 'Generation failed'}
              </p>
              <p className="text-red-600 text-xs mt-1">
                {error === 'SUBSCRIPTION_REQUIRED' ? 'This feature requires an active subscription.' :
                 error === 'AI_LIMIT_REACHED' ? 'You\'ve reached your daily limit. Upgrade for more.' : error}
              </p>
              {(error === 'SUBSCRIPTION_REQUIRED' || error === 'AI_LIMIT_REACHED') && (
                <a href="/subscribe" className="text-xs text-red-700 underline mt-1 block">Upgrade →</a>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'proposal' && (
            <>
              <div><label className="label">Client Name *</label><input className="input" required value={proposalForm.clientName} onChange={e => setProposalForm(f => ({...f, clientName: e.target.value}))} placeholder="Acme Corp" /></div>
              <div><label className="label">Client Industry *</label><input className="input" required value={proposalForm.clientIndustry} onChange={e => setProposalForm(f => ({...f, clientIndustry: e.target.value}))} placeholder="E-commerce, SaaS, Healthcare..." /></div>
              <div><label className="label">Project Description *</label><textarea className="input resize-none" rows={3} required value={proposalForm.projectDescription} onChange={e => setProposalForm(f => ({...f, projectDescription: e.target.value}))} placeholder="Describe the project scope and goals..." /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Budget</label><input className="input" value={proposalForm.budget} onChange={e => setProposalForm(f => ({...f, budget: e.target.value}))} placeholder="$5,000 - $10,000" /></div>
                <div><label className="label">Timeline</label><input className="input" value={proposalForm.timeline} onChange={e => setProposalForm(f => ({...f, timeline: e.target.value}))} placeholder="8 weeks" /></div>
              </div>
              <div><label className="label">Your Company Name *</label><input className="input" required value={proposalForm.companyName} onChange={e => setProposalForm(f => ({...f, companyName: e.target.value}))} placeholder="Your Company" /></div>
              <div><label className="label">Your Services *</label><input className="input" required value={proposalForm.companyServices} onChange={e => setProposalForm(f => ({...f, companyServices: e.target.value}))} placeholder="Web development, UX design, consulting..." /></div>
              <div><label className="label">Tone</label><select className="input" value={proposalForm.tone} onChange={e => setProposalForm(f => ({...f, tone: e.target.value as 'formal' | 'conversational' | 'technical'}))}><option value="formal">Formal</option><option value="conversational">Conversational</option><option value="technical">Technical</option></select></div>
            </>
          )}

          {mode === 'email' && (
            <>
              <div><label className="label">Product / Service Name *</label><input className="input" required value={emailForm.productName} onChange={e => setEmailForm(f => ({...f, productName: e.target.value}))} placeholder="ProposalAI Pro" /></div>
              <div><label className="label">Target Audience *</label><input className="input" required value={emailForm.targetAudience} onChange={e => setEmailForm(f => ({...f, targetAudience: e.target.value}))} placeholder="Freelance designers, 25-40, struggling to win clients" /></div>
              <div><label className="label">Promotion Type *</label><select className="input" value={emailForm.promotionType} onChange={e => setEmailForm(f => ({...f, promotionType: e.target.value}))}><option value="discount">Discount / Sale</option><option value="launch">Product Launch</option><option value="seasonal">Seasonal Campaign</option><option value="referral">Referral Program</option><option value="reengagement">Re-engagement</option></select></div>
              <div><label className="label">Key Benefit *</label><input className="input" required value={emailForm.keyBenefit} onChange={e => setEmailForm(f => ({...f, keyBenefit: e.target.value}))} placeholder="Generate winning proposals in 2 minutes" /></div>
              <div><label className="label">Call to Action *</label><input className="input" required value={emailForm.callToAction} onChange={e => setEmailForm(f => ({...f, callToAction: e.target.value}))} placeholder="Start Free Trial" /></div>
              <div><label className="label">Urgency Element</label><input className="input" value={emailForm.urgency} onChange={e => setEmailForm(f => ({...f, urgency: e.target.value}))} placeholder="Offer ends Friday at midnight" /></div>
            </>
          )}

          {mode === 'analyze' && (
            <div>
              <label className="label">Document Text *</label>
              <textarea
                className="input resize-none font-mono text-sm"
                rows={10}
                required
                value={docText}
                onChange={e => setDocText(e.target.value)}
                placeholder="Paste your document text here (RFP, client brief, contract, competitor proposal)..."
              />
              <p className="text-xs text-gray-500 mt-1">Tip: Extract text from PDFs using your PDF reader&apos;s copy function</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3.5"
          >
            {loading ? (
              <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                {mode === 'proposal' ? 'Generate Proposal' : mode === 'email' ? 'Generate Campaign' : 'Analyze Document'}
              </>
            )}
          </button>
        </form>
      </div>

      {/* Right: Result */}
      <div>
        {result ? (
          <div className="card h-full">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-gray-900">AI Generated Result</span>
              </div>
              <div className="flex gap-2">
                <button onClick={copyResult} className="btn-ghost text-sm flex items-center gap-1.5 py-1.5 px-3">
                  <Copy className="h-4 w-4" />
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="p-4 overflow-auto max-h-[600px]">
              <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono leading-relaxed">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          </div>
        ) : (
          <div className="card h-full flex items-center justify-center p-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI Ready</h3>
              <p className="text-sm text-gray-500">
                Fill in the form and click Generate. Your AI result will appear here in under 30 seconds.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
