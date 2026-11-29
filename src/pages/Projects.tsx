import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Seo from '@/components/Seo';
import { PROJECTS } from '@/data/projects';

export default function Projects() {
  return (
    <>
      <Seo title="Projects" description="Browse all projects delivered by Rogers Tech Hub — websites, web apps and e-commerce stores." path="/projects" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Projects</span>
            <h1 className="h1 mt-2 mb-4">All our projects</h1>
            <p className="text-fg-soft">A complete list of projects we've built, including live links and the technologies behind each one.</p>
          </div>
          <div className="grid gap-6">
            {PROJECTS.map(p => (
              <div key={p.slug} className="card overflow-hidden grid md:grid-cols-3">
                <Link to={`/portfolio/${p.slug}`} className="aspect-video md:aspect-auto md:h-full overflow-hidden group">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                </Link>
                <div className="md:col-span-2 p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="badge bg-accent-600/10 text-accent-600">{p.category}</span>
                    <span className="text-xs text-fg-soft">{p.year}</span>
                  </div>
                  <h2 className="h3 mb-2">{p.title}</h2>
                  <p className="text-sm text-fg-soft mb-3">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.technologies.map(t => <span key={t} className="badge bg-bg-soft border border-border text-fg-soft">{t}</span>)}
                  </div>
                  <div className="flex gap-3">
                    <Link to={`/portfolio/${p.slug}`} className="btn-outline">View details <ArrowRight className="h-4 w-4" /></Link>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-ghost">Live site <ExternalLink className="h-4 w-4" /></a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
