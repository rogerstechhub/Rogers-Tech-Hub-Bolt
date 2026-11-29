import { useState } from 'react';
import Seo from '@/components/Seo';
import { FAQS } from '@/data/content';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';

export default function Faq() {
  const [q, setQ] = useState('');
  const term = q.trim().toLocaleLowerCase();
  const filtered = FAQS.filter(f => !term || f.q.toLocaleLowerCase().includes(term) || f.a.toLocaleLowerCase().includes(term));
  return (
    <>
      <Seo title="FAQ" description="Frequently asked questions about Rogers Tech Hub services, pricing and process." path="/faq" />
      <section className="section">
        <div className="container-content max-w-3xl">
          <div className="text-center mb-10">
            <span className="eyebrow">FAQ</span>
            <h1 className="h1 mt-2 mb-4">Frequently asked questions</h1>
            <div className="relative max-w-md mx-auto mt-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" />
              <input aria-label="Search FAQs" value={q} onChange={e => setQ(e.target.value)} placeholder="Search questions..." className="input pl-9 pr-10" />
              {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-soft hover:text-fg"><X className="h-4 w-4" /></button>}
            </div>
          </div>
          {filtered.length > 0 ? (
            <div className="grid gap-3">
              {filtered.map((f, i) => (
                <details key={f.q} className="card p-5 group">
                  <summary className="cursor-pointer list-none flex items-center justify-between font-semibold">
                    {f.q}<span className="text-accent-600 group-open:rotate-45 transition text-xl">+</span>
                  </summary>
                  <p className="text-sm text-fg-soft mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          ) : (
            <div className="text-center card p-8">
              <p className="text-fg-soft">No answers match that search. Try another keyword or contact Rogers.</p>
              <button type="button" onClick={() => setQ('')} className="btn-outline mt-4">Clear search</button>
            </div>
          )}
          <div className="text-center mt-10 card p-8">
            <h2 className="h3 mb-2">Still have questions?</h2>
            <p className="text-fg-soft mb-4">We're happy to help. Reach out and we'll answer everything.</p>
            <Link to="/contact" className="btn-primary">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
