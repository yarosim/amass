import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import { generateJSON } from '@/lib/ai-studio/client';
import { buildImproveContentPrompt } from '@/lib/ai-studio/prompts';
import { checkAILimit } from '@/lib/ai-studio/rate-limiter';
import { getSubscriptionStatus, canAccessApp } from '@/lib/subscription';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer '))
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(authHeader.split('Bearer ')[1]);
    const userDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const orgId = userDoc.data()!.organizationId;

    const status = await getSubscriptionStatus(orgId);
    if (!canAccessApp(status))
      return NextResponse.json({ error: 'SUBSCRIPTION_REQUIRED' }, { status: 403 });

    const orgDoc = await adminDb.collection('organizations').doc(orgId).get();
    const plan = orgDoc.data()!.subscription.plan;

    const { allowed } = await checkAILimit(orgId, plan);
    if (!allowed)
      return NextResponse.json({ error: 'AI_LIMIT_REACHED' }, { status: 429 });

    const { content, type, feedback } = await req.json();
    const prompt = buildImproveContentPrompt(content, type, feedback);
    const result = await generateJSON<Record<string, unknown>>(prompt, { model: 'flash' });

    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error('AI improve error:', error);
    return NextResponse.json({ error: 'Improvement failed' }, { status: 500 });
  }
}
