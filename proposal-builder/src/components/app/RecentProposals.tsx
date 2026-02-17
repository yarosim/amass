'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { query, where, orderBy, limit, getDocs, collection, doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import { formatDate, truncate } from '@/lib/utils';
import { FileText, Plus } from 'lucide-react';
import type { Proposal } from '@/types/firebase';

const STATUS_STYLES: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-600',
  sent: 'bg-blue-100 text-blue-700',
  viewed: 'bg-purple-100 text-purple-700',
  won: 'bg-green-100 text-green-700',
  lost: 'bg-red-100 text-red-700',
  expired: 'bg-amber-100 text-amber-700',
};

export function RecentProposals() {
  const { user } = useAuth();
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    async function load() {
      try {
        const userDoc = await getDoc(doc(db, 'users', user!.uid));
        const orgId = userDoc.data()?.organizationId;
        if (!orgId) return;

        const q = query(
          collection(db, 'proposals'),
          where('organizationId', '==', orgId),
          orderBy('createdAt', 'desc'),
          limit(5)
        );
        const snap = await getDocs(q);
        setProposals(snap.docs.map(d => ({ id: d.id, ...d.data() } as Proposal)));
      } catch (e) {
        console.error('Proposals load error:', e);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [user]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Recent Proposals</h2>
        <Link href="/app/ai-assistant" className="btn-primary text-sm py-2 px-4 flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Proposal
        </Link>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="divide-y divide-gray-100">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-4 animate-pulse flex items-center gap-4">
                <div className="h-10 w-10 bg-gray-200 rounded-lg" />
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : proposals.length === 0 ? (
          <div className="py-16 text-center">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="font-medium text-gray-600">No proposals yet</p>
            <p className="text-sm text-gray-400 mb-6">Generate your first AI proposal in under 2 minutes</p>
            <Link href="/app/ai-assistant" className="btn-primary text-sm">
              Generate First Proposal
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {proposals.map((p) => (
              <div key={p.id} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                <div className="p-2.5 bg-blue-50 rounded-lg flex-shrink-0">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{truncate(p.content?.title || `Proposal for ${p.clientName}`, 50)}</p>
                  <p className="text-sm text-gray-500">{p.clientName} · {formatDate(p.createdAt?.toDate?.())}</p>
                </div>
                <span className={`badge ${STATUS_STYLES[p.status] || 'bg-gray-100 text-gray-600'} capitalize`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
