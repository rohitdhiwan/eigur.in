'use client';

import { useState } from 'react';
import ChatBox from './ChatBox';
import { INDUSTRIES } from '@/lib/industries';

export default function HeroDemo() {
  const [slug, setSlug] = useState(INDUSTRIES[0].slug);
  const ind = INDUSTRIES.find((i) => i.slug === slug)!;
  return (
    <div className="min-w-0">
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
        {INDUSTRIES.map((i) => (
          <button
            key={i.slug}
            onClick={() => setSlug(i.slug)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition ${
              i.slug === slug ? 'bg-[#0f0f1a] text-white' : 'bg-white text-[#4b5068] border border-black/10 hover:border-black/30'
            }`}
          >
            {i.name}
          </button>
        ))}
      </div>
      <ChatBox
        key={slug}
        persona={`industry:${slug}`}
        title={ind.sampleBusiness}
        greeting={`Namaste! Welcome to ${ind.sampleBusiness.replace(' (demo)', '')}. How can I help you today?`}
        starters={ind.starterQuestions}
        height="h-[360px]"
        compact
      />
      <p className="mt-2 text-center text-xs text-[#9896b0]">Live AI demo with a sample business. Try asking in Hindi.</p>
    </div>
  );
}
