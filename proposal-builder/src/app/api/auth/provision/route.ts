import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer '))
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const token = authHeader.split('Bearer ')[1];
    const decoded = await adminAuth.verifyIdToken(token);
    const uid = decoded.uid;

    // Check if user already has a tenant
    const existingUser = await adminDb.collection('users').doc(uid).get();
    if (existingUser.exists && existingUser.data()?.organizationId) {
      return NextResponse.json({ orgId: existingUser.data()!.organizationId });
    }

    // Create isolated tenant environment
    const orgRef = adminDb.collection('organizations').doc();
    const orgId = orgRef.id;
    const now = new Date();
    const trialEnd = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000); // 14 days total trial
    const fullAccessEnd = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000); // 5 days full access

    const batch = adminDb.batch();

    batch.set(orgRef, {
      name: decoded.name || 'My Organization',
      ownerId: uid,
      createdAt: FieldValue.serverTimestamp(),
      subscription: {
        plan: 'trial',
        status: 'trialing',
        trialEndsAt: trialEnd,
        fullAccessUntil: fullAccessEnd,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        currentPeriodEnd: null,
      },
    });

    batch.set(adminDb.collection('users').doc(uid), {
      email: decoded.email,
      displayName: decoded.name,
      photoURL: decoded.picture,
      organizationId: orgId,
      role: 'owner',
      createdAt: FieldValue.serverTimestamp(),
      lastLoginAt: FieldValue.serverTimestamp(),
      onboardingCompleted: false,
    });

    batch.set(adminDb.collection('tenantMembers').doc(`${orgId}_${uid}`), {
      tenantId: orgId,
      userId: uid,
      role: 'owner',
      createdAt: FieldValue.serverTimestamp(),
    });

    await batch.commit();

    // Log event
    await adminDb.collection('events').add({
      app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
      event_name: 'signup_completed',
      user_id: uid,
      organization_id: orgId,
      ts: new Date().toISOString(),
      props: { plan: 'trial' },
    });

    return NextResponse.json({ orgId, trialEndsAt: trialEnd.toISOString() });
  } catch (error) {
    console.error('Provision error:', error);
    return NextResponse.json({ error: 'Provisioning failed' }, { status: 500 });
  }
}
