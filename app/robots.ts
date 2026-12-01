import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/demo/', '/api/'] },
    sitemap: 'https://eigur.in/sitemap.xml',
  };
}
