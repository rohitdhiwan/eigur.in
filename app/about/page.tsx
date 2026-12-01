import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Eigur is a founder-led AI studio in India building AI receptionists and automation for small and medium businesses.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 md:py-20">
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">AI that works for the businesses that run India</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-[#4b5068]">
        <p>
          The clinic down the road, the coaching centre, the CA office, the salon, the builder’s site office: these businesses run on
          enquiries. Every message answered late is a customer who went somewhere else. Big companies have call centres. Small ones have a
          busy front desk and an owner checking WhatsApp at midnight.
        </p>
        <p>
          Eigur exists to give them the same advantage, at a price that makes sense: an AI receptionist that knows the business, speaks the
          customer’s language, and never misses a message. And automation for the back-office work that eats their evenings.
        </p>
        <p>
          We are a new, founder-led studio started by {SITE.founder}. We use AI deeply in how we work ourselves, which is how we build in
          days rather than months and charge a fraction of agency prices. We won’t show you made-up logos or inflated numbers. Instead, we’ll
          build a working demo for your business before you pay anything, and our first clients will tell their own stories here.
        </p>
        <h2 className="pt-4 font-display text-2xl font-bold text-[#0f0f1a]">How we work</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Demo first, invoice later.</li>
          <li>Fixed prices in writing. No surprise bills.</li>
          <li>Your data is used only to run your assistant, and deleted when you ask.</li>
          <li>The assistant never pretends to be human when asked, and hands over to your team when it should.</li>
        </ul>
      </div>
      <Link href="/free-demo" className="mt-10 inline-block rounded-xl bg-primary-700 px-6 py-3.5 font-semibold text-white hover:bg-primary-800">
        Get a free demo for your business
      </Link>
    </section>
  );
}
