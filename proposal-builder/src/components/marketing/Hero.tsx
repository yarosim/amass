'use client';

import Link from 'next/link';
import { ArrowRight, Zap, Star, Shield, Clock } from 'lucide-react';

const BADGES = [
  { icon: Star, text: '4.9/5 rating' },
  { icon: Shield, text: 'SOC 2 ready' },
  { icon: Clock, text: 'Setup in 2 min' },
];

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm mb-8">
          <Zap className="h-4 w-4 text-yellow-400" />
          Powered by Google Gemini AI — Generate proposals in &lt;2 minutes
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Win More Clients with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
            AI-Powered
          </span>{' '}
          Proposals
        </h1>

        <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
          ProposalAI generates professional, personalized business proposals and promotional campaigns in under 2 minutes. Close deals faster with AI that understands your business.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg shadow-xl"
          >
            Start Free Trial — No Card Needed
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-colors text-lg"
          >
            <Clock className="h-5 w-5" />
            Try 25-Min Demo
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
          {BADGES.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-blue-300" />
              {text}
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span>
            5-day full-access trial
          </div>
        </div>
      </div>
    </section>
  );
}
