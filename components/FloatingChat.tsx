'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, X } from 'lucide-react';
import ChatBox from './ChatBox';

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  // Demo pages have their own receptionist; don't stack two chats.
  if (path?.startsWith('/demo/') || path?.startsWith('/for/')) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-sm">
          <ChatBox
            persona="eigur"
            title="Eigur"
            greeting="Hi! I'm Eigur's AI receptionist, the same kind we build for businesses. Ask me anything: prices, how it works, or what it could do for your business."
            starters={['How does it work?', 'What does it cost?', 'I run a clinic']}
            height="h-[340px]"
            compact
          />
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close chat' : 'Chat with us'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#075e54] text-white shadow-xl hover:scale-105 transition"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
