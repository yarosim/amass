import Stripe from 'stripe';
import { adminDb } from '@/lib/firebase/admin';
import { FieldValue } from 'firebase-admin/firestore';

export async function handleCheckoutCompleted(event: Stripe.Event) {
  const session = event.data.object as Stripe.Checkout.Session;
  const { organizationId, userId } = session.metadata || {};
  if (!organizationId) return;

  await adminDb.collection('organizations').doc(organizationId).update({
    'subscription.status': 'active',
    'subscription.stripeSubscriptionId': session.subscription,
    'subscription.stripeCustomerId': session.customer,
    'subscription.updatedAt': FieldValue.serverTimestamp(),
  });

  await adminDb.collection('billingEvents').add({
    tenantId: organizationId,
    type: 'checkout_completed',
    stripeEventId: event.id,
    createdAt: FieldValue.serverTimestamp(),
    metadata: { userId, amount: session.amount_total },
  });

  await adminDb.collection('events').add({
    app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
    event_name: 'subscription_activated',
    user_id: userId,
    organization_id: organizationId,
    ts: new Date().toISOString(),
    props: { revenue_cents: session.amount_total || 0 },
  });
}

export async function handleInvoicePaid(event: Stripe.Event) {
  const invoice = event.data.object as Stripe.Invoice;
  const customerId = invoice.customer as string;
  await updateOrgByCustomer(customerId, {
    'subscription.status': 'active',
    'subscription.currentPeriodEnd': new Date(
      ((invoice as any).lines?.data?.[0]?.period?.end || 0) * 1000
    ),
    'subscription.updatedAt': FieldValue.serverTimestamp(),
  });
}

export async function handleSubscriptionUpdated(event: Stripe.Event) {
  const sub = event.data.object as Stripe.Subscription;
  const customerId = sub.customer as string;
  await updateOrgByCustomer(customerId, {
    'subscription.status': sub.status,
    'subscription.currentPeriodEnd': new Date(sub.current_period_end * 1000),
    'subscription.updatedAt': FieldValue.serverTimestamp(),
  });
}

export async function handleSubscriptionDeleted(event: Stripe.Event) {
  const sub = event.data.object as Stripe.Subscription;
  const customerId = sub.customer as string;
  await updateOrgByCustomer(customerId, {
    'subscription.status': 'canceled',
    'subscription.updatedAt': FieldValue.serverTimestamp(),
  });
}

async function updateOrgByCustomer(customerId: string, data: Record<string, unknown>) {
  const orgs = await adminDb
    .collection('organizations')
    .where('subscription.stripeCustomerId', '==', customerId)
    .limit(1)
    .get();
  if (!orgs.empty) await orgs.docs[0].ref.update(data);
}
