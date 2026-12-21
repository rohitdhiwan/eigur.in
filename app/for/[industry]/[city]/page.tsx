import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import ChatBox from '@/components/ChatBox';
import PricingCards from '@/components/PricingCards';
import Faq from '@/components/Faq';
import { getIndustry } from '@/lib/industries';
import { CITY_PAGES, getCityPage } from '@/lib/cityPages';

type P = { params: { industry: string; city: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ industry: c.industry, city: c.city }));
}

export function generateMetadata({ params }: P): Metadata {
  const page = getCityPage(params.industry, params.city);
  const ind = getIndustry(params.industry);
  if (!page || !ind) return {};
  return {
    title: `AI receptionist for ${ind.name.toLowerCase()} in ${page.cityName}`,
    description: `${page.headline}. Answers on your website and WhatsApp in English and Hindi, sends you every enquiry. Free demo, then a free 14-day pilot.`,
    alternates: { canonical: `/for/${page.industry}/${page.city}` },
  };
}

export default function CityIndustryPage({ params }: P) {
  const page = getCityPage(params.industry, params.city);
  const ind = getIndustry(params.industry);
  if (!page || !ind) notFound();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="dot-grid">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className="min-w-0">
            <div className="text-sm font-semibold uppercase tracking-wide text-primary-700">
              {ind.name} · {page.cityName}
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight md:text-5xl">{page.headline}</h1>
            <p className="mt-6 text-lg text-[#4b5068]">{page.intro}</p>
            <div className="mt-6 space-y-2">
              {['Free demo built from your own website', 'Then a free 14-day live pilot: no setup fee, no card', page.languages].map((w) => (
                <div key={w} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  {w}
                </div>
              ))}
            </div>
            <Link href="/free-demo" className="mt-8 inline-block rounded-xl bg-primary-700 px-6 py-3.5 font-semibold text-white hover:bg-primary-800">
              Build a free demo for my clinic
            </Link>
          </div>
          <div>
            <ChatBox
              persona={`industry:${ind.slug}`}
              title={ind.sampleBusiness}
              greeting={`Namaste! Welcome to ${ind.sampleBusiness.replace(' (demo)', '')}. How can I help you today?`}
              starters={ind.starterQuestions}
              height="h-[400px]"
            />
            <p className="mt-2 text-center text-xs text-[#9896b0]">Live demo with a sample business. Yours learns your real details.</p>
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold">What it handles for {page.cityName} {ind.name.toLowerCase()}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {page.localPoints.map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-[#ecebf5] p-6">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-2 text-[#4b5068]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold">Pricing</h2>
          <div className="mt-8">
            <PricingCards />
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="mb-6 font-display text-3xl font-bold">Questions {page.cityName} clinics ask us</h2>
          <Faq items={page.faqs} />
          <p className="mt-8 text-[#4b5068]">
            More on <Link href={`/for/${ind.slug}`} className="font-semibold text-primary-700 underline">AI receptionists for {ind.name.toLowerCase()}</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
