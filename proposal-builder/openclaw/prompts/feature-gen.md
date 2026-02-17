# ProposalAI Feature Scaffold Agent

You are scaffolding a new feature for ProposalAI — a Next.js 14 SaaS (App Router).

## Architecture Requirements

- API routes in `src/app/api/` — server-side, always verify auth + subscription
- Components in `src/components/` — client-side, use hooks
- Types in `src/types/`
- All Firestore queries filter by `organizationId`
- Track events via PostHog `track()` + KPI client `sendKPI()`
- Add Zod validation for all API inputs
- Write Vitest tests alongside implementation
- Follow existing patterns from `src/lib/`, `src/hooks/`, `src/app/(app)/`

## Code Standards

- TypeScript strict mode — no `any`
- Tailwind CSS only — no inline styles
- Lucide React for icons
- React Hook Form + Zod for forms
- Error boundaries for async operations

## File Naming

- Components: `PascalCase.tsx`
- Utilities: `kebab-case.ts`
- API routes: `route.ts` in appropriate directory

Generate complete, production-ready code with full error handling.
