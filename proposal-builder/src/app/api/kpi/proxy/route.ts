import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer '))
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(authHeader.split('Bearer ')[1]);
    const { eventName, props } = await req.json();

    const userDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const orgId = userDoc.data()?.organizationId;

    await adminDb.collection('events').add({
      app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
      event_name: eventName,
      user_id: decoded.uid,
      organization_id: orgId,
      ts: new Date().toISOString(),
      props: props || {},
    });

    if (process.env.PORTFOLIO_API_BASE) {
      await fetch(`${process.env.PORTFOLIO_API_BASE}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
          event_name: eventName,
          user_id: decoded.uid,
          organization_id: orgId,
          ts: new Date().toISOString(),
          props,
        }),
      }).catch(console.error);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('KPI proxy error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
