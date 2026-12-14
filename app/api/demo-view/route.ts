import { NextRequest, NextResponse } from 'next/server';
import { getProspect } from '@/lib/prospects';

// Tells the Eigur desk (Discord #eigur-leads) that a prospect opened their private demo page.
// Not a lead: the message starts with 👀 so the daily routine can tell views from leads.
export const runtime = 'nodejs';

const BOT = /bot|crawl|spider|preview|fetch|scan|headless|lighthouse|vercel/i;

export async function POST(req: NextRequest) {
  let slug = '';
  try {
    slug = String((await req.json()).slug || '').slice(0, 100);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const p = getProspect(slug);
  const ua = req.headers.get('user-agent') || '';
  if (!p || BOT.test(ua)) return NextResponse.json({ ok: true });

  const device = /mobile|android|iphone/i.test(ua) ? 'phone' : 'desktop';
  const where = [req.headers.get('x-vercel-ip-city'), req.headers.get('x-vercel-ip-country')].filter(Boolean).map((s) => decodeURIComponent(s!)).join(', ');
  const content = `👀 **Demo opened** (view, not a lead): ${p.business}, ${p.city} · /demo/${p.slug} · ${device}${where ? ` · ${where}` : ''}\n_${new Date().toISOString()}_`;

  const hooks = [process.env.EIGUR_LEAD_WEBHOOK, process.env.EIGUR_LEAD_WEBHOOK_2].filter(Boolean) as string[];
  for (const url of hooks) {
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'Eigur Demo Views', content, allowed_mentions: { parse: [] } }),
      });
      if (r.ok) break;
    } catch {
      /* try the next hook */
    }
  }
  console.log('EIGUR_DEMO_VIEW', JSON.stringify({ slug: p.slug, device, where }));
  return NextResponse.json({ ok: true });
}
