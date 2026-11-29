import { useState, FormEvent } from 'react';
import { LifeBuoy, Check, Mail, MessageCircle } from 'lucide-react';
import Seo from '@/components/Seo';
import { SITE, whatsappText } from '@/lib/site';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

const TOPICS = ['Technical issue', 'Billing question', 'Account access', 'Project update', 'Other'];

export default function Help() {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from('support').insert({ name: form.name, email: form.email, topic: form.topic, message: form.message });
        if (error) throw error;
      }
      setStatus('ok');
    } catch { setStatus('error'); }
  }

  return (
    <>
      <Seo title="Help & Support" description="Get help and support from Rogers Tech Hub. Submit a ticket or contact us." path="/help" />
      <section className="section">
        <div className="container-content max-w-4xl">
          <div className="text-center mb-10">
            <LifeBuoy className="h-10 w-10 text-accent-600 mx-auto mb-3" />
            <h1 className="h1 mb-3">Help & support</h1>
            <p className="text-fg-soft">Need assistance? Submit a support request and we'll get back to you.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <a href={`mailto:${SITE.email}`} className="card p-5 text-center hover:shadow-card transition">
              <Mail className="h-6 w-6 text-accent-600 mx-auto mb-2" /><h3 className="font-semibold">Email</h3><p className="text-xs text-fg-soft">{SITE.email}</p>
            </a>
            <a href={whatsappText('I need support.')} target="_blank" rel="noreferrer" className="card p-5 text-center hover:shadow-card transition">
              <MessageCircle className="h-6 w-6 text-success-600 mx-auto mb-2" /><h3 className="font-semibold">WhatsApp</h3><p className="text-xs text-fg-soft">{SITE.whatsapp}</p>
            </a>
            <div className="card p-5 text-center">
              <LifeBuoy className="h-6 w-6 text-accent-600 mx-auto mb-2" /><h3 className="font-semibold">Response time</h3><p className="text-xs text-fg-soft">Within 24 hours</p>
            </div>
          </div>
          {status === 'ok' ? (
            <div className="card p-8 text-center">
              <div className="h-12 w-12 rounded-full bg-success-100 text-success-600 grid place-items-center mx-auto mb-4"><Check className="h-6 w-6" /></div>
              <h2 className="h2 mb-2">Support request sent</h2>
              <p className="text-fg-soft mb-4">Thank you, {form.name}. We'll respond within 24 hours.</p>
              <button onClick={() => { setStatus('idle'); setForm({ name:'', email:'', topic: TOPICS[0], message:'' }); }} className="btn-outline">Submit another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="card p-6 grid gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label" htmlFor="h-name">Name *</label><input id="h-name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input" /></div>
                <div><label className="label" htmlFor="h-email">Email *</label><input id="h-email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input" /></div>
              </div>
              <div>
                <label className="label" htmlFor="h-topic">Topic</label>
                <select id="h-topic" value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} className="input">{TOPICS.map(t => <option key={t}>{t}</option>)}</select>
              </div>
              <div><label className="label" htmlFor="h-msg">How can we help? *</label><textarea id="h-msg" required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="input min-h-32" /></div>
              <button className="btn-primary justify-self-start" disabled={status === 'loading'}>Submit request</button>
              {status === 'error' && <p className="text-sm text-error-600">Something went wrong. Please email us directly.</p>}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
