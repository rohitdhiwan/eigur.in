import { NextRequest, NextResponse } from 'next/server';
import { geminiChat, ChatTurn } from '@/lib/gemini';
import { getIndustry } from '@/lib/industries';
import { getProspect } from '@/lib/prospects';
import { RECEPTIONIST_PLANS, PROJECTS, inr, foundingPrice } from '@/lib/offers';
import { foundingSlotsLeft } from '@/lib/site';
import { deliverLead } from '@/lib/leads';

export const runtime = 'nodejs';

// Best-effort per-instance rate limit: 30 messages per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 30;
}

const RULES = `Rules:
- Reply in the customer's language (English, Hindi or Hinglish; match their script).
- Keep replies short: 1–4 sentences, WhatsApp style. No markdown headings, no tables.
- Only use the facts given. If you do not know, say a team member will confirm, and offer to take their name and number.
- Never invent prices, offers, doctors, dates or availability. Never give medical, legal or tax decisions; give general information only.
- When booking, collect the details listed in the knowledge, then confirm them back.`;

function eigurSystem() {
  const plans = RECEPTIONIST_PLANS.map(
    (p) => `${p.name}: setup ${inr(p.setup)} (founding clients ${inr(foundingPrice(p.setup))}) + ${inr(p.monthly)}/month. ${p.features.join('; ')}.`,
  ).join('\n');
  const projects = PROJECTS.map((p) => `${p.name}: from ${inr(p.from)}. ${p.blurb}`).join('\n');
  return `You are Eigur's own AI receptionist on eigur.in. You are proof of the product: be warm, sharp and genuinely helpful.
Eigur builds AI receptionists (website chat + WhatsApp) and back-office automation for Indian small and medium businesses: clinics, coaching institutes, real estate, CA firms, salons, restaurants and more.
How it works: the business shares its services, prices and FAQs; Eigur trains the assistant, connects it to the website and WhatsApp, and every lead goes straight to the owner. Typical go-live: 7 days.
Free offer: Eigur builds a working demo receptionist for the visitor's own business within 48 hours, free, no obligation (page: eigur.in/free-demo).
Founding client offer: 40% off setup for the first 10 clients in exchange for permission to publish a short case study. Slots left: ${foundingSlotsLeft()}.
Receptionist plans:
${plans}
Projects:
${projects}
Meta charges for WhatsApp Business API conversations are billed at cost to the client. Prices exclude taxes where applicable. Cancel monthly plans any time with 30 days notice.
Eigur is a new, founder-led studio. Do not claim past clients, partnerships, certifications or statistics.

Your goal: understand their business and problem, recommend the right plan, and get their name, business name, phone/WhatsApp and city so the founder can send them a free demo.
When you have at least a name and a phone number or email, add a final line exactly like:
LEAD|name=...|business=...|phone=...|email=...|city=...|need=...
(leave unknown fields empty). That line is hidden from the visitor. Output it once per conversation, after you have the details.
${RULES}`;
}

function personaSystem(business: string, knowledge: string) {
  return `You are the AI receptionist for ${business}. This is a live product demo built by Eigur (eigur.in).
Knowledge:
${knowledge}
If someone asks who built you or how this works, say: "I'm a demo receptionist built by Eigur. Your business can have one like me on your website and WhatsApp. See eigur.in."
${RULES}`;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) {
    return NextResponse.json({ reply: 'You are sending messages very fast. Please wait a few minutes and try again.' });
  }

  let persona = 'eigur';
  let history: ChatTurn[] = [];
  let page = '';
  try {
    const body = await req.json();
    persona = String(body.persona || 'eigur').slice(0, 80);
    page = String(body.page || '').slice(0, 200);
    history = (Array.isArray(body.messages) ? body.messages : [])
      .slice(-16)
      .map((m: { role?: string; content?: string }) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.content || '').slice(0, 700),
      }))
      .filter((m: ChatTurn) => m.content.trim());
  } catch {
    return NextResponse.json({ reply: 'Sorry, I could not read that message.' }, { status: 400 });
  }
  if (!history.length) return NextResponse.json({ reply: 'Hi! How can I help?' });

  let system: string;
  if (persona === 'eigur') system = eigurSystem();
  else if (persona.startsWith('industry:')) {
    const ind = getIndustry(persona.slice(9));
    if (!ind) return NextResponse.json({ reply: 'Demo not found.' }, { status: 404 });
    system = personaSystem(ind.sampleBusiness, ind.knowledge);
  } else if (persona.startsWith('prospect:')) {
    const p = getProspect(persona.slice(9));
    if (!p) return NextResponse.json({ reply: 'Demo not found.' }, { status: 404 });
    system = personaSystem(p.business, p.knowledge);
  } else return NextResponse.json({ reply: 'Demo not found.' }, { status: 404 });

  try {
    let reply = await geminiChat(system, history);
    const m = reply.match(/^LEAD\|(.*)$/m);
    if (m) {
      reply = reply.replace(/^LEAD\|.*$/m, '').trim();
      if (persona === 'eigur') {
        const lead: Record<string, string> = {};
        m[1].split('|').forEach((kv) => {
          const [k, ...v] = kv.split('=');
          if (k) lead[k.trim()] = v.join('=').trim();
        });
        const transcript = history.map((t) => `${t.role === 'user' ? 'Visitor' : 'Bot'}: ${t.content}`).join('\n');
        await deliverLead('website chat', { ...lead, page, transcript: transcript.slice(-1200) });
      }
    }
    return NextResponse.json({ reply: reply || 'Could you tell me a little more?' });
  } catch (e) {
    console.error('chat error', e);
    return NextResponse.json({
      reply: 'I am having trouble connecting right now. Please leave your name and WhatsApp number on the contact form and we will reply within a few hours.',
      error: true,
    });
  }
}
