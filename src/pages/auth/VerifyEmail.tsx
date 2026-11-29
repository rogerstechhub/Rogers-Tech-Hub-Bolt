import { Link } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import Seo from '@/components/Seo';
import { useAuth } from '@/context/AuthContext';

export default function VerifyEmail() {
  const { user } = useAuth();
  return (
    <>
      <Seo title="Verify Email" description="Verify your email address to activate your account." path="/verify-email" />
      <section className="section min-h-[70vh] grid place-items-center">
        <div className="container-content max-w-md card p-8 text-center">
          <div className="h-12 w-12 rounded-xl bg-accent-600 text-white grid place-items-center mx-auto mb-4"><MailCheck className="h-6 w-6" /></div>
          <h1 className="h2 mb-3">Verify your email</h1>
          {user ? (
            <p className="text-fg-soft mb-5">Your email is confirmed. You can now access your dashboard.</p>
          ) : (
            <p className="text-fg-soft mb-5">We sent a confirmation link to your email. Click it to verify your account, then sign in. If you didn't receive it, check your spam folder.</p>
          )}
          <div className="flex justify-center gap-3">
            <Link to="/login" className="btn-primary">Sign in</Link>
            <Link to="/register" className="btn-outline">Resend</Link>
          </div>
        </div>
      </section>
    </>
  );
}
