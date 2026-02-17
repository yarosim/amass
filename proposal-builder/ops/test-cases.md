# ProposalAI Test Cases

## 1. Authentication

### 1.1 New User Registration
**Steps:** Navigate to /register → Click "Continue with Google" → Complete OAuth →
**Expected:** Tenant created in Firestore, redirect to /subscribe, trial status set

### 1.2 Existing User Login
**Steps:** Navigate to /login → Click "Continue with Google" →
**Expected:** Subscription checked → redirect to /app/dashboard (if active) or /subscribe (if expired)

### 1.3 Sign Out
**Steps:** Click user avatar → Sign Out
**Expected:** Firebase auth cleared, session cookie deleted, redirect to /login

## 2. Paywall Flow

### 2.1 New User → Paywall
**Steps:** New signup → complete OAuth
**Expected:** Redirect to /subscribe (even if trial is active, user should see plans)

### 2.2 Trial User → App Access
**Steps:** User in days 1-5 of trial
**Expected:** Full access to all /app/* routes including AI features

### 2.3 Trial User → Standard Access
**Steps:** User in days 6-14 of trial
**Expected:** Access to /app/* but premium AI features return 403

### 2.4 Expired Trial → Paywall
**Steps:** Trial expired (> 14 days since signup)
**Expected:** Middleware/layout redirects to /subscribe

### 2.5 Active Subscription → Full Access
**Steps:** Stripe checkout completed, webhook processed
**Expected:** organization.subscription.status = 'active', full access to all features

### 2.6 Subscription Canceled → Paywall
**Steps:** User cancels → webhook fires
**Expected:** organization.subscription.status = 'canceled', redirect to /subscribe

## 3. AI Features

### 3.1 Proposal Generation (Happy Path)
**Steps:** Go to AI Assistant → Fill form → Click Generate
**Expected:** Gemini Pro called, result displayed, proposal saved to Firestore

### 3.2 AI Feature Blocked for Expired Trial
**Steps:** Trial expired → try AI feature
**Expected:** API returns 403 SUBSCRIPTION_REQUIRED

### 3.3 AI Rate Limit
**Steps:** Exceed daily AI call limit for plan
**Expected:** API returns 429 AI_LIMIT_REACHED, user sees upgrade prompt

### 3.4 Email Campaign Generation
**Steps:** AI Assistant → Email Campaign → Fill form → Generate
**Expected:** Campaign JSON returned with subject lines, body, and recommendations

## 4. Multi-Tenancy

### 4.1 Data Isolation
**Test:** Two orgs (A and B). User from Org A cannot query Org B's proposals
**Expected:** Firestore rules deny access, empty results returned

### 4.2 Demo Users
**Steps:** Start demo session, attempt to create a proposal
**Expected:** Firestore rules block write, client shows read-only mode

## 5. Stripe Integration

### 5.1 Checkout Flow
**Steps:** Select plan → redirect to Stripe → complete payment
**Expected:** `checkout.session.completed` webhook → org status updated to 'active'

### 5.2 Subscription Cancellation
**Steps:** Cancel via customer portal
**Expected:** `customer.subscription.deleted` webhook → org status = 'canceled'

### 5.3 Failed Payment
**Steps:** Card decline (use Stripe test cards)
**Expected:** Status updated to 'past_due', user prompted to update payment

## 6. Demo Mode

### 6.1 25-Minute Timer
**Steps:** Start demo session
**Expected:** Timer displayed, countdown accurate, redirect to /register at expiry

### 6.2 Demo Data Isolation
**Steps:** Demo user cannot see production org data
**Expected:** Demo org ('demo-org') data only

## 7. PWA

### 7.1 Install Prompt
**Steps:** Visit site on mobile/desktop
**Expected:** Install prompt shown (A2HS)

### 7.2 Offline Fallback
**Steps:** Go offline → navigate to /offline
**Expected:** Offline page shown with retry button

## Test Users

| User | Email | Purpose |
|------|-------|---------|
| Test User | yarosimpro@gmail.com | Full privileges, non-admin |
| Demo | demo_*@demo.internal | Demo session testing |
