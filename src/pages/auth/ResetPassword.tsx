import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Check } from 'lucide-react';
import Seo from '@/components/Seo';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const nav = useNavigate();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) { setError('Passwords do not match'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
      }
      setDone(true);
      setTimeout(() => nav('/login'), 2000);
    } catch (err: any) { setError(err.message || 'Failed to reset password'); }
    setLoading(false);
  }

  return (
    <>
      <Seo title="Reset Password" description="Set a new password for your Rogers Tech Hub account." path="/reset-password" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md card p-8">
          <h1 className="h2 mb-3 text-center">Set a new password</h1>
          {done ? (
            <div className="text-center">
              <div className="h-12 w-12 rounded-full bg-success-100 text-success-600 grid place-items-center mx-auto mb-4"><Check className="h-6 w-6" /></div>
              <p className="text-fg-soft mb-4">Your password has been updated. Redirecting to sign in...</p>
              <Link to="/login" className="btn-primary">Sign in</Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-fg-soft mb-5 text-center">Enter your new password below.</p>
              <form onSubmit={submit} className="grid gap-4">
                <div><label className="label" htmlFor="rp-pass">New password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="rp-pass" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="input pl-9" /></div></div>
                <div><label className="label" htmlFor="rp-cpass">Confirm password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="rp-cpass" type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} className="input pl-9" /></div></div>
                {error && <p className="text-sm text-error-600">{error}</p>}
                <button className="btn-primary w-full" disabled={loading}>{loading ? 'Updating...' : 'Update password'}</button>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
