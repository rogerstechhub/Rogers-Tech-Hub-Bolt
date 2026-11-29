import { useState } from 'react';
import Seo from '@/components/Seo';
import { PROJECTS } from '@/data/projects';
import { X } from 'lucide-react';

const GALLERY = PROJECTS.flatMap(p => [
  { src: p.image, title: p.title, category: p.category },
  { src: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Design mockup', category: 'Design' },
  { src: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=1200', title: 'Workspace', category: 'Studio' },
]);

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState('All');
  const cats = ['All', ...Array.from(new Set(GALLERY.map(g => g.category)))];
  const items = GALLERY.filter(g => filter === 'All' || g.category === filter);
  return (
    <>
      <Seo title="Gallery" description="A visual gallery of projects, designs and behind-the-scenes from Rogers Tech Hub." path="/gallery" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Gallery</span>
            <h1 className="h1 mt-2 mb-4">Visual showcase</h1>
            <p className="text-fg-soft">A collection of project visuals, mockups and studio moments. Click any image to view it larger.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {cats.map(c => <button key={c} onClick={() => setFilter(c)} className={filter === c ? 'badge bg-accent-600 text-white' : 'badge bg-bg-soft border border-border text-fg-soft'}>{c}</button>)}
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((g, i) => (
              <button key={i} onClick={() => setActive(g.src)} className="card overflow-hidden group aspect-square">
                <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
              </button>
            ))}
          </div>
        </div>
      </section>
      {active && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur grid place-items-center p-4 animate-fade-in" onClick={() => setActive(null)}>
          <button className="absolute top-5 right-5 text-white p-2" aria-label="Close"><X className="h-7 w-7" /></button>
          <img src={active} alt="Enlarged" className="max-h-[85vh] max-w-full rounded-xl shadow-card" />
        </div>
      )}
    </>
  );
}
