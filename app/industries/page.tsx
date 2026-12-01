import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/lib/industries';

export const metadata: Metadata = {
  title: 'AI receptionist by industry',
  description: 'Live AI receptionist demos for clinics, coaching institutes, real estate, CA firms, salons and restaurants in India.',
  alternates: { canonical: '/industries' },
};

export default function Industries() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">Pick your industry. Try the receptionist.</h1>
      <p className="mt-4 max-w-2xl text-lg text-[#4b5068]">
        Each page has a live demo trained on a sample business. Yours would be trained on your real services, prices and policies.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((i) => (
          <Link key={i.slug} href={`/for/${i.slug}`} className="card group p-6">
            <h2 className="text-lg font-semibold">{i.name}</h2>
            <p className="mt-2 text-[#4b5068]">{i.headline}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700">
              Open demo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-10 text-[#4b5068]">
        Different business? It works for any business that gets enquiries.{' '}
        <Link href="/free-demo" className="font-semibold text-primary-700">Get a demo built for yours →</Link>
      </p>
    </section>
  );
}
