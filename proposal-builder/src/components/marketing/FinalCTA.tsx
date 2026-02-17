import Link from 'next/link';
import { ArrowRight, Clock, Mail, Phone } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Win More Clients?
        </h2>
        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Join thousands of freelancers and agencies who close deals faster with AI-powered proposals.
          Start your 5-day free trial — no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg shadow-lg"
          >
            Start Free Trial
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg"
          >
            <Clock className="h-5 w-5" />
            Try 25-Min Demo
          </Link>
        </div>

        <div className="border-t border-white/20 pt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-200">
          <div className="flex items-center justify-center gap-2">
            <Mail className="h-4 w-4" />
            <span>support@yarosecurity.com</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Phone className="h-4 w-4" />
            <span>919-701-9684</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Mon–Fri: 9AM–6PM EST</span>
          </div>
        </div>
      </div>
    </section>
  );
}
