import { Timestamp } from 'firebase/firestore';

export interface Organization {
  id: string;
  name: string;
  ownerId: string;
  createdAt: Timestamp;
  subscription: Subscription;
}

export interface Subscription {
  plan: 'trial' | 'starter' | 'professional' | 'enterprise';
  status: 'trialing' | 'active' | 'past_due' | 'canceled' | 'expired';
  trialEndsAt: Timestamp | Date;
  fullAccessUntil: Timestamp | Date;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  currentPeriodEnd: Date | null;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  organizationId: string;
  role: 'owner' | 'admin' | 'standard' | 'demo';
  createdAt: Timestamp;
  lastLoginAt: Timestamp;
  onboardingCompleted: boolean;
  fcmToken?: string;
}

export interface Proposal {
  id: string;
  organizationId: string;
  createdBy: string;
  status: 'draft' | 'sent' | 'viewed' | 'won' | 'lost' | 'expired';
  aiGenerated: boolean;
  clientName: string;
  clientIndustry: string;
  clientEmail?: string;
  content: ProposalContent;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  sentAt?: Timestamp;
  viewedAt?: Timestamp;
  totalValue?: number;
}

export interface ProposalContent {
  title: string;
  executiveSummary: string;
  problemStatement: string;
  proposedSolution: string;
  deliverables: Array<{ item: string; description: string; timeline: string }>;
  pricing: {
    breakdown: Array<{ item: string; cost: number; unit: string }>;
    total: number;
    currency: string;
    paymentTerms: string;
  };
  timeline: Array<{ phase: string; duration: string; milestones: string[] }>;
  whyUs: string;
  nextSteps: string[];
  termsAndConditions: string;
}

export interface Client {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  industry?: string;
  address?: string;
  notes?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Template {
  id: string;
  organizationId: string;
  name: string;
  description: string;
  category: 'software' | 'marketing' | 'consulting' | 'design' | 'other';
  content: Partial<ProposalContent>;
  isPublic: boolean;
  usageCount: number;
  createdAt: Timestamp;
}

export interface Promotion {
  id: string;
  organizationId: string;
  name: string;
  type: 'email' | 'social' | 'ad';
  status: 'draft' | 'scheduled' | 'sent' | 'archived';
  content: Record<string, unknown>;
  targetAudience?: string;
  scheduledFor?: Timestamp;
  sentAt?: Timestamp;
  metrics?: { opens: number; clicks: number; conversions: number };
  createdAt: Timestamp;
}
