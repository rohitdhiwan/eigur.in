import Link from 'next/link';
import { INDUSTRIES } from '@/lib/industries';
import { SITE, whatsappLink } from '@/lib/site';

export default function Footer() {
  const wa = whatsappLink('Hi Eigur, I would like to know more.');
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-extrabold">
            eigur<span className="text-primary-600">.</span>
          </div>
          <p className="mt-3 text-sm text-[#4b5068]">{SITE.tagline}. AI receptionists and automation that pay for themselves.</p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Industries</div>
          {INDUSTRIES.map((i) => (
            <Link key={i.slug} href={`/for/${i.slug}`} className="block py-1 text-sm text-[#4b5068] hover:text-[#0f0f1a]">
              {i.name}
            </Link>
          ))}
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Company</div>
          {[
            ['/pricing', 'Pricing'],
            ['/free-demo', 'Free demo'],
            ['/about', 'About'],
            ['/contact', 'Contact'],
            ['/privacy', 'Privacy'],
            ['/terms', 'Terms'],
          ].map(([h, l]) => (
            <Link key={h} href={h} className="block py-1 text-sm text-[#4b5068] hover:text-[#0f0f1a]">
              {l}
            </Link>
          ))}
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Talk to us</div>
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="block py-1 text-sm text-[#4b5068] hover:text-[#0f0f1a]">
              {SITE.email}
            </a>
          )}
          {wa && (
            <a href={wa} className="block py-1 text-sm text-[#4b5068] hover:text-[#0f0f1a]">
              WhatsApp us
            </a>
          )}
          <Link href="/contact" className="block py-1 text-sm text-[#4b5068] hover:text-[#0f0f1a]">
            Contact form
          </Link>
        </div>
      </div>
      <div className="border-t border-black/5 py-5 text-center text-xs text-[#9896b0]">
        © {new Date().getFullYear()} Eigur · Made in India
      </div>
    </footer>
  );
}
