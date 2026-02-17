import { adminDb } from '@/lib/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';

const LIMITS: Record<string, number> = {
  starter: 10,
  professional: 100,
  enterprise: 1000,
  trial: 15,
  demo: 3,
};

export async function checkAILimit(orgId: string, plan: string): Promise<{ allowed: boolean; used: number; limit: number }> {
  const today = new Date().toISOString().split('T')[0];
  const ref = adminDb.collection('ai_usage').doc(`${orgId}_${today}`);
  const docSnap = await ref.get();
  const used = docSnap.exists ? (docSnap.data()!.count as number) : 0;
  const planLimit = LIMITS[plan] ?? 10;

  if (used >= planLimit) return { allowed: false, used, limit: planLimit };

  await ref.set({ count: FieldValue.increment(1), orgId, date: today, plan }, { merge: true });
  return { allowed: true, used: used + 1, limit: planLimit };
}
