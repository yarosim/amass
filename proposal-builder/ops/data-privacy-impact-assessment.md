# Data Privacy Impact Assessment (DPIA)
## ProposalAI — PNS Global LLC

**Date:** 2026-02-17
**Version:** 1.0
**Author:** PNS Global LLC
**Review Schedule:** Annual

---

## 1. Purpose of Processing

ProposalAI processes personal data to:
- Provide AI-powered proposal and promotion generation services
- Authenticate users via OAuth providers
- Process subscription payments
- Deliver analytics and product improvements

## 2. Data Categories Processed

| Category | Data Elements | Sensitivity |
|----------|---------------|-------------|
| Identity | Name, email, profile photo | Low-Medium |
| Business | Client names, proposals, promotions | Medium |
| Usage | Feature usage, sessions, device info | Low |
| Payment | Handled by Stripe (we store only customer ID) | High (Stripe) |
| AI Inputs | Proposal prompts, document text | Medium |

## 3. Legal Basis

- **Contract performance:** Processing necessary to provide the service
- **Legitimate interest:** Analytics, fraud prevention, service improvement
- **Consent:** Marketing emails (explicit opt-in)

## 4. Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Data breach | Low | High | Encryption, Firestore rules, Vercel security |
| Cross-tenant data leak | Low | High | organizationId filtering, Firestore rules |
| AI data misuse | Low | Medium | Server-side only AI calls, no training on user data |
| Payment data exposure | Very Low | High | Stripe handles all payment data |
| Unauthorized access | Low | High | Firebase Auth, session cookies, middleware |

## 5. Technical Safeguards

- AES-256 encryption at rest (Firebase/Google default)
- TLS 1.3 for all data in transit
- Multi-tenant data isolation (organizationId scoping)
- HttpOnly session cookies
- OAuth only (no password storage)
- Stripe handles PCI-DSS compliance for payments

## 6. Organizational Safeguards

- Access to production data restricted to authorized personnel
- Admin SDK credentials stored in Vercel environment (not in code)
- Regular security audits (OpenClaw weekly, quarterly manual)
- Incident response plan in runbook.md

## 7. Data Flows

```
User Browser → Vercel Edge → Firebase Auth → Firestore
                           → Stripe (payment only)
                           → Google Gemini (AI prompts, server-side)
                           → PostHog (anonymized analytics)
                           → Sentry (error stack traces, no PII)
```

## 8. User Rights Implementation

| Right | Implementation |
|-------|---------------|
| Access | Export from Settings → Data Export (planned) |
| Deletion | Settings → Delete Account (removes all org data) |
| Portability | JSON export of proposals and client data |
| Correction | Edit in app or contact support |
| Objection | Unsubscribe from marketing; contact support |

## 9. Third-Party Processors

| Processor | Purpose | Data Shared | DPA |
|-----------|---------|-------------|-----|
| Google Firebase | Auth, DB, Storage | All user data | Google Cloud DPA |
| Google AI Studio | AI generation | Prompt text only | Google AI DPA |
| Stripe | Payments | Email, amount | Stripe DPA |
| PostHog | Analytics | Anonymized usage | PostHog DPA |
| Sentry | Error monitoring | Stack traces | Sentry DPA |
| Vercel | Hosting | HTTP requests | Vercel DPA |

## 10. Breach Notification Plan

1. Detect breach via Sentry alert or external report
2. Assess scope within 24 hours
3. Notify affected users within 48 hours
4. Notify relevant DPA within 72 hours (GDPR requirement)
5. Document incident and remediation in incident log

Contact: pnsgloballlc@gmail.com · 919-701-9684

---

*Next review: 2027-02-17*
