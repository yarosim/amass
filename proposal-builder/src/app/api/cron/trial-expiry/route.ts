import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase/admin';

export async function GET(req: NextRequest) {
  // Vercel cron auth
  const authHeader = req.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}` && process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const now = new Date();

    // Find organizations with expired trials still in 'trialing' status
    const expiredTrials = await adminDb
      .collection('organizations')
      .where('subscription.status', '==', 'trialing')
      .where('subscription.trialEndsAt', '<=', now)
      .limit(100)
      .get();

    const updates: Promise<unknown>[] = [];
    expiredTrials.forEach((doc) => {
      updates.push(
        doc.ref.update({ 'subscription.status': 'expired' })
      );
    });

    await Promise.all(updates);

    console.log(`Trial expiry cron: processed ${expiredTrials.size} expired trials`);
    return NextResponse.json({ processed: expiredTrials.size });
  } catch (error) {
    console.error('Trial expiry cron error:', error);
    return NextResponse.json({ error: 'Cron failed' }, { status: 500 });
  }
}
