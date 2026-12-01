import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import { foundingSlotsLeft } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Free AI receptionist demo for your business',
  description: 'Send your website or Google listing. Within 48 hours we send you a working AI receptionist that already knows your business. Free, no obligation.',
  alternates: { canonical: '/free-demo' },
};

export default function FreeDemo({ searchParams }: { searchParams: { plan?: string } }) {
  const slots = foundingSlotsLeft();
  return (
    <section className="dot-grid">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
            Your own AI receptionist, <span className="text-primary-700">built free in 48 hours</span>
          </h1>
          <p className="mt-5 text-lg text-[#4b5068]">
            Tell us about your business. We build a working demo that already knows your services, timings and prices, and send you a
            private link to try it yourself and show your team.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              'Trained on your website or Google listing',
              'Answers in English, Hindi and Hinglish',
              'Shows exactly how leads would reach your phone',
              'No payment details, no obligation, no pushy sales calls',
              slots > 0 ? `If you go ahead: 40% founding-client discount (${slots} of 10 slots left)` : 'If you go ahead: live within 7 days',
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-xl md:p-8">
          <h2 className="mb-5 font-display text-xl font-bold">Where should we send your demo?</h2>
          <LeadForm source="free-demo" cta="Build my free demo" askWebsite defaultInterest={searchParams.plan || 'demo'} />
        </div>
      </div>
    </section>
  );
}
