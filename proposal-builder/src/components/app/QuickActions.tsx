'use client';

import Link from 'next/link';
import { Wand2, FileText, Mail, Upload } from 'lucide-react';

const ACTIONS = [
  { href: '/app/ai-assistant?mode=proposal', icon: Wand2, label: 'AI Proposal', description: 'Generate in 2 min', color: 'text-blue-600', bg: 'bg-blue-50', border: 'hover:border-blue-300' },
  { href: '/app/documents', icon: FileText, label: 'New Document', description: 'From template', color: 'text-purple-600', bg: 'bg-purple-50', border: 'hover:border-purple-300' },
  { href: '/app/ai-assistant?mode=email', icon: Mail, label: 'Email Campaign', description: 'AI-generated copy', color: 'text-green-600', bg: 'bg-green-50', border: 'hover:border-green-300' },
  { href: '/app/documents', icon: Upload, label: 'Analyze Doc', description: 'AI extraction', color: 'text-orange-600', bg: 'bg-orange-50', border: 'hover:border-orange-300' },
];

export function QuickActions() {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {ACTIONS.map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className={`card p-5 flex flex-col items-start transition-all ${a.border} hover:shadow-md`}
          >
            <div className={`p-2.5 rounded-xl ${a.bg} mb-3`}>
              <a.icon className={`h-5 w-5 ${a.color}`} />
            </div>
            <p className="font-semibold text-gray-900 text-sm">{a.label}</p>
            <p className="text-xs text-gray-500 mt-0.5">{a.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
