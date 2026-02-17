import { adminDb } from './firebase/admin';

export type SubStatus =
  | 'active'
  | 'trialing_full'
  | 'trialing_standard'
  | 'past_due'
  | 'canceled'
  | 'inactive';

export async function getSubscriptionStatus(orgId: string): Promise<SubStatus> {
  const orgDoc = await adminDb.collection('organizations').doc(orgId).get();
  if (!orgDoc.exists) return 'inactive';

  const sub = orgDoc.data()!.subscription;
  const now = new Date();

  if (sub.status === 'active') return 'active';
  if (sub.status === 'past_due') return 'past_due';
  if (sub.status === 'canceled') return 'canceled';

  if (sub.status === 'trialing') {
    const trialEnd = sub.trialEndsAt?.toDate?.() ?? new Date(sub.trialEndsAt);
    const fullAccessEnd = sub.fullAccessUntil?.toDate?.() ?? new Date(sub.fullAccessUntil);

    if (now > trialEnd) return 'inactive';
    if (now <= fullAccessEnd) return 'trialing_full';
    return 'trialing_standard';
  }

  return 'inactive';
}

export function canAccessApp(status: SubStatus): boolean {
  return ['active', 'trialing_full', 'trialing_standard'].includes(status);
}

export function canAccessPremium(status: SubStatus): boolean {
  return ['active', 'trialing_full'].includes(status);
}

export function getStatusLabel(status: SubStatus): string {
  const labels: Record<SubStatus, string> = {
    active: 'Active',
    trialing_full: 'Trial (Full Access)',
    trialing_standard: 'Trial (Standard)',
    past_due: 'Payment Past Due',
    canceled: 'Canceled',
    inactive: 'Inactive',
  };
  return labels[status] ?? 'Unknown';
}
