import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { isSupabaseConfigured } from '@/lib/supabase';

export default function Register() {
  const { signUp } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (!acceptedTerms) { setError('Please accept the Terms of Service and Privacy Policy.'); return; }
    setLoading(true);
    const { error } = await signUp(form.email, form.password, form.name);
    setLoading(false);
    if (error) { setError(error); return; }
    setDone(true);
  }

  if (done) {
    return (
      <>
        <Seo title="Register" description="Create your Rogers Tech Hub account." path="/register" />
        <section className="section min-h-[70vh] grid place-items-center">
          <div className="container-content max-w-md card p-8 text-center">
            <h1 className="h2 mb-3">Check your email</h1>
            <p className="text-fg-soft mb-5">We've sent a confirmation link to <strong>{form.email}</strong>. Click it to verify your account, then sign in.</p>
            <Link to="/login" className="btn-primary">Go to sign in</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo title="Register" description="Create your Rogers Tech Hub account." path="/register" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md">
          <div className="card p-8">
            <div className="text-center mb-6">
              <div className="h-12 w-12 rounded-xl bg-accent-600 text-white grid place-items-center mx-auto mb-3"><UserPlus className="h-6 w-6" /></div>
              <h1 className="h2">Create account</h1>
              <p className="text-sm text-fg-soft mt-1">Join the Rogers Tech Hub community</p>
            </div>
            <form onSubmit={submit} className="grid gap-4">
              <div><label className="label" htmlFor="r-name">Full name</label><div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input pl-9" /></div></div>
              <div><label className="label" htmlFor="r-email">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input pl-9" /></div></div>
              <div><label className="label" htmlFor="r-pass">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-pass" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="input pl-9" /></div></div>
              <div><label className="label" htmlFor="r-cpass">Confirm password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-cpass" type="password" required value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} className="input pl-9" /></div></div>
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" required checked={acceptedTerms} onChange={e => setAcceptedTerms(e.target.checked)} className="mt-1" /><span>I agree to the <Link to="/terms" className="link">Terms of Service</Link> and <Link to="/privacy" className="link">Privacy Policy</Link>.</span></label>
              {error && <p className="text-sm text-error-600">{error}</p>}
              <button className="btn-primary w-full" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
            </form>
            <p className="text-sm text-center mt-4 text-fg-soft">Already have an account? <Link to="/login" className="link">Sign in</Link></p>
            {!isSupabaseConfigured && <p className="text-xs text-warning-600 mt-4 text-center">Authentication backend is being configured.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
