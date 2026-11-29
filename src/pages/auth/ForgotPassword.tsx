import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Check } from 'lucide-react';
import Seo from '@/components/Seo';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null); setLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
      }
      setDone(true);
    } catch (err: any) { setError(err.message || 'Something went wrong'); }
    setLoading(false);
  }

  return (
    <>
      <Seo title="Forgot Password" description="Reset your Rogers Tech Hub account password." path="/forgot-password" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md card p-8">
          <h1 className="h2 mb-3 text-center">Forgot password</h1>
          {done ? (
            <div className="text-center">
              <div className="h-12 w-12 rounded-full bg-success-100 text-success-600 grid place-items-center mx-auto mb-4"><Check className="h-6 w-6" /></div>
              <p className="text-fg-soft mb-5">If an account exists for <strong>{email}</strong>, you'll receive a recovery link shortly.</p>
              <Link to="/login" className="btn-primary">Back to sign in</Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-fg-soft mb-5 text-center">Enter your email and we'll send you a secure recovery link.</p>
              <form onSubmit={submit} className="grid gap-4">
                <div><label className="label" htmlFor="fp-email">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="fp-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="input pl-9" /></div></div>
                {error && <p className="text-sm text-error-600">{error}</p>}
                <button className="btn-primary w-full" disabled={loading}>{loading ? 'Sending...' : 'Send recovery link'}</button>
              </form>
              <p className="text-sm text-center mt-4 text-fg-soft"><Link to="/account-recovery" className="link">Other recovery options</Link></p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
