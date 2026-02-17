import posthog from 'posthog-js';

let initialized = false;

export function initPostHog() {
  if (typeof window === 'undefined' || initialized) return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;

  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
    loaded: (ph) => {
      if (process.env.NODE_ENV === 'development') ph.debug();
    },
    capture_pageview: false,
    persistence: 'localStorage+cookie',
  });
  initialized = true;
}

export function track(event: string, props?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  posthog.capture(event, props);
}

export function identify(userId: string, traits?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  posthog.identify(userId, traits);
}

export function reset() {
  if (typeof window === 'undefined') return;
  posthog.reset();
}

// Standard events
export const Events = {
  SIGNUP_STARTED: 'signup_started',
  SIGNUP_COMPLETED: 'signup_completed',
  FIRST_VALUE: 'first_value',
  TRIAL_STARTED: 'trial_started',
  SUBSCRIPTION_ACTIVATED: 'subscription_activated',
  SUBSCRIPTION_CANCELED: 'subscription_canceled',
  WEEKLY_ACTIVE_USER: 'weekly_active_user',
  PROPOSAL_CREATED: 'proposal_created',
  PROPOSAL_SENT: 'proposal_sent',
  PROPOSAL_WON: 'proposal_won',
  PROMOTION_CREATED: 'promotion_created',
  AI_PROPOSAL_GENERATED: 'ai_proposal_generated',
  AI_EMAIL_GENERATED: 'ai_email_generated',
  AI_DOC_ANALYZED: 'ai_doc_analyzed',
  DEMO_STARTED: 'demo_started',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  REFERRAL_SENT: 'referral_sent',
} as const;
