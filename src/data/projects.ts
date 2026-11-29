export type Project = {
  slug: string;
  title: string;
  category: string;
  year: number;
  client: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  featured: boolean;
  image: string; // pexels
};

export const PROJECTS: Project[] = [
  {
    slug: 'kasawo-programmers-club',
    title: 'Kasawo Programmers Club',
    category: 'School & Organization',
    year: 2024,
    client: 'Kasawo Programmers Club',
    description: 'A community website for a school programmers club with announcements, programs and member resources.',
    longDescription:
      'Kasawo Programmers Club is a school-based programming community website. It features announcements, learning resources, event information and a member area for young programmers to collaborate and grow. The site is mobile-friendly, fast and easy for club leaders to update.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://kasawo-programmers-club.vercel.app',
    featured: true,
    image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'bk-shop',
    title: 'BK Shop',
    category: 'E-commerce',
    year: 2024,
    client: 'BK Shop',
    description: 'An online store with product catalog, cart, checkout and order management dashboard.',
    longDescription:
      'BK Shop is an e-commerce storefront with a product catalog, shopping cart, secure checkout and an admin dashboard to manage products and orders. Designed for a smooth mobile shopping experience with fast loading and clear product browsing.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Stripe'],
    liveUrl: 'https://bk-shop.vercel.app',
    featured: true,
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'rogers-tech-hub',
    title: 'Rogers Tech Hub',
    category: 'Business & Corporate',
    year: 2025,
    client: 'Rogers Tech Hub',
    description: 'The official Rogers Tech Hub platform — services, portfolio, blog, community and AI assistant.',
    longDescription:
      'Rogers Tech Hub is the flagship platform you are viewing now. It showcases services, a portfolio of projects, a blog, community features, a project planner, reviews and an AI assistant. Built mobile-first with dark/light themes, PWA support and a Supabase backend.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vite'],
    liveUrl: 'https://rogerstechhub.vercel.app',
    featured: true,
    image: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export function getProject(slug: string) {
  return PROJECTS.find(p => p.slug === slug);
}
