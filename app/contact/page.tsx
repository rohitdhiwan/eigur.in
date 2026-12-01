import type { Metadata } from 'next';
import { Mail, MessageCircle } from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import { SITE, whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Talk to Eigur about an AI receptionist, back-office automation or a website for your business. We reply within one working day.',
  alternates: { canonical: '/contact' },
};

export default function Contact({ searchParams }: { searchParams: { interest?: string } }) {
  const wa = whatsappLink('Hi Eigur, I would like to know more about an AI receptionist for my business.');
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-[1fr_1.2fr] md:py-20">
      <div>
        <h1 className="font-display text-4xl font-extrabold md:text-5xl">Let’s talk</h1>
        <p className="mt-4 text-lg text-[#4b5068]">
          Tell us what you want the AI to handle. We reply within one working day, usually much sooner, with clear next steps and a fixed
          price.
        </p>
        <div className="mt-8 space-y-4">
          {wa && (
            <a href={wa} className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-4 hover:border-black/30">
              <MessageCircle className="h-6 w-6 text-[#075e54]" />
              <span><span className="font-semibold">WhatsApp</span><br /><span className="text-sm text-[#4b5068]">Fastest way to reach us</span></span>
            </a>
          )}
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-4 hover:border-black/30">
              <Mail className="h-6 w-6 text-primary-600" />
              <span><span className="font-semibold">{SITE.email}</span><br /><span className="text-sm text-[#4b5068]">For proposals and documents</span></span>
            </a>
          )}
          <p className="text-sm text-[#9896b0]">Or use the chat button at the bottom right. It’s our own AI receptionist.</p>
        </div>
      </div>
      <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-xl md:p-8">
        <LeadForm source="contact" cta="Send message" defaultInterest={searchParams.interest || ''} />
      </div>
    </section>
  );
}
