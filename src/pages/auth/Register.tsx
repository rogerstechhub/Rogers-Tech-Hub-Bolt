import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserPlus, ShieldCheck } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export default function Register() {
  const { signUp } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState<'details' | 'code'>('details');
  const [code, setCode] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice('');
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (!acceptedTerms) { setError('Please accept the Terms of Service and Privacy Policy.'); return; }
    if (!isSupabaseConfigured) { setError('Account registration is temporarily unavailable. Please try again later.'); return; }
    setLoading(true);
    try {
      const { error: signupError } = await signUp(form.email.trim().toLowerCase(), form.password, form.name.trim());
      if (signupError) throw new Error(signupError);
      setStage('code');
      setNotice(`Enter the verification code sent to ${form.email.trim()}. Check your spam folder if it is not in your inbox.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create your account. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function verify(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice('');
    const token = code.replace(/\\s/g, '');
    if (!/^\\d{6,8}$/.test(token)) { setError('Enter the verification code from your email.'); return; }
    setLoading(true);
    try {
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email: form.email.trim().toLowerCase(),
        token,
        type: 'signup',
      });
      if (verifyError) throw verifyError;
      if (!data.session) {
        setNotice('Your email is verified. Please sign in to continue.');
        nav('/login', { replace: true });
        return;
      }
      nav('/dashboard', { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Verification failed. Please try again.';
      setError(/expired|invalid/i.test(message)
        ? 'This code is invalid or expired. Request a new code and use the newest email.'
        : message);
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    setLoading(true);
    setError(null);
    setNotice('');
    try {
      const { error: resendError } = await supabase.auth.resend({
        type: 'signup',
        email: form.email.trim().toLowerCase(),
      });
      if (resendError) throw resendError;
      setCode('');
      setNotice('A new verification email has been requested. Use the newest code only.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to resend the verification email.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Seo title="Register" description="Create your Rogers Tech Hub account." path="/register" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md">
          <div className="card p-8">
            <div className="text-center mb-6">
              <div className="h-12 w-12 rounded-xl bg-accent-600 text-white grid place-items-center mx-auto mb-3">
                {stage === 'details' ? <UserPlus className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
              </div>
              <h1 className="h2">{stage === 'details' ? 'Create account' : 'Verify your email'}</h1>
              <p className="text-sm text-fg-soft mt-1">
                {stage === 'details' ? 'Join the Rogers Tech Hub community' : `Enter the email code for ${form.email}`}
              </p>
            </div>

            {stage === 'details' ? (
              <form onSubmit={submit} className="grid gap-4">
                <div><label className="label" htmlFor="r-name">Full name</label><div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-name" autoComplete="name" required maxLength={100} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input pl-9" /></div></div>
                <div><label className="label" htmlFor="r-email">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-email" type="email" autoComplete="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input pl-9" /></div></div>
                <div><label className="label" htmlFor="r-pass">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-pass" type="password" autoComplete="new-password" minLength={6} required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="input pl-9" /></div></div>
                <div><label className="label" htmlFor="r-cpass">Confirm password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="r-cpass" type="password" autoComplete="new-password" minLength={6} required value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} className="input pl-9" /></div></div>
                <label className="flex items-start gap-2 text-sm"><input type="checkbox" required checked={acceptedTerms} onChange={e => setAcceptedTerms(e.target.checked)} className="mt-1" /><span>I agree to the <Link to="/terms" className="link">Terms of Service</Link> and <Link to="/privacy" className="link">Privacy Policy</Link>.</span></label>
                <button className="btn-primary w-full" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
              </form>
            ) : (
              <form onSubmit={verify} className="grid gap-4">
                <div>
                  <label className="label" htmlFor="r-code">Email verification code</label>
                  <input id="r-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,8}" maxLength={8} required value={code} onChange={e => setCode(e.target.value.replace(/\\D/g, '').slice(0, 8))} className="input text-center tracking-[0.3em] text-xl" placeholder="000000" />
                </div>
                <button className="btn-primary w-full" disabled={loading}>{loading ? 'Verifying…' : 'Verify email and continue'}</button>
                <button type="button" onClick={resend} disabled={loading} className="btn-outline w-full">{loading ? 'Please wait…' : 'Resend verification code'}</button>
                <button type="button" onClick={() => { setStage('details'); setError(null); setNotice(''); }} className="text-sm text-fg-soft hover:text-fg">Back to account details</button>
              </form>
            )}

            {notice && <p role="status" aria-live="polite" className="text-sm text-success-600 mt-4">{notice}</p>}
            {error && <p role="alert" className="text-sm text-error-600 mt-4">{error}</p>}
            <p className="text-sm text-center mt-4 text-fg-soft">Already have an account? <Link to="/login" className="link">Sign in</Link></p>
            {!isSupabaseConfigured && <p className="text-xs text-warning-600 mt-4 text-center">Authentication backend is not configured.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
