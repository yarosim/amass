export interface KPIEvent {
  app: string;
  event_name: string;
  user_id?: string;
  organization_id?: string;
  ts: string;
  props: Record<string, unknown>;
}

export async function sendKPI(
  eventName: string,
  props: Record<string, unknown>,
  userId?: string,
  orgId?: string
) {
  const event: KPIEvent = {
    app: process.env.NEXT_PUBLIC_APP_NAME || 'ProposalAI',
    event_name: eventName,
    user_id: userId,
    organization_id: orgId,
    ts: new Date().toISOString(),
    props,
  };

  if (process.env.PORTFOLIO_API_BASE) {
    try {
      await fetch(`${process.env.PORTFOLIO_API_BASE}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event),
      });
    } catch (e) {
      console.error('KPI send failed:', e);
    }
  }
}
