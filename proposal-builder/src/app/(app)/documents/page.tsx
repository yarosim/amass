'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useAI } from '@/hooks/useAI';
import { FileText, Upload, Search, Sparkles, AlertCircle } from 'lucide-react';

export default function DocumentsPage() {
  const { user } = useAuth();
  const { analyzeDocument, loading, error } = useAI();
  const [text, setText] = useState('');
  const [docName, setDocName] = useState('');
  const [analysis, setAnalysis] = useState<Record<string, unknown> | null>(null);

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const result = await analyzeDocument(text, docName);
      setAnalysis(result?.analysis || result);
    } catch {}
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
        <p className="text-gray-600 mt-1">Analyze documents with AI to extract insights, risks, and action items.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload / Input */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Search className="h-5 w-5 text-purple-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">AI Document Analyzer</h2>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-red-800 text-sm">
                  {error === 'SUBSCRIPTION_REQUIRED' ? 'Premium subscription required' :
                   error === 'AI_LIMIT_REACHED' ? 'Daily limit reached' : 'Analysis failed'}
                </p>
                {error === 'SUBSCRIPTION_REQUIRED' && (
                  <a href="/subscribe" className="text-xs text-red-700 underline mt-1 block">Upgrade →</a>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label className="label">Document Name (optional)</label>
              <input
                type="text"
                value={docName}
                onChange={e => setDocName(e.target.value)}
                placeholder="RFP - Acme Corp Q1 2026"
                className="input"
              />
            </div>
            <div>
              <label className="label">Document Text *</label>
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Paste your document text here (RFP, contract, proposal, client brief)..."
                className="input resize-none font-mono text-sm"
                rows={12}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Copy text from PDFs, Word docs, or any document.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <><Sparkles className="h-5 w-5" />Analyze with AI</>
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        <div>
          {analysis ? (
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Analysis Results</h2>
              </div>

              {typeof analysis === 'object' && analysis !== null && (
                <div className="space-y-4">
                  {(analysis as { summary?: string }).summary && (
                    <div className="bg-blue-50 rounded-xl p-4">
                      <p className="text-sm font-medium text-blue-900 mb-1">Summary</p>
                      <p className="text-sm text-blue-700">{(analysis as { summary?: string }).summary}</p>
                    </div>
                  )}

                  {(analysis as { actionItems?: string[] }).actionItems?.length ? (
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-2">Action Items</p>
                      <ul className="space-y-1">
                        {(analysis as { actionItems?: string[] }).actionItems!.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-blue-600 mt-0.5">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {(analysis as { risks?: string[] }).risks?.length ? (
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-2">Risks</p>
                      <ul className="space-y-1">
                        {(analysis as { risks?: string[] }).risks!.map((r, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                            <span className="text-red-500 mt-0.5">⚠</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {(analysis as { opportunities?: string[] }).opportunities?.length ? (
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-2">Opportunities</p>
                      <ul className="space-y-1">
                        {(analysis as { opportunities?: string[] }).opportunities!.map((o, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-green-700">
                            <span className="text-green-500 mt-0.5">✓</span>
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <details className="border border-gray-200 rounded-lg">
                    <summary className="px-4 py-2 text-sm text-gray-500 cursor-pointer">Full JSON result</summary>
                    <pre className="p-4 text-xs font-mono text-gray-600 overflow-auto max-h-60">
                      {JSON.stringify(analysis, null, 2)}
                    </pre>
                  </details>
                </div>
              )}
            </div>
          ) : (
            <div className="card p-12 flex flex-col items-center justify-center text-center h-full">
              <div className="p-4 bg-purple-50 rounded-2xl mb-4">
                <FileText className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Analyze Any Document</h3>
              <p className="text-sm text-gray-500 max-w-xs">
                Paste an RFP, client brief, contract, or competitor proposal to get AI-powered insights instantly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
