'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { query, where, getDocs, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';
import { FileText, CheckCircle, Clock, TrendingUp } from 'lucide-react';

interface Metrics {
  total: number;
  won: number;
  pending: number;
  winRate: number;
}

export function MetricsCards() {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<Metrics>({ total: 0, won: 0, pending: 0, winRate: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    async function load() {
      try {
        const userDoc = await getDoc(doc(db, 'users', user!.uid));
        const orgId = userDoc.data()?.organizationId;
        if (!orgId) return;

        const q = query(collection(db, 'proposals'), where('organizationId', '==', orgId));
        const snap = await getDocs(q);

        let won = 0, pending = 0;
        snap.forEach(d => {
          const s = d.data().status;
          if (s === 'won') won++;
          if (s === 'sent' || s === 'viewed') pending++;
        });

        const total = snap.size;
        setMetrics({ total, won, pending, winRate: total > 0 ? Math.round((won / total) * 100) : 0 });
      } catch (e) {
        console.error('Metrics load error:', e);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [user]);

  const cards = [
    { label: 'Total Proposals', value: metrics.total, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Won', value: metrics.won, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Pending', value: metrics.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Win Rate', value: `${metrics.winRate}%`, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card) => (
        <div key={card.label} className="card p-6">
          <div className={`inline-flex p-2.5 rounded-xl ${card.bg} mb-3`}>
            <card.icon className={`h-5 w-5 ${card.color}`} />
          </div>
          {loading ? (
            <div className="h-8 bg-gray-200 rounded animate-pulse mb-1" />
          ) : (
            <p className="text-3xl font-bold text-gray-900">{card.value}</p>
          )}
          <p className="text-sm text-gray-500">{card.label}</p>
        </div>
      ))}
    </div>
  );
}
