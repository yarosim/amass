import { NextRequest, NextResponse } from 'next/server';
import { adminDb, adminAuth } from '@/lib/firebase/admin';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}` && process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const now = new Date();

    const expiredSessions = await adminDb
      .collection('demo_sessions')
      .where('expiresAt', '<=', now)
      .limit(50)
      .get();

    const deletions: Promise<unknown>[] = [];
    expiredSessions.forEach((doc) => {
      const userId = doc.data().userId;
      deletions.push(
        adminAuth.deleteUser(userId).catch(() => {}),
        doc.ref.delete()
      );
    });

    await Promise.all(deletions);

    console.log(`Demo cleanup: removed ${expiredSessions.size} expired sessions`);
    return NextResponse.json({ cleaned: expiredSessions.size });
  } catch (error) {
    console.error('Demo cleanup cron error:', error);
    return NextResponse.json({ error: 'Cron failed' }, { status: 500 });
  }
}
