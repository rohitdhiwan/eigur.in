import Link from 'next/link';
import { Check } from 'lucide-react';
import { RECEPTIONIST_PLANS, inr, foundingPrice } from '@/lib/offers';
import { foundingSlotsLeft } from '@/lib/site';

export default function PricingCards() {
  const founding = foundingSlotsLeft() > 0;
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {RECEPTIONIST_PLANS.map((p) => (
        <div
          key={p.id}
          className={`relative flex flex-col rounded-3xl border p-7 ${
            p.highlight ? 'border-primary-600 bg-white shadow-xl shadow-primary-600/10' : 'border-black/10 bg-white'
          }`}
        >
          {p.highlight && (
            <span className="absolute -top-3 left-7 rounded-full bg-primary-700 px-3 py-1 text-xs font-semibold text-white">Most popular</span>
          )}
          <h3 className="font-display text-xl font-bold">{p.name}</h3>
          <p className="mt-1 min-h-[3rem] text-sm text-[#4b5068]">{p.forWho}</p>
          <div className="mt-4">
            <span className="font-display text-4xl font-extrabold">{inr(p.monthly)}</span>
            <span className="text-[#4b5068]"> /month</span>
          </div>
          <div className="mt-1 text-sm text-[#4b5068]">
            {founding ? (
              <>
                + one-time setup <s className="text-[#9896b0]">{inr(p.setup)}</s>{' '}
                <span className="font-semibold text-emerald-700">{inr(foundingPrice(p.setup))}</span>
              </>
            ) : (
              <>+ one-time setup {inr(p.setup)}</>
            )}
          </div>
          <ul className="mt-6 flex-1 space-y-2.5">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2 text-[15px]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            href={`/free-demo?plan=${p.id}`}
            className={`mt-7 rounded-xl px-5 py-3 text-center font-semibold ${
              p.highlight ? 'bg-primary-700 text-white hover:bg-primary-800' : 'bg-[#0f0f1a] text-white hover:bg-black'
            }`}
          >
            Start with a free demo
          </Link>
        </div>
      ))}
    </div>
  );
}
