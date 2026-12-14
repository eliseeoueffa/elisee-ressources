// All the portfolio copy, in one place.
// Leave a value empty ('') to hide it on the site.
// Lines marked "VERIFY" contain facts to confirm before going live
// (see docs/PORTFOLIO-STRATEGY.md, section 10).

export const hero = {
  headline: 'Product Builder',
  tagline: 'Product Strategy · Fintech · Growth · AI',
  statement:
    'I build digital products and the business around them, from the customer problem to the first payment.',
  intro:
    'Co-founder at Lixali Studio, where I build Itaja: payment infrastructure that lets digital businesses sell and get paid across African and international markets.',
  location: 'Francophone West Africa · Working internationally', // VERIFY: add your city if you want it shown
  availability: 'Open to product roles, advisory and partnerships',
};

export const about = [
  'I started in software quality assurance. Testing products taught me how they break, and how often the cause sits upstream: an unclear problem, a fuzzy decision, a missing edge case.',
  'So I moved upstream. As a Product Manager in fintech and AI, I learned to turn customer problems into decisions a team can build and a business can measure.',
  'Today I co-found Lixali Studio and build Itaja. I work across the whole lifecycle: spotting the opportunity, shaping the product, launching it, positioning it, distributing it and making it pay.',
  'My QA background still shows. I ask “what happens when this fails?” early, and I care about the details that make a product trustworthy, especially where money moves.',
];

export type Project = {
  id: string;
  name: string;
  kind: string;          // short label shown on the tile
  status: string;        // be honest: concept, prototype, live…
  summary: string;
  context?: string;
  problem?: string;
  role: string;
  execution?: string[];  // only verified facts
  image?: { src: string; alt: string };
  link?: { href: string; label: string };
};

export const featured: Project = {
  id: 'itaja',
  name: 'Itaja',
  kind: 'Monetization infrastructure',
  status: 'Building · Checkout live', // VERIFY: confirm stage (private beta, public launch…)
  summary:
    'A monetization infrastructure for SaaS businesses, app developers, gaming studios and digital product creators who sell across African and international markets.',
  context:
    'Digital businesses in Africa build for global and local customers at the same time. Getting paid means dealing with Mobile Money, cards, currencies and borders, and most global payment tools were not designed for that mix.',
  problem:
    'How can a small software or content business accept payments from anywhere, without building and maintaining its own payment stack?',
  role:
    'Co-founder, Product & Growth. I define what we build and for whom, shape the product experience and lead how Itaja reaches and wins its first customers.',
  execution: [
    'Hosted checkout and payment pages that sellers can share with their buyers',
    'Payments collected by Itaja on behalf of the seller, with an emailed receipt for every buyer',
    'Payment pages available in French and English',
  ],
  // VERIFY: add 2–3 measurable proof points (merchants onboarded, countries, payment methods, volume…)
};

export const projects: Project[] = [
  {
    id: 'mollet',
    name: 'Mollet → Koelo',
    kind: 'Mobile finance',
    status: 'Rebranded as Koelo', // VERIFY
    summary: 'A mobile finance product built around Mobile Money, later associated with the Koelo rebrand.',
    role: 'Product Manager', // VERIFY: scope and period
  },
  {
    id: 'vacai',
    name: 'VacAI',
    kind: 'AI product · Waga',
    status: '', // VERIFY: add a status (live, discontinued…) once confirmed
    summary: 'An AI-powered product developed at Waga.', // VERIFY: one sentence on what it does and for whom
    role: 'Product Manager',
  },
  {
    id: 'daloura',
    name: 'Daloura',
    kind: 'Beauty tech',
    status: 'Live web app · Early version',
    summary:
      'Try a hairstyle on your own face before going to the salon. Upload a selfie, preview the look, let your circle vote and keep a journal of your hairstyles.',
    role: 'Product exploration: concept and first version', // VERIFY
    image: { src: '/projects/daloura.jpg', alt: 'Daloura home screen on mobile: “See yourself before you change”' },
    link: { href: 'https://daloura.elisee.workers.dev/', label: 'Try Daloura' },
  },
  {
    id: 'biga',
    name: 'BIGA',
    kind: 'Personal AI OS',
    status: 'Concept · Exploration',
    summary: 'A personal AI operating system to help people run their personal and professional lives in one place.',
    role: 'Product exploration: problem framing and concept',
  },
];

export type Job = { company: string; place?: string; title: string; period?: string; scope: string };

// Reverse chronological order. VERIFY: dates and order of Waga, Mollet and TAMA Studio.
export const experience: Job[] = [
  {
    company: 'Lixali Studio',
    title: 'Co-founder, Product & Growth',
    period: 'Present',
    scope: 'Product strategy and growth for the studio’s products, starting with Itaja.',
  },
  {
    company: 'Waga',
    title: 'Product Manager',
    period: '',
    scope: 'Product management on VacAI, an AI-powered product.',
  },
  {
    company: 'Mollet (now Koelo)',
    title: 'Product Manager',
    period: '',
    scope: 'Product management on a Mobile Money–based mobile finance product.',
  },
  {
    company: 'TAMA Studio',
    title: 'Product & Marketing',
    period: '',
    scope: 'Product and marketing work across the studio’s projects.',
  },
  {
    company: 'MassKode',
    title: 'QA Engineer & Consultant',
    period: '',
    scope: 'Software quality assurance, test strategy and QA consulting.',
  },
];

export const expertise = [
  {
    title: 'Product Strategy & Management',
    items: ['Opportunity and problem discovery', 'Product vision and roadmap', 'Prioritization and trade-offs', 'Specs teams can ship from'],
  },
  {
    title: 'Product Marketing & Growth',
    items: ['Positioning and messaging', 'Go-to-market and launch', 'Distribution channels', 'Activation and retention loops'],
  },
  {
    title: 'Fintech & Monetization',
    items: ['Payments and checkout flows', 'Mobile Money products', 'Pricing and business models', 'Trust and compliance-aware UX'],
  },
  {
    title: 'Technology, QA & AI',
    items: ['Test strategy and automation', 'Release quality', 'AI product design', 'Working closely with engineers'],
  },
];

export const tools = [
  { group: 'Product & delivery', items: ['Notion', 'Jira', 'Asana'] },
  { group: 'Quality & engineering', items: ['Playwright', 'GitHub Actions', 'Sentry', 'Cursor'] },
  { group: 'Growth & analytics', items: ['PostHog', 'Braze'] },
];

// VERIFY: add school, degree level and years where you want them shown.
export const education = [
  { kind: 'Degree', title: 'Energy Engineering & Sustainable Development', org: '', year: '' },
  { kind: 'Product', title: 'Product Management', org: 'Digital Valley', year: '' },
  { kind: 'Product', title: 'ProductDive', org: '', year: '' },
  { kind: 'AI', title: 'AI Career Essentials', org: 'ALX', year: '' },
  { kind: 'Startups', title: 'Founder Academy', org: '', year: '' },
  { kind: 'Startups', title: 'Talent 4 Startups', org: '', year: '' },
];

export const contact = {
  statement:
    'If you are building a product that needs to reach users and make money, especially in or across African markets, I would like to hear about it.',
  topics: ['Product leadership', 'Fintech & monetization', 'Product growth', 'AI products', 'Strategic collaborations', 'Consulting & advisory'],
};
