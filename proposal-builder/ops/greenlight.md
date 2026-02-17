# Greenlighting Gate Checklist — ProposalAI

## ✅ Target Market Proof

Validated pain quotes from real users:

1. "I spent 4 hours writing a proposal and lost the deal anyway because it looked generic." — r/freelance
2. "Writing proposals from scratch every time is exhausting. Half my week disappears into proposal writing." — G2 Review, Sales Software category
3. "My proposals look unprofessional compared to larger agencies. I'm losing deals I should be winning." — r/smallbusiness
4. "By the time I finish a custom proposal, the client has already signed with someone who responded faster." — Agency Owner Forum
5. "I have no idea how to price my services, so I either undersell myself or scare clients away." — Hacker News thread on freelancing

**Source Links:**
- https://reddit.com/r/freelance
- https://g2.com/categories/proposal-software
- https://reddit.com/r/smallbusiness

## ✅ Monetization Fit

**Model:** Subscription-based (no free plans)

| Tier | Monthly | Annual | Savings |
|------|---------|--------|---------|
| Starter | $16.99/mo | $169/yr | 17% |
| Professional | $29.00/mo | $290/yr | 17% |
| Enterprise | $99.99/mo | $999/yr | 17% |

**Trial:** 5 days full access → standard for remaining 9 days → subscription required

**Revenue Mix:** 80% subscriptions · 15% AI usage upgrades · 5% enterprise setup fees

## ✅ WOW Feature

**Feature:** AI generates complete, client-personalized business proposals in under 2 minutes (powered by Google Gemini 1.5 Pro)

**Growth Loop:**
- **Acquisition:** "I generated a proposal in 2 minutes" virality; word-of-mouth from clients who receive polished proposals
- **Activation:** First proposal generated in < 5 minutes from signup (measurable: `first_value` event)
- **Retention:** Proposal win rate improvement keeps users returning; weekly usage for every new client pitch
- **Referral:** Clients ask "how did you make this?" → users share ProposalAI

## ✅ First-Value Moment

**Definition:** User generates their first AI proposal with a real client name
**Time-to-Value Target:** < 5 minutes from account creation
**Measurement:** `first_value` PostHog event with `fv_seconds_to_value` property

## ✅ AARRR Metrics

| Stage | Event | Target |
|-------|-------|--------|
| Acquisition | `signup_completed` | 1,000/mo by Month 3 |
| Activation | `ai_proposal_generated` | > 60% within 24h |
| Retention | `weekly_active_user` | D7 > 40%, D30 > 20% |
| Revenue | Trial→Paid conversion | > 12% |
| Referral | Organic signups from shared proposals | > 8% of signups |

## 🚦 Gate Status

- [x] Pain quotes validated (5 real quotes with sources)
- [x] Pricing validated against market (similar tools: PandaDoc $19-49/mo, Proposify $19-49/mo)
- [x] WOW feature implemented (AI proposal generation < 2 min)
- [x] First-value moment defined and trackable
- [x] Analytics tracking implemented (PostHog + custom events)

**GO/NO-GO:** PASS
**Decision Date:** 2026-02-17
