import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import { PRICING } from '@/data/content';
import { formatMoney } from '@/lib/utils';
import { whatsappText } from '@/lib/site';

export default function Pricing() {
  const [currency, setCurrency] = useState<'USD' | 'UGX'>('USD');
  return (
    <>
      <Seo title="Pricing" description="Transparent pricing packages for websites, e-commerce and custom web applications. USD and UGX supported." path="/pricing" />
      <section className="section">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Pricing</span>
            <h1 className="h1 mt-2 mb-4">Pricing that fits your goals</h1>
            <p className="text-fg-soft">Choose a package or request a custom quote. Prices are starting points — final quotes depend on your exact scope.</p>
            <div className="inline-flex rounded-xl border border-border p-1 mt-6 bg-bg-soft">
              {(['USD','UGX'] as const).map(c => <button key={c} onClick={() => setCurrency(c)} className={currency === c ? 'px-4 py-1.5 rounded-lg bg-accent-600 text-white text-sm font-medium' : 'px-4 py-1.5 rounded-lg text-fg-soft text-sm font-medium'}>{c}</button>)}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRICING.map(pkg => (
              <div key={pkg.slug} className={pkg.popular ? 'card p-6 ring-2 ring-accent-500 relative' : 'card p-6'}>
                {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge bg-accent-600 text-white">Popular</span>}
                <h3 className="h3">{pkg.name}</h3>
                <p className="text-3xl font-bold font-display mt-2">{pkg.period === 'quote' ? 'Custom' : formatMoney(currency === 'USD' ? pkg.priceUSD : pkg.priceUGX, currency)}</p>
                <p className="text-xs text-fg-soft mt-1">{pkg.description}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {pkg.features.map(f => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-success-600 mt-0.5 shrink-0" /> <span className="text-fg-soft">{f}</span></li>)}
                </ul>
                <Link to="/project-planner" className={pkg.popular ? 'btn-primary w-full mt-5' : 'btn-outline w-full mt-5'}>Get started</Link>
                <a href={whatsappText(`I'd like a quote for the ${pkg.name} package.`)} target="_blank" rel="noreferrer" className="btn-ghost w-full mt-2">Ask on WhatsApp</a>
              </div>
            ))}
          </div>

          <div className="mt-12 card p-8 text-center">
            <h2 className="h2 mb-3">Need something custom?</h2>
            <p className="text-fg-soft max-w-xl mx-auto mb-5">Tell us about your project and we'll craft a tailored proposal with timeline and pricing.</p>
            <Link to="/project-planner" className="btn-primary">Request a quote <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
