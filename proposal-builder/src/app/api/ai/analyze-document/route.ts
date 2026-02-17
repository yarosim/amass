import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import { generateJSON } from '@/lib/ai-studio/client';
import { buildDocumentAnalysisPrompt } from '@/lib/ai-studio/prompts';
import { checkAILimit } from '@/lib/ai-studio/rate-limiter';
import { getSubscriptionStatus, canAccessPremium } from '@/lib/subscription';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer '))
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(authHeader.split('Bearer ')[1]);
    const userDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const orgId = userDoc.data()!.organizationId;

    const status = await getSubscriptionStatus(orgId);
    if (!canAccessPremium(status))
      return NextResponse.json({ error: 'SUBSCRIPTION_REQUIRED' }, { status: 403 });

    const orgDoc = await adminDb.collection('organizations').doc(orgId).get();
    const plan = orgDoc.data()!.subscription.plan;

    const { allowed } = await checkAILimit(orgId, plan);
    if (!allowed)
      return NextResponse.json({ error: 'AI_LIMIT_REACHED' }, { status: 429 });

    const { documentText, documentName } = await req.json();
    if (!documentText)
      return NextResponse.json({ error: 'Document text required' }, { status: 400 });

    const prompt = buildDocumentAnalysisPrompt(documentText);
    const analysis = await generateJSON<Record<string, unknown>>(prompt, { model: 'pro' });

    await adminDb.collection('events').add({
      app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
      event_name: 'ai_doc_analyzed',
      user_id: decoded.uid,
      organization_id: orgId,
      ts: new Date().toISOString(),
      props: { documentName, plan },
    });

    return NextResponse.json({ success: true, analysis });
  } catch (error) {
    console.error('AI analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
