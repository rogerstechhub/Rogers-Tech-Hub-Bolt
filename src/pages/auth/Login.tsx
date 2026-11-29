import { useState, FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { isSupabaseConfigured } from '@/lib/supabase';

export default function Login() {
  const { signIn } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null); setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) { setError(error); return; }
    const dest = (loc.state as any)?.from || '/dashboard';
    nav(dest);
  }

  return (
    <>
      <Seo title="Login" description="Sign in to your Rogers Tech Hub account." path="/login" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md">
          <div className="card p-8">
            <div className="text-center mb-6">
              <div className="h-12 w-12 rounded-xl bg-accent-600 text-white grid place-items-center mx-auto mb-3"><LogIn className="h-6 w-6" /></div>
              <h1 className="h2">Welcome back</h1>
              <p className="text-sm text-fg-soft mt-1">Sign in to your account</p>
            </div>
            <form onSubmit={submit} className="grid gap-4">
              <div><label className="label" htmlFor="l-email">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="l-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="input pl-9" placeholder="you@email.com" /></div></div>
              <div><label className="label" htmlFor="l-pass">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="l-pass" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="input pl-9" placeholder="••••••••" /></div></div>
              {error && <p className="text-sm text-error-600">{error}</p>}
              <button className="btn-primary w-full" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
            </form>
            <div className="flex flex-wrap justify-between gap-2 mt-4 text-sm">
              <Link to="/forgot-password" className="link">Forgot password?</Link>
              <Link to="/register" className="link">Create account</Link>
            </div>
            {!isSupabaseConfigured && <p className="text-xs text-warning-600 mt-4 text-center">Authentication backend is being configured.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
