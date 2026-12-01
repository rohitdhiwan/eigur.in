import Link from 'next/link';
import { Clock, Languages, CalendarCheck, Bell, ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import HeroDemo from '@/components/HeroDemo';
import MissedLeadCalculator from '@/components/MissedLeadCalculator';
import PricingCards from '@/components/PricingCards';
import Faq, { FAQS } from '@/components/Faq';
import { INDUSTRIES } from '@/lib/industries';
import { foundingSlotsLeft } from '@/lib/site';

export default function Home() {
  const slots = foundingSlotsLeft();
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="dot-grid">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div className="min-w-0">
            {slots > 0 && (
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-800">
                <Sparkles className="h-4 w-4" /> Founding offer: 40% off setup · {slots} of 10 slots left
              </div>
            )}
            <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.1] tracking-tight md:text-5xl">
              Your customers message at 11 pm.
              <span className="block text-primary-700">Your AI receptionist replies.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[#4b5068]">
              Eigur builds AI receptionists for Indian businesses. They answer on your website and WhatsApp in English and Hindi, book
              appointments, and send you every lead, day and night. Live in 7 days, from ₹2,999 a month.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-demo" className="rounded-xl bg-primary-700 px-6 py-3.5 text-center font-semibold text-white hover:bg-primary-800">
                Build my free demo in 48 hours
              </Link>
              <Link href="/pricing" className="rounded-xl border border-black/15 bg-white px-6 py-3.5 text-center font-semibold hover:border-black/40">
                See pricing
              </Link>
            </div>
            <p className="mt-4 text-sm text-[#9896b0]">No payment, no obligation. Just send your website or Google listing.</p>
          </div>
          <HeroDemo />
        </div>
      </section>

      {/* What it does */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-bold md:text-4xl">A front desk that never sleeps, never forgets, never puts anyone on hold</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Clock, 'Replies in seconds', 'Day and night, on Sundays and festivals. No enquiry waits until morning.'],
            [Languages, 'Speaks like your customers', 'English, Hindi, Hinglish, and your regional language on Growth.'],
            [CalendarCheck, 'Books, not just chats', 'Appointments, site visits, demo classes, table reservations.'],
            [Bell, 'Every lead to your phone', 'Name, number and what they want, sent to your WhatsApp or Sheet instantly.'],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Clock;
            return (
              <div key={t as string} className="card p-6">
                <I className="h-7 w-7 text-primary-600" />
                <h3 className="mt-4 font-semibold">{t as string}</h3>
                <p className="mt-2 text-[15px] text-[#4b5068]">{d as string}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            ['1', 'Free demo in 48 hours', 'Send us your website or Google Maps link. We build a working receptionist that already knows your business and send you the link.'],
            ['2', 'Tune it with us', 'Try it, tell us what to change. We add your exact prices, timings, policies and the way you like to talk to customers.'],
            ['3', 'Live in 7 days', 'We connect it to your website and WhatsApp. You get every lead and a monthly report of what customers asked.'],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl bg-white p-6 border border-black/10">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-700 font-display font-bold text-white">{n}</div>
              <h3 className="mt-4 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[#4b5068]">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Calculator */}
      <section className="bg-[#f5f3ff] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">How much are missed enquiries costing you?</h2>
          <p className="mt-3 max-w-2xl text-[#4b5068]">Move the sliders to match your business. Most owners are surprised.</p>
          <div className="mt-8">
            <MissedLeadCalculator />
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Built for businesses that live on enquiries</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <Link key={i.slug} href={`/for/${i.slug}`} className="card group p-6">
              <h3 className="font-semibold">{i.name}</h3>
              <p className="mt-2 text-[15px] text-[#4b5068]">{i.headline}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700">
                Try the live demo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Simple pricing. Less than a part-time receptionist.</h2>
          <p className="mt-3 text-[#4b5068]">Cancel any time with 30 days notice. Prices exclude taxes where applicable.</p>
          <div className="mt-10">
            <PricingCards />
          </div>
          <p className="mt-6 text-center text-[#4b5068]">
            Also: back-office automation, websites that sell, and custom AI tools.{' '}
            <Link href="/pricing#projects" className="font-semibold text-primary-700">See projects →</Link>
          </p>
        </div>
      </section>

      {/* Promise */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [Zap, 'Demo before you pay', 'You see your own receptionist working before spending a rupee.'],
            [ShieldCheck, 'Your data stays yours', 'We only use your business information to run your assistant. You can ask us to delete it any time.'],
            [Sparkles, 'Founding-client pricing', `40% off setup for our first 10 clients, in return for an honest case study. ${slots} left.`],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Zap;
            return (
              <div key={t as string} className="flex gap-4">
                <I className="h-6 w-6 shrink-0 text-primary-600" />
                <div>
                  <h3 className="font-semibold">{t as string}</h3>
                  <p className="mt-1 text-[#4b5068]">{d as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="mb-6 font-display text-3xl font-bold">Questions owners ask</h2>
        <Faq />
      </section>

      {/* CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#0f0f1a] px-6 py-14 text-center text-white md:px-12">
          <h2 className="font-display text-3xl font-bold md:text-4xl">See your own AI receptionist in 48 hours</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">Send us your website or Google listing. We build a working demo that knows your business. Free.</p>
          <Link href="/free-demo" className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-[#0f0f1a] hover:bg-white/90">
            Get my free demo
          </Link>
        </div>
      </section>
    </>
  );
}
