import { useState, useEffect, FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn, ShieldCheck } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function Login() {
  const { refreshProfile } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const isAdminLogin = (loc.state as { from?: string } | null)?.from === '/admin';
  const [stage, setStage] = useState<'password' | 'code'>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  useEffect(() => {
    if (resendCountdown <= 0) return;
    const timer = window.setTimeout(() => setResendCountdown(value => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [resendCountdown]);

  async function submitPassword(e: FormEvent) {
    e.preventDefault();
    setError(null); setNotice(''); setLoading(true);
    try {
      const address = email.trim().toLowerCase();
      const { data, error: passwordError } = await supabase.auth.signInWithPassword({ email: address, password });
      if (passwordError || !data.user) {
        setError(passwordError?.message || 'Email or password is incorrect.');
        setLoading(false);
        return;
      }
      // Password is accepted, but no dashboard access is granted until the email code is verified.
      await supabase.auth.signOut();
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: address,
        options: { shouldCreateUser: false }
      });
      if (otpError) {
        setError('Your password is correct, but the verification email could not be sent: ' + otpError.message);
        setLoading(false);
        return;
      }
      setCode('');
      setStage('code');
      setResendCountdown(60);
      setNotice('A 6-digit sign-in code has been requested. Use the newest email only; requesting another code invalidates the previous one.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start sign in.');
    }
    setLoading(false);
  }

  async function verifyCode(e: FormEvent) {
    e.preventDefault();
    setError(null); setNotice(''); setLoading(true);
    try {
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(), token: code.trim(), type: 'email'
      });
      if (verifyError || !data.user) {
        const message = verifyError?.message || 'The code was not accepted. Check it and try again.';
        setError(/expired|invalid/i.test(message) ? 'This code is no longer valid. Use the newest verification email. If you requested another code, older codes will not work.' : 'Verification failed: ' + message);
        setLoading(false);
        return;
      }
      const { data: profile, error: profileError } = await supabase
        .from('profiles').select('role').eq('id', data.user.id).maybeSingle();
      if (profileError) {
        await supabase.auth.signOut();
        setError('Signed in, but your account profile could not be checked: ' + profileError.message);
        setLoading(false);
        return;
      }
      await refreshProfile();
      const requested = (loc.state as any)?.from;
      const destination = profile?.role === 'admin' ? '/admin' : (requested || '/dashboard');
      nav(destination, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to verify your code.');
    }
    setLoading(false);
  }

  async function resendCode() {
    setLoading(true); setError(null); setNotice('');
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(), options: { shouldCreateUser: false }
    });
    if (error) setError('Could not resend code: ' + error.message);
    else { setCode(''); setResendCountdown(60); setNotice('A new code was requested. Only this newest code will work; previous codes are invalidated.'); }
    setLoading(false);
  }

  return (
    <>
      <Seo title="Login" description="Secure Rogers Tech Hub sign in with email verification." path="/login" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md">
          <div className="card p-8">
            <div className="text-center mb-6">
              <div className="h-12 w-12 rounded-xl bg-accent-600 text-white grid place-items-center mx-auto mb-3">{stage === 'code' ? <ShieldCheck className="h-6 w-6" /> : <LogIn className="h-6 w-6" />}</div>
              <h1 className="h2">{stage === 'code' ? (isAdminLogin ? 'Verify administrator access' : 'Verify your email') : (isAdminLogin ? 'Administrator sign in' : 'Welcome back')}</h1>
              <p className="text-sm text-fg-soft mt-1">{stage === 'code' ? 'Enter the 6-digit code sent to your email. Your dashboard will open only after verification.' : (isAdminLogin ? 'Enter your administrator email and password. We will then send a one-time verification code to your email.' : 'Sign in with your email and password, then verify your email.')}</p>
            </div>
            {stage === 'password' ? (
              <form onSubmit={submitPassword} className="grid gap-4">
                <div><label className="label" htmlFor="l-email">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="l-email" type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} className="input pl-9" placeholder="you@email.com" /></div></div>
                <div><label className="label" htmlFor="l-pass">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-soft" /><input id="l-pass" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className="input pl-9" placeholder="••••••••" /></div></div>
                <button className="btn-primary w-full" disabled={loading}>{loading ? 'Checking password…' : (isAdminLogin ? 'Continue to administrator verification' : 'Continue to email verification')}</button>
              </form>
            ) : (
              <form onSubmit={verifyCode} className="grid gap-4">
                <p className="text-sm text-fg-soft">We requested a 6-digit verification code for <strong>{email}</strong>. {isAdminLogin ? 'This code is required before administrator access is granted.' : 'Enter it below to finish signing in.'}</p>
                <div><label className="label" htmlFor="l-code">Email verification code</label><input id="l-code" className="input text-center tracking-[0.35em] text-lg" inputMode="numeric" autoComplete="one-time-code" required maxLength={6} pattern="[0-9]{6}" value={code} onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="000000" /></div>
                <button className="btn-primary w-full" disabled={loading}>{loading ? 'Verifying…' : (isAdminLogin ? 'Verify and open admin dashboard' : 'Verify and sign in')}</button>
                <button type="button" className="btn-outline w-full" disabled={loading || resendCountdown > 0} onClick={resendCode}>{resendCountdown > 0 ? `Resend code in ${resendCountdown}s` : 'Resend verification code'}</button>
                <button type="button" className="text-sm underline" disabled={loading} onClick={() => { setStage('password'); setCode(''); setResendCountdown(0); setError(null); setNotice(''); }}>Back to password</button>
              </form>
            )}
            {error && <p role="alert" className="text-sm text-error-600 mt-4">{error}</p>}
            {notice && <p role="status" className="text-sm text-green-600 mt-4">{notice}</p>}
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
