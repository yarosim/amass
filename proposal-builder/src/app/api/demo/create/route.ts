import { NextRequest, NextResponse } from 'next/server';
import { adminDb, adminAuth } from '@/lib/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';

const DEMO_DURATION_MS = 25 * 60 * 1000; // 25 minutes

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const demoUser = await adminAuth.createUser({
      email: `demo_${Date.now()}@demo.internal`,
      displayName: `Demo User`,
    });

    const customToken = await adminAuth.createCustomToken(demoUser.uid, {
      role: 'demo',
      organizationId: 'demo-org',
    });

    const expiresAt = new Date(Date.now() + DEMO_DURATION_MS);

    await adminDb.collection('demo_sessions').doc(demoUser.uid).set({
      email: email || 'anonymous',
      userId: demoUser.uid,
      organizationId: 'demo-org',
      role: 'demo',
      createdAt: FieldValue.serverTimestamp(),
      expiresAt,
    });

    await adminDb.collection('events').add({
      app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
      event_name: 'demo_started',
      user_id: demoUser.uid,
      ts: new Date().toISOString(),
      props: { email: email || 'anonymous' },
    });

    return NextResponse.json({
      customToken,
      expiresIn: DEMO_DURATION_MS,
      expiresAt: expiresAt.toISOString(),
    });
  } catch (error) {
    console.error('Demo creation error:', error);
    return NextResponse.json({ error: 'Failed to create demo' }, { status: 500 });
  }
}
