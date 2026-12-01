'use client';

import { useEffect, useRef, useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

type Msg = { role: 'user' | 'assistant'; content: string };

export default function ChatBox({
  persona,
  title,
  subtitle,
  greeting,
  starters = [],
  height = 'h-[420px]',
  compact = false,
}: {
  persona: string;
  title: string;
  subtitle?: string;
  greeting: string;
  starters?: string[];
  height?: string;
  compact?: boolean;
}) {
  const [messages, setMessages] = useState<Msg[]>([{ role: 'assistant', content: greeting }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    const next = [...messages, { role: 'user' as const, content: t }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ persona, messages: next, page: typeof window !== 'undefined' ? window.location.pathname : '' }),
      });
      const d = await r.json();
      setMessages([...next, { role: 'assistant', content: d.reply || 'Sorry, something went wrong.' }]);
    } catch {
      setMessages([...next, { role: 'assistant', content: 'Connection problem. Please try again.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col rounded-2xl border border-black/10 bg-white shadow-xl overflow-hidden">
      <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
        <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center font-semibold">
          {title.charAt(0)}
        </div>
        <div className="min-w-0">
          <div className="font-semibold leading-tight truncate">{title}</div>
          <div className="text-xs text-white/75 truncate">{subtitle || (busy ? 'typing…' : 'online · replies instantly')}</div>
        </div>
      </div>

      <div ref={scroller} className={`${height} overflow-y-auto bg-[#efeae2] px-3 py-4 space-y-2`}>
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 text-[15px] leading-snug shadow-sm ${
                m.role === 'user' ? 'bg-[#d9fdd3] text-[#111b21]' : 'bg-white text-[#111b21]'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {busy && (
          <div className="flex justify-start">
            <div className="rounded-lg bg-white px-3 py-2 shadow-sm">
              <Loader2 className="h-4 w-4 animate-spin text-[#075e54]" />
            </div>
          </div>
        )}
      </div>

      {starters.length > 0 && messages.length <= 1 && (
        <div className={`flex gap-2 overflow-x-auto bg-[#efeae2] px-3 pb-2 ${compact ? '' : 'flex-wrap'}`}>
          {starters.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="shrink-0 rounded-full border border-[#075e54]/30 bg-white px-3 py-1.5 text-sm text-[#075e54] hover:bg-[#075e54] hover:text-white transition"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-black/5 bg-[#f0f2f5] p-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message (English or Hindi)"
          maxLength={700}
          className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#075e54]/30"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#075e54] text-white disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
