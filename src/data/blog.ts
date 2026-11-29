export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  cover: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-mobile-first-design-matters',
    title: 'Why Mobile-First Design Matters in 2025',
    excerpt: 'Most of your visitors arrive on mobile. Designing for small screens first leads to faster, clearer, more profitable websites.',
    body: `Mobile traffic now accounts for the majority of web visits globally. Designing mobile-first means starting with the constraints of a small screen and progressively enhancing for larger ones.

This approach forces clarity: you prioritize the most important content and actions, reduce clutter, and improve load times. It also tends to produce websites that score better on Core Web Vitals, which Google uses as a ranking signal.

At Rogers Tech Hub, every website we build starts with a mobile-first layout. We test on real devices, optimize images, and keep interactions simple. The result is a website that feels fast and natural on any device.`,
    category: 'Design',
    tags: ['mobile', 'design', 'performance'],
    author: 'Rogers',
    date: '2025-01-15',
    cover: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'getting-started-with-supabase',
    title: 'Getting Started with Supabase for Web Apps',
    excerpt: 'Supabase gives you a Postgres database, auth and storage in minutes. Here is how we use it to ship faster.',
    body: `Supabase is an open-source Firebase alternative built on PostgreSQL. It provides a database, authentication, storage and edge functions out of the box.

For small teams and solo developers, it removes the need to build a custom backend. You can define tables, enable row-level security, and query data directly from your frontend securely.

In this article we cover the basics: creating a project, defining tables with RLS policies, and connecting a React app using the Supabase JS client.`,
    category: 'Development',
    tags: ['supabase', 'backend', 'react'],
    author: 'Rogers',
    date: '2025-02-02',
    cover: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'seo-basics-for-small-business',
    title: 'SEO Basics Every Small Business Should Know',
    excerpt: 'Search engine optimization does not have to be complicated. These fundamentals will help customers find you.',
    body: `Search engine optimization (SEO) helps your website appear in search results when potential customers look for your services.

The fundamentals are surprisingly approachable: clear page titles, descriptive metadata, fast loading, mobile-friendliness and well-structured content. Technical SEO — sitemaps, robots.txt, canonical URLs and structured data — ensures search engines can understand your site.

This article walks through the essentials we implement on every Rogers Tech Hub build.`,
    category: 'SEO',
    tags: ['seo', 'marketing', 'small-business'],
    author: 'Rogers',
    date: '2025-02-20',
    cover: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find(p => p.slug === slug);
}

export type NewsItem = {
  slug: string;
  title: string;
  body: string;
  date: string;
};

export const NEWS: NewsItem[] = [
  {
    slug: 'rogers-tech-hub-website-relaunch',
    title: 'Rogers Tech Hub Website Relaunch',
    body: 'We have rebuilt the entire Rogers Tech Hub platform from the ground up — new design, new services pages, a blog, community, project planner and an AI assistant.',
    date: '2025-03-01',
  },
  {
    slug: 'new-ecommerce-package',
    title: 'New E-commerce Package Now Available',
    body: 'We are now offering a complete e-commerce package with product catalog, cart, checkout and order management. Inquire via the project planner.',
    date: '2025-02-10',
  },
];
