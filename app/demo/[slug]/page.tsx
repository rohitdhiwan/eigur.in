import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ChatBox from '@/components/ChatBox';
import DemoViewPing from '@/components/DemoViewPing';
import { PROSPECTS, getProspect } from '@/lib/prospects';

export function generateStaticParams() {
  return PROSPECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProspect(params.slug);
  return { title: p ? `AI receptionist demo for ${p.business}` : 'Demo', robots: { index: false, follow: false } };
}

export default function ProspectDemo({ params }: { params: { slug: string } }) {
  const p = getProspect(params.slug);
  if (!p) notFound();

  return (
    <section className="dot-grid">
      <DemoViewPing slug={p.slug} />
      <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 py-12 md:grid-cols-2">
        <div className="min-w-0">
          <div className="text-sm font-semibold uppercase tracking-wide text-primary-700">Built for {p.business}</div>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight md:text-4xl">
            Here is your AI receptionist, already trained on {p.business}.
          </h1>
          <p className="mt-5 text-[#4b5068]">
            We built this from your public information to show what your customers would experience on your website and WhatsApp. Ask it what
            your customers ask you every day, in English or Hindi.
          </p>
          <ol className="mt-6 space-y-2 text-[#4b5068]">
            <li>1. Try it on the right (or show it to your front-desk team).</li>
            <li>2. Tell us what to fix: prices, timings, tone, anything.</li>
            <li>3. We connect it to your website and WhatsApp within 7 days.</li>
          </ol>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/contact?interest=demo-${p.slug}`} className="rounded-xl bg-primary-700 px-6 py-3.5 text-center font-semibold text-white hover:bg-primary-800">
              I want this live
            </Link>
            <Link href="/pricing" className="rounded-xl border border-black/15 bg-white px-6 py-3.5 text-center font-semibold">
              See pricing
            </Link>
          </div>
          <p className="mt-4 text-xs text-[#9896b0]">
            Some details may be out of date because they came from public pages. This demo is private and will be removed on request.
          </p>
        </div>
        <ChatBox
          persona={`prospect:${p.slug}`}
          title={p.business}
          greeting={`Namaste! Welcome to ${p.business}. How can I help you today?`}
          starters={p.starterQuestions}
          height="h-[440px]"
        />
      </div>
    </section>
  );
}
