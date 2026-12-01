import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-4xl font-extrabold">Privacy policy</h1>
      <p className="mt-2 text-sm text-[#9896b0]">Last updated: 1 December 2026</p>
      <div className="mt-8 space-y-5 leading-relaxed text-[#4b5068]">
        <p>This policy explains how Eigur (“we”) handles personal data on eigur.in and in the AI assistants we run for our clients. We follow the Digital Personal Data Protection Act, 2023.</p>
        <h2 className="font-semibold text-[#0f0f1a]">What we collect on eigur.in</h2>
        <p>Details you type into our forms or chat (such as name, phone, email, business and message). We use them only to reply to you and to prepare a demo or proposal you asked for. We do not sell personal data or use it for unrelated marketing.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Chat messages</h2>
        <p>Messages sent to the chat on this site and on our demos are processed by an AI service (Google Gemini) to generate replies. Please do not share sensitive personal information such as health records or financial account details in a demo chat.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Assistants we run for clients</h2>
        <p>When we run an AI assistant for a business, that business is the data fiduciary for its customers’ data and we process it on their behalf, only to operate the assistant and deliver leads to them.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Retention and your rights</h2>
        <p>We keep enquiry data for as long as needed to respond and for our business records, normally up to 24 months. You can ask us to access, correct or delete your data at any time{SITE.email ? ` by writing to ${SITE.email}` : ' through our contact page'}.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Cookies</h2>
        <p>This site does not use advertising cookies.</p>
      </div>
    </section>
  );
}
