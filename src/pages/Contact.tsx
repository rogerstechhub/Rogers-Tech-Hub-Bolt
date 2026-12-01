import { useState, FormEvent } from 'react';
import { Mail, MessageCircle, MapPin, Check, Send } from 'lucide-react';
import Seo from '@/components/Seo';
import { SITE, whatsappText } from '@/lib/site';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error' | 'fallback'>('idle');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      if (!isSupabaseConfigured) { setStatus('fallback'); return; }
      const { error } = await supabase.from('inquiries').insert({ name: form.name, email: form.email, description: form.message, source: 'contact', project_type: form.subject || 'General' });
      if (error) throw error;
      setStatus('ok');
    } catch { setStatus('error'); }
  }

  return (
    <>
      <Seo title="Contact" description="Get in touch with Rogers Tech Hub — email, WhatsApp and contact form." path="/contact" />
      <section className="section">
        <div className="container-content max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Contact</span>
            <h1 className="h1 mt-2 mb-4">Let's talk</h1>
            <p className="text-fg-soft">Have a question or ready to start? Reach out and we'll respond within 24 hours.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="grid gap-4 self-start">
              <a href={`mailto:${SITE.email}`} className="card p-5 hover:shadow-card transition">
                <Mail className="h-6 w-6 text-accent-600 mb-2" />
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-fg-soft">{SITE.email}</p>
              </a>
              <a href={whatsappText('Hello Rogers Tech Hub, I have a question.')} target="_blank" rel="noreferrer" className="card p-5 hover:shadow-card transition">
                <MessageCircle className="h-6 w-6 text-success-600 mb-2" />
                <h3 className="font-semibold">WhatsApp</h3>
                <p className="text-sm text-fg-soft">{SITE.whatsapp}</p>
              </a>
              <div className="card p-5">
                <MapPin className="h-6 w-6 text-accent-600 mb-2" />
                <h3 className="font-semibold">Location</h3>
                <p className="text-sm text-fg-soft">{SITE.location} · Remote worldwide</p>
              </div>
            </div>
            <div className="lg:col-span-2">
              {status === 'fallback' ? (
                <div className="card p-8 text-center">
                  <MessageCircle className="h-12 w-12 text-success-600 mx-auto mb-4" />
                  <h2 className="h2 mb-2">Your message hasn't been submitted yet</h2>
                  <p className="text-fg-soft mb-5">The contact form is temporarily unavailable. Send your message directly using WhatsApp or email below.</p>
                  <a className="btn-primary justify-self-center mb-3" href={whatsappText(`Hello Rogers Tech Hub,\\nName: ${form.name}\\nEmail: ${form.email}\\nSubject: ${form.subject || 'General'}\\nMessage: ${form.message}`)} target="_blank" rel="noreferrer">Send via WhatsApp <MessageCircle className="h-4 w-4" /></a>
                  <a className="btn-outline" href={`mailto:${SITE.email}?subject=${encodeURIComponent(form.subject || 'Contact enquiry')}&body=${encodeURIComponent(`Name: ${form.name}\\nEmail: ${form.email}\\n\\n${form.message}`)}`}>Send via email</a>
                  <button onClick={() => setStatus('idle')} className="btn-outline mt-4">Return to form</button>
                </div>
              ) : status === 'ok' ? (
                <div className="card p-8 text-center">
                  <div className="h-12 w-12 rounded-full bg-success-100 text-success-600 grid place-items-center mx-auto mb-4"><Check className="h-6 w-6" /></div>
                  <h2 className="h2 mb-2">Message sent!</h2>
                  <p className="text-fg-soft mb-5">Thank you, {form.name}. We'll get back to you soon.</p>
                  <button onClick={() => { setStatus('idle'); setForm({ name:'', email:'', subject:'', message:'' }); }} className="btn-outline">Send another</button>
                </div>
              ) : (
                <form onSubmit={submit} className="card p-6 grid gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="label" htmlFor="c-name">Name *</label><input id="c-name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input" /></div>
                    <div><label className="label" htmlFor="c-email">Email *</label><input id="c-email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input" /></div>
                  </div>
                  <div><label className="label" htmlFor="c-subject">Subject</label><input id="c-subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="input" /></div>
                  <div><label className="label" htmlFor="c-msg">Message *</label><textarea id="c-msg" required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="input min-h-32" /></div>
                  <button className="btn-primary justify-self-start" disabled={status === 'loading'}>Send message <Send className="h-4 w-4" /></button>
                  {status === 'error' && <p className="text-sm text-error-600">Your message was not saved. Please try again or contact us directly by email or WhatsApp.</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
