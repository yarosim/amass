# ProposalAI Security Checklist

## Authentication
- [x] Firebase Auth with OAuth providers (Google, Microsoft, GitHub)
- [x] Session cookies: HttpOnly, Secure, SameSite=Strict, 14-day expiry
- [x] Edge middleware checks session cookie before serving /app/* routes
- [x] Client layout checks subscription status as second layer

## Multi-Tenant Data Isolation
- [x] Firestore security rules enforce organizationId on every collection
- [x] All server-side Firestore queries include organizationId filter
- [x] Demo users (role='demo') blocked from writes in Firestore rules
- [x] Subscription fields only writable by Admin SDK (webhook handler)
- [x] User roles (owner/admin/standard/demo) enforced at rules and API level

## API Security
- [x] Every /api/ai/* route verifies Firebase ID token
- [x] Every /api/stripe/* route verifies Firebase ID token
- [x] Stripe webhook uses signature verification (raw body + secret)
- [x] Rate limiting on AI endpoints (per-org daily limits in Firestore)
- [x] CORS configured via vercel.json headers

## Secrets Management
- [x] STRIPE_SECRET_KEY — server-only, never in client bundle
- [x] FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON — server-only, base64-encoded
- [x] GOOGLE_AI_STUDIO_API_KEY — server-only
- [x] All secrets stored in Vercel environment variables
- [x] .gitignore prevents .env files from being committed

## Input Validation
- [x] Zod validation on form inputs
- [x] React's built-in XSS protection (no dangerouslySetInnerHTML with user content)
- [x] File upload size limits in Storage rules (50MB max)

## Monitoring
- [x] Sentry error tracking (client + server + edge)
- [x] PostHog analytics for anomaly detection
- [x] Vercel function logs for API monitoring

## Data Encryption
- [x] Firestore data encrypted at rest (Google default)
- [x] TLS/HTTPS for all data in transit (Vercel default)
- [x] Firebase Storage encrypted at rest

## Regular Audits
- Weekly: OpenClaw automated security scan
- Monthly: npm audit
- Quarterly: Manual penetration testing review
- Annually: Full DPIA review

## Contact
Security issues: ssimon@yarosecurity.com
