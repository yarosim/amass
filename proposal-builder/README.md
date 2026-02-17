# ProposalAI

> AI-powered proposals & promotions that win clients faster. Built on Next.js 14 + Firebase + Stripe + Google Gemini AI.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + TypeScript + Tailwind CSS |
| Hosting | Vercel (Edge + Serverless) |
| Database | Firebase Firestore |
| Auth | Firebase Authentication (Google, Microsoft, GitHub) |
| Storage | Firebase Storage |
| AI | Google AI Studio (Gemini 1.5 Pro / Flash) |
| Billing | Stripe (Payment Links + Checkout + Webhooks) |
| Analytics | PostHog |
| Monitoring | Sentry |
| CI/CD | Vercel auto-deploy + GitHub Actions |

## Features

- **AI Proposal Generation** — Complete proposals in < 2 minutes via Gemini 1.5 Pro
- **Email Campaign Generator** — High-converting promotional emails with A/B variants
- **Document Analysis** — Extract insights, risks, and action items from any document
- **Paywall-first** — Subscription required after 5-day trial (full access) + 9-day standard
- **Multi-tenant** — Complete data isolation per organization
- **PWA** — Installable, works offline
- **Demo mode** — 25-minute full-access sessions without registration

## Getting Started

### Prerequisites
- Node.js 20+
- Firebase project
- Stripe account
- Google AI Studio API key

### Local Development

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.local.example .env.local
# Fill in your API keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

See `.env.local.example` for all required variables. Key ones:

```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=...
FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON=...  # base64-encoded

# AI
GOOGLE_AI_STUDIO_API_KEY=...

# Stripe
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repo in Vercel Dashboard
3. Set all environment variables
4. Deploy Firestore rules: `firebase deploy --only firestore:rules,firestore:indexes,storage`
5. Register Stripe webhook: `https://yourdomain.com/api/stripe/webhook`

See `ops/runbook.md` for full deployment guide.

## Project Structure

```
proposal-builder/
├── src/
│   ├── app/
│   │   ├── (marketing)/    # Public pages: landing, pricing, legal
│   │   ├── (auth)/         # Login, register, demo
│   │   ├── (paywall)/      # Plan selection
│   │   ├── (app)/          # Protected app pages
│   │   └── api/            # Serverless API routes
│   ├── components/         # React components
│   ├── lib/                # Core libraries (Firebase, Stripe, AI)
│   ├── hooks/              # React hooks
│   ├── types/              # TypeScript types
│   └── middleware.ts        # Edge auth guard
├── ops/                    # Operations docs
├── openclaw/               # AI automation config
├── firestore.rules         # Firestore security rules
└── vercel.json             # Vercel configuration
```

## Pricing

| Plan | Price | AI Calls/Day |
|------|-------|-------------|
| Starter | $16.99/mo | 10 |
| Professional | $29.00/mo | 100 |
| Enterprise | $99.99/mo | 1000 |

5-day free trial (full access) · No credit card required

## Contact

- Email: contact@yarosecurity.com
- Support: support@yarosecurity.com
- Phone: 919-701-9684
- Hours: Mon–Fri 9AM–6PM EST · Sat 10AM–4PM

PNS Global LLC · Durham, NC 27712

## License

Proprietary — All rights reserved. © 2026 PNS Global LLC
