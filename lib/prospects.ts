// Personalised demo receptionists built for specific prospects before we contact them.
// Each one lives at eigur.in/demo/<slug>, is not indexed by search engines, and is built only
// from information the business publishes itself (website, Google listing).

export type Prospect = {
  slug: string;
  business: string;
  city: string;
  industry: string;      // matches an INDUSTRIES slug where possible
  knowledge: string;
  starterQuestions: string[];
  createdAt: string;     // YYYY-MM-DD
};

export const PROSPECTS: Prospect[] = [];

export const getProspect = (slug: string) => PROSPECTS.find((p) => p.slug === slug);
