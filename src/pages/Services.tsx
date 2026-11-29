import { useState } from 'react';
import Seo from '@/components/Seo';
import ServiceCard from '@/components/ServiceCard';
import { SERVICES } from '@/data/services';

export default function Services() {
  const [q, setQ] = useState('');
  const filtered = SERVICES.filter(s => s.title.toLowerCase().includes(q.toLowerCase()) || s.short.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Seo title="Services" description="Web design, development, e-commerce, SEO, UI/UX and digital consulting services from Rogers Tech Hub." path="/services" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Services</span>
            <h1 className="h1 mt-2 mb-4">Everything you need to launch online</h1>
            <p className="text-fg-soft">Explore our full range of web design, development and digital services. Each service has a dedicated page with details, deliverables and pricing.</p>
            <div className="max-w-md mx-auto mt-6"><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search services..." className="input" /></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(s => <ServiceCard key={s.slug} service={s} />)}
          </div>
          {filtered.length === 0 && <p className="text-center text-fg-soft mt-10">No services match your search.</p>}
        </div>
      </section>
    </>
  );
}
