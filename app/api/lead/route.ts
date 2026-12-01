import { NextRequest, NextResponse } from 'next/server';
import { deliverLead } from '@/lib/leads';

export const runtime = 'nodejs';

const clean = (v: unknown, n = 300) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

export async function POST(req: NextRequest) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields; pretend success.
  if (clean(b.company_url)) return NextResponse.json({ ok: true });

  const name = clean(b.name, 100);
  const phone = clean(b.phone, 30);
  const email = clean(b.email, 120);
  if (!name || (!phone && !email)) {
    return NextResponse.json({ ok: false, message: 'Please give your name and a phone number or email.' }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, message: 'Please check your email address.' }, { status: 400 });
  }
  if (phone && phone.replace(/\D/g, '').length < 10) {
    return NextResponse.json({ ok: false, message: 'Please check your phone number.' }, { status: 400 });
  }

  await deliverLead(clean(b.source, 60) || 'form', {
    name,
    business: clean(b.business, 120),
    phone,
    email,
    city: clean(b.city, 60),
    industry: clean(b.industry, 60),
    website: clean(b.website, 200),
    interest: clean(b.interest, 60),
    message: clean(b.message, 1500),
  });

  return NextResponse.json({ ok: true });
}
