import { MetadataRoute } from 'next';
import { INDUSTRIES } from '@/lib/industries';
import { CITY_PAGES } from '@/lib/cityPages';

const BASE = 'https://eigur.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ['', 1],
    ['/free-demo', 0.9],
    ['/pricing', 0.9],
    ['/industries', 0.8],
    ['/about', 0.6],
    ['/contact', 0.6],
    ['/privacy', 0.2],
    ['/terms', 0.2],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: BASE + p, lastModified: now, changeFrequency: 'weekly' as const, priority })),
    ...INDUSTRIES.map((i) => ({ url: `${BASE}/for/${i.slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...CITY_PAGES.map((c) => ({ url: `${BASE}/for/${c.industry}/${c.city}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 })),
  ];
}
