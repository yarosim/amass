import Link from 'next/link';
import { Zap, Mail, Phone, MapPin, Clock } from 'lucide-react';

const LINKS = {
  Product: [
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Demo', href: '/demo' },
  ],
  Company: [
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: 'mailto:contact@yarosecurity.com' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  Support: [
    { label: 'Help Center', href: '/app/help' },
    { label: 'Email Support', href: 'mailto:support@yarosecurity.com' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl">ProposalAI</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              AI-powered proposals and promotions that win clients faster. Built for freelancers, agencies, and sales teams.
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <a href="mailto:contact@yarosecurity.com" className="hover:text-white transition-colors">
                  contact@yarosecurity.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <a href="tel:+19197019684" className="hover:text-white transition-colors">
                  919-701-9684
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>Durham, NC 27712</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-blue-400 mt-0.5" />
                <div>
                  <p>Mon–Fri: 9AM–6PM EST</p>
                  <p>Sat: 10AM–4PM · Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} PNS Global LLC · ProposalAI. All rights reserved.
          </p>
          <p className="text-sm">
            Powered by{' '}
            <span className="text-blue-400">Google Gemini AI</span>
            {' '}·{' '}
            <span className="text-blue-400">Firebase</span>
            {' '}·{' '}
            <span className="text-blue-400">Stripe</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
