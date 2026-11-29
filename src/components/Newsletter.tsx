import { useState, FormEvent } from 'react';
import { Mail, Check } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.from('newsletter').insert({ email });
        if (error && !error.message.includes('duplicate')) throw error;
      }
      setStatus('ok'); setEmail('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-2">
        <Mail className="h-5 w-5 text-accent-600" />
        <h3 className="h3">Newsletter</h3>
      </div>
      <p className="text-sm text-fg-soft mb-3">Get updates on new projects, articles and offers.</p>
      {status === 'ok' ? (
        <p className="inline-flex items-center gap-2 text-sm text-success-600"><Check className="h-4 w-4" /> You're subscribed. Thank you!</p>
      ) : (
        <form onSubmit={submit} className="flex gap-2">
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" className="input" />
          <button className="btn-primary" disabled={status === 'loading'}>Subscribe</button>
        </form>
      )}
      {status === 'error' && <p className="text-xs text-error-600 mt-2">Something went wrong. Please try again.</p>}
    </div>
  );
}
