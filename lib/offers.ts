export type Plan = {
  id: string;
  name: string;
  forWho: string;
  setup: number;
  monthly: number;
  highlight?: boolean;
  features: string[];
};

// Prices in INR. Founding clients get 40% off the setup fee.
export const RECEPTIONIST_PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    forWho: 'One location, mostly website and WhatsApp enquiries',
    setup: 14999,
    monthly: 2999,
    features: [
      'AI receptionist trained on your services, prices and FAQs',
      'Website chat widget, live in 7 days',
      'WhatsApp click-to-chat hand-off to your number',
      'Every lead sent to you instantly (WhatsApp or email)',
      'English, Hindi and Hinglish',
      'Monthly report: questions asked, leads captured',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    forWho: 'Busy front desks that miss calls and messages',
    setup: 29999,
    monthly: 4999,
    highlight: true,
    features: [
      'Everything in Starter',
      'AI replies on WhatsApp Business itself, day and night',
      'Appointment / site-visit / demo-class booking',
      'Leads synced to Google Sheets or your CRM',
      'Follow-up messages for leads who went quiet',
      'Regional language of your choice (Marathi, Tamil, Telugu, Bengali, Gujarati…)',
    ],
  },
  {
    id: 'multi',
    name: 'Multi-branch',
    forWho: 'Chains, groups and franchises',
    setup: 59999,
    monthly: 9999,
    features: [
      'Everything in Growth, for up to 5 branches',
      'Branch routing by area, service or language',
      'Owner dashboard across branches',
      'Staff hand-off rules and escalation',
      'Quarterly tuning session',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'automation',
    name: 'Back-office automation',
    from: 24999,
    blurb:
      'Invoices, purchase orders, bank statements and forms read by AI and typed into Tally, Zoho, Sheets or your ERP. Built for CA firms, distributors and traders drowning in data entry.',
    points: ['PDF and photo invoice reading', 'Tally / Zoho Books / Sheets entry', 'GST data checks', 'Daily summary to WhatsApp'],
  },
  {
    id: 'website',
    name: 'Website that sells',
    from: 19999,
    blurb:
      'A fast, mobile-first website with an AI receptionist built in, Google-ready from day one. For businesses whose current site is old, slow or missing.',
    points: ['Designed and live in 10 days', 'AI receptionist included for 3 months', 'Google Business Profile setup', 'Local search pages for your area'],
  },
  {
    id: 'custom',
    name: 'Custom AI tools',
    from: 49999,
    blurb:
      'Internal assistants on your own documents, sales-call summaries, quotation generators, report writers. Fixed price, agreed before we start.',
    points: ['Scoped in a free 30-minute call', 'Fixed price, no surprises', 'Working prototype in week one', 'You own the code'],
  },
];

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
export const foundingPrice = (n: number) => Math.round((n * 0.6) / 100) * 100 - 1;
