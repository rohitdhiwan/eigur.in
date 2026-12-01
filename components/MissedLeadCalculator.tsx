'use client';

import { useState } from 'react';
import Link from 'next/link';

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

function Slider({ label, value, set, min, max, step, fmt }: {
  label: string; value: number; set: (n: number) => void; min: number; max: number; step: number; fmt: (n: number) => string;
}) {
  return (
    <label className="block">
      <div className="flex justify-between text-sm">
        <span className="text-[#4b5068]">{label}</span>
        <span className="font-semibold">{fmt(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))}
        className="mt-2 w-full accent-[#6d28d9]" />
    </label>
  );
}

export default function MissedLeadCalculator() {
  const [enquiries, setEnquiries] = useState(20);
  const [missed, setMissed] = useState(25);
  const [conv, setConv] = useState(20);
  const [value, setValue] = useState(3000);

  const lostCustomers = enquiries * 30 * (missed / 100) * (conv / 100);
  const lostRevenue = lostCustomers * value;

  return (
    <div className="grid gap-8 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-2 md:p-10">
      <div className="space-y-6">
        <Slider label="Enquiries per day (calls + WhatsApp + website)" value={enquiries} set={setEnquiries} min={2} max={200} step={1} fmt={(n) => String(n)} />
        <Slider label="Share you miss or answer late" value={missed} set={setMissed} min={5} max={70} step={5} fmt={(n) => n + '%'} />
        <Slider label="Enquiries that normally become customers" value={conv} set={setConv} min={5} max={60} step={5} fmt={(n) => n + '%'} />
        <Slider label="Average value of a customer" value={value} set={setValue} min={500} max={200000} step={500} fmt={inr} />
      </div>
      <div className="flex flex-col justify-center rounded-2xl bg-[#0f0f1a] p-8 text-white">
        <div className="text-sm text-white/60">Revenue walking away every month</div>
        <div className="mt-2 font-display text-4xl font-extrabold md:text-5xl">{inr(lostRevenue)}</div>
        <div className="mt-2 text-white/70">≈ {Math.round(lostCustomers)} customers a month who asked, waited, and went elsewhere.</div>
        <div className="mt-6 text-sm text-white/60">
          An Eigur receptionist costs from ₹2,999 a month. If it saves even {Math.max(1, Math.ceil(2999 / Math.max(value, 1)))} customer
          {Math.ceil(2999 / Math.max(value, 1)) > 1 ? 's' : ''} a month, it has paid for itself.
        </div>
        <Link href="/free-demo" className="mt-6 rounded-xl bg-white px-5 py-3 text-center font-semibold text-[#0f0f1a] hover:bg-white/90">
          Get my free demo →
        </Link>
      </div>
    </div>
  );
}
