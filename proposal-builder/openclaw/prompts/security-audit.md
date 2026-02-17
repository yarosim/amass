# ProposalAI Security Audit Agent

Perform a comprehensive security audit of the ProposalAI codebase.

## Audit Scope

### Authentication & Authorization
- [ ] All protected API routes verify Firebase ID tokens
- [ ] Session cookies are HttpOnly, Secure, SameSite=Strict
- [ ] Token expiry handled correctly
- [ ] Demo users cannot access production data

### Multi-Tenant Data Isolation
- [ ] Every Firestore read query includes `organizationId` filter
- [ ] No user can access another org's data
- [ ] Firestore security rules enforced correctly
- [ ] Storage rules enforce org-level isolation

### Subscription Security
- [ ] Subscription fields only writable by Admin SDK
- [ ] Client cannot self-grant premium access
- [ ] Webhook signature verification present
- [ ] Rate limits enforced server-side

### Input Validation
- [ ] All API inputs validated with Zod
- [ ] No SQL injection risk (Firestore only, but check query construction)
- [ ] No XSS vectors in rendered content
- [ ] File upload size limits enforced

### Secret Management
- [ ] No secrets in client bundle
- [ ] All secrets in environment variables
- [ ] No secrets in git history (TruffleHog scan)

### Dependencies
- [ ] npm audit shows no high/critical vulnerabilities
- [ ] Dependencies are up to date

## Report Format

Provide:
1. Executive summary (PASS/FAIL/ATTENTION REQUIRED)
2. Critical findings (must fix before launch)
3. High findings (fix within 30 days)
4. Medium findings (fix within 90 days)
5. Recommendations

Notify: ssimon@yarosecurity.com
