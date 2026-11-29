import { Link } from 'react-router-dom';
import { ExternalLink, User } from 'lucide-react';
import Seo from '@/components/Seo';
import { PARTNERS } from '@/data/content';

export default function Partners() {
  return (
    <>
      <Seo title="Partners" description="Meet our partners — organizations and creators we collaborate with at Rogers Tech Hub." path="/partners" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Partners</span>
            <h1 className="h1 mt-2 mb-4">Our partners</h1>
            <p className="text-fg-soft">We're proud to collaborate with organizations and creators building meaningful things.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {PARTNERS.map(p => (
              <div key={p.slug} className="card p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-14 w-14 rounded-xl bg-accent-600/10 text-accent-600 grid place-items-center font-display font-bold text-xl">{p.name.charAt(0)}</div>
                  <div>
                    <h2 className="h3">{p.name}</h2>
                    <p className="text-xs text-fg-soft inline-flex items-center gap-1 mt-1"><User className="h-3 w-3" /> Created by {p.creator}</p>
                  </div>
                </div>
                <p className="text-sm text-fg-soft mb-4">{p.description}</p>
                {p.website && <a href={p.website} target="_blank" rel="noreferrer" className="btn-outline inline-flex">Visit website <ExternalLink className="h-4 w-4" /></a>}
              </div>
            ))}
          </div>
          <div className="text-center mt-12 card p-8">
            <h2 className="h2 mb-3">Become a partner</h2>
            <p className="text-fg-soft max-w-xl mx-auto mb-5">Interested in partnering with Rogers Tech Hub? We collaborate with schools, organizations and creators.</p>
            <Link to="/contact" className="btn-primary">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
