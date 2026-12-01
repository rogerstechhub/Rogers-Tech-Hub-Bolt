import { Link } from 'react-router-dom';
import { Home, ArrowLeft, BriefcaseBusiness, CircleHelp, MessageCircle, FileText } from 'lucide-react';
import Seo from '@/components/Seo';

const shortcuts = [
  { label: 'Services', href: '/services', icon: BriefcaseBusiness, description: 'Explore what we build and offer.' },
  { label: 'Pricing', href: '/pricing', icon: FileText, description: 'Review packages and pricing.' },
  { label: 'Help & FAQs', href: '/help', icon: CircleHelp, description: 'Find answers and guidance.' },
  { label: 'Contact', href: '/contact', icon: MessageCircle, description: 'Get in touch with Rogers Tech Hub.' },
];

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you are looking for could not be found." path="/404" />
      <section className="section min-h-[65vh] grid place-items-center">
        <div className="container-content text-center max-w-3xl">
          <p className="text-7xl sm:text-8xl font-bold font-display text-accent-600">404</p>
          <h1 className="h2 mt-4 mb-3">We couldn't find that page</h1>
          <p className="text-fg-soft mb-8">The link may be outdated or the address may have been entered incorrectly. Try one of these destinations instead.</p>
          <div className="grid sm:grid-cols-2 gap-4 text-left mb-8">
            {shortcuts.map(({ label, href, icon: Icon, description }) => (
              <Link key={href} to={href} className="card group flex items-start gap-4 hover:border-accent-500 transition-colors">
                <span className="rounded-xl bg-accent-500/10 p-3 text-accent-600"><Icon className="h-5 w-5" /></span>
                <span><span className="font-semibold block text-fg">{label}</span><span className="text-sm text-fg-soft">{description}</span></span>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-primary"><Home className="h-4 w-4" /> Go home</Link>
            <button type="button" onClick={() => window.history.back()} className="btn-outline"><ArrowLeft className="h-4 w-4" /> Go back</button>
          </div>
        </div>
      </section>
    </>
  );
}
