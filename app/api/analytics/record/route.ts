import { NextResponse, NextRequest } from 'next/server';
import { recordAnalyticsEvent } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body || !body.eventType || !body.userEmail) {
      return NextResponse.json({ message: 'Invalid analytics payload' }, { status: 400 });
    }

    // Call server-side analytics recorder (drizzle)
    await recordAnalyticsEvent({
      userEmail: String(body.userEmail || 'anonymous'),
      eventType: String(body.eventType),
      entityId: body.entityId ? String(body.entityId) : undefined,
      metadata: body.metadata ?? undefined,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Analytics record error', err);
    return NextResponse.json(
      { message: err instanceof Error ? err.message : 'Failed to record analytics' },
      { status: 500 }
    );
  }
}
