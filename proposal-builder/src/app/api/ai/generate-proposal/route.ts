import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase/admin';
import { generateJSON } from '@/lib/ai-studio/client';
import { buildProposalPrompt } from '@/lib/ai-studio/prompts';
import { checkAILimit } from '@/lib/ai-studio/rate-limiter';
import { getSubscriptionStatus, canAccessPremium } from '@/lib/subscription';
import { FieldValue } from 'firebase-admin/firestore';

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

    const body = await req.json();
    const prompt = buildProposalPrompt(body);
    const proposal = await generateJSON<Record<string, unknown>>(prompt, { model: 'pro' });

    // Save to Firestore
    const docRef = await adminDb.collection('proposals').add({
      organizationId: orgId,
      createdBy: decoded.uid,
      status: 'draft',
      aiGenerated: true,
      clientName: body.clientName,
      clientIndustry: body.clientIndustry,
      content: proposal,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    await adminDb.collection('events').add({
      app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
      event_name: 'ai_proposal_generated',
      user_id: decoded.uid,
      organization_id: orgId,
      ts: new Date().toISOString(),
      props: { proposalId: docRef.id, plan },
    });

    return NextResponse.json({ success: true, proposalId: docRef.id, proposal });
  } catch (error) {
    console.error('AI proposal error:', error);
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
