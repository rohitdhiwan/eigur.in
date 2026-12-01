// Single source of truth for business details shown on the site.
// Empty values are hidden automatically, so nothing unverified is ever displayed.

export const SITE = {
  name: 'Eigur',
  url: 'https://eigur.in',
  tagline: 'AI staff for Indian businesses',
  email: process.env.NEXT_PUBLIC_EIGUR_EMAIL || '',
  whatsapp: process.env.NEXT_PUBLIC_EIGUR_WHATSAPP || '', // digits only, with country code, e.g. 9198xxxxxxxx
  founder: 'Rohit Dhiwan',
  // Founding-client offer: honest scarcity, tracked by hand as clients sign.
  foundingSlotsTotal: 10,
  foundingSlotsTaken: 0,
};

export const whatsappLink = (text: string) =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '';

export const foundingSlotsLeft = () => Math.max(0, SITE.foundingSlotsTotal - SITE.foundingSlotsTaken);
