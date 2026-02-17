# ProposalAI Operations Runbook

## Deployment

### Production (Vercel)
```bash
# Auto-deploys on push to main
git push origin main

# Manual deploy
vercel --prod

# Rollback
vercel rollback [deployment-url]
```

### Firebase
```bash
firebase login
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
firebase deploy --only storage
```

## Environment Variables

### Required (Vercel Dashboard → Settings → Environment Variables)
- `NEXT_PUBLIC_FIREBASE_*` — Firebase client config
- `FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON` — base64-encoded service account
- `GOOGLE_AI_STUDIO_API_KEY` — Gemini API key
- `STRIPE_SECRET_KEY` — Stripe secret (production)
- `STRIPE_WEBHOOK_SECRET` — from Stripe Dashboard
- `NEXT_PUBLIC_STRIPE_*` — Stripe public keys and payment links

### Optional
- `NEXT_PUBLIC_POSTHOG_KEY` — Analytics
- `NEXT_PUBLIC_SENTRY_DSN` — Error tracking
- `PORTFOLIO_API_BASE` — KPI reporting
- `CRON_SECRET` — Vercel cron authentication

## Stripe Webhook Setup
1. Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://yourdomain.com/api/stripe/webhook`
3. Select events: `checkout.session.completed`, `invoice.paid`, `customer.subscription.updated`, `customer.subscription.deleted`
4. Copy webhook secret → set `STRIPE_WEBHOOK_SECRET`

## Incident Response

### Subscription Not Activating
1. Check Stripe Dashboard → Events for `checkout.session.completed`
2. Check Vercel logs: `vercel logs --follow`
3. Verify `STRIPE_WEBHOOK_SECRET` matches Stripe Dashboard
4. Check Firestore → organizations → subscription fields

### AI Features Not Working
1. Verify `GOOGLE_AI_STUDIO_API_KEY` is set
2. Check AI usage quotas in Google AI Studio dashboard
3. Check `ai_usage` Firestore collection for rate limit records
4. Review Vercel function logs for errors

### Users Can't Log In
1. Check Firebase Console → Authentication → Sign-in providers
2. Verify OAuth redirect URIs include production domain
3. Check `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
4. Test with demo login flow

## Monitoring

### PostHog
- Daily: Check funnel (signup → trial → paid)
- Weekly: Review D7/D30 retention
- Monthly: Churn analysis

### Sentry
- Set up alerts for error rate > 1%
- Review weekly error digest

### Vercel
- Monitor function execution time
- Check cold start rates
- Review bandwidth usage

## Contacts

- Support: support@yarosecurity.com
- Admin: ssimon@yarosecurity.com
- Phone: 919-701-9684
- Hours: Mon-Fri 9AM-6PM, Sat 10AM-4PM EST
