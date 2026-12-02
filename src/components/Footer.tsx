import { Link } from 'react-router-dom';
import { Mail, MessageCircle, MapPin, Github, Youtube, Music2 } from 'lucide-react';
import Logo from './Logo';
import { SITE } from '@/lib/site';

const cols = [
  { title: 'Company', links: [['About','/about'],['Services','/services'],['Pricing','/pricing'],['Portfolio','/portfolio'],['Partners','/partners'],['Testimonials','/testimonials']] },
  { title: 'Resources', links: [['Blog','/blog'],['Growth Lab','/growth-lab'],['Community','/community'],['Platform','/platform'],['News','/news'],['Gallery','/gallery'],['Projects','/projects'],['FAQ','/faq']] },
  { title: 'Engage', links: [['Project Planner','/project-planner'],['Contact','/contact'],['Reviews','/reviews'],['Help & Support','/help'],['Login','/login'],['Register','/register']] },
  { title: 'Legal', links: [['Privacy Policy','/privacy'],['Terms of Service','/terms'],['Cookie Policy','/cookies']] },
];

export default function Footer() {
  const socials = [
    { label: 'YouTube', href: SITE.social.youtube, Icon: Youtube },
    { label: 'TikTok', href: SITE.social.tiktok, Icon: Music2 },
    { label: 'GitHub', href: SITE.social.github, Icon: Github },
    { label: 'WhatsApp', href: SITE.whatsappLink, Icon: MessageCircle },
  ].filter(item => item.href);

  return (
    <footer className="border-t border-border bg-bg-soft mt-12">
      <div className="container-content py-12 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display font-bold">
            <Logo className="h-9 w-9" /> Rogers Tech Hub
          </Link>
          <p className="mt-3 text-sm text-fg-soft max-w-sm">{SITE.tagline}. Premium web design, development and digital solutions from Uganda for the world.</p>
          <div className="mt-4 grid gap-2 text-sm text-fg-soft">
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-fg"><Mail className="h-4 w-4" /> {SITE.email}</a>
            <a href={SITE.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-fg"><MessageCircle className="h-4 w-4" /> {SITE.whatsapp}</a>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> {SITE.location}</span>
          </div>
          <nav aria-label="Social media links" className="mt-6 flex flex-wrap items-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Rogers Tech Hub on ${label}`} title={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg text-fg-soft transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <a href="https://whatsapp.com/channel/0029VbDrQge5K3zTpuNxju08" target="_blank" rel="noopener noreferrer" aria-label="Join the Rogers Tech Hub WhatsApp Channel" className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Join our WhatsApp Channel
          </a>
          <p className="mt-2 text-xs text-fg-soft">Follow Rogers Tech Hub on social media.</p>
        </div>
        {cols.map(col => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-fg mb-3">{col.title}</h4>
            <ul className="grid gap-2">
              {col.links.map(([label, to]) => (
                <li key={to}><Link to={to} className="text-sm text-fg-soft hover:text-fg">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="container-content py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fg-soft">
          <p>&copy; {new Date().getFullYear()} Rogers Tech Hub. All rights reserved.</p>
          <p>Designed & built by Rogers, Uganda.</p>
        </div>
      </div>
    </footer>
  );
}
