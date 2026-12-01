import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms', alternates: { canonical: '/terms' } };

export default function Terms() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-4xl font-extrabold">Terms of service</h1>
      <p className="mt-2 text-sm text-[#9896b0]">Last updated: 1 December 2026</p>
      <div className="mt-8 space-y-5 leading-relaxed text-[#4b5068]">
        <p>These terms cover use of eigur.in and Eigur’s services. Each client engagement is also governed by a written proposal that states scope, price and timeline; if the two differ, the proposal wins.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Demos</h2>
        <p>Free demos are provided as-is for evaluation, built from information the business publishes publicly or shares with us. We remove any demo on request.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Fees and cancellation</h2>
        <p>Setup fees are payable before go-live. Monthly fees are billed in advance and can be cancelled with 30 days written notice. Third-party charges (for example Meta’s WhatsApp conversation fees) are passed on at cost. Prices exclude taxes where applicable.</p>
        <h2 className="font-semibold text-[#0f0f1a]">AI limitations</h2>
        <p>AI assistants answer from the information the client approves and can still make mistakes. They provide general information only, not medical, legal, tax or financial advice. Clients remain responsible for decisions made with their customers.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Liability</h2>
        <p>To the extent permitted by law, our total liability for any claim is limited to the fees paid to us in the three months before the claim.</p>
        <h2 className="font-semibold text-[#0f0f1a]">Governing law</h2>
        <p>These terms are governed by the laws of India.</p>
      </div>
    </section>
  );
}
