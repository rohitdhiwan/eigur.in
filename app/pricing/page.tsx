import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import PricingCards from '@/components/PricingCards';
import Faq from '@/components/Faq';
import { PROJECTS, inr } from '@/lib/offers';

export const metadata: Metadata = {
  title: 'Pricing: AI receptionist from ₹2,999/month',
  description: 'Transparent pricing for AI receptionists, back-office automation and AI-ready websites for Indian businesses. No lock-in.',
  alternates: { canonical: '/pricing' },
};

export default function Pricing() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h1 className="font-display text-4xl font-extrabold md:text-5xl">Pricing</h1>
        <p className="mt-4 max-w-2xl text-lg text-[#4b5068]">
          Every plan starts with a free demo built for your business. Monthly plans can be cancelled with 30 days notice. Prices exclude
          taxes where applicable.
        </p>
        <div className="mt-12">
          <PricingCards />
        </div>
        <p className="mt-6 text-sm text-[#9896b0]">
          WhatsApp Business API conversation charges set by Meta are passed on at cost. Founding-client discount applies to the setup fee for our
          first 10 clients who agree to a short published case study.
        </p>
      </section>

      <section id="projects" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Projects</h2>
          <p className="mt-3 text-[#4b5068]">Fixed price, agreed in writing before we start.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PROJECTS.map((p) => (
              <div key={p.id} className="flex flex-col rounded-3xl border border-black/10 p-7">
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <div className="mt-2 text-[#4b5068]">
                  from <span className="font-display text-2xl font-extrabold text-[#0f0f1a]">{inr(p.from)}</span>
                </div>
                <p className="mt-4 text-[15px] text-[#4b5068]">{p.blurb}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {p.points.map((t) => (
                    <li key={t} className="flex gap-2 text-[15px]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {t}
                    </li>
                  ))}
                </ul>
                <Link href={`/contact?interest=${p.id}`} className="mt-6 rounded-xl border border-black/15 px-5 py-3 text-center font-semibold hover:border-black/40">
                  Get a fixed quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="mb-6 font-display text-3xl font-bold">FAQ</h2>
        <Faq />
      </section>
    </>
  );
}
