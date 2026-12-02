import { Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, ChevronDown } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import Logo from './Logo';
import { SITE } from '@/lib/site';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Projects', to: '/projects' },
  { label: 'Growth Lab', to: '/growth-lab' },
  { label: 'Blog', to: '/blog' },
  { label: 'Community', to: '/community' },
  { label: 'Platform', to: '/platform' },
  { label: 'Partners', to: '/partners' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const { profile } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const primary = [{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Services', to: '/services' }, { label: 'Pricing', to: '/pricing' }, { label: 'Portfolio', to: '/portfolio' }, { label: 'Blog', to: '/blog' }];
  const more = NAV.filter(n => !primary.some(p => p.to === n.to));

  return (
    <header className={cn('sticky top-0 z-50 transition-all duration-300', scrolled ? 'bg-bg/80 backdrop-blur-md border-b border-border' : 'bg-transparent')}>
      <nav className="container-content flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-fg" onClick={() => setOpen(false)}>
          <Logo className="h-9 w-9" />
          <span className="hidden sm:inline">Rogers Tech Hub</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {primary.map(n => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => cn('rounded-lg px-3 py-2 text-sm font-medium transition', isActive ? 'text-accent' : 'text-fg-soft hover:text-fg hover:bg-bg-soft')}>
              {n.label}
            </NavLink>
          ))}
          <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button type="button" aria-haspopup="true" aria-expanded={moreOpen} aria-controls="nav-more-menu" onClick={() => setMoreOpen(v => !v)} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-fg-soft hover:text-fg hover:bg-bg-soft">
              More <ChevronDown className="h-4 w-4" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full w-56 pt-2">
                <div id="nav-more-menu" className="card p-2 grid grid-cols-1 gap-0.5">
                  {more.map(n => (
                    <NavLink key={n.to} to={n.to} className={({ isActive }) => cn('rounded-lg px-3 py-2 text-sm', isActive ? 'text-accent bg-bg-soft' : 'text-fg-soft hover:text-fg hover:bg-bg-soft')}>
                      {n.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label="Toggle theme" className="btn-ghost p-2">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          {profile ? (
            <Link to={profile.role === 'admin' ? '/admin' : '/dashboard'} className="btn-primary hidden sm:inline-flex">Dashboard</Link>
          ) : (
            <Link to="/login" className="btn-outline hidden sm:inline-flex">Sign in</Link>
          )}
          <Link to="/project-planner" className="btn-primary hidden md:inline-flex">Start a project</Link>
          <button type="button" className="lg:hidden btn-ghost p-2" onClick={() => setOpen(v => !v)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="lg:hidden fixed inset-0 top-16 z-40 bg-bg overflow-y-auto animate-fade-in">
          <div className="container-content py-6 grid gap-1">
            {NAV.map(n => (
              <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className={({ isActive }) => cn('rounded-xl px-4 py-3 text-base font-medium', isActive ? 'text-accent bg-bg-soft' : 'text-fg hover:bg-bg-soft')}>
                {n.label}
              </NavLink>
            ))}
            <div className="mt-3 grid gap-2">
              <Link to="/project-planner" onClick={() => setOpen(false)} className="btn-primary w-full">Start a project</Link>
              {profile ? (
                <Link to={profile.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setOpen(false)} className="btn-outline w-full">Dashboard</Link>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="btn-outline w-full">Sign in</Link>
              )}
              <a href={SITE.whatsappLink} target="_blank" rel="noreferrer" className="btn-whatsapp w-full">WhatsApp us</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
