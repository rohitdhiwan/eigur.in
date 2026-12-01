'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { href: '/#how', label: 'How it works' },
  { href: '/industries', label: 'Industries' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#fafaf9]/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          eigur<span className="text-primary-600">.</span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] text-[#4b5068] hover:text-[#0f0f1a]">
              {l.label}
            </Link>
          ))}
          <Link href="/free-demo" className="rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800">
            Get a free demo
          </Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-black/5 bg-white px-4 py-3 md:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2.5 text-[#4b5068]">
              {l.label}
            </Link>
          ))}
          <Link
            href="/free-demo"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-primary-700 px-5 py-3 text-center font-semibold text-white"
          >
            Get a free demo
          </Link>
        </div>
      )}
    </header>
  );
}
