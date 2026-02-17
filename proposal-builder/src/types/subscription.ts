export type SubStatus =
  | 'active'
  | 'trialing_full'
  | 'trialing_standard'
  | 'past_due'
  | 'canceled'
  | 'inactive';

export interface SubscriptionInfo {
  status: SubStatus;
  plan: string;
  trialEndsAt: Date | null;
  currentPeriodEnd: Date | null;
  canAccessApp: boolean;
  canAccessPremium: boolean;
  daysLeft: number | null;
}
