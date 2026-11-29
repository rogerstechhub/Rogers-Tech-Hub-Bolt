import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import { PROJECTS } from '@/data/projects';
import { ExternalLink, ArrowRight } from 'lucide-react';

const CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.map(p => p.category)))];

export default function Portfolio() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const filtered = PROJECTS.filter(p => (cat === 'All' || p.category === cat) && (p.title.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <Seo title="Portfolio" description="Explore our portfolio of websites, e-commerce stores and web applications built by Rogers Tech Hub." path="/portfolio" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Portfolio</span>
            <h1 className="h1 mt-2 mb-4">Our work</h1>
            <p className="text-fg-soft">A selection of projects we've designed and built. Click any project to see details, technologies and live links.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search projects..." className="input" />
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => <button key={c} onClick={() => setCat(c)} className={cat === c ? 'badge bg-accent-600 text-white' : 'badge bg-bg-soft border border-border text-fg-soft'}>{c}</button>)}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(p => (
              <Link key={p.slug} to={`/portfolio/${p.slug}`} className="card card-hover overflow-hidden group">
                <div className="aspect-video overflow-hidden"><img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" /></div>
                <div className="p-5">
                  <div className="flex items-center justify-between"><span className="badge bg-accent-600/10 text-accent-600">{p.category}</span><span className="text-xs text-fg-soft">{p.year}</span></div>
                  <h3 className="h3 mt-2 mb-1">{p.title}</h3>
                  <p className="text-sm text-fg-soft">{p.description}</p>
                  {p.liveUrl && <p className="text-xs text-accent-600 mt-3 inline-flex items-center gap-1"><ExternalLink className="h-3 w-3" /> Live site</p>}
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && <p className="text-center text-fg-soft mt-10">No projects match your filters.</p>}
          <div className="text-center mt-10"><Link to="/project-planner" className="btn-primary">Start your project <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>
    </>
  );
}
