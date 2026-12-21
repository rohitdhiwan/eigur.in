import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { XCircle, CheckCircle2 } from 'lucide-react';
import ChatBox from '@/components/ChatBox';
import PricingCards from '@/components/PricingCards';
import Faq from '@/components/Faq';
import { INDUSTRIES, getIndustry } from '@/lib/industries';
import { CITY_PAGES } from '@/lib/cityPages';

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

export function generateMetadata({ params }: { params: { industry: string } }): Metadata {
  const ind = getIndustry(params.industry);
  if (!ind) return {};
  return {
    title: `AI receptionist for ${ind.name.toLowerCase()} in India`,
    description: `${ind.headline}. Eigur's AI receptionist answers on your website and WhatsApp in English and Hindi, and sends you every lead. Try the live demo.`,
    alternates: { canonical: `/for/${ind.slug}` },
  };
}

export default function IndustryPage({ params }: { params: { industry: string } }) {
  const ind = getIndustry(params.industry);
  if (!ind) notFound();

  const faqJsonLd = ind.faqs && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ind.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <>
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}
      <section className="dot-grid">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className="min-w-0">
            <div className="text-sm font-semibold uppercase tracking-wide text-primary-700">AI receptionist for {ind.name.toLowerCase()}</div>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight md:text-5xl">{ind.headline}</h1>
            <div className="mt-8 space-y-3">
              {ind.pain.map((p) => (
                <div key={p} className="flex gap-3 text-[#4b5068]">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  {p}
                </div>
              ))}
              {ind.wins.map((w) => (
                <div key={w} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  {w}
                </div>
              ))}
            </div>
            <Link href="/free-demo" className="mt-8 inline-block rounded-xl bg-primary-700 px-6 py-3.5 font-semibold text-white hover:bg-primary-800">
              Get one built for my {ind.name.toLowerCase().split(' ')[0].replace(/s$/, '')}, free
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
          <h2 className="font-display text-3xl font-bold">Pricing</h2>
          <div className="mt-8">
            <PricingCards />
          </div>
        </div>
      </section>
      {ind.faqs && (
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="mb-6 font-display text-3xl font-bold">Questions {ind.name.toLowerCase()} ask us</h2>
            <Faq items={ind.faqs} />
            {CITY_PAGES.some((c) => c.industry === ind.slug) && (
              <p className="mt-8 text-[#4b5068]">
                By city:{' '}
                {CITY_PAGES.filter((c) => c.industry === ind.slug).map((c, i) => (
                  <span key={c.city}>
                    {i > 0 && ' · '}
                    <Link href={`/for/${c.industry}/${c.city}`} className="font-semibold text-primary-700 underline">{c.cityName}</Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </section>
      )}
    </>
  );
}
