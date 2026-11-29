export type Service = {
  slug: string;
  title: string;
  icon: string; // lucide icon name
  short: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  process: string[];
  faqs: { q: string; a: string }[];
  fromPriceUSD: number;
  fromPriceUGX: number;
};

export const SERVICES: Service[] = [
  {
    slug: 'website-design-development',
    title: 'Website Design & Development',
    icon: 'Code2',
    short: 'Custom, fast and modern websites built to convert visitors into customers.',
    description:
      'End-to-end design and development of responsive, accessible and SEO-ready websites using modern web technologies. Every build is mobile-first, fast-loading and tailored to your brand identity.',
    benefits: ['Mobile-first responsive design', 'Core Web Vitals optimized', 'Accessible (WCAG-aware)', 'SEO-ready structure', 'Secure and maintainable code'],
    deliverables: ['Custom design system', 'Up to 10 pages', 'Contact & inquiry forms', 'CMS or admin dashboard', 'Deployment & SSL'],
    process: ['Discovery & requirements', 'Wireframes & design', 'Development', 'QA & testing', 'Launch & handover'],
    fromPriceUSD: 250, fromPriceUGX: 900000,
    faqs: [
      { q: 'How long does a website take?', a: 'A standard business website typically takes 2–3 weeks depending on content readiness.' },
      { q: 'Do you provide hosting?', a: 'We deploy to Vercel/Netlify by default and can configure your custom domain.' },
      { q: 'Can I edit content myself?', a: 'Yes — we can include an admin dashboard or CMS depending on your package.' },
    ],
  },
  {
    slug: 'business-corporate-websites',
    title: 'Business & Corporate Websites',
    icon: 'Building2',
    short: 'Professional corporate websites that build trust and communicate your brand.',
    description:
      'Polished corporate websites for companies, agencies and organizations — with services, teams, case studies and lead capture built in.',
    benefits: ['Strong brand presence', 'Lead generation forms', 'Service catalog', 'Team & about pages', 'Analytics-ready'],
    deliverables: ['Multi-page corporate site', 'Service & team pages', 'Inquiry management', 'Newsletter signup', 'SEO foundation'],
    process: ['Brand workshop', 'Information architecture', 'Design & content', 'Development', 'Launch'],
    fromPriceUSD: 350, fromPriceUGX: 1250000,
    faqs: [
      { q: 'Can you write our content?', a: 'We can structure and refine your content; final messaging is approved by you.' },
      { q: 'Do you support multiple languages?', a: 'Yes, we can implement localization on request.' },
    ],
  },
  {
    slug: 'landing-pages',
    title: 'Landing Pages',
    icon: 'Rocket',
    short: 'High-converting single-page landing pages for campaigns and products.',
    description:
      'Focused, high-converting landing pages built for marketing campaigns, product launches and lead capture — optimized for speed and conversion.',
    benefits: ['Fast load times', 'Conversion-optimized layout', 'A/B-test ready', 'Campaign tracking', 'Mobile perfect'],
    deliverables: ['Single-page design', 'Lead form + storage', 'Thank-you flow', 'Analytics events', 'Deploy'],
    process: ['Goal definition', 'Copy structure', 'Design', 'Build', 'Launch'],
    fromPriceUSD: 120, fromPriceUGX: 450000,
    faqs: [{ q: 'Can I connect my email tool?', a: 'Yes — we can integrate Mailchimp, Brevo or Supabase-backed lists.' }],
  },
  {
    slug: 'portfolio-personal-websites',
    title: 'Portfolio & Personal Websites',
    icon: 'User',
    short: 'Showcase your work with a clean, memorable personal brand site.',
    description:
      'Elegant portfolio websites for creatives, developers and professionals — with project galleries, about sections and contact forms.',
    benefits: ['Distinctive design', 'Project gallery', 'Resume/CV section', 'Contact form', 'Social links'],
    deliverables: ['1–3 page portfolio', 'Project showcase', 'About & contact', 'SEO basics', 'Deploy'],
    process: ['Style direction', 'Content gathering', 'Design', 'Build', 'Launch'],
    fromPriceUSD: 150, fromPriceUGX: 550000,
    faqs: [{ q: 'Can I update projects myself?', a: 'Yes — an optional admin dashboard can be added.' }],
  },
  {
    slug: 'school-organization-websites',
    title: 'School & Organization Websites',
    icon: 'GraduationCap',
    short: 'Websites for schools, clubs and organizations with announcements and programs.',
    description:
      'Functional websites for schools, programming clubs and organizations — with programs, announcements, events and member areas.',
    benefits: ['Programs & events', 'Announcements', 'Member area', 'Gallery', 'Contact'],
    deliverables: ['Multi-page site', 'Announcements system', 'Gallery', 'Contact form', 'Admin panel'],
    process: ['Needs assessment', 'Structure', 'Design', 'Build', 'Launch'],
    fromPriceUSD: 280, fromPriceUGX: 1000000,
    faqs: [{ q: 'Can we post news ourselves?', a: 'Yes — an admin publishing system is included.' }],
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce',
    icon: 'ShoppingCart',
    short: 'Online stores with product catalog, cart, checkout and order management.',
    description:
      'Complete e-commerce solutions with product catalogs, cart, secure checkout, order management and an admin dashboard to manage products and orders.',
    benefits: ['Product catalog', 'Cart & checkout', 'Order management', 'Admin dashboard', 'Payment-ready'],
    deliverables: ['Storefront', 'Product management', 'Orders panel', 'Payment integration', 'Deploy'],
    process: ['Catalog planning', 'Design', 'Build', 'Payments setup', 'Launch'],
    fromPriceUSD: 500, fromPriceUGX: 1800000,
    faqs: [
      { q: 'Which payment providers?', a: 'Stripe for international, and mobile money options on request for Uganda.' },
      { q: 'Can I manage products myself?', a: 'Yes — full admin dashboard included.' },
    ],
  },
  {
    slug: 'website-redesign',
    title: 'Website Redesign',
    icon: 'RefreshCw',
    short: 'Modernize and improve your existing website without losing your content.',
    description:
      'Redesign and upgrade your current website for better performance, accessibility, conversions and a modern look — while preserving your content and SEO.',
    benefits: ['Modern UI', 'Faster loading', 'Better SEO', 'Improved accessibility', 'Mobile fix'],
    deliverables: ['Audit report', 'Redesigned UI', 'Content migration', 'QA', 'Relaunch'],
    process: ['Audit', 'Strategy', 'Redesign', 'Migration', 'Relaunch'],
    fromPriceUSD: 200, fromPriceUGX: 750000,
    faqs: [{ q: 'Will I lose my SEO?', a: 'No — we preserve URLs and redirects where needed.' }],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: 'Palette',
    short: 'User-centered interface design focused on clarity, flow and conversion.',
    description:
      'UI/UX design services covering wireframes, user flows, prototypes and polished interface design — grounded in research and usability best practices.',
    benefits: ['User flows', 'Wireframes', 'Hi-fi mockups', 'Prototypes', 'Design system'],
    deliverables: ['Wireframes', 'Mockups', 'Prototype', 'Design handoff', 'Notes'],
    process: ['Research', 'Wireframes', 'Visual design', 'Prototype', 'Handoff'],
    fromPriceUSD: 180, fromPriceUGX: 650000,
    faqs: [{ q: 'Do you build what you design?', a: 'Yes — we can implement the design end-to-end.' }],
  },
  {
    slug: 'custom-web-applications',
    title: 'Custom Web Applications',
    icon: 'Layers',
    short: 'Tailored web apps for dashboards, portals, tools and internal systems.',
    description:
      'Bespoke web applications — admin panels, dashboards, portals, booking systems and internal tools — built with secure authentication and a database backend.',
    benefits: ['Auth & roles', 'Database backend', 'Admin panel', 'APIs', 'Scalable architecture'],
    deliverables: ['App build', 'Auth system', 'Admin dashboard', 'APIs', 'Deploy'],
    process: ['Requirements', 'Architecture', 'Build', 'Testing', 'Launch'],
    fromPriceUSD: 600, fromPriceUGX: 2200000,
    faqs: [{ q: 'Do you support realtime features?', a: 'Yes — realtime updates can be included.' }],
  },
  {
    slug: 'seo',
    title: 'SEO',
    icon: 'Search',
    short: 'Technical and on-page SEO to help your site rank and get discovered.',
    description:
      'Search engine optimization covering technical SEO, on-page optimization, content structure, metadata, sitemaps and performance — to improve visibility and ranking.',
    benefits: ['Technical SEO', 'On-page SEO', 'Metadata', 'Sitemap & robots', 'Performance'],
    deliverables: ['SEO audit', 'On-page fixes', 'Metadata', 'Sitemap', 'Report'],
    process: ['Audit', 'Fixes', 'Optimization', 'Submission', 'Report'],
    fromPriceUSD: 120, fromPriceUGX: 450000,
    faqs: [{ q: 'Will I rank #1 overnight?', a: 'No — SEO is ongoing; we set a strong foundation and track progress.' }],
  },
  {
    slug: 'website-maintenance',
    title: 'Website Maintenance',
    icon: 'Wrench',
    short: 'Ongoing updates, backups, monitoring and fixes for peace of mind.',
    description:
      'Maintenance plans covering updates, backups, uptime monitoring, security patches and small content changes — keeping your site healthy and secure.',
    benefits: ['Updates', 'Backups', 'Monitoring', 'Security patches', 'Content edits'],
    deliverables: ['Monthly report', 'Backups', 'Updates', 'Monitoring', 'Support hours'],
    process: ['Onboarding', 'Schedule', 'Monitoring', 'Reports', 'Support'],
    fromPriceUSD: 60, fromPriceUGX: 220000,
    faqs: [{ q: 'Is it monthly?', a: 'Yes — maintenance is a recurring monthly plan.' }],
  },
  {
    slug: 'digital-consulting',
    title: 'Digital Consulting',
    icon: 'Lightbulb',
    short: 'Strategic advice on technology, tools and digital growth for your business.',
    description:
      'Consulting sessions to help you choose the right technology, plan a product, improve an existing platform or define a digital growth strategy.',
    benefits: ['Tech strategy', 'Product roadmap', 'Tooling advice', 'Growth plan', 'Audit'],
    deliverables: ['Strategy doc', 'Recommendations', 'Roadmap', 'Call recording', 'Follow-up'],
    process: ['Discovery call', 'Analysis', 'Recommendations', 'Roadmap', 'Follow-up'],
    fromPriceUSD: 80, fromPriceUGX: 300000,
    faqs: [{ q: 'Is the call remote?', a: 'Yes — via Google Meet or WhatsApp call.' }],
  },
];

export function getService(slug: string) {
  return SERVICES.find(s => s.slug === slug);
}
