'use client';

import { useState, useEffect } from 'react';
import { Query, DocumentData, onSnapshot, QuerySnapshot } from 'firebase/firestore';

export function useCollection<T = DocumentData>(q: Query<DocumentData> | null) {
  const [data, setData] = useState<(T & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!q) { setLoading(false); return; }
    setLoading(true);
    const unsub = onSnapshot(
      q,
      (snap: QuerySnapshot<DocumentData>) => {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() } as T & { id: string }));
        setData(items);
        setLoading(false);
      },
      (err) => { setError(err); setLoading(false); }
    );
    return unsub;
  }, [q]);

  return { data, loading, error };
}
