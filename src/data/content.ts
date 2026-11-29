export type PricingPackage = {
  slug: string;
  name: string;
  priceUSD: number;
  priceUGX: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
};

export const PRICING: PricingPackage[] = [
  {
    slug: 'starter-portfolio',
    name: 'Starter Portfolio',
    priceUSD: 150,
    priceUGX: 550000,
    period: 'one-time',
    description: 'A clean, modern portfolio or personal site to showcase your work.',
    features: ['1–3 pages', 'Project gallery', 'About & contact form', 'Mobile-first design', 'SEO basics', 'Free deployment'],
  },
  {
    slug: 'business-website',
    name: 'Business Website',
    priceUSD: 350,
    priceUGX: 1250000,
    period: 'one-time',
    description: 'A professional multi-page website for your business or organization.',
    features: ['Up to 8 pages', 'Services & team pages', 'Inquiry management', 'Newsletter signup', 'SEO foundation', 'Admin dashboard', '1 month support'],
    popular: true,
  },
  {
    slug: 'ecommerce-website',
    name: 'E-commerce Website',
    priceUSD: 500,
    priceUGX: 1800000,
    period: 'one-time',
    description: 'A full online store with catalog, cart, checkout and order management.',
    features: ['Storefront', 'Product catalog', 'Cart & checkout', 'Order management', 'Admin dashboard', 'Payment integration', '2 months support'],
  },
  {
    slug: 'custom-website',
    name: 'Custom Website',
    priceUSD: 600,
    priceUGX: 2200000,
    period: 'quote',
    description: 'A tailored web application with auth, dashboards and custom features.',
    features: ['Custom features', 'Authentication & roles', 'Database backend', 'Admin dashboard', 'APIs & integrations', 'Priority support', '3 months support'],
  },
];

export type Partner = {
  slug: string;
  name: string;
  creator: string;
  description: string;
  website?: string;
};

export const PARTNERS: Partner[] = [
  {
    slug: 'ceo-jack-learning-hub',
    name: 'CEO Jack Learning Hub',
    creator: 'Gwase Jonathan',
    description: 'An educational learning hub focused on skills development and training for learners in Uganda.',
  },
  {
    slug: 'pan-civil-landscapers',
    name: 'PAN Civil Landscapers',
    creator: 'Lukwago Dalton',
    description: 'Civil engineering and landscaping services delivering quality outdoor and construction projects.',
  },
];

export type FAQ = { q: string; a: string };

export const FAQS: FAQ[] = [
  { q: 'Where is Rogers Tech Hub located?', a: 'We are based in Uganda and serve clients globally, remotely.' },
  { q: 'How do I get started?', a: 'Use the project planner or contact form to tell us about your project, and we will respond within 24 hours.' },
  { q: 'Do you build websites from scratch or redesign existing ones?', a: 'Both — we build new websites and redesign existing ones while preserving your content and SEO.' },
  { q: 'What payment methods do you accept?', a: 'We accept mobile money (Uganda), bank transfer and international cards via Stripe.' },
  { q: 'Do you provide ongoing maintenance?', a: 'Yes — we offer monthly maintenance plans for updates, backups and support.' },
  { q: 'Will I be able to edit my own content?', a: 'Yes — most packages include an admin dashboard or CMS so you can manage your content.' },
  { q: 'How long does a project take?', a: 'A standard business website takes 2–3 weeks. Larger projects vary based on scope.' },
  { q: 'Do you sign contracts?', a: 'Yes — we provide a clear agreement outlining scope, timeline and deliverables.' },
];
