import { Link, useParams } from 'react-router-dom';
import { Check, ArrowRight, ArrowLeft, HelpCircle } from 'lucide-react';
import * as Icons from 'lucide-react';
import Seo from '@/components/Seo';
import { getService, SERVICES } from '@/data/services';
import { formatMoney } from '@/lib/utils';
import { whatsappText } from '@/lib/site';
import NotFound from '@/pages/NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = slug ? getService(slug) : undefined;
  if (!service) return <NotFound />;
  const Icon = (Icons as unknown as Record<string, any>)[service.icon] || Icons.Code2;
  const related = SERVICES.filter(s => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <Seo title={service.title} description={service.short} path={`/services/${service.slug}`} />
      <section className="section">
        <div className="container-content">
          <Link to="/services" className="inline-flex items-center gap-1 text-sm text-fg-soft hover:text-fg mb-6"><ArrowLeft className="h-4 w-4" /> All services</Link>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-14 w-14 rounded-2xl bg-accent-600/10 text-accent-600 grid place-items-center mb-5"><Icon className="h-7 w-7" /></div>
              <h1 className="h1 mb-4">{service.title}</h1>
              <p className="text-lg text-fg-soft mb-6">{service.description}</p>

              <div className="card p-6 mb-6">
                <h2 className="h3 mb-3">Benefits</h2>
                <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                  {service.benefits.map(b => <li key={b} className="flex gap-2"><Check className="h-4 w-4 text-success-600 mt-0.5" /> <span className="text-fg-soft">{b}</span></li>)}
                </ul>
              </div>

              <div className="card p-6 mb-6">
                <h2 className="h3 mb-3">Deliverables</h2>
                <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                  {service.deliverables.map(d => <li key={d} className="flex gap-2"><Check className="h-4 w-4 text-accent-600 mt-0.5" /> <span className="text-fg-soft">{d}</span></li>)}
                </ul>
              </div>

              <div className="card p-6">
                <h2 className="h3 mb-4">Our process</h2>
                <ol className="grid gap-4">
                  {service.process.map((p, i) => (
                    <li key={p} className="flex gap-4">
                      <span className="h-8 w-8 rounded-full bg-accent-600 text-white grid place-items-center text-sm font-bold shrink-0">{i + 1}</span>
                      <div><p className="font-semibold">{p}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="grid gap-4 self-start">
              <div className="card p-6">
                <p className="text-sm text-fg-soft">Starting from</p>
                <p className="text-3xl font-bold font-display mt-1">{formatMoney(service.fromPriceUSD, 'USD')}</p>
                <p className="text-xs text-fg-soft">≈ {formatMoney(service.fromPriceUGX, 'UGX')}</p>
                <Link to="/project-planner" className="btn-primary w-full mt-4">Request this service <ArrowRight className="h-4 w-4" /></Link>
                <a href={whatsappText(`I'm interested in your ${service.title} service.`)} target="_blank" rel="noreferrer" className="btn-whatsapp w-full mt-2">Inquire on WhatsApp</a>
              </div>
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-3"><HelpCircle className="h-5 w-5 text-accent-600" /><h2 className="h3">FAQ</h2></div>
                <div className="grid gap-4">
                  {service.faqs.map((f, i) => (
                    <div key={i}>
                      <p className="text-sm font-semibold">{f.q}</p>
                      <p className="text-sm text-fg-soft mt-1">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-12">
            <h2 className="h2 mb-6">Related services</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map(s => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="card card-hover p-5">
                  <h3 className="h3 mb-1">{s.title}</h3>
                  <p className="text-sm text-fg-soft">{s.short}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
