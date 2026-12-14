'use client';
import { useEffect } from 'react';

// Pings /api/demo-view once per browser session when a prospect opens their demo page.
export default function DemoViewPing({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `eigur-demo-view-${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      /* private mode: ping anyway */
    }
    fetch('/api/demo-view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug }),
      keepalive: true,
    }).catch(() => {});
  }, [slug]);
  return null;
}
