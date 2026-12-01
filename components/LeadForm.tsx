'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { INDUSTRIES } from '@/lib/industries';

export default function LeadForm({
  source,
  cta = 'Send',
  askWebsite = false,
  defaultInterest = '',
}: {
  source: string;
  cta?: string;
  askWebsite?: boolean;
  defaultInterest?: string;
}) {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState('busy');
    setError('');
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source }),
      });
      const d = await r.json();
      if (d.ok) setState('done');
      else {
        setError(d.message || 'Something went wrong.');
        setState('error');
      }
    } catch {
      setError('Connection problem. Please try again.');
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="mt-3 font-display text-xl font-bold">Got it, thank you!</h3>
        <p className="mt-2 text-[#4b5068]">
          We will message you on WhatsApp or email within one working day. {askWebsite && 'Your free demo will follow within 48 hours.'}
        </p>
      </div>
    );
  }

  const field = 'w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600/15';

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="text" name="company_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="Your name *" className={field} />
        <input name="business" placeholder="Business name" className={field} />
        <input name="phone" type="tel" placeholder="WhatsApp number *" className={field} />
        <input name="email" type="email" placeholder="Email (optional)" className={field} />
        <input name="city" placeholder="City" className={field} />
        <select name="industry" defaultValue="" className={field}>
          <option value="">Type of business</option>
          {INDUSTRIES.map((i) => (
            <option key={i.slug} value={i.name}>
              {i.name}
            </option>
          ))}
          <option value="Other">Other</option>
        </select>
      </div>
      {askWebsite && <input name="website" placeholder="Your website or Google Maps link (we build the demo from it)" className={field} />}
      <input type="hidden" name="interest" value={defaultInterest} />
      <textarea name="message" rows={3} placeholder="What should the AI handle for you? (optional)" className={field} />
      {state === 'error' && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={state === 'busy'}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-700 px-6 py-3.5 font-semibold text-white hover:bg-primary-800 disabled:opacity-60"
      >
        {state === 'busy' && <Loader2 className="h-4 w-4 animate-spin" />}
        {cta}
      </button>
      <p className="text-center text-xs text-[#9896b0]">No spam. We only use your details to reply to you.</p>
    </form>
  );
}
