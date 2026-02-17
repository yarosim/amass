import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe/client';
import { adminAuth, adminDb } from '@/lib/firebase/admin';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer '))
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(authHeader.split('Bearer ')[1]);
    const uid = decoded.uid;
    const { priceId } = await req.json();

    const userDoc = await adminDb.collection('users').doc(uid).get();
    const userData = userDoc.data()!;
    const orgId = userData.organizationId;

    const orgDoc = await adminDb.collection('organizations').doc(orgId).get();
    const orgData = orgDoc.data()!;

    let customerId: string;
    if (orgData.subscription?.stripeCustomerId) {
      customerId = orgData.subscription.stripeCustomerId;
    } else {
      const customer = await stripe.customers.create({
        email: userData.email,
        metadata: { firebaseUID: uid, organizationId: orgId },
      });
      customerId = customer.id;
      await adminDb.collection('organizations').doc(orgId).update({
        'subscription.stripeCustomerId': customerId,
      });
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/app/dashboard?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscribe`,
      metadata: { userId: uid, organizationId: orgId },
      subscription_data: {
        metadata: { userId: uid, organizationId: orgId },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Checkout failed' }, { status: 500 });
  }
}
