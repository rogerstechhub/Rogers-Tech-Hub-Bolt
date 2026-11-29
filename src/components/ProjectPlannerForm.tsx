import { useState, FormEvent } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { whatsappText } from '@/lib/site';
import { MessageCircle, Check } from 'lucide-react';

const TYPES = ['Website Design & Development', 'Business Website', 'Landing Page', 'Portfolio', 'E-commerce', 'Web App', 'SEO', 'Maintenance', 'Redesign', 'Other'];
const BUDGETS = ['< $300', '$300–$800', '$800–$2000', '$2000+', 'Not sure'];
const FEATURES = ['Contact form', 'Payments', 'Blog', 'Admin dashboard', 'Multilingual', 'Animations', 'PWA', 'SEO', 'WhatsApp chat'];

export default function ProjectPlannerForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: TYPES[0], budget: BUDGETS[0], deadline: '', description: '', features: [] as string[] });
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  function toggleFeature(f: string) {
    setForm(s => ({ ...s, features: s.features.includes(f) ? s.features.filter(x => x !== f) : [...s.features, f] }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured) { setStatus('error'); return; }
    setStatus('loading');
    try {
      const { error } = await supabase.from('inquiries').insert({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), project_type: form.type, budget: form.budget, deadline: form.deadline || null, description: form.description.trim(), features: form.features, source: 'project_planner' });
      if (error) throw error;
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'ok') {
    return (
      <div className="card p-8 text-center">
        <div className="h-12 w-12 rounded-full bg-success-100 text-success-600 grid place-items-center mx-auto mb-4"><Check className="h-6 w-6" /></div>
        <h2 className="h2 mb-2">Project received!</h2>
        <p className="text-fg-soft mb-6">Thank you, {form.name}. Your project brief was saved. We will review your request and reply within 24 hours. For urgent matters, reach us on WhatsApp.</p>
        <div className="flex justify-center gap-3">
          <a href={whatsappText(`New project inquiry from ${form.name}: ${form.type}`)} target="_blank" rel="noreferrer" className="btn-whatsapp"><MessageCircle className="h-4 w-4" /> Send on WhatsApp</a>
          <button onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', type: TYPES[0], budget: BUDGETS[0], deadline: '', description: '', features: [] }); }} className="btn-outline">Submit another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8 grid gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div><label className="label" htmlFor="pp-name">Full name *</label><input id="pp-name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input" maxLength={120} /></div>
        <div><label className="label" htmlFor="pp-email">Email *</label><input id="pp-email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input" maxLength={254} /></div>
        <div><label className="label" htmlFor="pp-phone">Phone / WhatsApp</label><input id="pp-phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="input" maxLength={40} /></div>
        <div><label className="label" htmlFor="pp-deadline">Preferred deadline</label><input id="pp-deadline" type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} className="input" /></div>
        <div>
          <label className="label" htmlFor="pp-type">Project type *</label>
          <select id="pp-type" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="input">{TYPES.map(t => <option key={t}>{t}</option>)}</select>
        </div>
        <div>
          <label className="label" htmlFor="pp-budget">Budget range</label>
          <select id="pp-budget" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} className="input">{BUDGETS.map(b => <option key={b}>{b}</option>)}</select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="pp-desc">Project description *</label>
        <textarea id="pp-desc" required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="input min-h-32" placeholder="Tell us about your project, goals and any references..." maxLength={5000} />
      </div>
      <div>
        <span className="label">Preferred features</span>
        <div className="flex flex-wrap gap-2">
          {FEATURES.map(f => (
            <button type="button" key={f} aria-pressed={form.features.includes(f)} onClick={() => toggleFeature(f)} className={form.features.includes(f) ? 'badge bg-accent-600 text-white' : 'badge bg-bg-soft border border-border text-fg-soft'}>{f}</button>
          ))}
        </div>
      </div>
      <button className="btn-primary justify-self-start" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Send project request'}</button>
      {status === 'error' && <p role="alert" className="text-sm text-error-600">{!isSupabaseConfigured ? 'Project brief storage is unavailable. Please use WhatsApp or email so your request is received.' : 'Submission failed. Your brief was not saved. Please try again.'}</p>}
      {!isSupabaseConfigured && <p className="text-xs text-warning-600">Database storage is not configured; the form will not claim submissions are saved.</p>}
    </form>
  );
}
