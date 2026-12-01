export const FAQS: [string, string][] = [
  ['Will it say wrong things to my customers?', 'It only answers from the information you approve: your services, prices, timings and policies. When it does not know something, it says a team member will confirm and takes the customer’s number. You review the answers before go-live.'],
  ['Does it work on WhatsApp?', 'Yes. Starter hands customers to your WhatsApp in one tap. Growth and above reply inside WhatsApp Business itself, using the official WhatsApp Business API. Meta’s small per-conversation charges are passed on at cost.'],
  ['Hindi and regional languages?', 'English, Hindi and Hinglish are included. Growth plans add a regional language such as Marathi, Gujarati, Tamil, Telugu, Kannada or Bengali.'],
  ['How long does setup take?', 'Usually 7 days from receiving your details. We build, you test it, we fix anything you don’t like, then it goes live.'],
  ['What do I need to give you?', 'Your services, price list, timings, FAQs and how you want leads sent to you. A 20-minute WhatsApp chat or call is enough; we do the rest.'],
  ['Is there a lock-in?', 'No. Monthly plans can be cancelled with 30 days notice. The setup fee covers building and training your assistant.'],
  ['Is the free demo really free?', 'Yes. We build a working demo trained on your public information, send you the link, and you decide. No payment details, no obligation.'],
  ['Who is behind Eigur?', 'Eigur is a new, founder-led studio in India. We use AI heavily in our own work, which is why we can build fast and charge a fraction of agency rates. We are taking our first 10 founding clients now.'],
];

export default function Faq({ items = FAQS }: { items?: [string, string][] }) {
  return (
    <div className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
      {items.map(([q, a]) => (
        <details key={q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
            {q}
            <span className="ml-4 text-primary-600 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-[#4b5068]">{a}</p>
        </details>
      ))}
    </div>
  );
}
