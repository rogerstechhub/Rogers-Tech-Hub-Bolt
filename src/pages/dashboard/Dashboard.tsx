import { Link, Navigate } from 'react-router-dom';
import { User, Bell, Bookmark, Activity, LifeBuoy, Settings, BookOpen, FolderOpen } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { PROJECTS } from '@/data/projects';

export default function Dashboard() {
  const { user, profile, loading } = useAuth();
  if (loading) return <div className="section container-content"><div className="card p-8 shimmer h-64 rounded-2xl" /></div>;
  if (!user) return <Navigate to="/login" state={{ from: '/dashboard' }} replace />;
  if (profile?.role === 'admin') return <Navigate to="/admin" replace />;

  const cards = [
    { icon: User, title: 'Profile', desc: 'View and edit your profile information', to: '/dashboard/profile' },
    { icon: Bookmark, title: 'Saved projects', desc: 'Projects you have saved', to: '/projects' },
    { icon: BookOpen, title: 'Resources', desc: 'Learning resources and guides', to: '/community' },
    { icon: Activity, title: 'Activity', desc: 'Your recent activity', to: '/dashboard/profile' },
    { icon: Bell, title: 'Notifications', desc: 'Your notifications', to: '/dashboard/profile' },
    { icon: LifeBuoy, title: 'Support', desc: 'Get help and support', to: '/help' },
  ];

  return (
    <>
      <Seo title="Dashboard" description="Your Rogers Tech Hub member dashboard." path="/dashboard" />
      <section className="section">
        <div className="container-content">
          <div className="mb-8">
            <h1 className="h1">Welcome, {profile?.full_name || user.email}</h1>
            <p className="text-fg-soft mt-2">Manage your account, saved projects and activity.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {cards.map(c => (
              <Link key={c.title} to={c.to} className="card card-hover p-6">
                <div className="h-12 w-12 rounded-xl bg-accent-600/10 text-accent-600 grid place-items-center mb-3"><c.icon className="h-6 w-6" /></div>
                <h3 className="h3 mb-1">{c.title}</h3>
                <p className="text-sm text-fg-soft">{c.desc}</p>
              </Link>
            ))}
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4"><FolderOpen className="h-5 w-5 text-accent-600" /><h2 className="h3">Featured projects</h2></div>
            <div className="grid sm:grid-cols-3 gap-4">
              {PROJECTS.slice(0, 3).map(p => (
                <Link key={p.slug} to={`/portfolio/${p.slug}`} className="card overflow-hidden group">
                  <div className="aspect-video overflow-hidden"><img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition" /></div>
                  <div className="p-3"><p className="text-sm font-semibold">{p.title}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
